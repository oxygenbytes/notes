import { markdownToMdast } from 'satteri'

const base = 'https://github.com/oxygenbytes/notes/blob/main/solutions/'
const headings = ['题目', '解题思路', '交互图解', '代码实现', '复杂度分析']
const textOf = (node) => node?.value ?? node?.children?.map(textOf).join('') ?? ''
const linkOf = (node) =>
  node?.type === 'paragraph' && node.children.length === 1 && node.children[0].type === 'link'
    ? node.children[0].url
    : undefined

// Five old files have declarations, documentation or other solutions before
// the displayed implementation. Anchor by declaration, never by line number.
const starts = new Map([
  ['cpp/leetcode/lc-104.cpp', 'class Solution'],
  ['go/leetcode/offer-04.go', 'func findNumberIn2DArray('],
  ['js/leetcode/offer-10-I.js', 'var fib '],
  ['js/leetcode/offer-05.js', 'var replaceSpace '],
  ['go/leetcode/offer-03.go', 'func findRepeatNumber('],
])

export function excerpt(path, source) {
  let lines = source
    .replaceAll('\r\n', '\n')
    .split('\n')
    .map((line) => line.trimEnd())
  if (!path.startsWith('articles/')) {
    const begin = lines.findIndex((line) => /^\/\/\s*leetcode submit region begin\b/.test(line))
    const end = lines.findIndex((line) => /^\/\/\s*leetcode submit region end\b/.test(line))
    if (begin < 0 || end <= begin) throw Error(path + ' 缺少提交区域标记')
    lines = lines.slice(begin + 1, end)
    const start = starts.get(path)
    if (start) {
      const matches = lines.flatMap((line, i) => (line.startsWith(start) ? [i] : []))
      if (matches.length !== 1) throw Error(path + ' 无法唯一定位 ' + start)
      lines = lines.slice(matches[0])
    }
  }
  while (!lines[0] && lines.length) lines.shift()
  const body = lines.join('\n').trimEnd()
  if (!body) throw Error(path + ' 源码为空')
  return body
}

// Positions point to the original document. Never serialize the whole tree:
// keep the author's whitespace, prose, comments and link labels byte-for-byte.
export function prepareSolution(file, markdown, load) {
  const fail = (message) => {
    throw Error(file + ' — ' + message)
  }
  const blocks = markdownToMdast(markdown).children
  const references = []
  function collectLinks(nodes) {
    for (const node of nodes) {
      if (node.type === 'link' && node.url.startsWith(base)) references.push(node.url.slice(base.length))
      if (node.children) collectLinks(node.children)
    }
  }
  collectLinks(blocks)
  const sections = []
  for (const block of blocks) {
    if (block.type === 'heading' && block.depth === 2) {
      if (textOf(block) !== headings[sections.length]) fail('章节名称或顺序有误 ' + textOf(block))
      sections.push({ heading: block, children: [] })
    } else if (sections.length) {
      sections.at(-1).children.push(block)
    }
  }
  if (sections.length !== headings.length || sections.some((s) => !s.children.length))
    fail('题解应有五节且内容不能为空')
  const code = sections[3].children
  const patches = []
  const sources = []
  for (let i = 0; i < code.length; i++) {
    const heading = code[i]
    if (heading.type === 'code') fail('每份实现应有独立小标题和链接')
    if (heading.type !== 'heading' || heading.depth !== 3) continue
    const url = linkOf(code[++i])
    const block = code[++i]
    if (!url?.startsWith(base) || block?.type !== 'code')
      fail('请在 ' + textOf(heading) + ' 下直接放置源码链接和代码块')
    const path = url.slice(base.length)
    if (
      !/^[a-zA-Z0-9_./-]+$/.test(path) ||
      path.split('/').some((p) => !p || p === '.' || p === '..') ||
      !['cpp', 'ts', 'js', 'go', 'java'].includes(block.lang) ||
      !path.endsWith('.' + block.lang)
    )
      fail('源码路径或语言不匹配 ' + path)
    const { start, end } = block.position
    const raw = markdown.slice(start.offset, end.offset)
    const lines = raw.split(/\r?\n/)
    const fence = lines[0].match(/^(`{3,}|~{3,})/)?.[1]
    const closes = (line) => line.trim().startsWith(fence) && [...line.trim()].every((c) => c === fence[0])
    if (!fence || start.column !== 1 || lines.length < 2 || !closes(lines.at(-1)))
      fail('代码块没有正确闭合 ' + path)
    const body = excerpt(path, load(path))
    if (body.split('\n').some(closes)) fail('源码中包含结束标记，请加长代码围栏 ' + path)
    sources.push(path)
    const eol = raw.includes('\r\n') ? '\r\n' : '\n'
    const replacement = [lines[0], body.replaceAll('\n', eol), lines.at(-1)].join(eol)
    if (replacement !== raw) patches.push({ start: start.offset, end: end.offset, replacement, path })
  }
  if (!sources.length) fail('缺少实现')
  let result = markdown
  for (const { start, end, replacement } of patches.toReversed())
    result = result.slice(0, start) + replacement + result.slice(end)
  return {
    result,
    sources,
    references,
    changed: patches.map((p) => p.path),
    sections,
    problem: linkOf(sections[0].children[0]),
    diagram: linkOf(sections[2].children[0]),
  }
}

// Inspect only the top-level problem and complexity sections, ignoring code examples.
export function validateExplanation(file, { sections, problem, diagram }, key) {
  const fail = (message) => {
    throw Error(file + ' — ' + message)
  }
  if (!/^https:\/\/leetcode\.cn\/problems\/[\w-]+\/$/.test(problem)) fail('缺少力扣题目链接')
  if (diagram !== 'https://github.com/oxygenbytes/notes/blob/main/visualizations/' + key + '.json')
    fail('图解引用不匹配')
  const statement = sections[0].children
  const example = statement.findIndex((n) => n.type === 'blockquote')
  if (
    example < 2 ||
    !statement.slice(1, example).some((n) => n.type === 'paragraph' && textOf(n).trim()) ||
    statement.some((n) => n.type === 'code')
  )
    fail('请填写题面和示例')
  const [input, output, explanation] = statement[example].children
  const parameter = (p, label) =>
    p?.type === 'paragraph' &&
    textOf(p.children[0]).trim() === label &&
    p.children[1]?.type === 'inlineCode' &&
    textOf(p.children[1]).trim()
  if (!parameter(input, '输入') || !parameter(output, '输出') || !textOf(explanation).trim())
    fail('请填写输入、输出和示例解释')
  const labelled = (nodes, label) =>
    nodes.some(
      (p) =>
        p.type === 'paragraph' &&
        p.children[0].type === 'strong' &&
        textOf(p.children[0]) === label &&
        p.children.slice(1).some((child) => textOf(child).trim()),
    )
  if (!labelled(statement, '范围')) fail('请填写范围')
  for (const label of ['时间', '额外空间']) {
    if (!labelled(sections[4].children, label)) fail('请说明' + label)
  }
}
