import assert from 'node:assert/strict'
import { test } from 'node:test'
import { prepareSolution, excerpt } from '../scripts/solutions.mjs'

const root = 'https://github.com/oxygenbytes/notes/blob/main/solutions/'
const markdown = [
  '---\ntitle: "旧题解"\n---',
  '## 题目',
  '保留原文、空白和表情 🧩。',
  '## 解题思路',
  '```text\n## 代码实现\n[假链接](' + root + 'x.cpp)\n```',
  '## 交互图解',
  '链接',
  '## 代码实现',
  '### 第一版',
  '[源文件](' + root + 'articles/a.cpp "保留标题")',
  '```cpp\nold1\n```',
  '### 第二版',
  '[第二版](' + root + 'articles/b.ts)',
  '~~~ts\nold2\n~~~',
  '历史源码　[原始文件](' + root + 'cpp/old.cpp)',
  '## 复杂度分析',
  '文字。  ',
  '',
].join('\n\n')
const read = (name) => (name.endsWith('.ts') ? 'const b = 3\n' : 'int a = 2;\n')

test('sync only code bodies, preserve prose, archival links, emoji and line endings', () => {
  for (const eol of ['\n', '\r\n']) {
    const input = markdown.replaceAll('\n', eol)
    const plan = prepareSolution('test', input, read)
    assert.deepEqual(plan.changed, ['articles/a.cpp', 'articles/b.ts'])
    assert.deepEqual(plan.references, ['articles/a.cpp', 'articles/b.ts', 'cpp/old.cpp'])
    assert.equal(plan.result, input.replace('old1', 'int a = 2;').replace('old2', 'const b = 3'))
    assert.deepEqual(prepareSolution('test', plan.result, read).changed, [])
  }
})

test('reject missing code, traversal, ambiguous fences and incorrect languages', () => {
  for (const bad of [
    markdown.replace('articles/a', '../a'),
    markdown.replace('~~~ts', '~~~cpp'),
    markdown.replace('old2\n~~~', 'old2'),
    markdown.replace('### 第一版', '第一版'),
  ]) {
    assert.throws(() => prepareSolution('test', bad, read))
  }
  assert.throws(() => prepareSolution('test', markdown, () => '  \n'))
  assert.throws(() => prepareSolution('test', markdown, () => 'x\n```\ny'))
})

test('legacy extracts stop at the submission marker and use the intended function', () => {
  const old =
    '// leetcode submit region begin\nfunc other() {}\nfunc findRepeatNumber(a []int) {}\n// leetcode submit region end\n// footer'
  assert.equal(excerpt('go/leetcode/offer-03.go', old), 'func findRepeatNumber(a []int) {}')
  assert.throws(() => excerpt('go/leetcode/offer-03.go', old.replace('findRepeatNumber', 'renamed')))
  assert.throws(() => excerpt('go/leetcode/offer-03.go', old.replace('region end', 'end')))
})
