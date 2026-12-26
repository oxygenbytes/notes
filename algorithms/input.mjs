import { check, bound, record } from './model.mjs'

// The two examples in notes describe the shape of each editable field.
export function encode(v) {
  if (!Array.isArray(v)) return String(v)
  return v
    .map((x) => (Array.isArray(x) ? encode(x) : x === null ? 'null' : String(x)))
    .join(Array.isArray(v[0]) ? ' / ' : ', ')
}
const nullable = new Set(['root', 'other', 'random'])
const jagged = new Set(['lists', 'triangle'])
function split(text) {
  return text
    .trim()
    .replace(/^\[(.*)\]$/, '$1')
    .trim()
    .split(/\s*[,，]\s*|\s+/)
}
function number(x, name) {
  check(/^-?\d+$/.test(x), name + ' 应填写整数。')
  const n = Number(x)
  bound(n, -2147483648, 2147483647, name)
  return n
}
export function parse(raw, config) {
  return raw.map((text, i) => {
    const name = config.fields[i],
      sample = config.variants[0][i]
    check(text.length <= 640, '输入过长，请缩短示例。')
    if (typeof sample === 'string') {
      check(text.length <= 40, '字符串最多 40 个字符。')
      check(!/[\uD800-\uDFFF]/.test(text), '请使用单个编码单元的字符。')
      return text
    }
    if (typeof sample === 'number') {
      if (name === 'x' && ['power', 'iterPower'].includes(config.algorithm)) {
        check(
          text.trim() && Number.isFinite(Number(text)) && Math.abs(Number(text)) <= 100,
          '底数应在 -100 到 100 之间。',
        )
        return Number(text)
      }
      return number(text.trim(), name)
    }
    const matrix = Array.isArray(sample[0]),
      word = typeof (matrix ? sample[0][0] : sample[0]) === 'string'
    const row = (v) => {
      if (name === 'shared' && ['', '[]'].includes(v.trim())) return []
      const a = split(v)
      bound(a.length, 1, matrix ? 12 : 20, '元素个数')
      return a.map((x) => {
        if (nullable.has(name) && /^(null|#|空)$/i.test(x)) return null
        if (word) {
          x = x.replace(/^"(.*)"$/, '$1')
          check(
            x.length > 0 && x.length <= (matrix ? 1 : 24),
            matrix ? '每格填一个字符。' : '每项应为 1～24 个字符。',
          )
          return x
        }
        return number(x, name)
      })
    }
    if (!matrix) return row(text)
    const rows = text
      .trim()
      .replace(/^\[\[(.*)\]\]$/, '$1')
      .split(/\]\s*[,，]\s*\[|[\/;；]/)
    bound(rows.length, 1, 12, '行数')
    const m = rows.map(row)
    if (!jagged.has(name))
      check(
        m.every((v) => v.length === m[0].length),
        '请检查每行的格数，换行用 / 分隔。',
      )
    return m
  })
}

export function run(algorithms, config, values) {
  const fn = algorithms[config.algorithm]
  check(Object.hasOwn(algorithms, config.algorithm), '没有找到对应算法。')
  const args = parse(values.map(encode), config)
  const trace = record(fn, args)
  check(trace.result !== undefined, '请检查输入。')
  return trace
}

export function inputHint(config) {
  const [example] = config.variants
  return config.fields.includes('ops')
    ? '操作用逗号隔开，参数用冒号连接。'
    : config.fields.includes('root')
      ? '按层序输入节点，用 null 表示空孩子。'
      : example.some((v) => Array.isArray(v) && Array.isArray(v[0]))
        ? '每行用逗号分隔，换行用 / 。也可以粘贴二维数组。'
        : example.some(Array.isArray)
          ? '用逗号分隔数组元素。'
          : ''
}

// Only offer editors for unchanged source rows with a unique input.
export function editableField(view, values) {
  if (
    view.name &&
    !['A', 'B', '原矩阵', '输入', '原链', '链表', '单词', 'nums2', '胃口', '饼干'].includes(view.name)
  )
    return -1
  const candidates = values.flatMap((value, index) => {
    const source = typeof value === 'string' ? [...value] : value
    return Array.isArray(source) && JSON.stringify(source) === JSON.stringify(view.data) ? [index] : []
  })
  if (candidates.length !== 1) return -1
  return candidates[0]
}
