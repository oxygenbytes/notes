import {
  r,
  L,
  B,
  M,
  G,
  seq,
  span,
  swap,
  sort,
  grid,
  freq,
  check,
  bound,
  ordered,
  positive,
  unique,
  fmt,
  sum,
} from '../model.mjs'

const rev = (s) => [...s].reverse().join('')
function prefix(a, s) {
  check(a.length > 0)
  const p = [0]
  for (let i = 1, j = 0; i < a.length; i++) {
    while (j > 0 && a[i] !== a[j]) {
      const prev = j
      j = p[j - 1]
      s(
        '前后缀失配，沿已有的前缀表继续缩短。',
        { i, 原长度: prev, 回退: j },
        r(a, i, span(0, j - 1)),
        r(p, prev - 1, null, '前缀表'),
      )
    }
    if (a[i] === a[j]) j++
    p.push(j)
    s('记录当前前缀的最长相等真前后缀长度。', { i, 长度: j }, r(a, i, span(0, j - 1)), r(p, i, null, '前缀表'))
  }
  return p
}
function concat(a, s, min) {
  positive(a, 0)
  a = a.map(String)
  for (let i = 1; i < a.length; i++)
    for (let j = i; j > 0; j--) {
      const x = a[j - 1] + a[j],
        y = a[j] + a[j - 1],
        move = min ? x > y : y > x
      if (move) swap(a, j, j - 1)
      s(
        move ? '调换位置能得到更' + (min ? '小' : '大') + '的拼接。' : '当前相邻顺序合适。',
        { 原排列: x, 换位: y, 交换: move },
        r(a, [j - 1, j]),
      )
      if (!move) break
    }
  return !min && a[0] === '0' ? '0' : a.join('')
}
function words(a, s, mode) {
  const list = a.trim().split(/ +/).filter(Boolean)
  if (mode === 'all') {
    const v = rev(list.join(' '))
    s('先压缩空格并反转整串。', { 整串: v }, r(v))
    list.splice(0, list.length, ...v.split(' '))
  }
  if (mode === 'word') {
    for (let i = 0, j = list.length - 1; i < j; i++, j--) {
      swap(list, i, j)
      s('对调首尾单词，词内字符顺序不变。', { i, j }, r(list, [i, j]))
    }
  } else
    for (const [i, x] of list.entries()) {
      list[i] = rev(x)
      s('反转当前单词。', { 原词: x, 反转: list[i] }, r(list, i))
    }
  if (mode === 'each') {
    const v = rev(list.join(' '))
    s('再反转整串，单词内部顺序恢复。', { 整串: v }, r(v))
    return v
  }
  return list.join(' ')
}
function decimal([a, b], s, mul) {
  check(/^\d+$/.test(a) && /^\d+$/.test(b), '请填写两个非负整数字符串。')
  if (!mul) {
    let i = a.length - 1,
      j = b.length - 1,
      carry = 0,
      out = ''
    while (i >= 0 || j >= 0 || carry) {
      const x = Number(a[i] ?? 0),
        y = Number(b[j] ?? 0),
        v = x + y + carry
      out = String(v % 10) + out
      carry = Math.floor(v / 10)
      s(
        '从个位向左加，写入个位，保留进位。',
        { i, j, 合计: v, 写入: v % 10, 进位: carry },
        r(a, i),
        r(b, j),
        r(out, 0, null, '和'),
      )
      i--
      j--
    }
    return out.replace(/^0+(?=\d)/, '')
  }
  if (a === '0' || b === '0') {
    s('一个因子为零，直接返回。', { 结果: 0 }, r(a), r(b))
    return '0'
  }
  const d = Array(a.length + b.length).fill(0)
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--) {
      const k = i + j + 1,
        v = d[k] + a[i] * b[j]
      d[k] = v % 10
      d[k - 1] += Math.floor(v / 10)
      s(
        '将积和原位相加，下标 ' + k + ' 写个位，向下标 ' + (k - 1) + ' 进位。',
        { i, j, 合计: v, 进位: Math.floor(v / 10) },
        r(a, i),
        r(b, j),
        r(d, k, k - 1, '累加'),
      )
    }
  return d.join('').replace(/^0+(?=\d)/, '')
}
export const algorithms = {
  palindrome([a], s) {
    let best = ''
    for (let parity = 0; parity < 2; parity++)
      for (let c = parity; c < 2 * a.length - 1; c += 2) {
        let l = c >> 1,
          h = l + (c % 2)
        while (l >= 0 && h < a.length) {
          const ok = a[l] === a[h]
          if (ok && h - l + 1 > best.length) best = a.slice(l, h + 1)
          s(
            ok ? '两端相同，再向外扩一格。' : '两端不同，结束这个中心。',
            { 中心: c / 2, l, h, 最长: best },
            r(a, [l, h], span(l + 1, h - 1)),
          )
          if (!ok) break
          l--
          h++
        }
      }
    return best
  },
  atoi([a], s) {
    let sign = 1,
      i = 0,
      x = 0
    while (a[i] === ' ') i++
    if (['-', '+'].includes(a[i])) sign = a[i++] === '-' ? -1 : 1
    s('跳过开头的空格和可选符号。', { 起点: i, 符号: sign }, r(a, i))
    for (; i < a.length; i++) {
      if (!/\d/.test(a[i])) {
        s('第一个非数字让读取停止。', { i, 数值: x * sign }, r(a, i))
        break
      }
      const y = x * 10 + Number(a[i]),
        max = sign === 1 ? 2147483647 : 2147483648
      s(
        y > max ? '超过 32 位范围，返回对应边界。' : '已有数字乘以 10，再加当前数字。',
        { i, 原值: x, 候选: y, 上限: max },
        r(a, i, span(0, i - 1)),
      )
      if (y > max) return sign * max
      x = y
    }
    return sign * x
  },
  common([a], s) {
    let p = a[0]
    for (const [i, w] of a.entries()) {
      while (!w.startsWith(p)) {
        p = p.slice(0, -1)
        s('这个单词不以候选前缀开头，删去候选的最后一位。', { i, 候选: p }, r(a, i), r(p))
      }
      if (!p) break
    }
    return p
  },
  valid([a], s) {
    const q = [],
      map = { ')': '(', ']': '[', '}': '{' }
    check(/^[()[\]{}]*$/.test(a))
    for (const [i, x] of [...a].entries()) {
      const top = q.at(-1),
        ok = !map[x] || map[x] === top
      if (!map[x]) q.push(x)
      else if (ok) q.pop()
      s(
        !ok ? '右括号与栈顶不符。' : map[x] ? '成功配对，弹出栈顶。' : '左括号入栈。',
        { 当前: x, 原栈顶: top ?? '空', 栈深: q.length },
        r(a, i),
        r(q, q.length - 1, null, '栈'),
      )
      if (!ok) return false
    }
    return !q.length
  },
  kmp([a, b], s) {
    const p = prefix(b, s)
    let j = 0
    for (let i = 0; i < a.length; i++) {
      while (j && a[i] !== b[j]) {
        const old = j
        j = p[j - 1]
        s(
          '文本停在原位，复用已经匹配的前后缀。',
          { i, 原位置: old, j },
          r(a, i, span(i - j, i - 1)),
          r(b, j),
          r(p, old - 1, null, '前缀表'),
        )
      }
      const ok = a[i] === b[j]
      s(
        ok ? '相同，两个指针都向前。' : '开头就不同，只移动文本指针。',
        { i, j, 已匹配: j + Number(ok) },
        r(a, i, span(i - j, i - 1)),
        r(b, j, span(0, j - 1)),
      )
      if (ok && ++j === b.length) return i - j + 1
    }
    return -1
  },
  repeated([a], s) {
    const p = prefix(a, s),
      n = a.length - p.at(-1)
    s(
      '候选周期等于总长减去最长真前后缀，检查能否整除。',
      { 长度: a.length, 周期: n, 余数: a.length % n },
      r(a, null, span(0, n - 1)),
    )
    return n < a.length && a.length % n === 0
  },
  longestValid([a], s) {
    check(/^[()]*$/.test(a))
    const st = [-1]
    let best = 0
    for (const [i, c] of [...a].entries()) {
      if (c === '(') st.push(i)
      else st.pop()
      const empty = !st.length
      if (empty) st.push(i)
      const n = i - st.at(-1)
      best = Math.max(best, n)
      s(
        empty
          ? '没有可配对的左括号，重设边界。'
          : c === '('
            ? '左括号下标入栈。'
            : '配对后，用当前下标减去栈顶。',
        { i, 长度: n, 最长: best },
        r(a, i, span(i - n + 1, i)),
        r(st, st.length - 1, null, '下标栈'),
      )
    }
    return best
  },
  describe([n], s) {
    bound(n, 1, 10)
    let a = '1'
    for (let k = 2; k <= n; k++) {
      let out = ''
      for (let i = 0, j; i < a.length; i = j) {
        j = i + 1
        while (a[j] === a[i]) j++
        out += j - i + a[i]
        s(
          '把这一组读作 ' + (j - i) + ' 个 ' + a[i] + '。',
          { 项: k, 连续: j - i },
          r(a, span(i, j - 1)),
          r(out, null, null, '新串'),
        )
      }
      a = out
    }
    return a
  },
  multiply: (v, s) => decimal(v, s, true),
  addText: (v, s) => decimal(v, s, false),
  group([a], s) {
    const m = new Map()
    a.forEach((x, i) => {
      const k = [...x].sort().join('')
      if (!m.has(k)) m.set(k, [])
      m.get(k).push(x)
      s(
        '排序只用来生成键，分组中保留原词。',
        { 原词: x, 键: k, 组数: m.size },
        r(a, i),
        r([...m.values()].map(fmt), null, null, '分组'),
      )
    })
    return [...m.values()]
  },
  validPal([a], s) {
    let l = 0,
      h = a.length - 1
    const valid = (x) => /[a-z0-9]/i.test(x)
    while (l < h) {
      const skip = !valid(a[l]) || !valid(a[h]),
        ok = a[l].toLowerCase() === a[h].toLowerCase()
      s(
        skip ? '跳过非字母数字字符。' : ok ? '忽略大小写后相同，向中间靠拢。' : '两端不同，提前结束。',
        { l, h },
        r(a, [l, h]),
      )
      if (!valid(a[l])) l++
      else if (!valid(a[h])) h--
      else if (!ok) return false
      else {
        l++
        h--
      }
    }
    return true
  },
  wordsFirst: ([a], s) => words(a, s, 'each'),
  allFirst: ([a], s) => words(a, s, 'all'),
  wordsOnly: ([a], s) => words(a, s, 'word'),
  version([a, b], s) {
    check([a, b].every((x) => /^\d+(\.\d+)*$/.test(x)))
    const A = a.split('.'),
      C = b.split('.')
    for (let i = 0; i < Math.max(A.length, C.length); i++) {
      const x = BigInt(A[i] || 0),
        y = BigInt(C[i] || 0)
      s(
        x === y ? '本段相等，继续比较。' : '第一个不同的段决定大小。',
        { i, 左: String(x), 右: String(y) },
        r(A, i),
        r(C, i),
      )
      if (x !== y) return x > y ? 1 : -1
    }
    return 0
  },
  largest: ([a], s) => concat(a, s, false),
  smallest: ([a], s) => concat(a, s, true),
  dna([a], s) {
    check(/^[ACGT]+$/.test(a))
    const cnt = new Map(),
      out = []
    for (let i = 0; i + 10 <= a.length; i++) {
      const v = a.slice(i, i + 10),
        n = (cnt.get(v) || 0) + 1
      cnt.set(v, n)
      if (n === 2) out.push(v)
      s(
        n === 2 ? '出现第二次，记录这个片段。' : '只在第二次出现时加入结果。',
        { i, 片段: v, 次数: n },
        r(a, i, span(i, i + 9)),
      )
    }
    return out
  },
  calculator([str], s) {
    const a = str.replaceAll(' ', '')
    check(/^\d+([+\-*/]\d+)*$/.test(a), '用非负整数和 + - * / 组成表达式。')
    const st = []
    for (const m of a.matchAll(/([+\-*/]?)(\d+)/g)) {
      const op = m[1] || '+',
        x = +m[2]
      check(!(op === '/' && !x), '除数不能是 0。')
      const v = op === '*' ? st.pop() * x : op === '/' ? Math.trunc(st.pop() / x) : op === '-' ? -x : x
      check(Number.isSafeInteger(v) && Number.isSafeInteger(sum(st) + v), '数值过大。')
      st.push(v)
      s(
        '*/'.includes(op) ? '先和栈顶计算，替换最后一项。' : '把符号和数字一起入栈。',
        { 运算: op, 数字: x, 小计: sum(st) },
        r(a, span(m.index, m.index + m[0].length - 1)),
        r(st, st.length - 1, null, '栈'),
      )
    }
    return sum(st)
  },
  reverseText([a], s) {
    a = [...a]
    for (let i = 0, j = a.length - 1; i < j; i++, j--) {
      swap(a, i, j)
      s('交换两端，然后同时向中间移动。', { i, j }, r(a, [i, j]))
    }
    return a.join('')
  },
  isSub([a, b], s) {
    let j = 0
    for (let i = 0; i < b.length && j < a.length; i++) {
      const ok = b[i] === a[j]
      s(
        ok ? '按顺序匹配到一个字符。' : '跳过长串当前字符。',
        { i, j, 匹配: ok },
        r(b, i),
        r(a, j, span(0, j - 1)),
      )
      if (ok) j++
    }
    return j === a.length
  },
  expand([a], s) {
    const stack = []
    let x = '',
      n = ''
    for (const [i, c] of [...a].entries()) {
      if (/\d/.test(c)) n += c
      else if (c === '[') {
        bound(+n, 1, 30, '重复次数')
        stack.push([x, +n])
        n = ''
        x = ''
      } else if (c === ']') {
        check(stack.length && !n)
        const [pre, k] = stack.pop()
        check(pre.length + x.length * k <= 120, '展开后请控制在 120 个字符以内。')
        x = pre + x.repeat(k)
      } else {
        check(!n && /[a-z]/i.test(c))
        x += c
      }
      s(
        c === '['
          ? '保存当前前缀和次数，进入内层。'
          : c === ']'
            ? '取出上一层，重复当前片段并接回。'
            : '累积字符或重复次数。',
        { 当前: c, 次数: n || '—', 片段: x },
        r(a, i),
        r(stack.map(fmt), stack.length - 1, null, '栈'),
      )
    }
    check(!stack.length && !n)
    return x
  },
  minimize([a, k], s) {
    check(/^\d+$/.test(a))
    bound(k, 0, a.length)
    const q = []
    for (const [i, c] of [...a].entries()) {
      while (k && q.at(-1) > c) {
        const x = q.pop()
        k--
        s('当前位更小，优先删除左边的大数。', { 删除: x, 剩余: k }, r(a, i), r(q))
      }
      q.push(c)
      s('保留当前位。', { i, 剩余: k }, r(a, i), r(q, q.length - 1, null, '栈'))
    }
    if (k) {
      q.splice(-k)
      s('数位已经递增，余下次数从末尾扣。', { 移除: k }, r(q))
    }
    return q.join('').replace(/^0+/, '') || '0'
  },
  ip([a], s) {
    const v4 = a.includes('.'),
      sep = v4 ? '.' : ':',
      parts = a.split(sep)
    for (const [i, x] of parts.entries()) {
      const ok = v4 ? /^(0|[1-9]\d{0,2})$/.test(x) && +x < 256 : /^[\da-fA-F]{1,4}$/.test(x)
      s(
        v4 ? 'IPv4 每段在 0 到 255 之间，不能有多余前导零。' : 'IPv6 每段需要一至四位十六进制数字。',
        { 当前段: i + 1, 合法: ok, 段数: parts.length },
        r(parts, i),
      )
      if (!ok) return 'Neither'
    }
    return v4 && parts.length === 4 ? 'IPv4' : !v4 && parts.length === 8 ? 'IPv6' : 'Neither'
  },
  prefixWords([a, b], s) {
    let x = ''
    for (const [i, w] of b.entries()) {
      x += w
      s(
        '按顺序接入完整单词，长度达到目标时比较整串。',
        { 已拼: x, 长度: x.length, 目标: a.length },
        r(b, i),
        r(a, null, span(0, x.length - 1)),
      )
      if (x.length >= a.length) return a === x
    }
    return false
  },
  space([a], s) {
    let out = ''
    for (const [i, c] of [...a].entries()) {
      out += c === ' ' ? '%20' : c
      s(c === ' ' ? '把空格展开为三个字符。' : '照原样追加。', { i, 长度: out.length }, r(a, i), r(out))
    }
    return out
  },
  numeric([a], s) {
    a = a.trim()
    let dot = false,
      exp = false,
      digit = false
    for (const [i, c] of [...a].entries()) {
      let ok = true
      if (/\d/.test(c)) digit = true
      else if ('+-'.includes(c)) ok = !i || 'Ee'.includes(a[i - 1])
      else if ('Ee'.includes(c) && !exp && digit) {
        exp = true
        digit = false
      } else if (c === '.' && !exp && !dot) dot = true
      else ok = false
      s(
        !ok
          ? '这个字符不允许出现在当前位置。'
          : exp && !digit
            ? '指数部分必须再读到数字。'
            : '更新数字、小数点和指数的状态。',
        { 小数点: dot, 指数: exp, 有效数字: digit },
        r(a, i),
      )
      if (!ok) return false
    }
    return digit
  },
  firstChar([a], s) {
    const f = freq(a)
    for (const [i, c] of [...a].entries()) {
      s('按原串顺序检查总次数。', { 字符: c, 次数: f.get(c) }, r(a, i), r([...f].map(([v, n]) => v + '×' + n)))
      if (f.get(c) === 1) return c
    }
    return ' '
  },
  rotateText([a, n], s) {
    bound(n, 0, a.length)
    const b = a + a
    s('将原串拼接两遍。', { 长度: a.length }, r(b))
    s('从偏移量开始截取原长度。', { 开始: n, 结束: n + a.length - 1 }, r(b, n, span(n, n + a.length - 1)))
    return b.slice(n, n + a.length)
  },
}
