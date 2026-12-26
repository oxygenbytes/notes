import { heap } from '../model.mjs'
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

function operations(ops, s, mode, cap) {
  const a = [],
    b = [],
    out = [],
    cache = new Map(),
    buckets = new Map()
  const min = mode === 'min' || mode === 'sparse',
    queue = mode === 'queue',
    max = mode === 'max'
  for (const [i, token] of ops.entries()) {
    const [op, ...rest] = token.split(':'),
      [x, y] = rest.map(Number)
    const commands =
      mode === 'cache'
        ? ['get', 'put']
        : mode === 'buckets'
          ? ['get', 'put', 'remove']
          : ['push', 'pop', min ? 'min' : max ? 'max' : queue ? 'peek' : 'top']
    check(
      commands.includes(op) &&
        rest.length === (op === 'put' ? 2 : ['push', 'get', 'remove'].includes(op) ? 1 : 0) &&
        rest.every((v) => /^-?\d{1,7}$/.test(v)),
      '操作可用 ' + commands.join('、') + '，参数用冒号分隔。',
    )
    let msg = '',
      v
    if (mode === 'cache') {
      if (cache.has(x)) {
        v = cache.get(x)
        cache.delete(x)
      }
      if (op === 'put') v = y
      else out.push(v ?? -1)
      if (v !== undefined) cache.set(x, v)
      msg = v === undefined ? '未命中，不改变访问顺序。' : '把刚访问的节点移到最前面。'
      if (cache.size > cap) {
        const key = cache.keys().next().value
        cache.delete(key)
        msg = '容量已满，淘汰最久未访问的键 ' + key + '。'
      }
      s(
        msg,
        { 操作: token, 容量: cap, 读取结果: out },
        r(ops, i),
        L(
          [...cache].reverse().map(([k, v]) => k + '→' + v),
          0,
          null,
          '最近 → 最久',
        ),
      )
      continue
    }
    if (mode === 'buckets') {
      bound(x, 0, 1000000)
      const j = x % 1007,
        q = buckets.get(j) || new Map(),
        hit = q.has(x)
      if (op === 'get') out.push(q.get(x) ?? -1)
      else if (op === 'remove') q.delete(x)
      else q.set(x, y)
      buckets.set(j, q)
      s(
        hit ? '桶中找到相同的键，直接操作这个节点。' : '取余定位后，链中没有相同的键。',
        { 操作: token, 桶: j, 命中: hit, 读取结果: out },
        r(ops, i),
        L(
          [...q].map(([x, y]) => x + '→' + y),
          [...q.keys()].indexOf(x),
          null,
          '桶 ' + j,
        ),
      )
      continue
    }
    if (op === 'push') {
      if (min) {
        a.push(x)
        if (mode === 'min') b.push(Math.min(b.at(-1) ?? Infinity, x))
        else if (!b.length || b.at(-1) >= x) b.push(x)
        msg = mode === 'min' ? '同步记录当前层的最小值。' : '只有不大于当前最小值，才会进入辅助栈。'
      } else if (max) {
        while (b.length && b.at(-1) < x) b.pop()
        b.push(x)
        a.push(x)
        msg = '从候选队尾淘汰严格更小的值，保留相等值。'
      } else if (queue) {
        a.push(x)
        msg = '新元素只进入输入栈。'
      } else {
        b.push(x)
        s(
          '先放入空队列，把旧队列逐项搬到后面。',
          { 新值: x },
          r(a, 0, null, '原队列'),
          r(b, 0, null, '临时队列'),
        )
        while (a.length) b.push(a.shift())
        a.push(...b)
        b.length = 0
        msg = '交换队列，新值成为队首。'
      }
    } else {
      if (queue && !b.length) {
        while (a.length) {
          b.push(a.pop())
          s(
            '输出栈空，逐个倒入以反转顺序。',
            { 移入: b.at(-1) },
            r(a, a.length - 1, null, '输入栈'),
            r(b, b.length - 1, null, '输出栈'),
          )
        }
      }
      if (!a.length && !b.length) {
        v = -1
        msg = '结构为空，没有可取的元素。'
      } else if (op === 'pop') {
        v = min ? a.pop() : queue ? b.pop() : a.shift()
        if (min && (mode === 'min' || b.at(-1) === v)) b.pop()
        if (max && v === b[0]) b.shift()
        msg = '移出 ' + v + '，同步更新辅助结构。'
      } else {
        v = min || queue ? b.at(-1) : max ? b[0] : a[0]
        msg = '读取当前值，元素保留。'
      }
      out.push(v)
    }
    s(
      msg,
      { 操作: token, 返回: v ?? '—', 长度: queue ? a.length + b.length : a.length },
      r(ops, i),
      r(a, min || queue ? a.length - 1 : 0, null, min ? '主栈' : queue ? '输入栈' : '队列'),
      mode !== 'stack' && r(b, max ? 0 : b.length - 1, null, min ? '最小值栈' : queue ? '输出栈' : '候选队列'),
    )
  }
  return out
}
function mark(a, s, repeat) {
  a.forEach((x) => bound(x, 1, a.length))
  const out = []
  for (let i = 0; i < a.length; i++) {
    const x = Math.abs(a[i]),
      j = x - 1,
      hit = a[j] < 0
    if (hit && repeat) out.push(x)
    a[j] = -Math.abs(a[j])
    s(
      hit ? '这个位置已经标记过，值 ' + x + ' 重复。' : '读取绝对值，在对应位置留下负号。',
      { i, x, 目标: j, 重复: hit },
      r(a, i, j),
    )
  }
  if (!repeat) {
    a.forEach((x, i) => {
      if (x > 0) out.push(i + 1)
    })
    s(
      '正数所在的位置没有被访问。',
      { 缺失: out },
      r(
        a,
        out.map((x) => x - 1),
      ),
    )
  }
  return out
}
function sortedParts(a, s, inversions, seed) {
  let count = 0
  function go(l, h) {
    if (l >= h) return
    if (!inversions) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      const k = l + (seed % (h - l + 1)),
        x = a[k]
      let i = l,
        j = h
      swap(a, k, l)
      s('按种子选出基准，先把它放到最左端。', { l, h, 基准: x }, r(a, l, span(l, h)))
      while (i < j) {
        while (i < j && a[j] >= x) j--
        while (i < j && a[i] <= x) i++
        if (i < j) {
          swap(a, i, j)
          s('从右找小值，从左找大值，交换放错侧的两个数。', { i, j, 基准: x }, r(a, [i, j], l))
        }
      }
      swap(a, i, l)
      s('两端相遇，基准放到最终下标 ' + i + '。', { i, j, 基准: x }, r(a, i, span(l, h)))
      go(l, i - 1)
      go(i + 1, h)
      return
    }
    const m = (l + h) >> 1
    go(l, m)
    go(m + 1, h)
    let i = l,
      j = m + 1
    const out = []
    while (i <= m || j <= h) {
      const right = i > m || (j <= h && a[j] < a[i]),
        add = right ? m - i + 1 : 0
      count += add
      const k = right ? j++ : i++
      out.push(a[k])
      s(
        add ? '右边更小，一次计入左侧剩下的 ' + add + ' 个逆序对。' : '取出较小值，不产生新的逆序对。',
        { 新增: add, 总数: count },
        r(a, k, span(i, m)),
        r(out, out.length - 1, null, '合并段'),
      )
    }
    a.splice(l, h - l + 1, ...out)
  }
  go(0, a.length - 1)
  return inversions ? count : a
}
export const algorithms = {
  cache([cap, ops], s) {
    bound(cap, 1, 12)
    return operations(ops, s, 'cache', cap)
  },
  ...Object.fromEntries(
    Object.entries({
      buckets: 'buckets',
      minStack: 'min',
      minSparse: 'sparse',
      stackQueue: 'queue',
      queueStack: 'stack',
      maxQueue: 'max',
    }).map(([key, m]) => [key, ([ops], s) => operations(ops, s, m)]),
  ),
  run([a], s) {
    const set = new Set(a)
    let best = 0
    for (const x of set) {
      if (set.has(x - 1)) {
        s('已有前驱，避免重复扫描这一段。', { 当前: x, 最长: best }, r(a, a.indexOf(x), a.indexOf(x - 1)))
        continue
      }
      let y = x
      while (set.has(y + 1)) y++
      best = Math.max(best, y - x + 1)
      s(
        '没有前驱，从这里向右延长直到断开。',
        { 起点: x, 终点: y, 最长: best },
        r(
          a,
          a.indexOf(x),
          a.flatMap((v, i) => (v >= x && v <= y ? [i] : [])),
        ),
        r(span(x, y)),
      )
    }
    return best
  },
  vote([a], s) {
    let count = 0,
      v
    a.forEach((x, i) => {
      const reset = !count
      if (reset) v = x
      count += v === x ? 1 : -1
      s(
        reset ? '票数归零后，当前值成为候选。' : v === x ? '相同候选再加一票。' : '不同的值抵消一票。',
        { 当前: x, 候选: v, 票数: count },
        r(
          a,
          i,
          seq(i).filter((j) => a[j] === v),
        ),
      )
    })
    return freq(a).get(v) > a.length / 2 ? v : '无多数元素'
  },
  trie([a, w], s) {
    const nodes = ['根'],
      edges = [],
      end = new Set(),
      ids = new Map([['', 0]])
    for (const x of a) {
      let pre = ''
      for (const c of x) {
        const parent = ids.get(pre)
        pre += c
        if (!ids.has(pre)) {
          edges.push([parent, nodes.length])
          ids.set(pre, nodes.length)
          nodes.push(c)
        }
      }
      end.add(ids.get(pre))
      s(
        '共用已有路径，在单词末尾标记结束。',
        { 插入: x, 节点: nodes.length },
        G(nodes, edges, ids.get(pre), [...end]),
      )
    }
    let pre = ''
    for (const x of w) {
      pre += x
      const p = ids.get(pre)
      s(
        p === undefined
          ? '缺少这条边。'
          : end.has(p)
            ? '当前节点是一个单词的结束。'
            : '路径存在，但还没有结束标记。',
        { 前缀: pre, 存在: p !== undefined, 单词: end.has(p) },
        G(nodes, edges, p, [...end]),
      )
      if (p === undefined) return [false, false]
    }
    return [end.has(ids.get(w)), true]
  },
  heapK([a, k], s) {
    bound(k, 1, a.length)
    const q = heap((x, y) => x > y)
    for (const x of a) q.push(x)
    for (let i = 1; i <= k; i++) {
      s(
        i === k ? '堆顶就是第 k 大。' : '移除当前最大值，堆顶下沉恢复顺序。',
        { 名次: i, 堆顶: q.a[0], k },
        r(q.a, 0, null, '大根堆'),
      )
      if (i < k) q.pop()
    }
    return q.a[0]
  },
  smallestK([a, k], s) {
    bound(k, 0, a.length)
    const q = heap((x, y) => x > y)
    a.forEach((x, i) => {
      q.push(x)
      const drop = q.a.length > k ? q.pop() : null
      s(
        drop === null ? '堆还未满，接纳这个候选。' : '容量超限，淘汰最大值 ' + drop + '。',
        { i, k, 候选: x },
        r(a, i),
        r(q.a, 0, null, '大根堆'),
      )
    })
    return sort(q.a)
  },
  frequent([a, k], s) {
    const f = freq(a)
    bound(k, 1, f.size)
    const q = heap((x, y) => f.get(x) < f.get(y))
    for (const [x, n] of f) {
      q.push(x)
      const drop = q.a.length > k ? q.pop() : null
      s(
        drop === null ? '按出现频次入堆。' : '移除频次最低的 ' + drop + '。',
        { 值: x, 次数: n, k },
        r(
          a,
          a.flatMap((v, i) => (v === x ? [i] : [])),
        ),
        r(
          q.a.map((v) => v + '×' + f.get(v)),
          0,
          null,
          '小根堆',
        ),
      )
    }
    return sort(q.a)
  },
  medianStream([a], s) {
    const lo = heap((x, y) => x > y),
      hi = heap((x, y) => x < y),
      out = []
    for (const x of a) {
      hi.push(x)
      if (hi.a.length > lo.a.length + 1) lo.push(hi.pop())
      if (lo.a[0] > hi.a[0]) {
        const v = lo.pop()
        lo.push(hi.pop())
        hi.push(v)
      }
      const odd = lo.a.length !== hi.a.length,
        mid = odd ? hi.a[0] : (lo.a[0] + hi.a[0]) / 2
      out.push(mid)
      s(
        odd ? '右堆多一个元素，取右堆顶。' : '两边一样多，取两个堆顶的平均数。',
        { 新增: x, 中位数: mid },
        r(lo.a, 0, null, '较小半 · 大根堆'),
        r(hi.a, 0, null, '较大半 · 小根堆'),
      )
    }
    return out
  },
  except([a], s) {
    const out = []
    let p = 1
    for (let i = 0; i < a.length; i++) {
      out.push(p)
      s('先写入当前格左边所有数的乘积。', { i, 左积: p }, r(a, i, span(0, i - 1)), r(out, i))
      p *= a[i]
      check(Number.isSafeInteger(p), '乘积过大。')
    }
    p = 1
    for (let i = a.length - 1; i >= 0; i--) {
      out[i] *= p
      check(Number.isSafeInteger(out[i]) && Number.isSafeInteger(p), '乘积过大。')
      s(
        '乘上右边的积，当前值没有参与自己的结果。',
        { i, 右积: p, 结果: out[i] },
        r(a, i, span(i + 1, a.length - 1)),
        r(out, i),
      )
      p *= a[i]
    }
    return out
  },
  wiggle([a], s) {
    const b = a.filter((v, i) => !i || v !== a[i - 1]),
      keep = [0]
    s('压缩相邻相同的数，首尾确定后再找转折。', { 原长: a.length, 去重: b.length }, r(b))
    for (let i = 1; i < b.length - 1; i++) {
      const turn = (b[i] - b[i - 1]) * (b[i + 1] - b[i]) < 0
      if (turn) keep.push(i)
      s(turn ? '方向改变，保留转折点。' : '仍在同一个方向，中间项可以跳过。', { i, 转折: turn }, r(b, i, keep))
    }
    return keep.length + Number(b.length > 1)
  },
  queueHeight([a], s) {
    a.sort((x, y) => y[0] - x[0] || x[1] - y[1])
    const out = []
    for (const p of a) {
      const [h, k] = p
      check(p.length === 2 && k >= 0 && k <= out.length, '身高或排位不合法。')
      out.splice(k, 0, p)
      s(
        '已放入的人都不矮于当前人，直接插在要求的位置。',
        { 身高: h, 前面人数: k },
        r(out.map(fmt), k, span(0, k - 1)),
      )
    }
    check(
      out.every(([x, k], i) => out.slice(0, i).filter(([v]) => v >= x).length === k),
      '排位无法同时满足。',
    )
    return out
  },
  repeats: ([a], s) => mark(a, s, true),
  absent: ([a], s) => mark(a, s, false),
  unsorted([a], s) {
    let hi = -Infinity,
      lo = Infinity,
      l = 0,
      h = -1
    a.forEach((x, i) => {
      hi = Math.max(hi, x)
      if (x < hi) h = i
      s(x < hi ? '比左边最大值小，右界更新。' : '没有破坏左侧顺序。', { i, 最大: hi, 右界: h }, r(a, i, h))
    })
    for (let i = a.length - 1; i >= 0; i--) {
      lo = Math.min(lo, a[i])
      if (a[i] > lo) l = i
      s(
        a[i] > lo ? '比右侧最小值大，左界更新。' : '继续向左检查。',
        { i, 最小: lo, 左界: l, 右界: h },
        r(a, i, span(l, h)),
      )
    }
    return h - l + 1
  },
  schedule([a, n], s) {
    bound(n, 0, 10)
    const f = freq(a),
      out = []
    while (f.size) {
      const round = [...f.keys()].sort((x, y) => f.get(y) - f.get(x)).slice(0, n + 1)
      for (const x of round) {
        out.push(x)
        f.set(x, f.get(x) - 1)
        if (!f.get(x)) f.delete(x)
      }
      const idle = f.size ? n + 1 - round.length : 0
      out.push(...Array(idle).fill('·'))
      s(
        idle ? '没有其他可选任务，等冷却结束。' : '优先安排剩余次数最多的不同任务。',
        { 本轮: round, 空闲: idle, 时间: out.length },
        r(out, null, span(out.length - round.length - idle, out.length - 1), '时间线'),
        r(
          [...f].map(([k, v]) => k + '×' + v),
          null,
          null,
          '剩余',
        ),
      )
    }
    return out.length
  },
  asteroid([a], s) {
    const q = []
    for (const [i, x] of a.entries()) {
      check(x !== 0)
      let live = true
      while (live && x < 0 && q.at(-1) > 0) {
        const y = q.at(-1)
        if (y <= -x) q.pop()
        if (y >= -x) live = false
        s(
          y === -x ? '同样大，一起消失。' : live ? '新行星胜出，继续向左检查。' : '新行星消失。',
          { 栈顶: y, 新行星: x },
          r(a, i),
          r(q, q.length - 1, null, '幸存'),
        )
      }
      if (live) {
        q.push(x)
        s('没有迎面碰撞，入栈。', { i, 当前: x }, r(a, i), r(q, q.length - 1, null, '幸存'))
      }
    }
    return q
  },
  warmer([a], s) {
    const q = [],
      d = a.map(() => 0)
    for (let i = a.length - 1; i >= 0; i--) {
      while (q.length && a[q.at(-1)] <= a[i]) {
        const j = q.pop()
        s('这一天不比今天暖，且离左边更远，弹出。', { i, 移除: j }, r(a, i, j), r(q, null, null, '下标栈'))
      }
      if (q.length) d[i] = q.at(-1) - i
      q.push(i)
      s(
        '剩余栈顶是最近的更暖日，空栈记零。',
        { i, 温度: a[i], 等待: d[i] },
        r(a, i, q.at(-2)),
        r(d, i, null, '等待天数'),
        r(q, q.length - 1, null, '下标栈'),
      )
    }
    return d
  },
  change([a], s) {
    let f = 0,
      t = 0
    for (const [i, x] of a.entries()) {
      check([5, 10, 20].includes(x))
      let note
      if (x === 5) {
        f++
        note = '收下 5 元，不用找零。'
      } else if (x === 10) {
        if (f) {
          f--
          t++
          note = '找一张 5 元。'
        }
      } else if (t && f) {
        t--
        f--
        note = '优先找 10 加 5，留住更多的 5 元。'
      } else if (f >= 3) {
        f -= 3
        note = '找三张 5 元。'
      }
      s(note || '零钱不够，交易失败。', { 收到: x, 五元: f, 十元: t }, r(a, i, span(0, i - 1)))
      if (!note) return false
    }
    return true
  },
  quick: ([a, n], s) => sortedParts(a, s, false, n),
  inversions: ([a], s) => sortedParts(a, s, true),
  popOrder([a, b], s) {
    unique(a)
    check(fmt(sort(a)) === fmt(sort(b)), '两个序列要包含相同的数。')
    const q = []
    let j = 0
    for (const [i, x] of a.entries()) {
      q.push(x)
      s('按顺序压入下一个数。', { 入栈: x, 待弹: b[j] }, r(a, i), r(q, q.length - 1, null, '栈'))
      while (q.length && q.at(-1) === b[j]) {
        q.pop()
        j++
        s(
          '栈顶与目标一致，弹出后继续比较。',
          { 已弹: j, 下一个: b[j] ?? '无' },
          r(b, j, span(0, j - 1)),
          r(q, q.length - 1, null, '栈'),
        )
      }
    }
    return !q.length
  },
}
