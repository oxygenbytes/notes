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

function ksum(a, k, t, s) {
  a.sort((x, y) => x - y)
  const ans = []
  function go(p, start, rest) {
    if (p.length < k - 2) {
      for (let i = start; i <= a.length - k + p.length; i++) {
        if (i > start && a[i] === a[i - 1]) {
          s('同一层已用过这个数，跳过相同起点。', { i, 值: a[i] }, r(a, i, p))
          continue
        }
        s('固定一个数，剩余的和相应扣掉它。', { i, 剩余: rest - a[i] }, r(a, i, p))
        go([...p, i], i + 1, rest - a[i])
      }
      return
    }
    let l = start,
      h = a.length - 1
    while (l < h) {
      const x = a[l] + a[h]
      if (x === rest) ans.push([...p, l, h].map((i) => a[i]))
      s(
        x === rest
          ? '找到一组，收缩两端并跳过重复值。'
          : x < rest
            ? '和偏小，增大左端。'
            : '和偏大，减小右端。',
        { l, h, 两数和: x, 还需: rest, 组数: ans.length },
        r(a, [l, h], p),
        r(ans.map(fmt), null, null, '组合'),
      )
      if (x === rest) {
        const lo = a[l],
          hi = a[h]
        while (l < h && a[l] === lo) l++
        while (l < h && a[h] === hi) h--
      } else if (x < rest) l++
      else h--
    }
  }
  go([], 0, t)
  return ans
}
function compact(a, s, limit, drop) {
  let i = 0
  for (let j = 0; j < a.length; j++) {
    const x = a[j],
      keep = limit ? i < limit || a[i - limit] !== x : x !== drop
    const old = i
    if (keep) a[i++] = x
    s(
      keep
        ? '保留 ' + x + '，写入下标 ' + old + '，有效区间多一格。'
        : limit
          ? '前面已保留了足够多的 ' + x + '，写指针不动。'
          : '跳过 ' + x + '，等下一个数覆盖空位。',
      { j, 读取: x, 写入位置: old, 有效长度: i },
      r(a, j, span(0, i - 1)),
      r(a.slice(0, i), i - 1, [], '有效前缀'),
    )
  }
  return [i, a.slice(0, i)]
}
function place(a, s, offset) {
  for (let i = 0; i < a.length; i++) {
    while (a[i] >= offset && a[i] < a.length + offset && a[i] !== i + offset) {
      const j = a[i] - offset
      if (a[j] === a[i]) {
        s('目标格已有同一个数，继续交换会死循环。', { i, j, 重复: a[j] }, r(a, i, j))
        if (!offset) return a[j]
        break
      }
      swap(a, i, j)
      s('把 ' + a[j] + ' 放回自己的位置，再检查换过来的数。', { i, 目标格: j }, r(a, i, j))
    }
  }
  const i = a.findIndex((x, i) => x !== i + offset)
  s(
    i < 0 ? '每一格都已对齐。' : '从左到右找第一个对不上的位置。',
    { 下标: i },
    r(a, i, span(0, i < 0 ? a.length - 1 : i - 1)),
  )
  return offset ? (i < 0 ? a.length + 1 : i + 1) : '无重复'
}
export const algorithms = {
  pair([a, t], s) {
    const seen = new Map()
    for (const [i, x] of a.entries()) {
      const y = t - x,
        hit = seen.has(y)
      s(
        hit ? '差值已经出现，配对成功。' : '还没见过 ' + y + '，查完再记录 ' + x + ' 的下标。',
        { i, 'target − nums[i]': y, 命中: hit },
        r(a, i, seen.get(y)),
        r(
          [...seen].map(([v, k]) => v + '→' + k),
          null,
          null,
          '值 → 下标',
        ),
      )
      if (hit) return [seen.get(y), i]
      seen.set(x, i)
    }
    return []
  },
  containerLeft(v, s) {
    return algorithms.container(v, s, true)
  },
  container([a], s, tieLeft = false) {
    positive(a, 0)
    let l = 0,
      h = a.length - 1,
      best = 0
    while (l < h) {
      const y = Math.min(a[l], a[h]),
        area = y * (h - l),
        moveLeft = a[l] < a[h] || (tieLeft && a[l] === a[h])
      best = Math.max(best, area)
      s(
        '短边高 ' + y + '，宽 ' + (h - l) + '。保留短边只会损失宽度，移动' + (moveLeft ? '左' : '右') + '端。',
        { l, h, 面积: area, 最大面积: best },
        B(a, [l, h], span(l + 1, h - 1)),
      )
      if (moveLeft) l++
      else h--
    }
    return best
  },
  triples: ([a], s) => ksum(a, 3, 0, s),
  quads: ([a, t], s) => ksum(a, 4, t, s),
  ends([a, t], s) {
    ordered(a)
    let l = 0,
      h = a.length - 1
    while (l < h) {
      const x = a[l] + a[h]
      s(
        x === t ? '命中，题目下标从 1 开始。' : x < t ? '和太小，左端右移。' : '和太大，右端左移。',
        { l, h, 和: x, target: t },
        r(a, [l, h], span(l + 1, h - 1)),
      )
      if (x === t) return [l + 1, h + 1]
      if (x < t) l++
      else h--
    }
    return []
  },
  complement([a, t], s) {
    ordered(a)
    for (let i = 0; i < a.length; i++) {
      let l = i + 1,
        h = a.length - 1
      while (l <= h) {
        const m = (l + h) >> 1,
          y = t - a[i]
        s(
          a[m] === y ? '找到补数，返回两个值。' : a[m] < y ? '中点偏小，查右半段。' : '中点偏大，查左半段。',
          { i, l, h, mid: m, 补数: y },
          r(a, [i, m], span(l, h)),
        )
        if (a[m] === y) return [a[i], y]
        if (a[m] < y) l = m + 1
        else h = m - 1
      }
    }
    return []
  },
  compact([a], s) {
    ordered(a)
    return compact(a, s, 1)
  },
  twice([a], s) {
    ordered(a)
    return compact(a, s, 2)
  },
  remove: ([a, x], s) => compact(a, s, 0, x),
  zeroes([a], s) {
    let i = 0
    for (let j = 0; j < a.length; j++) {
      const x = a[j]
      if (x) swap(a, i++, j)
      s(
        x ? '把非零项换到第一个空位。' : '暂时留出空位，写指针不动。',
        { j, 读取: x, 下一个空位: i },
        r(a, j, span(0, i - 1)),
      )
    }
    return a
  },
  nextOrder([a], s) {
    let i = a.length - 2
    while (i >= 0 && a[i] >= a[i + 1]) {
      s('这一段已是最大排列，向左找能变大的位置。', { i }, r(a, i, span(i + 1, a.length - 1)))
      i--
    }
    if (i >= 0) {
      let j = a.length - 1
      while (a[j] <= a[i]) j--
      swap(a, i, j)
      s('换入右侧刚好比原值大的数。', { i, j }, r(a, i, j))
    }
    a.splice(i + 1, a.length, ...a.slice(i + 1).reverse())
    s('反转降序后缀，让它尽可能小。', { 起点: i + 1 }, r(a, i, span(i + 1, a.length - 1)))
    return a
  },
  missing: ([a], s) => place(a, s, 1),
  duplicate([a], s) {
    a.forEach((x) => bound(x, 0, a.length - 1))
    return place(a, s, 0)
  },
  rain([a], s) {
    positive(a, 0)
    let l = 0,
      h = a.length - 1,
      left = 0,
      right = 0,
      total = 0
    const water = a.map(() => 0)
    while (l <= h) {
      left = Math.max(left, a[l])
      right = Math.max(right, a[h])
      const i = left < right ? l : h
      water[i] = Math.min(left, right) - a[i]
      total += water[i]
      s(
        (left === right ? '两边等高，先结算右侧。' : (left < right ? '左' : '右') + '侧最高墙较低。') +
          '水位取 ' +
          Math.min(left, right) +
          '。这格积水 ' +
          water[i] +
          '。',
        { l, h, leftMax: left, rightMax: right, 总量: total },
        B(a, i, [l, h], water),
      )
      if (left < right) l++
      else h--
    }
    return total
  },
  rainStack([a], s) {
    positive(a, 0)
    const stack = [],
      water = a.map(() => 0)
    let total = 0
    for (const [i, x] of a.entries()) {
      while (stack.length && a[stack.at(-1)] < x) {
        const low = stack.pop(),
          l = stack.at(-1)
        if (l === undefined) {
          s('槽底出栈后没有左墙，存不住水。', { i, low }, B(a, i, low, water))
          break
        }
        const depth = Math.min(a[l], x) - a[low],
          width = i - l - 1
        for (let j = l + 1; j < i; j++) water[j] += depth
        total += depth * width
        s(
          '弹出槽底 ' + low + '，仅补上两墙之间新的一层。',
          { 左墙: l, 右墙: i, 深度: depth, 宽度: width, 总量: total },
          B(a, low, [l, i], water),
          r(stack, null, null, '下标栈'),
        )
      }
      stack.push(i)
      s(
        '当前柱入栈，等待右墙。',
        { i, 高度: x, 总量: total },
        B(a, i, stack, water),
        r(stack, stack.length - 1, null, '下标栈'),
      )
    }
    return total
  },
  jumps([a], s) {
    positive(a, 0)
    let end = 0,
      far = 0,
      count = 0
    for (let i = 0; i < a.length - 1; i++) {
      far = Math.max(far, i + a[i])
      const edge = i === end
      if (edge && far > end) {
        count++
        end = far
      }
      s(
        edge ? '本层扫描完毕，下一层最远到 ' + far + '。' : '先记录最远位置，尚未走完这一层。',
        { i, 'i + nums[i]': i + a[i], far, end, 跳数: count },
        r(a, i, span(0, Math.min(end, a.length - 1))),
      )
      if (end <= i) return '不可达'
      if (end >= a.length - 1) break
    }
    return count
  },
  intervals([a], s) {
    check(
      a.every((p) => p.length === 2 && p[0] <= p[1]),
      '每行填写区间左、右端点，左端不能更大。',
    )
    a.sort((x, y) => x[0] - y[0])
    const out = []
    for (const [i, [l, h]] of a.entries()) {
      const prev = out.at(-1),
        merge = prev && prev[1] >= l
      if (merge) prev[1] = Math.max(h, prev[1])
      else out.push([l, h])
      s(
        merge ? '左端不超过上一段右端，合并区间。' : '两段不相接，另开一个区间。',
        { i, 左端: l, 右端: h },
        r(a.map(fmt), i),
        r(out.map(fmt), out.length - 1, null, '合并后'),
      )
    }
    return out
  },
  increment([a], s) {
    a.forEach((x) => bound(x, 0, 9))
    for (let i = a.length - 1; i >= 0; i--) {
      a[i] = (a[i] + 1) % 10
      s(a[i] ? '没有进位，左边保持不变。' : '原来是 9，写 0 并向左进位。', { i, 进位: +!a[i] }, r(a, i))
      if (a[i]) return a
    }
    a.unshift(1)
    s('最高位仍有进位，新增一格。', { 长度: a.length }, r(a, 0))
    return a
  },
  colors([a], s) {
    a.forEach((x) => bound(x, 0, 2))
    let l = 0,
      i = 0,
      h = a.length - 1
    while (i <= h) {
      const x = a[i],
        j = i
      if (x === 0) swap(a, l++, i++)
      else if (x === 2) swap(a, i, h--)
      else i++
      s(
        ['把 0 归到左侧。', '1 留在中间，继续向右。', '把 2 换到右端，留在原位检查换回的数。'][x],
        { 读取: x, low: l, i, high: h },
        r(a, j, [...span(0, l - 1), ...span(h + 1, a.length - 1)]),
      )
    }
    return a
  },
  mergeEnd([a, b], s) {
    ordered(a)
    ordered(b)
    let i = a.length - 1,
      j = b.length - 1
    const out = [...a, ...b.map(() => '·')]
    while (j >= 0) {
      const k = i + j + 1,
        left = i >= 0 && a[i] > b[j]
      out[k] = left ? a[i] : b[j]
      s(
        '取' + (left ? '左' : '右') + '侧末项 ' + out[k] + '，从后向前写。',
        { i, j, k },
        r(out, k, span(k + 1, out.length - 1), 'nums1'),
        r(b, j, null, 'nums2'),
      )
      if (left) i--
      else j--
    }
    return out
  },
  parity([a], s) {
    let l = 0,
      h = a.length - 1
    while (l < h) {
      const x = a[l] % 2,
        y = a[h] % 2
      if (!x && y) swap(a, l, h)
      s(x ? '左端已是奇数。' : !y ? '右端已是偶数。' : '交换左边的偶数和右边的奇数。', { l, h }, r(a, [l, h]))
      if (x) l++
      else if (!y) h--
      else {
        l++
        h--
      }
    }
    return a
  },
  straight([a], s) {
    check(a.length === 5, '请输入五张牌，0 代表王。')
    a = sort(a)
    a.forEach((x) => bound(x, 0, 13))
    const i = a.findIndex(Boolean)
    if (i < 0) return true
    for (let j = i; j < a.length; j++) {
      const repeat = j > i && a[j] === a[j - 1],
        gap = a[j] - a[i]
      s(
        repeat
          ? '普通牌重复，王也无法消掉重复项。'
          : gap >= 5
            ? '跨度已超过五张连续牌的范围。'
            : '跳过王，只检查普通牌是否重复以及跨度。',
        { 王: i, 跨度: gap, 重复: repeat },
        r(a, j, span(i, j - 1)),
      )
      if (repeat || gap >= 5) return false
    }
    return true
  },
  cookies([a, b], s) {
    a = sort(a)
    b = sort(b)
    let j = b.length - 1,
      count = 0
    for (let i = a.length - 1; i >= 0 && j >= 0; i--) {
      const ok = b[j] >= a[i]
      if (ok) count++
      s(
        ok ? '最大的饼干够大，分给当前胃口最大的孩子。' : '最大的饼干也不够，留给胃口较小的孩子。',
        { i, j, 已满足: count },
        r(a, i, null, '胃口'),
        r(b, j, null, '饼干'),
      )
      if (ok) j--
    }
    return count
  },
}
