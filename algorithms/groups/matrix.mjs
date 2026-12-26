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

const dirs = [
  [0, 1],
  [1, 0],
  [0, -1],
  [-1, 0],
]
function spiral(a, s, fill) {
  const m = a.length,
    n = a[0].length,
    seen = [],
    out = []
  let i = 0,
    j = 0,
    k = 0
  for (let num = 1; num <= m * n; num++) {
    if (fill) a[i][j] = num
    out.push(a[i][j])
    seen.push([i, j])
    const next = () => [i + dirs[k][0], j + dirs[k][1]]
    const [x, y] = next(),
      turn = a[x]?.[y] === undefined || seen.some(([u, v]) => u === x && v === y)
    if (turn) k = (k + 1) % 4
    s(
      num === m * n ? '所有格子都已经访问。' : turn ? '碰到边界或走过的格子，顺时针转弯。' : '保持方向继续。',
      { 行: i, 列: j, 当前: a[i][j], 方向: '右下左上'[k] },
      M(a, [i, j], seen),
      !fill && r(out, out.length - 1, null, '顺序'),
    )
    ;[i, j] = next()
  }
  return fill ? a : out
}
function find([a, t], s, south) {
  a.forEach((v) => ordered(v))
  a[0].forEach((_, j) => ordered(a.map((row) => row[j])))
  let i = south ? a.length - 1 : 0,
    j = south ? 0 : a[0].length - 1
  const removed = []
  while (a[i]?.[j] !== undefined) {
    const v = a[i][j],
      row = south ? v > t : v < t
    s(
      v === t
        ? '找到目标。'
        : (v > t ? '当前值太大。' : '当前值太小。') + '可以排除这一' + (row ? '行。' : '列。'),
      { i, j, 值: v, 目标: t },
      M(a, [i, j], removed, '绿色为已排除区域'),
    )
    if (v === t) return true
    if (row) {
      a[i].forEach((_, k) => removed.push([i, k]))
      i += south ? -1 : 1
    } else {
      a.forEach((_, k) => removed.push([k, j]))
      j += south ? 1 : -1
    }
  }
  return false
}
function hist(a, s, mat, row, best = 0) {
  const q = []
  positive(a, 0)
  for (let i = 0; i <= a.length; i++) {
    const x = a[i] ?? 0
    function show(note, vars, at, keep) {
      s(
        note,
        { ...vars, 最大面积: best },
        mat &&
          M(
            mat,
            [row, i],
            a.map((_, j) => [row, j]),
            '当前行',
          ),
        B(a, at, keep),
        r(q, q.length - 1, null, '下标栈'),
      )
    }
    while (q.length && a[q.at(-1)] > x) {
      const p = q.pop(),
        l = (q.at(-1) ?? -1) + 1,
        w = i - l
      best = Math.max(best, w * a[p])
      show(
        '弹出柱 ' + p + '，从 ' + l + ' 到 ' + (i - 1) + ' 都不低于它。',
        { 右界: i, 高度: a[p], 宽: w, 面积: w * a[p] },
        p,
        span(l, i - 1),
      )
    }
    if (i < a.length) {
      q.push(i)
      show('当前下标入栈，等第一根更矮的柱子。', { i, 高度: x }, i, q)
    }
  }
  return best
}
function connected(args, s, mode) {
  const robot = mode === 'robot',
    paint = mode === 'flood',
    border = mode === 'border'
  if (robot) {
    bound(args[0], 1, 12)
    bound(args[1], 1, 12)
    bound(args[2], 0, 100)
  }
  const a = robot ? grid(args[0], args[1]) : args[0],
    m = a.length,
    n = a[0].length
  const seen = grid(m, n, false),
    visited = []
  if (paint) {
    bound(args[1], 0, m - 1)
    bound(args[2], 0, n - 1)
  }
  const color = paint ? a[args[1]][args[2]] : border ? 'O' : 1
  if (!robot && !paint) check(a.flat().every((x) => (border ? ['X', 'O'].includes(x) : [0, 1].includes(x))))
  function digits(x) {
    return sum(String(x).split('').map(Number))
  }
  let count = 0,
    best = 0,
    area = 0
  function visit(i, j) {
    if (!a[i] || j < 0 || j >= n || seen[i][j] || (!robot && a[i][j] !== color)) return
    seen[i][j] = true
    const d = digits(i) + digits(j)
    if (robot && d > args[2]) {
      a[i][j] = '×'
      s('数位和超限，这一格不能进入。', { i, j, 数位和: d, 上限: args[2] }, M(a, [i, j], visited))
      return
    }
    area++
    best = Math.max(best, area)
    visited.push([i, j])
    if (paint) a[i][j] = args[3]
    if (robot) a[i][j] = '✓'
    s(
      paint
        ? '替换原色，继续检查四个方向。'
        : robot
          ? '由可达邻格进入，标记以免重复计数。'
          : border
            ? '沿边界连通的 O 都能保留。'
            : '标记这片陆地，只沿上下左右继续。',
      {
        i,
        j,
        ...(robot
          ? { 数位和: d, 可达: area }
          : border || paint
            ? { 已标记: area }
            : { 岛屿: count, 当前面积: area, 最大: best }),
      },
      M(a, [i, j], visited),
    )
    for (const [u, v] of dirs) visit(i + u, j + v)
  }
  if (robot) {
    visit(0, 0)
    return area
  }
  if (paint) {
    if (color === args[3]) s('原色等于新色，无需扩散。', { 原色: color }, M(a, [args[1], args[2]]))
    else visit(args[1], args[2])
    return a
  }
  for (let i = 0; i < m; i++)
    for (let j = 0; j < n; j++) {
      if (border) {
        if (!i || !j || i === m - 1 || j === n - 1) visit(i, j)
      } else if (!seen[i][j] && a[i][j] === 1) {
        count++
        area = 0
        visit(i, j)
      }
    }
  if (border) {
    let flipped = 0
    a.forEach((row, i) =>
      row.forEach((x, j) => {
        if (x === 'O' && !seen[i][j]) {
          a[i][j] = 'X'
          flipped++
          s('未连到边界，翻成 X。', { i, j, 翻转: flipped }, M(a, [i, j], visited))
        }
      }),
    )
    return a
  }
  return mode === 'area' ? best : count
}
function topo([n, e], s, order) {
  bound(n, 1, 12)
  const d = Array(n).fill(0),
    q = [],
    out = []
  const removed = new Set()
  const edges = e.map(([x, y, ...rest]) => {
    bound(x, 0, n - 1)
    bound(y, 0, n - 1)
    check(!rest.length)
    d[x]++
    return [y, x]
  })
  d.forEach((v, i) => {
    if (!v) q.push(i)
  })
  function show(note, i, j) {
    s(
      note,
      { 当前: i ?? '—', 队列: q, 已修: out },
      G(
        seq(n),
        edges.filter((edge) => !removed.has(edge)),
        i,
        out,
        '先修课 → 后续课',
      ),
      r(d, j ?? i, q, '入度'),
    )
  }
  show('先把所有入度为 0 的课放入队列。')
  while (q.length) {
    const i = q.shift()
    out.push(i)
    for (const edge of edges)
      if (edge[0] === i) {
        removed.add(edge)
        const j = edge[1]
        if (!--d[j]) q.push(j)
        show(d[j] ? '解除一项依赖，仍有其他先修课。' : '课程 ' + j + ' 的依赖已清空，加入队尾。', i, j)
      }
    show('课程 ' + i + ' 的出边已经全部处理。', i)
  }
  const ok = out.length === n
  show(ok ? '所有课程都能取出。' : '队列已空，仍有课程互相依赖。')
  return order ? (ok ? out : []) : ok
}
export const algorithms = {
  rotate([a], s) {
    const n = a.length
    check(a[0].length === n, '请输入方阵。')
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++) {
        const x = a[i][j]
        a[i][j] = a[j][i]
        a[j][i] = x
        s('先沿主对角线转置，每对只交换一次。', { i, j }, M(a, [i, j], [[j, i]]))
      }
    for (let i = 0; i < n; i++) {
      a[i].reverse()
      s(
        '再反转第 ' + (i + 1) + ' 行，把转置变成顺时针旋转。',
        { 行: i, 完成: i + 1 },
        M(
          a,
          [i, 0],
          seq(n).map((j) => [i, j]),
        ),
      )
    }
    return a
  },
  spiral: ([a], s) => spiral(a, s, false),
  fillSpiral([n], s) {
    bound(n, 1, 10)
    return spiral(grid(n, n, '·'), s, true)
  },
  north: (v, s) => find(v, s, false),
  south: (v, s) => find(v, s, true),
  word([a, w], s) {
    check(w.length > 0)
    const used = grid(a.length, a[0].length, false),
      path = []
    function go(i, j, k) {
      if (a[i]?.[j] !== w[k] || used[i][j]) return false
      path.push([i, j])
      used[i][j] = true
      const show = (msg) =>
        s(msg, { i, j, 匹配长度: path.length }, M(a, [i, j], path), r(w, k, span(0, path.length - 1), '单词'))
      show('字符相同，暂时占用这一格。')
      if (k + 1 === w.length || dirs.some(([u, v]) => go(i + u, j + v, k + 1))) return true
      path.pop()
      used[i][j] = false
      show('这条路走不通，撤销占用，尝试别的方向。')
      return false
    }
    return a.some((row, i) => row.some((_, j) => go(i, j, 0)))
  },
  histogram: ([a], s) => hist(a, s),
  rectangle([a], s) {
    let h = a[0].map(() => 0),
      best = 0
    a.forEach((row, i) => {
      h = row.map((v, j) => {
        bound(v, 0, 1)
        return v ? h[j] + 1 : 0
      })
      best = hist(h, s, a, i, best)
    })
    return best
  },
  surrounded: (v, s) => connected(v, s, 'border'),
  islands: (v, s) => connected(v, s, 'count'),
  area: (v, s) => connected(v, s, 'area'),
  flood: (v, s) => connected(v, s, 'flood'),
  robot: (v, s) => connected(v, s, 'robot'),
  finish: (v, s) => topo(v, s, false),
  order: (v, s) => topo(v, s, true),
  square([a], s) {
    const d = grid(a.length, a[0].length, 0)
    let best = 0
    a.forEach((row, i) =>
      row.forEach((x, j) => {
        bound(x, 0, 1)
        const refs = [
            [i - 1, j],
            [i, j - 1],
            [i - 1, j - 1],
          ],
          v = refs.map(([u, v]) => d[u]?.[v] ?? 0)
        d[i][j] = x ? 1 + Math.min(...v) : 0
        best = Math.max(best, d[i][j])
        s(
          x ? '受上、左、左上三格中最短的边限制。' : '原格为 0，不能作为正方形右下角。',
          { i, j, 三邻格: v, 边长: d[i][j], 最大面积: best * best },
          M(d, [i, j], refs, '边长'),
          M(a, [i, j], [], '输入'),
        )
      }),
    )
    return best * best
  },
  diagonal([a], s) {
    const out = []
    for (let k = 0; k < a.length + a[0].length - 1; k++) {
      const rows = span(Math.max(0, k - a[0].length + 1), Math.min(a.length - 1, k))
      if (k % 2 === 0) rows.reverse()
      for (const i of rows) {
        out.push(a[i][k - i])
        s(
          '行列下标和固定，沿' + (k % 2 ? '左下' : '右上') + '方向取值。',
          { 行: i, 列: k - i, 和: k },
          M(
            a,
            [i, k - i],
            rows.map((j) => [j, k - j]),
          ),
          r(out, out.length - 1),
        )
      }
    }
    return out
  },
}
