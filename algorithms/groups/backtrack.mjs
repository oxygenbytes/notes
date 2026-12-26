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

function picks([a, t], s, mode) {
  if (mode === 'choose') {
    bound(a, 1, 9)
    a = span(1, a)
    bound(t, 1, a.length)
  }
  const combo = mode === 'choose',
    sub = mode === 'subsets'
  if (mode !== 'once') unique(a)
  if (!sub && !combo) {
    positive(a)
    bound(t, 1, 30)
    a = sort(a)
  }
  bound(a.length, 1, 8)
  const out = [],
    path = [],
    ids = []
  function go(start, left) {
    const done = sub || left === 0
    if (done) {
      out.push([...path])
      s(
        '记录当前路径。',
        { 深度: path.length, 答案数: out.length },
        r(a, null, ids),
        r(path, null, null, '选中'),
      )
      if (!sub) return
    }
    for (let i = start; i < a.length; i++) {
      const v = a[i]
      if (i > start && a[i] === a[i - 1]) {
        s('同一层已经用过这个值，跳过这个分支。', { i, start }, r(a, i, ids))
        continue
      }
      if (combo ? a.length - i < left : !sub && v > left) {
        s(combo ? '剩下的数字不够填满。' : '当前值已经太大，后面的也不必试。', { i, 还需: left }, r(a, i, ids))
        break
      }
      const rest = sub ? 0 : left - (combo ? 1 : v)
      ids.push(i)
      path.push(v)
      s(
        '选入 ' + v + '，下一层从下标 ' + (mode === 'repeat' ? i : i + 1) + ' 开始。',
        { i, ...(sub ? { 深度: path.length } : { 还需: rest }) },
        r(a, i, ids),
        r(path, path.length - 1, null, '当前路径'),
      )
      go(mode === 'repeat' ? i : i + 1, rest)
      ids.pop()
      path.pop()
      s(
        '撤销 ' + v + '，回到上一层。',
        { i, 答案数: out.length },
        r(a, i, ids),
        r(path, null, null, '当前路径'),
      )
    }
  }
  go(0, t)
  return out
}
function perm([input], s, mode) {
  const a = mode === 'unique' ? sort(input) : [...input]
  bound(a.length, 1, mode === 'even' ? 10 : 5)
  if (mode === 'all') unique(a)
  if (mode === 'even') a.forEach((x) => bound(x, 0, 9))
  const ids = [],
    out = new Map()
  function go() {
    for (let i = 0; i < a.length; i++) {
      if (ids.includes(i)) continue
      if (mode === 'unique' && a[i] === a[i - 1] && !ids.includes(i - 1)) {
        s('相同数字的前一项还没用，同层跳过。', { i }, r(a, i, ids))
        continue
      }
      if (mode === 'even' && ((!ids.length && !a[i]) || (ids.length === 2 && a[i] % 2))) continue
      ids.push(i)
      const path = ids.map((j) => a[j]),
        done = ids.length === (mode === 'even' ? 3 : a.length),
        key = fmt(path),
        repeat = out.has(key)
      if (done) out.set(key, mode === 'even' ? Number(path.join('')) : mode === 'text' ? path.join('') : path)
      s(
        done
          ? repeat
            ? '相同结果已经记录，不重复计数。'
            : '路径填满，记录答案。'
          : '从还没使用的下标里选一个。',
        { 下标: i, 深度: ids.length, 结果数: out.size },
        r(a, i, ids),
        r(path, ids.length - 1, null, '当前排列'),
      )
      if (!done) go()
      ids.pop()
      if (!done)
        s('退出这一层，恢复下标 ' + i + '。', { 深度: ids.length }, r(a, i, ids), r(ids.map((j) => a[j])))
    }
  }
  go()
  return mode === 'even' ? out.size : [...out.values()]
}
export const algorithms = {
  repeatSum: (v, s) => picks(v, s, 'repeat'),
  onceSum: (v, s) => picks(v, s, 'once'),
  choose: (v, s) => picks(v, s, 'choose'),
  subsets: (v, s) => picks(v, s, 'subsets'),
  permutations: (v, s) => perm(v, s, 'all'),
  permUnique: (v, s) => perm(v, s, 'unique'),
  permText: (v, s) => perm(v, s, 'text'),
  evens: (v, s) => perm(v, s, 'even'),
  masks([a], s) {
    unique(a)
    bound(a.length, 1, 8)
    const out = []
    for (let mask = 0; mask < 2 ** a.length; mask++) {
      const ids = seq(a.length).filter((i) => mask & (1 << i))
      out.push(ids.map((i) => a[i]))
      s(
        '按早期写法枚举掩码。第 i 位为 1 就选入下标 i 的数。',
        { 掩码: mask, 二进制: mask.toString(2).padStart(a.length, '0'), 累计: out.length },
        r(a, null, ids),
        r(out.at(-1), null, null, '当前子集'),
      )
    }
    return out
  },
  keypad([a], s) {
    check(/^[2-9]{1,3}$/.test(a), '请填 1 到 3 个数字，范围是 2 到 9。')
    const keys = ['', '', 'abc', 'def', 'ghi', 'jkl', 'mno', 'pqrs', 'tuv', 'wxyz'],
      out = []
    function go(path) {
      const i = path.length,
        k = keys[a[i]]
      for (const x of k) {
        const v = path + x,
          done = v.length === a.length
        if (done) out.push(v)
        s(
          done ? '组合写满，保存后换下一个字母。' : '选择 ' + x + '，进入下一层。',
          { 按键: a[i], 选择: x, 组合: v, 已收集: out.length },
          r(a, i),
          r(k, k.indexOf(x), null, '候选'),
          r(v, i, null, '路径'),
        )
        if (!done) go(v)
      }
    }
    go('')
    return out
  },
  brackets([n], s) {
    bound(n, 1, 5)
    const out = []
    function go(a, l, h) {
      if (h === n) out.push(a)
      s(
        h === n
          ? '左右都已用完，得到一组。'
          : l === h
            ? '没有待配对的左括号，只能放左括号。'
            : l === n
              ? '左括号已用完，只能补右括号。'
              : '有未闭合的左括号，两种选择都能尝试。',
        { 左: l, 右: h, 待闭合: l - h, 记录: out.length },
        r(a, a.length - 1),
      )
      if (l < n) go(a + '(', l + 1, h)
      if (h < l) go(a + ')', l, h + 1)
    }
    go('', 0, 0)
    return out
  },
  queens([n], s) {
    bound(n, 1, 6)
    const cols = [],
      a = grid(n, n, '·'),
      out = []
    function go(i) {
      if (i === n) {
        out.push(a.map((row) => row.join('').replaceAll('·', '.')))
        s('所有皇后互不攻击，记录棋盘。', { 解数: out.length }, M(a))
        return
      }
      for (let j = 0; j < n; j++) {
        const k = cols.findIndex((x, y) => x === j || Math.abs(j - x) === i - y)
        if (k >= 0) {
          s(
            cols[k] === j ? '同列已有皇后。' : '对角线上已有皇后。',
            { 行: i, 列: j, 冲突行: k },
            M(a, [i, j], [[k, cols[k]]]),
          )
          continue
        }
        cols.push(j)
        a[i][j] = 'Q'
        s('列和两条对角线都空，放下皇后。', { 行: i, 列: j }, M(a, [i, j]))
        go(i + 1)
        cols.pop()
        a[i][j] = '·'
        s('撤回这一步，继续尝试右边的列。', { 行: i, 列: j, 解数: out.length }, M(a, [i, j]))
      }
    }
    go(0)
    return out
  },
  ipRestore([a], s) {
    check(/^\d{4,12}$/.test(a), '请输入 4 到 12 位数字。')
    const out = []
    function go(i, path) {
      const rem = 4 - path.length
      if (a.length - i < rem || a.length - i > 3 * rem) return
      if (!rem) {
        out.push(path.join('.'))
        s('四段正好用完全部数字。', { 个数: out.length }, r(path))
        return
      }
      for (let j = i + 1; j <= Math.min(a.length, i + 3); j++) {
        const v = a.slice(i, j),
          ok = Number(v) <= 255 && (v.length === 1 || v[0] !== '0')
        s(
          ok ? '这段合法，尝试切下一段。' : '前导零或数值过大，不再延长。',
          { 段: path.length + 1, 值: v, 合法: ok },
          r(a, span(i, j - 1), span(0, i - 1)),
          r(path),
        )
        if (!ok) break
        go(j, [...path, v])
      }
    }
    go(0, [])
    return out
  },
  trimParen([a], s) {
    bound(a.length, 1, 12)
    function valid(v) {
      let n = 0
      for (const x of v) {
        if (x === '(') n++
        if (x === ')' && --n < 0) return false
      }
      return n === 0
    }
    let q = [a],
      level = 0
    while (q.length) {
      const next = new Set(),
        ok = q.filter(valid)
      for (const v of q) {
        s(
          valid(v) ? '找到合法字符串，收集这一层的全部合法项。' : '检查括号余额，右括号不能先多出来。',
          { 删除: level, 本层: q.length, 合法: valid(v) },
          r(v, null, null, '候选'),
          r(ok, null, null, '本层命中'),
        )
        if (!ok.length)
          for (let i = 0; i < v.length; i++) if ('()'.includes(v[i])) next.add(v.slice(0, i) + v.slice(i + 1))
      }
      if (ok.length) return ok
      q = [...next]
      level++
    }
    return []
  },
}
