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

function table([a, b], s, mode) {
  bound(a.length, 0, 10)
  bound(b.length, 0, 10)
  const d = grid(a.length + 1, b.length + 1),
    re = mode === 'regex'
  if (re) check(!/^\*|\*\*/.test(b), '星号前需要一个字符。')
  let best = 0
  d[0][0] = Number(re || mode === 'sub')
  for (let i = 1; i <= a.length; i++) d[i][0] = mode === 'edit' ? i : +(mode === 'sub')
  for (let j = 1; j <= b.length; j++) d[0][j] = mode === 'edit' ? j : +(re && b[j - 1] === '*' && !!d[0][j - 2])
  const view = (i, j, refs) =>
    M(
      [
        ['·', '∅', ...b],
        ...d.map((v, x) => [
          x ? a[x - 1] : '∅',
          ...v.map((value, y) => (x && y && (x > i || (x === i && y > j)) ? '·' : value)),
        ]),
      ],
      [i + 1, j + 1],
      refs.map(([x, y]) => [x + 1, y + 1]),
      '前缀长度 · dp',
    )
  s(
    re
      ? '空串只能匹配空模式或可整组跳过的模式。'
      : mode === 'edit'
        ? '与空串互转，需要逐个插入或删除。'
        : mode === 'sub'
          ? '不选任何字符，得到空目标的方式只有一种。'
          : '空前缀的匹配长度为零。',
    { m: a.length, n: b.length },
    view(0, 0, []),
  )
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      const x = a[i - 1],
        y = b[j - 1],
        eq = x === y,
        D = d[i - 1][j - 1],
        U = d[i - 1][j],
        L = d[i][j - 1]
      let note,
        refs = [[i - 1, j - 1]],
        v
      if (mode === 'edit') {
        if (!eq) refs.push([i - 1, j], [i, j - 1])
        v = eq ? D : 1 + Math.min(U, L, D)
        note = eq
          ? '末尾相同，直接取左上角。'
          : '删除、插入、替换三选一。1 + min(' + [U, L, D].join(', ') + ') = ' + v
      } else if (mode === 'sub') {
        v = U + (eq ? D : 0)
        refs = eq
          ? [
              [i - 1, j],
              [i - 1, j - 1],
            ]
          : [[i - 1, j]]
        note = eq ? '可以跳过或选用当前字符，方法数相加。' : '末尾不符，只能跳过源串当前字符。'
      } else if (re) {
        if (y === '*') {
          const match = b[j - 2] === '.' || x === b[j - 2]
          refs = [[i, j - 2]]
          if (match) refs.push([i - 1, j])
          v = +(!!d[i][j - 2] || (match && !!U))
          note = match ? '跳过整组，或消耗一个字符并保留星号。' : '前一字符不匹配，只能跳过整组。'
        } else {
          v = +((eq || y === '.') && !!D)
          note = eq || y === '.' ? '消耗两边各一位，查看左上角。' : '字符不同，当前前缀不能匹配。'
        }
      } else if (mode === 'chain') {
        v = eq ? D + 1 : 0
        best = Math.max(best, v)
        note = eq ? '接在连续匹配段的末尾。' : '连续段在这里中断，长度清零。'
      } else {
        v = eq ? D + 1 : Math.max(U, L)
        if (!eq)
          refs = [
            [i - 1, j],
            [i, j - 1],
          ]
        note = eq ? '字符相等，左上角加一。' : '跳过其中一个末尾，取上方与左边的较大值。'
      }
      d[i][j] = v
      s(
        note,
        { i, j, 比较: x + ' / ' + y, 'dp[i][j]': v, ...(mode === 'chain' ? { 最长: best } : {}) },
        view(i, j, refs),
      )
    }
  return mode === 'chain' ? best : re ? !!d.at(-1).at(-1) : d.at(-1).at(-1)
}
function path(a, s, mode) {
  const d = grid(a.length, a[0].length, '·'),
    count = mode === 'count'
  for (let i = 0; i < a.length; i++)
    for (let j = 0; j < a[i].length; j++) {
      const x = a[i][j],
        refs = [
          [i - 1, j],
          [i, j - 1],
        ].filter(([u, v]) => u >= 0 && v >= 0)
      const prev = refs.map(([u, v]) => d[u][v])
      if (count) bound(x, 0, 1)
      d[i][j] = count
        ? x
          ? 0
          : prev.length
            ? sum(prev)
            : 1
        : x + (prev.length ? (mode === 'min' ? Math.min : Math.max)(...prev) : 0)
      s(
        count && x
          ? '障碍挡住所有路径。'
          : !prev.length
            ? '起点没有前驱。'
            : count
              ? '上方和左方的走法相加。'
              : '取前一格的' + (mode === 'min' ? '最小' : '最大') + '累计值，加上 ' + x + '。',
        { i, j, 前驱: prev, 结果: d[i][j] },
        M(d, [i, j], refs, 'dp'),
        M(a, [i, j], [], '原矩阵'),
      )
    }
  return d.at(-1).at(-1)
}
function fib(n, s, base, mod = false) {
  bound(n, 0, mod ? 100 : 45)
  const d = [base, 1]
  for (let i = 2; i <= n; i++) {
    const x = d[i - 1] + d[i - 2]
    d[i] = mod ? x % 1000000007 : x
    s(
      x !== d[i] ? '两项之和对 1000000007 取模。' : '前两项相加，得到第 ' + i + ' 项。',
      { i, 前两项: [d[i - 2], d[i - 1]], 当前: d[i] },
      r(d, i, [i - 2, i - 1]),
    )
  }
  return d[n]
}
function decode(a, s, zero) {
  check(/^\d+$/.test(a))
  const d = [1]
  for (let i = 1; i <= a.length; i++) {
    const x = +a.slice(i - 2, i),
      one = a[i - 1] !== '0' || zero,
      two = i >= 2 && x >= 10 && x <= (zero ? 25 : 26)
    d[i] = (one ? d[i - 1] : 0) + (two ? d[i - 2] : 0)
    s(
      (one ? '末位可以单独使用。' : '0 不能单独使用。') + (two ? '也能合用末两位。' : '没有合法的双位组合。'),
      { i, 单独: one, 组合: two, 方法: d[i] },
      r(a, i - 1, two ? i - 2 : null),
      r(d, i, [i - 1, i - 2], 'dp'),
    )
  }
  return d.at(-1)
}
function knapsack(a, n, s, mode) {
  bound(n, 0, 80, '容量')
  const single = mode === 'once' || mode === 'sign',
    d = Array(n + 1).fill(0)
  d[0] = 1
  for (const x of a) {
    bound(x, single ? 0 : 1, 100000)
    const indexes = span(x, n)
    if (!indexes.length) {
      s('这一项比容量大，跳过。', { 容量: n, 当前: x }, r(d))
      continue
    }
    if (single) indexes.reverse()
    for (const j of indexes) {
      const old = d[j],
        p = d[j - x]
      d[j] = mode === 'once' ? +(!!old || !!p) : old + p
      s(
        (single ? '从大到小，每项只用一次。' : '从小到大，允许重复使用。') +
          (mode === 'once' ? '检查剩余容量是否能凑出。' : '把两种选法的计数相加。'),
        { 当前: x, 容量: j, 原值: old, 来源: p, 更新: d[j] },
        r(
          d.map((x) => (isFinite(x) ? x : '∞')),
          j,
          j - x,
          'dp',
        ),
      )
    }
  }
  return mode === 'once' ? !!d[n] : d[n]
}
function minCoins(a, n, s) {
  bound(n, 0, 80, '目标金额')
  positive(a)
  const d = Array(n + 1).fill(Infinity)
  d[0] = 0
  for (let j = 1; j <= n; j++) {
    for (const x of a) {
      if (x > j) continue
      const prev = d[j],
        remain = d[j - x]
      d[j] = Math.min(prev, remain + 1)
      s(
        d[j] < prev
          ? '最后用一枚 ' + x + '，剩余金额的最少枚数加一。'
          : isFinite(remain)
            ? '这种选法没有更省。'
            : '剩余金额还凑不出来。',
        { 金额: j, 面值: x, 剩余: j - x, 最少: isFinite(d[j]) ? d[j] : '∞' },
        r(
          d.map((v, k) => (k > j ? '·' : isFinite(v) ? v : '∞')),
          j,
          j - x,
          'dp',
        ),
      )
    }
  }
  if (!isFinite(d[n]))
    s(
      '枚举完所有面值，仍然无法凑出目标金额。',
      { 金额: n, 返回: -1 },
      r(
        d.map((v) => (isFinite(v) ? v : '∞')),
        n,
      ),
    )
  return isFinite(d[n]) ? d[n] : -1
}
function interval(a, s, mode) {
  bound(a.length, 1, 12)
  const n = a.length,
    d = grid(n, n, '·')
  let count = 0
  const order = []
  if (mode === 'seq') for (let i = n - 1; i >= 0; i--) for (let j = i; j < n; j++) order.push([i, j])
  else if (mode === 'count') for (let j = 0; j < n; j++) for (let i = 0; i <= j; i++) order.push([i, j])
  else for (let len = 1; len <= n; len++) for (let i = 0; i + len <= n; i++) order.push([i, i + len - 1])
  for (const [i, j] of order) {
    const len = j - i + 1,
      match = a[i] === a[j],
      refs = [
        [i + 1, j],
        [i, j - 1],
      ]
    let note
    if (len === 1) {
      d[i][j] = mode === 'game' ? a[i] : 1
      note = '单独一格，直接确定初值。'
      refs.length = 0
    } else if (mode === 'game') {
      const l = a[i] - d[i + 1][j],
        h = a[j] - d[i][j - 1]
      d[i][j] = Math.max(l, h)
      note = '扣掉对手的优势，取左可领先 ' + l + '，取右可领先 ' + h + '。'
    } else if (mode === 'count' || match) {
      refs.length = 0
      if (len > 2) refs.push([i + 1, j - 1])
      d[i][j] =
        mode === 'count' ? +(match && (len === 2 || !!d[i + 1][j - 1])) : 2 + (len === 2 ? 0 : d[i + 1][j - 1])
      note = match ? '两端相同，看中间的区间。' : '两端不同，整个区间不能回文。'
    } else {
      d[i][j] = Math.max(d[i + 1][j], d[i][j - 1])
      note = '分别舍弃左端或右端，取较长的子序列。'
    }
    if (mode === 'count') count += d[i][j]
    s(
      note,
      { i, j, 值: d[i][j], ...(mode === 'count' ? { 累计: count } : {}) },
      r(a, [i, j], span(i, j)),
      M(d, [i, j], refs, '区间 dp'),
    )
  }
  return mode === 'count' ? count : mode === 'game' ? d[0][n - 1] >= 0 : d[0][n - 1]
}
export const algorithms = {
  regex: (v, s) => table(v, s, 'regex'),
  edit: (v, s) => table(v, s, 'edit'),
  subseq: (v, s) => table(v, s, 'sub'),
  contiguous: (v, s) => table(v, s, 'chain'),
  lcs: (v, s) => table(v, s, 'lcs'),
  paths([m, n], s) {
    bound(m, 1, 9)
    bound(n, 1, 9)
    return path(grid(m, n), s, 'count')
  },
  blocked: ([a], s) => path(a, s, 'count'),
  cheapest: ([a], s) => path(a, s, 'min'),
  gift: ([a], s) => path(a, s, 'max'),
  offerStairs: ([n], s) => fib(n, s, 1, true),
  offerFib: ([n], s) => fib(n, s, 0, true),
  stairs: ([n], s) => fib(n, s, 1),
  fibonacci: ([n], s) => fib(n, s, 0),
  decode: ([a], s) => decode(a, s, false),
  translate: ([n], s) => decode(String(n), s, true),
  catalan([n], s) {
    bound(n, 0, 15)
    const d = [1]
    for (let i = 1; i <= n; i++) {
      d[i] = 0
      for (let j = 1; j <= i; j++) {
        const v = d[j - 1] * d[i - j]
        d[i] += v
        s(
          '选 ' + j + ' 作根，左右子树的选法相乘。',
          { 节点: i, 根: j, 新增: v, 累计: d[i] },
          r(d, i, [j - 1, i - j]),
        )
      }
    }
    return d[n]
  },
  pascal([n], s) {
    bound(n, 1, 12)
    const a = []
    for (let i = 0; i < n; i++) {
      a[i] = Array(i + 1).fill(1)
      for (let j = 0; j <= i; j++) {
        if (j && j < i) a[i][j] = a[i - 1][j - 1] + a[i - 1][j]
        s(
          j && j < i ? '上一行相邻两项相加。' : '三角形边缘恒为 1。',
          { i, j, 当前: a[i][j] },
          M(
            a,
            [i, j],
            [
              [i - 1, j - 1],
              [i - 1, j],
            ],
          ),
        )
      }
    }
    return a
  },
  triangle([a], s) {
    const d = a.map((row) => row.map(() => '·'))
    for (let i = 0; i < a.length; i++) {
      check(a[i].length === i + 1, '第 i 行要有 i 个数。')
      for (let j = 0; j <= i; j++) {
        const l = d[i - 1]?.[j - 1] ?? Infinity,
          h = d[i - 1]?.[j] ?? Infinity
        d[i][j] = a[i][j] + (i ? Math.min(l, h) : 0)
        s(
          i ? '从可到达的父节点里取较小的累计值。' : '从顶点出发。',
          { i, j, 权重: a[i][j], 累计: d[i][j] },
          M(
            d,
            [i, j],
            [
              [i - 1, j - 1],
              [i - 1, j],
            ],
          ),
        )
      }
    }
    return Math.min(...d.at(-1))
  },
  kadane([a], s) {
    let end = 0,
      best = -Infinity
    a.forEach((x, i) => {
      const y = end + x
      end = Math.max(x, y)
      best = Math.max(end, best)
      s(
        y < x ? '之前的和为负，从当前项重新开始。' : '把当前数接到前面的连续段上。',
        { 重新开始: x, 接上: y, 当前: end, 最优: best },
        r(a, i),
      )
    })
    return best
  },
  product([a], s) {
    let hi = 1,
      lo = 1,
      best = -Infinity
    a.forEach((x, i) => {
      const choices = [x, hi * x, lo * x]
      hi = Math.max(...choices)
      lo = Math.min(...choices)
      best = Math.max(best, hi)
      check(Number.isSafeInteger(hi) && Number.isSafeInteger(lo), '乘积太大，请缩小输入。')
      s(
        x < 0 ? '负数会交换大小关系，最小积也可能翻身。' : '比较单独起步和延续前面的乘积。',
        { 候选: choices, 最大: hi, 最小: lo, 最优: best },
        r(a, i),
      )
    })
    return best
  },
  stock([a], s) {
    let low = 0,
      best = 0
    a.forEach((x, i) => {
      if (x < a[low]) low = i
      best = Math.max(best, x - a[low])
      s(
        i === low ? '记下更低的买入价。' : '假设今天卖出，减去此前最低价。',
        { 今日: x, 最低: a[low], 利润: x - a[low], 最佳: best },
        r(a, i, low),
      )
    })
    return best
  },
  trading([a], s) {
    let cash = 0,
      hold = -Infinity
    a.forEach((x, i) => {
      const buy = cash - x,
        sell = hold + x
      hold = Math.max(hold, buy)
      cash = Math.max(cash, sell)
      s(
        '分别尝试买入与卖出，两个转移都用昨天的状态。',
        { 今日: x, 买入: buy, 卖出: sell, 持股: hold, 空仓: cash },
        r(a, i),
      )
    })
    return cash
  },
  rob([a], s) {
    const d = [0, 0]
    a.forEach((x, i) => {
      const take = d[i] + x,
        skip = d[i + 1]
      d.push(Math.max(take, skip))
      s(
        take > skip ? '选当前房间，只能接前两间的结果。' : '跳过当前房间不吃亏。',
        { 选: take, 不选: skip, 最优: d.at(-1) },
        r(a, i, i - 2),
        r(d.slice(2), i, [i - 1, i - 2], 'dp'),
      )
    })
    return d.at(-1)
  },
  splitMemo([a, words], s) {
    const memo = new Map()
    function go(i) {
      if (memo.has(i)) return memo.get(i)
      let ok = words.includes(a.slice(i))
      s(
        ok ? '剩下的整段就是一个单词。' : '整段不在字典，依次尝试切开。',
        { i, 剩余: a.slice(i), 缓存: memo.size },
        r(a, i, span(i, a.length - 1)),
      )
      for (let j = i + 1; j < a.length && !ok; j++) {
        const x = a.slice(i, j),
          hit = words.includes(x)
        s(
          hit ? '前缀命中，递归检查后缀。' : '字典里没有这个前缀。',
          { i, j, 前缀: x, 命中: hit },
          r(a, j, span(i, j - 1)),
          r(words, words.indexOf(x)),
        )
        if (hit) ok = go(j)
      }
      memo.set(i, ok)
      return ok
    }
    return !a.length || go(0)
  },
  splitDP([a, words], s) {
    const d = [true]
    for (let i = 1; i <= a.length; i++) {
      d[i] = false
      for (let j = 0; j < i; j++)
        if (d[j]) {
          const x = a.slice(j, i)
          d[i] = words.includes(x)
          s(
            '前 ' + j + ' 个字符能拆分，检查余下这段。',
            { i, j, 单词: x, 命中: d[i] },
            r(a, j, span(j, i - 1)),
            r(d.map(Number), i, j, 'dp'),
          )
          if (d[i]) break
        }
    }
    return d.at(-1)
  },
  squareBfs([n], s) {
    bound(n, 1, 60)
    const q = [0],
      d = [0]
    for (const x of q)
      for (let i = 1; x + i * i <= n; i++) {
        let y = x + i * i
        if (d[y] != null) continue
        d[y] = d[x] + 1
        q.push(y)
        s(
          '加上 ' + i + '²，第一次到达 ' + y + '，层数就是使用的个数。',
          { 起点: x, 和: y, 层数: d[y] },
          r(q, q.length - 1, q.indexOf(x), '发现顺序'),
        )
        if (y === n) return d[y]
      }
  },
  squares([n], s) {
    bound(n, 1, 55)
    return minCoins(
      span(1, Math.floor(Math.sqrt(n))).map((x) => x * x),
      n,
      s,
    )
  },
  coins: ([a, n], s) => minCoins(a, n, s),
  ways([a, n], s) {
    unique(a)
    return knapsack(a, n, s, 'ways')
  },
  partition([a], s) {
    positive(a)
    if (sum(a) % 2) {
      s('总和为奇数，无法平分。', { 总和: sum(a) }, r(a))
      return false
    }
    return knapsack(a, sum(a) / 2, s, 'once')
  },
  signs([a, t], s) {
    positive(a, 0)
    let x = sum(a) + t
    s('设正号对应的和为 P，则两倍 P 等于总和加上目标。', { 总和: sum(a), 目标: t, P: x / 2 }, r(a))
    return Math.abs(t) > sum(a) || x % 2 ? 0 : knapsack(a, x / 2, s, 'sign')
  },
  lis([a], s) {
    const d = a.map(() => 1)
    for (let i = 0; i < a.length; i++)
      for (let j = 0; j < i; j++) {
        if (a[j] < a[i]) d[i] = Math.max(d[i], d[j] + 1)
        s(
          a[j] < a[i] ? '可以接在前一项后面，比较长度。' : '前面的数不够小，不能接。',
          { i, j, 当前长度: d[i] },
          r(a, i, j),
          r(d, i, j, 'dp'),
        )
      }
    return Math.max(...d)
  },
  winner: ([a], s) => interval(a, s, 'game'),
  palSeq: ([a], s) => interval(a, s, 'seq'),
  palCount: ([a], s) => interval(a, s, 'count'),
  ugly([n], s) {
    bound(n, 1, 50)
    const a = [1],
      p = [0, 0, 0],
      f = [2, 3, 5]
    while (a.length < n) {
      const v = p.map((j, i) => a[j] * f[i]),
        x = Math.min(...v)
      a.push(x)
      s(
        '选最小候选，所有得到 ' + x + ' 的指针都要向前走。',
        { 指针: p, 候选: v, 新增: x },
        r(a, a.length - 1, p),
      )
      p.forEach((j, i) => {
        if (v[i] === x) p[i]++
      })
    }
    return a.at(-1)
  },
  dice([n], s) {
    bound(n, 1, 6)
    let d = [1]
    for (let i = 1; i <= n; i++) {
      const next = Array(6 * i + 1).fill(0)
      for (let j = i; j <= 6 * i; j++) {
        for (let k = 1; k <= 6; k++) next[j] += d[j - k] || 0
        s(
          '固定最后一颗的点数，累加前一轮所有能凑出余数的情况。',
          { 骰子: i, 点数: j, 种数: next[j], 总数: 6 ** i },
          r(d, null, span(j - 6, j - 1), '上一轮'),
          r(next, j, null, '当前轮'),
        )
      }
      d = next
    }
    return d.slice(n).map((x) => +(x / 6 ** n).toFixed(5))
  },
}
