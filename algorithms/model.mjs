export function check(ok, hint = '输入不满足本题条件，请参考示例。') {
  if (!ok) throw new Error(hint)
}
export function bound(x, low, high, name = '数值') {
  check(Number.isInteger(x) && x >= low && x <= high, name + ' 应在 ' + low + ' 到 ' + high + ' 之间。')
}
export function ordered(a, strict = false) {
  check(
    a.every((x, i) => !i || x > a[i - 1] || (!strict && x === a[i - 1])),
    strict ? '请按严格递增顺序输入。' : '请按非递减顺序输入。',
  )
}
export const seq = (n) => Array.from({ length: n }, (_, i) => i)
export const span = (a, b) => seq(b - a + 1).map((i) => i + a)
export const sum = (a) => a.reduce((p, x) => p + x, 0)
export const sort = (a) => [...a].sort((x, y) => x - y)
export function swap(a, i, j) {
  ;[a[i], a[j]] = [a[j], a[i]]
}
export const grid = (m, n, v = 0) => seq(m).map(() => Array(n).fill(v))
export const freq = (a) => {
  const m = new Map()
  for (const x of a) m.set(x, (m.get(x) || 0) + 1)
  return m
}
export function positive(a, min = 1) {
  check(
    a.every((x) => x >= min),
    '每一项都要大于等于 ' + min + '。',
  )
}
export const unique = (a) => check(new Set(a).size === a.length, '此题的元素不能重复。')
export const one = (v) => (v == null ? [] : Array.isArray(v) ? v : [v])
export function r(data, at, keep, name = '', kind = 'strip') {
  return { kind, name, data: [...data], at: one(at), keep: one(keep) }
}
export const L = (a, i, k, name = '链表', loop = -1) => ({ ...r(a, i, k, name, 'list'), loop })
export const B = (a, i, k, water = []) => ({ ...r(a, i, k, '', 'bars'), water })
export const M = (data, at = [], keep = [], name = '') => ({ kind: 'grid', name, data, at, keep })
export const G = (data, edges, i, k, name = '') => ({ ...r(data, i, k, name, 'graph'), edges })
export function fmt(v) {
  if (typeof v === 'boolean') return String(v)
  if (Array.isArray(v))
    return (
      '[' +
      v.map((x) => (Array.isArray(x) ? fmt(x) : x === null ? 'null' : x === '' ? '""' : x)).join(', ') +
      ']'
    )
  return String(v ?? '∅') || '""'
}
export function record(fn, args) {
  const frames = []
  function step(note, vars, ...views) {
    check(frames.length < 1200, '步骤超过 1200，请缩短输入。')
    frames.push(structuredClone({ note, vars, views: views.filter(Boolean) }))
  }
  const result = fn(structuredClone(args), step)
  if (!frames.length) step('输入已经满足终止条件。', { 结果: fmt(result) }, r(args.map(fmt)))
  return { frames, result }
}

export function heap(compare) {
  const a = []
  function push(x) {
    a.push(x)
    let i = a.length - 1
    while (i && compare(a[i], a[(i - 1) >> 1])) {
      swap(a, i, (i - 1) >> 1)
      i = (i - 1) >> 1
    }
  }
  function pop() {
    const top = a[0],
      last = a.pop()
    if (a.length) {
      a[0] = last
      let i = 0
      while (i * 2 + 1 < a.length) {
        let j = i * 2 + 1
        if (j + 1 < a.length && compare(a[j + 1], a[j])) j++
        if (!compare(a[j], a[i])) break
        swap(a, i, j)
        i = j
      }
    }
    return top
  }
  return { a, pop, push }
}
