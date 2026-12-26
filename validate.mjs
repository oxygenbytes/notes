import { prepareSolution, validateExplanation } from './scripts/solutions.mjs'
import { readFileSync, readdirSync, lstatSync, writeFileSync } from 'node:fs'
const sync = process.argv.includes('--sync')
const updates = new Map()
let implementations = 0
const urls = new Map()
const sources = new Set()
for (const name of readdirSync('solutions', { recursive: true })) {
  const stat = lstatSync('solutions/' + name)
  if (stat.isSymbolicLink()) throw Error('源码不允许符号链接 ' + name)
  if (stat.isFile() && /\.(cpp|go|js|java|ts)$/.test(name)) sources.add(name)
}
const patterns = [
  /-----BEGIN (?:[A-Z ]+ )?PRIVATE KEY-----/,
  /gh[pousr]_[A-Za-z0-9]{30,}/,
  /github_pat_[A-Za-z0-9_]{30,}/,
  /AKIA[A-Z0-9]{16}/,
  /\/Users\/[^/]+\//,
  /https?:\/\/(?:www\.)?notion\.so\//i,
]
const check = (file, why) => {
  throw new Error(file + ' — ' + why)
}
const diagrams = new Set()
function validateSolution(file, folder, header, text) {
  const key = header.match(/^visualization: (.+)$/m)?.[1]
  if (!key?.startsWith(folder + '/') || !/^(leetcode|swordoffer)\/[a-z0-9-]+$/.test(key))
    check(file, '缺少有效的 visualization')
  const plan = prepareSolution(file, text, (source) => {
    if (!sources.has(source)) check(file, '源码不存在或重复引用 ' + source)
    return readFileSync('solutions/' + source, 'utf8')
  })
  for (const source of plan.references) {
    if (!sources.delete(source)) check(file, '源码链接重复或文件不存在 ' + source)
  }
  implementations += plan.sources.length
  if (plan.changed.length) {
    if (!sync) check(file, '源码与正文不同，请运行 npm run sync 更新 ' + plan.changed.join(', '))
    if (patterns.some((r) => r.test(plan.result))) check(file, '源码可能包含敏感信息')
    updates.set(file, plan.result)
  }
  validateExplanation(file, plan, key)
  const path = 'visualizations/' + key + '.json'
  if (diagrams.has(path)) check(file, '图解编号重复')
  diagrams.add(path)
}
function validateDiagram(file, text) {
  if (!diagrams.delete(file)) check(file, '没有题解引用的图解')
  const { title, example, kind, steps, simulation } = JSON.parse(text)
  const nonempty = (x) => typeof x === 'string' && !!x.trim()
  if (
    !nonempty(title) ||
    !nonempty(example) ||
    !['bars', 'graph', 'array', 'list', 'tree', 'matrix', 'rows'].includes(kind)
  )
    check(file, '图解信息不完整')
  if (!Array.isArray(steps) || steps.length < 2) check(file, '至少需要两步图解')
  if (simulation?.type === 'algorithm') {
    const { group, algorithm, fields, variants, question } = simulation
    if (
      !nonempty(group) ||
      !/^[a-z][a-z0-9-]*$/.test(group) ||
      !/^[a-zA-Z][a-zA-Z0-9_]*$/.test(algorithm) ||
      !nonempty(algorithm) ||
      !nonempty(question)
    )
      check(file, '缺少运行示例的算法或对照问题')
    if (
      !Array.isArray(fields) ||
      !fields.length ||
      new Set(fields).size !== fields.length ||
      !fields.every(nonempty)
    )
      check(file, '参数名称有误')
    if (
      !Array.isArray(variants) ||
      variants.length !== 2 ||
      variants.some((v) => !Array.isArray(v) || v.length !== fields.length) ||
      JSON.stringify(variants[0]) === JSON.stringify(variants[1])
    )
      check(file, '示例和对照输入需要不同，且与参数一一对应')
  } else {
    if (kind !== 'array' || simulation?.type !== 'track') check(file, '未知的交互算法')
    const { pivot, alternate, examples, algorithm, lines, capacity, min, max, field, preset } = simulation
    if (
      !nonempty(algorithm) ||
      !/^[a-z][a-z0-9-]*$/.test(algorithm) ||
      !nonempty(field) ||
      !nonempty(preset) ||
      !Array.isArray(lines) ||
      !lines.length ||
      !lines.every(nonempty)
    )
      check(file, '缺少区间推演配置')
    if (![capacity, min, max].every(Number.isSafeInteger) || capacity < 1 || max < min)
      check(file, '输入范围无效')
    const valid = (n) => Number.isInteger(n) && n >= min && n <= max
    const nums = steps[0].rows[0].map((c) => (/^\d+$/.test(c.value) ? Number(c.value) : NaN))
    if (
      !Array.isArray(examples) ||
      ![nums, ...examples].every(
        (a) => Array.isArray(a) && a.length >= 1 && a.length <= capacity && a.every(valid),
      )
    )
      check(file, '数组长度或元素超出限制')
    if (
      !Number.isInteger(pivot) ||
      pivot < 0 ||
      pivot >= nums.length ||
      !valid(alternate) ||
      alternate === nums[pivot]
    )
      check(file, '对照下标或替换值无效')
  }
  for (const { caption, rows, arrow, watch, edges, region } of steps) {
    if (watch !== undefined && !nonempty(watch)) check(file, '步骤状态不能为空')
    if (!nonempty(caption) || !Array.isArray(rows) || !rows.length) check(file, '缺少步骤说明或图形')
    for (const [i, row] of rows.entries()) {
      if (!Array.isArray(row) || !row.length) check(file, '缺少格子')
      if (kind === 'tree' && row.length > 2 ** i) check(file, '树层宽度错误')
      if (kind === 'matrix' && row.length !== rows[0].length) check(file, '矩阵行宽不等')
      for (const cell of row) {
        if (cell.state !== 'blank' && !nonempty(cell.value)) check(file, '格子缺少值')
        if (![undefined, 'axis', 'current', 'kept', 'unused', 'blank', 'target'].includes(cell.state))
          check(file, '未知格子状态')
      }
    }
    if (kind === 'bars') {
      const n = rows[0].length
      if (
        rows.length !== 1 ||
        rows[0].some(
          (c) =>
            !/^\d+$/.test(c.value) ||
            Number(c.value) > 50 ||
            !Number.isInteger(c.water ?? 0) ||
            (c.water ?? 0) < 0 ||
            (c.water ?? 0) > 50,
        )
      )
        check(file, '柱高或水深非法')
      if (
        region &&
        (!Array.isArray(region) ||
          region.length !== 3 ||
          !region.every(Number.isFinite) ||
          region[0] < 0 ||
          region[0] >= region[1] ||
          region[1] > n ||
          region[2] <= 0 ||
          region[2] > Math.max(...rows[0].map((c) => Number(c.value))))
      )
        check(file, '矩形范围错误')
    }
    if (
      kind === 'graph' &&
      (!Array.isArray(edges) ||
        edges.some(
          (e) =>
            !Array.isArray(e) ||
            e.length !== 2 ||
            e.some((i) => !Number.isInteger(i) || i < 0 || i >= rows.flat().length),
        ))
    )
      check(file, '有向边端点越界')
    if (
      arrow &&
      (!Array.isArray(arrow) ||
        arrow.length !== 2 ||
        arrow.some((x) => !Number.isInteger(x) || x < 0 || x >= rows[0].length))
    )
      check(file, '箭头越界')
  }
}
for (const folder of ['posts', 'leetcode', 'swordoffer', 'thoughts', 'assets', 'visualizations']) {
  if (folder === 'assets' && !readdirSync('.').includes(folder)) continue
  for (const name of readdirSync(folder, { recursive: true })) {
    const file = folder + '/' + name
    const stat = lstatSync(file)
    if (stat.isSymbolicLink()) check(file, '不允许符号链接')
    if (stat.isDirectory()) continue
    if (folder === 'assets') {
      if (!/\.(?:png|jpe?g|webp|gif|avif)$/i.test(name)) check(file, '只接收公开图片')
      continue
    }
    const text = readFileSync(file, 'utf8')
    if (patterns.some((r) => r.test(text))) check(file, '请检查敏感信息')
    if (folder === 'visualizations') {
      validateDiagram(file, text)
      continue
    }
    if (file === 'thoughts/entries.json') {
      const ids = new Set()
      for (const entry of JSON.parse(text)) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.date) || !Array.isArray(entry.lines) || !entry.lines.length)
          check(file, '摘记格式错误')
        if (entry.id && ids.has(entry.id)) check(file, '重复锚点')
        ids.add(entry.id)
      }
      continue
    }
    if (!name.endsWith('.md')) check(file, '请使用 Markdown')
    const header = text.match(/^---\r?\n([\s\S]+?)\r?\n---\r?\n/)?.[1] || ''
    if (/^draft:(?!\s*false\s*$)/im.test(header)) check(file, '请勿提交草稿')
    const path = header.match(/^path: *(.+)$/m)?.[1].trim()
    if (!path?.startsWith(folder + '/') || /[?#\\]|(^|\/)\.\.?(\/|$)|\/\//.test(path) || path.endsWith('/'))
      check(file, '请填写稳定的相对 path')
    if ((folder === 'leetcode' || folder === 'swordoffer') && path !== 'leetcode/leetcodeformat')
      validateSolution(file, folder, header, text)
    if (urls.has(path)) check(file, '与 ' + urls.get(path) + ' 的路径重复')
    urls.set(path, file)
  }
}
for (const entry of JSON.parse(readFileSync('thoughts/entries.json', 'utf8'))) {
  if (entry.path && !urls.has('posts/' + entry.path)) check(entry.path, '摘记引用的文章不存在')
}
console.log('已检查 ' + urls.size + ' 个 Markdown 地址和摘记')

if (sources.size) check([...sources][0], '缺少题解引用')

if (diagrams.size) check([...diagrams][0], '图解文件不存在')

// Wait for every source, article and diagram to pass before changing any file.
for (const [file, text] of updates) writeFileSync(file, text)
console.log('已核对 ' + implementations + ' 段实现' + (sync ? '，更新 ' + updates.size + ' 篇题解' : ''))
