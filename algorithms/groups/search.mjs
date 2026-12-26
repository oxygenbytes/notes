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

function rotation(a, s, dup = false) {
  check(a.filter((x, i) => x > a[(i + 1) % a.length]).length <= 1, '请填写升序数组的旋转。')
  if (!dup) unique(a)
  let l = 0,
    h = a.length - 1
  while (l < h) {
    const m = (l + h) >> 1,
      d = a[m] - a[h]
    s(
      d > 0
        ? '中点在较高的一段，最小值在它右边。'
        : d === 0
          ? '右端有相等的替代项，只排除最后一项。'
          : '中点也可能最小，保留中点。',
      { l, h, mid: m, 中点: a[m], 右端: a[h] },
      r(a, m, span(l, h)),
    )
    if (d > 0) l = m + 1
    else if (d === 0) h--
    else h = m
  }
  s('两端相遇，最小值的位置已经确定。', { 下标: l, 最小值: a[l] }, r(a, l))
  return l
}
function search(a, t, s, l = 0, h = a.length - 1) {
  while (l < h) {
    const m = (l + h) >> 1,
      right = a[m] < t
    s(
      right ? '中点比目标小，排除中点和左半段。' : '保留中点，继续向左缩小范围。',
      { l, h, mid: m, 值: a[m], target: t },
      r(a, m, span(l, h)),
    )
    if (right) l = m + 1
    else h = m
  }
  const ok = l <= h && a[l] === t
  s(ok ? '最后的候选值与目标一致。' : '没有命中目标。', { l, h, 命中: ok }, r(a, l))
  return ok ? l : -1
}
function edges([a, t], s) {
  ordered(a)
  function side(right) {
    let l = 0,
      h = a.length - 1
    while (l < h) {
      let m = (l + h + Number(right)) >> 1
      const go = right ? a[m] <= t : a[m] < t
      s(
        (right ? '找右端，向上取整。' : '找左端，向下取整。') + (go ? '提高下界。' : '降低上界。'),
        { l, h, mid: m, 值: a[m], target: t },
        r(a, m, span(l, h)),
      )
      if (go) l = m + Number(!right)
      else h = m - Number(right)
    }
    return l
  }
  const j = side(true),
    i = a[j] === t ? side(false) : -1
  s(
    i < 0 ? '候选值不等于目标。' : '两端都包含，长度要加一。',
    { 左端: i, 右端: i < 0 ? -1 : j },
    r(a, j, i < 0 ? [] : span(i, j)),
  )
  return i < 0 ? [-1, -1] : [i, j]
}
function first(a, s, test) {
  let l = 0,
    h = a.length
  while (l < h) {
    const m = (l + h) >> 1,
      ok = test(a[m], m)
    s(
      ok ? '条件成立，保留中点并继续向左找。' : '还没达到条件，左端越过中点。',
      { l, 右开端: h, mid: m, 值: a[m], 满足: ok },
      r(a, m, span(l, h - 1)),
    )
    if (ok) h = m
    else l = m + 1
  }
  return l
}
function windowMatch([a, b], s, fixed) {
  check(b.length > 0, '模式串不能为空。')
  const need = freq(b),
    out = []
  let l = 0,
    best = null,
    missing = b.length
  function move(c, delta) {
    if (!need.has(c)) return
    const n = need.get(c)
    if (delta < 0 ? n > 0 : n >= 0) missing += delta
    need.set(c, n + delta)
  }
  for (let i = 0; i < a.length; i++) {
    move(a[i], -1)
    if (fixed && i - l >= b.length) move(a[l++], 1)
    function show(msg) {
      s(
        msg,
        { left: l, right: i, 还缺: missing, ...(fixed ? { 起点: out } : { 最短: best ?? '尚无' }) },
        r(a, i, span(l, i)),
        r(
          [...need].map(([x, n]) => x + '×' + Math.max(0, n)),
          null,
          null,
          '仍需',
        ),
      )
    }
    if (fixed && !missing) out.push(l)
    show(
      missing
        ? '继续向右补足缺少的字符。'
        : fixed
          ? '长度和频次都匹配，记下左端。'
          : '频次已经够了，尝试收紧左端。',
    )
    while (!fixed && !missing) {
      if (best === null || i - l + 1 < best.length) best = a.slice(l, i + 1)
      move(a[l++], 1)
      show(missing ? '移除了必要字符，停止收缩。' : '这个字符多余，还能继续缩短。')
    }
  }
  return fixed ? out : (best ?? '')
}
export const algorithms = {
  median([a, b], s) {
    ordered(a)
    ordered(b)
    if (a.length > b.length) [a, b] = [b, a]
    let l = 0,
      h = a.length
    const n = (a.length + b.length + 1) >> 1
    while (l < h) {
      const i = (l + h) >> 1,
        j = n - i,
        ok = a[i] >= b[j - 1]
      s(
        ok ? '短数组的右半首项足够大，保留切口并往左试。' : '短数组取少了，切口向右。',
        { l, h, i, j },
        r(a, i, span(0, i - 1)),
        r(b, j - 1, span(0, j - 1)),
      )
      if (ok) h = i
      else l = i + 1
    }
    const i = l,
      j = n - i,
      x = Math.max(a[i - 1] ?? -Infinity, b[j - 1] ?? -Infinity),
      y = Math.min(a[i] ?? Infinity, b[j] ?? Infinity),
      odd = (a.length + b.length) % 2
    s(
      odd ? '总长度为奇数，取左半段最大值。' : '总长度为偶数，取切口两侧的平均值。',
      { i, j, 左侧最大: x, ...(odd ? {} : { 右侧最小: y }) },
      r(a, i, span(0, i - 1)),
      r(b, j, span(0, j - 1)),
    )
    return odd ? x : (x + y) / 2
  },
  rotated([a, t], s) {
    const p = rotation(a, s)
    return t > a.at(-1) ? search(a, t, s, 0, p - 1) : search(a, t, s, p)
  },
  minimum: ([a], s) => a[rotation(a, s)],
  minimumDup: ([a], s) => a[rotation(a, s, true)],
  binary([a, t], s) {
    ordered(a)
    return search(a, t, s)
  },
  bounds: edges,
  count(v, s) {
    const [i, j] = edges(v, s)
    return i < 0 ? 0 : j - i + 1
  },
  insert([a, t], s) {
    ordered(a)
    return first(a, s, (x) => x >= t)
  },
  gap([a], s) {
    ordered(a, true)
    check(a.every((x, i) => x === i || x === i + 1))
    return first(a, s, (x, i) => x > i)
  },
  sqrt([x], s) {
    bound(x, 0, 2147483647)
    let l = 0,
      h = x
    while (l < h) {
      const m = Math.ceil((l + h) / 2),
        y = Math.floor(x / m)
      s(
        m <= y ? '平方没有超过原数，向右试更大的根。' : '平方过大，右界降到中点减一。',
        { l, h, mid: m, '⌊x / mid⌋': y },
        r([l, m, h], 1, null, '左 · 中 · 右'),
      )
      if (m <= y) l = m
      else h = m - 1
    }
    return l
  },
  peak([a], s) {
    check(
      a.every((x, i) => !i || a[i - 1] !== x),
      '相邻元素必须不同。',
    )
    let l = 0,
      h = a.length - 1
    while (l < h) {
      const m = (l + h) >> 1,
        up = a[m] < a[m + 1]
      s(
        up ? '右侧上坡，峰值在右边。' : '右侧下坡，中点本身也可能是峰。',
        { l, h, mid: m, 斜率: a[m + 1] - a[m] },
        r(a, [m, m + 1], span(l, h)),
      )
      if (up) l = m + 1
      else h = m
    }
    return l
  },
  bad([n, b], s) {
    bound(n, 1, 50)
    bound(b, 1, n)
    return first(span(1, n), s, (x) => x >= b) + 1
  },
  bag([a, k], s) {
    positive(a)
    bound(k, 0, 100000)
    let l = 1,
      h = Math.max(...a)
    do {
      const m = Math.floor((l + h) / 2),
        cuts = a.map((x) => Math.floor((x - 1) / m)),
        n = sum(cuts)
      s(
        n <= k ? '操作够用，可以试更小的上限。' : '操作次数超限，必须放宽每袋上限。',
        { l, h, 上限: m, 总次数: n, 预算: k },
        r(a),
        r(cuts, null, null, '各袋分割次数'),
      )
      if (n <= k) h = m
      else l = m + 1
    } while (l < h)
    return l
  },
  stable([a, k], s) {
    const pre = []
    let low = Infinity,
      ans = -1
    a.forEach((x, i) => {
      pre.push(Math.max(x, pre.at(-1) ?? -Infinity))
      s('从左向右保存截至这一格的最大值。', { i, 最大值: pre[i] }, r(a, i), r(pre, i, null, '前缀最大'))
    })
    for (let i = a.length - 1; i >= 0; i--) {
      low = Math.min(low, a[i])
      const d = pre[i] - low
      if (d <= k) ans = i
      s(
        d <= k ? '差值在限制内，覆盖之前较靠右的答案。' : '差值太大，保持上次的答案。',
        { i, 后缀最小: low, 差值: d, k, 答案: ans },
        r(a, i, span(i, a.length - 1)),
        r(pre, i, null, '前缀最大'),
      )
    }
    return ans
  },
  distinct([a], s) {
    let l = 0,
      best = 0
    const seen = new Set()
    for (let i = 0; i < a.length; i++) {
      while (seen.has(a[i])) {
        const x = a[l++]
        seen.delete(x)
        s(
          '右侧的 ' + a[i] + ' 重复，先从左端移除 ' + x + '。',
          { left: l, right: i, 最长: best },
          r(a, i, span(l, i - 1)),
          r(seen, null, null, '窗口内'),
        )
      }
      seen.add(a[i])
      best = Math.max(best, i - l + 1)
      s(
        '窗口内没有重复，纳入 ' + a[i] + '。',
        { left: l, right: i, 长度: i - l + 1, 最长: best },
        r(a, i, span(l, i)),
        r(seen, null, null, '窗口内'),
      )
    }
    return best
  },
  cover: (v, s) => windowMatch(v, s, false),
  anagrams: (v, s) => windowMatch(v, s, true),
  short([a, t], s) {
    positive(a)
    bound(t, 1, 1000000)
    let l = 0,
      total = 0,
      best = Infinity
    for (const [i, x] of a.entries()) {
      total += x
      s('右端纳入 ' + x + '，检查总和。', { l, i, 窗口和: total, target: t }, r(a, i, span(l, i)))
      while (total >= t) {
        best = Math.min(best, i - l + 1)
        s('和达到目标，记下长度再移除左端。', { l, i, 窗口和: total, 最短: best }, r(a, l, span(l, i)))
        total -= a[l++]
      }
    }
    return isFinite(best) ? best : 0
  },
  sliding([a, k], s) {
    bound(k, 1, a.length)
    const q = [],
      out = []
    for (const [i, x] of a.entries()) {
      const show = (note) =>
        s(
          note,
          { i, 窗口左端: Math.max(0, i - k + 1), 队首: q[0] ?? '空', 输出: out },
          r(a, i, span(Math.max(0, i - k + 1), i)),
          r(
            q.map((j) => j + '·' + a[j]),
            0,
            null,
            '下标 · 值',
          ),
        )
      if (q[0] <= i - k) {
        q.shift()
        show('队首已经离开窗口。')
      }
      while (q.length && a[q.at(-1)] <= x) {
        q.pop()
        show('新值更大或相等，且过期更晚，淘汰队尾。')
      }
      q.push(i)
      if (i >= k - 1) out.push(a[q[0]])
      show(i >= k - 1 ? '窗口已满，取队首对应的值。' : '窗口还没装满。')
    }
    return out
  },
  prefix([a, k], s) {
    let pre = 0,
      ans = 0
    const cnt = new Map([[0, 1]])
    a.forEach((x, i) => {
      pre += x
      const n = cnt.get(pre - k) || 0
      ans += n
      s(
        '先查之前的前缀和 ' + (pre - k) + '，再登记当前前缀，避免算进空区间。',
        { i, 前缀和: pre, 新增: n, 累计: ans },
        r(a, i, span(0, i)),
        r(
          [...cnt].map(([x, n]) => x + '×' + n),
          null,
          null,
          '前缀和 × 次数',
        ),
      )
      cnt.set(pre, (cnt.get(pre) || 0) + 1)
    })
    return ans
  },
  consecutive([t], s) {
    bound(t, 1, 200)
    let l = 1,
      h = 2,
      n = 3
    const ans = []
    while (l < h && l <= t / 2) {
      if (n === t) ans.push(span(l, h))
      s(
        n < t ? '和偏小，接上右边的数。' : n === t ? '记录序列，移除最左端继续找。' : '和偏大，移除最左端。',
        { l, h, 和: n, 组数: ans.length },
        r(span(l, h), [0, h - l]),
      )
      if (n < t) n += ++h
      else n -= l++
    }
    return ans
  },
}
