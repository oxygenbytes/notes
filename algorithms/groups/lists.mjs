import {
  heap,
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

function nth([a, k], s, del) {
  bound(k, 1, a.length)
  let slow = 0
  for (let fast = 0; fast <= a.length; fast++) {
    if (fast > k) slow++
    s(
      fast < k
        ? '快指针先走，建立间距。'
        : fast === a.length
          ? '快指针到空位，慢指针指向倒数第 ' + k + ' 个。'
          : '两个指针保持间距同步前进。',
      { fast: fast === a.length ? '空' : fast, slow, 间距: fast - slow },
      L(a, fast, slow),
    )
  }
  if (!del) return a[slow]
  const [v] = a.splice(slow, 1)
  s('前驱绕过目标，接到后继。', { 删除: v, 前驱: slow ? a[slow - 1] : '哑节点' }, L(a, slow, slow - 1))
  return a
}
function merge(a, b, s) {
  const out = []
  let i = 0,
    j = 0
  while (i < a.length && j < b.length) {
    const left = a[i] <= b[j]
    out.push(left ? a[i++] : b[j++])
    s(
      '取较小的头节点 ' + out.at(-1) + '，只移动' + (left ? '第一' : '第二') + '条链的指针。',
      { i, j, 已接: out.length },
      L(a, i, span(0, i - 1), 'A'),
      L(b, j, span(0, j - 1), 'B'),
      L(out, out.length - 1, null, '合并'),
    )
  }
  out.push(...a.slice(i), ...b.slice(j))
  s('接上剩余链段。', { 长度: out.length }, L(out))
  return out
}
function reverse(a, s, l, h) {
  const front = a.slice(0, l),
    rest = a.slice(h),
    group = a.slice(l, h),
    done = []
  while (group.length) {
    done.unshift(group.shift())
    s(
      '先保存后继，把当前节点接到反转段最前面。',
      { 原区间: [l, h - 1], 新段头: done[0], 后继: group[0] ?? rest[0] ?? '空' },
      L(done, 0, null, '已反转'),
      L(group, 0, null, '组内剩余'),
    )
  }
  a.splice(l, h - l, ...done)
  s(
    '反转段的首尾分别接回前驱和后继。',
    { 前驱: front.at(-1) ?? '哑节点', 后继: rest[0] ?? '空' },
    L(a, [l, h - 1], span(l, h - 1)),
  )
  return a
}
function groups([a, k = 2], s) {
  bound(k, 1, 20)
  for (let i = 0; i < a.length; i += k) {
    if (i + k > a.length) {
      s('剩余节点不够一组，原样保留。', { 剩余: a.length - i, k }, L(a, i, span(0, i - 1)))
      break
    }
    reverse(a, s, i, i + k)
  }
  return a
}
function rotate([a, k], s, ring) {
  bound(k, 0, 100000)
  const n = a.length,
    gap = k % n
  s('先去掉完整的圈数。', { 长度: n, k, 有效步数: gap }, L(a, n - 1))
  if (!gap) return a
  for (let i = 0; i < n - gap; i++) {
    s(
      ring ? '首尾相连，沿环寻找新的尾部。' : '快指针领先 ' + gap + ' 步，快指针到尾时慢指针就是新尾。',
      ring ? { 已走: i + 1, 还需: n - gap - i - 1 } : { 慢: i, 快: i + gap },
      L(a, i, ring ? 0 : i + gap, '原链', ring ? 0 : -1),
    )
  }
  const out = a.slice(-gap).concat(a.slice(0, -gap))
  s('断开新尾，原来的后继成为头。', { 新头: out[0], 新尾: out.at(-1) }, L(out, 0, out.length - 1))
  return out
}
function runs([a], s, all) {
  ordered(a)
  const out = []
  for (let i = 0, j; i < a.length; i = j) {
    j = i + 1
    while (j < a.length && a[i] === a[j]) j++
    const drop = all && j > i + 1
    if (!drop) out.push(a[i])
    s(
      drop ? '重复值整组跳过，前驱不动。' : '接上一个代表节点。',
      { 值: a[i], 组长: j - i, 保留: !drop },
      L(a, span(i, j - 1)),
      L(out, out.length - 1, null, '已保留'),
    )
  }
  return out
}
function filter([a, t], s, once) {
  const out = []
  let hit = false
  for (const [i, x] of a.entries()) {
    const del = x === t && (!once || !hit)
    if (del) hit = true
    else out.push(x)
    s(
      del ? '前驱直接指向后继，前驱自己不动。' : '保留当前节点，更新前驱。',
      { 当前: x, 目标: t, 前驱: out.at(-1) ?? '哑节点' },
      L(a, i),
      L(out, out.length - 1, null, '结果'),
    )
  }
  return out
}
function cycle([a, pos], s, mode) {
  const array = mode === 'array'
  if (array) {
    a.forEach((x) => bound(x, 1, a.length - 1))
    check([...freq(a).values()].filter((x) => x > 1).length === 1, '必须只有一个重复值。')
  } else bound(pos, -1, a.length - 1, '尾节点指向的下标，-1 表示无环')
  const next = (i) => (i === -1 ? -1 : array ? a[i] : i + 1 < a.length ? i + 1 : pos)
  let slow = 0,
    fast = 0
  function show(msg) {
    s(
      msg,
      { 慢: slow, 快: fast === -1 ? '空' : fast },
      array
        ? G(
            seq(a.length),
            a.map((x, i) => [i, x]),
            slow,
            fast,
            '下标 → 值',
          )
        : L(a, slow, fast, '链表', pos),
    )
  }
  do {
    slow = next(slow)
    fast = next(next(fast))
    show(
      fast === -1
        ? '快指针遇到空位，没有环。'
        : slow === fast
          ? '两指针相遇，存在环。'
          : '慢指针一步，快指针两步。',
    )
    if (fast === -1) return mode === 'fast' ? false : '无环'
  } while (slow !== fast)
  if (mode === 'fast') return true
  fast = 0
  show('一根指针回到起点，两根改为同速。')
  while (slow !== fast) {
    slow = next(slow)
    fast = next(fast)
    show(slow === fast ? '再次相遇的位置就是入口。' : '每根指针都走一步。')
  }
  return array ? slow : '入口下标 ' + slow
}
function cross([a, b, c], s, align) {
  const tail = c.map((x, i) => 'C' + i + '·' + x),
    A = a.map((x, i) => 'A' + i + '·' + x).concat(tail),
    B = b.map((x, i) => 'B' + i + '·' + x).concat(tail)
  let i = align ? Math.max(0, A.length - B.length) : 0
  const x = align ? A : [...A, '∅', ...B],
    y = align ? B : [...B, '∅', ...A]
  for (let j = align ? Math.max(0, B.length - A.length) : 0; ; i++, j++) {
    const same = x[i] === y[j]
    s(
      same
        ? x[i] && x[i] !== '∅'
          ? '两个地址第一次相同，找到交点。'
          : '同时到空位，没有交点。'
        : align
          ? '先抵消长度差，然后同步前进。'
          : '到空位就换到另一条链的头部，比较节点身份。',
      { A: x[i] ?? '空', B: y[j] ?? '空' },
      L(x, i, null, 'A 出发'),
      L(y, j, null, 'B 出发'),
    )
    if (same) return c[0] ?? '不相交'
  }
}
export const algorithms = {
  listSum([a, b], s) {
    ;[...a, ...b].forEach((x) => bound(x, 0, 9))
    let carry = 0
    const out = []
    for (let i = 0; i < Math.max(a.length, b.length) || carry; i++) {
      const v = (a[i] || 0) + (b[i] || 0) + carry
      carry = Math.floor(v / 10)
      out.push(v % 10)
      s(
        '低位在前，个位接到结果，十位留给下一轮。',
        { i, 和: v, 写入: v % 10, 进位: carry },
        L(a, i, null, 'A'),
        L(b, i, null, 'B'),
        L(out, i, null, '和'),
      )
    }
    return out
  },
  delNth: (v, s) => nth(v, s, true),
  kthLast: (v, s) => nth(v, s, false),
  mergeList([a, b], s) {
    ordered(a)
    ordered(b)
    return merge(a, b, s)
  },
  mergeK([a], s) {
    a.forEach((v) => ordered(v))
    const out = [],
      q = heap((i, j) => a[i][0] < a[j][0])
    a.forEach((v, i) => q.push(i))
    while (q.a.length) {
      const i = q.pop()
      out.push(a[i].shift())
      if (a[i].length) q.push(i)
      s(
        '取小根堆的堆顶，再补入同一条链的后继。',
        { 来源: i, 取出: out.at(-1), 堆: q.a.map((j) => a[j][0]) },
        ...a.map((v, j) => L(v, i === j ? 0 : null, null, '链 ' + j)),
        L(out, out.length - 1, null, '结果'),
      )
    }
    return out
  },
  pairs: groups,
  groups,
  partial([a, l, h], s) {
    bound(l, 1, a.length)
    bound(h, l, a.length)
    let i = l - 1
    s('固定区间前驱，原来的区间头会成为尾部。', { 前驱: i ? a[i - 1] : '哑节点', 当前: a[i] }, L(a, i, i - 1))
    for (let k = 0; k < h - l; k++) {
      const [next] = a.splice(i + 1, 1)
      a.splice(l - 1, 0, next)
      i++
      s(
        '取出当前节点的后继 ' + next + '，插到区间最前面。',
        { 第几次: k + 1, 当前: a[i], 新段头: next },
        L(a, l - 1, span(l, i)),
      )
    }
    return a
  },
  reverseList: ([a], s) => reverse(a, s, 0, a.length),
  recursiveReverse([a], s) {
    function go(i) {
      if (i === a.length) return []
      s('先反转后面的链，当前节点留在栈中。', { 深度: i, 节点: a[i] }, L(a, i, span(0, i - 1)))
      const out = go(i + 1)
      out.push(a[i])
      s('回溯时让原后继指回自己，自己成为尾部。', { 返回头: out[0], 新尾: a[i] }, L(out, out.length - 1))
      return out
    }
    return go(0)
  },
  tailPrint([a], s) {
    const out = []
    for (let i = a.length - 1; i >= 0; i--) {
      out.push(a[i])
      s('从尾到头读出，保留原链。', { i, 写入: a[i] }, L(a, i), r(out, out.length - 1))
    }
    return out
  },
  rotateRing: (v, s) => rotate(v, s, true),
  rotateGap: (v, s) => rotate(v, s, false),
  delRuns: (v, s) => runs(v, s, true),
  uniqueList: (v, s) => runs(v, s, false),
  filterList: (v, s) => filter(v, s, false),
  delOne: (v, s) => filter(v, s, true),
  cycleSet([a, pos], s) {
    bound(pos, -1, a.length - 1)
    const seen = new Set()
    for (let i = 0; i !== -1; i = i + 1 < a.length ? i + 1 : pos) {
      s(
        seen.has(i) ? '同一个节点第二次出现，存在环。' : '记录节点身份，沿 next 继续。',
        { i, 访问过: seen.has(i) },
        L(a, i, [...seen], '链表', pos),
      )
      if (seen.has(i)) return true
      seen.add(i)
    }
    return false
  },
  cycleFast: (v, s) => cycle(v, s, 'fast'),
  entry: (v, s) => cycle(v, s, 'entry'),
  duplicateCycle: (v, s) => cycle(v, s, 'array'),
  reorder([a], s) {
    const b = a.splice(Math.ceil(a.length / 2)).reverse(),
      out = []
    s('在中点断开，反转后半段。', { 前段: a.length, 后段: b.length }, L(a, 0), L(b, 0, null, '反转后'))
    while (a.length) {
      out.push(a.shift())
      if (b.length) out.push(b.shift())
      s('两边各取一个，交替接入。', { 剩余前段: a, 剩余后段: b }, L(out, out.length - 1))
    }
    return out
  },
  insertion([a], s) {
    const out = []
    for (const [i, x] of a.entries()) {
      let j = 0
      while (j < out.length && out[j] <= x) j++
      out.splice(j, 0, x)
      s(
        '从有序段开头寻找第一个更大的值，在它前面插入。',
        { 值: x, 位置: j },
        L(a, i),
        L(out, j, null, '有序链'),
      )
    }
    return out
  },
  mergeSort([a], s) {
    function go(v) {
      if (v.length < 2) return v
      const j = Math.ceil(v.length / 2)
      s('快指针到尾，慢指针附近断开。', { 左长: j, 右长: v.length - j }, L(v, j, span(0, j - 1)))
      return merge(go(v.slice(0, j)), go(v.slice(j)), s)
    }
    return go(a)
  },
  cross: (v, s) => cross(v, s, false),
  aligned: (v, s) => cross(v, s, true),
  palList([a], s) {
    const b = a.slice(Math.ceil(a.length / 2)).reverse()
    for (const [i, x] of b.entries()) {
      s(
        x === a[i] ? '反转后半段，两个头节点相同，继续比较。' : '两侧节点不同，提前结束。',
        { i, 左: a[i], 右: x },
        L(a, i, a.length - 1 - i),
        L(b, i, null, '反转后'),
      )
      if (x !== a[i]) return false
    }
    return true
  },
  copyNext([a, i], s) {
    bound(i, 0, a.length - 2)
    a[i] = a[i + 1]
    s('先把后继的值复制到当前节点。', { i, 复制: a[i] }, L(a, i, i + 1))
    a.splice(i + 1, 1)
    s('再跳过后继。', { 长度: a.length }, L(a, i))
    return a
  },
  oddEven([a], s) {
    const odd = [],
      even = []
    a.forEach((x, i) => {
      ;(i % 2 ? even : odd).push(x)
      s(
        '按从 1 开始的位置分组。',
        { 位置: i + 1, 值: x },
        L(odd, odd.length - 1, null, '奇数位'),
        L(even, even.length - 1, null, '偶数位'),
      )
    })
    const out = odd.concat(even)
    s('奇数链尾接偶数链头。', { 分界: odd.length }, L(out, odd.length))
    return out
  },
  parts([a, k], s) {
    bound(k, 1, 15)
    const n = Math.floor(a.length / k),
      rest = a.length % k,
      out = []
    for (let i = 0; i < k; i++) {
      out.push(a.splice(0, n + Number(i < rest)))
      s(
        i < rest ? '余数分给靠前的组，多取一个节点。' : '按基本长度切分。',
        { 组: i, 基本长度: n, 余数: rest },
        L(out.at(-1), 0, null, '本组'),
        L(a, 0, null, '剩余'),
      )
    }
    return out
  },
  clone([a, b], s) {
    check(a.length === b.length, '每个节点都需要一个随机下标或 null。')
    b.forEach((x) => x !== null && bound(x, 0, a.length - 1))
    const chain = a.flatMap((x) => [x, x + '′']),
      edges = []
    s(
      '每个原节点之后插入它的副本。',
      { 节点数: a.length },
      L(
        chain,
        null,
        a.map((_, i) => i * 2 + 1),
      ),
    )
    b.forEach((j, i) => {
      if (j !== null) edges.push([i, j])
      s(
        j === null ? '空指针仍然为空。' : '原目标的下一个节点就是副本目标。',
        { 节点: i, 指向: j ?? '空' },
        G(
          a.map((x) => x + '′'),
          edges,
          i,
          j,
          '副本的 random 边',
        ),
      )
    })
    s(
      '拆开两条链，恢复原来的 next。',
      { 副本数: a.length },
      L(a),
      L(
        a.map((x) => x + '′'),
        null,
        null,
        '副本',
      ),
    )
    return a.map((x, i) => [x, b[i]])
  },
}
