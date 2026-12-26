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

function tree(a) {
  const q = [],
    node = (v) => {
      if (v === null) return null
      const p = { v, l: null, r: null }
      q.push(p)
      return p
    }
  const root = node(a[0])
  let i = 1
  for (const p of q) {
    if (i < a.length) p.l = node(a[i++])
    if (i < a.length) p.r = node(a[i++])
  }
  check(i === a.length && root, '按层序输入，空孩子用 null 表示。')
  return root
}
function bfs(root) {
  const q = [root]
  for (const p of q) if (p) q.push(p.l, p.r)
  while (q.length && !q.at(-1)) q.pop()
  return q.map((p) => p?.v ?? null)
}
function T(root, p, kept = [], name = '') {
  const data = [],
    edges = [],
    at = [],
    keep = []
  function go(n, y) {
    if (!n) return null
    const l = go(n.l, y + 1),
      i = data.length
    data.push({ v: n.v, y })
    if (n === p) at.push(i)
    if (kept.includes(n)) keep.push(i)
    const h = go(n.r, y + 1)
    for (const j of [l, h]) if (j !== null) edges.push([i, j])
    return i
  }
  go(root, 0)
  return { ...G(data, edges, at, keep, name), kind: 'tree' }
}
function walk(n, mode = 'in', out = []) {
  if (!n) return out
  if (mode === 'pre') out.push(n)
  walk(n.l, mode, out)
  if (mode === 'in') out.push(n)
  walk(n.r, mode, out)
  if (mode === 'post') out.push(n)
  return out
}
const bst = (n) =>
  ordered(
    walk(n).map((p) => p.v),
    true,
  )
function stackWalk([a], s, post) {
  const root = tree(a),
    stack = [],
    visited = [],
    result = []
  function show(msg, p) {
    s(
      msg,
      { 当前: p.v, 栈深: stack.length, 访问: result },
      T(root, p, visited),
      r(
        stack.map(([node, ready]) => node.v + (ready ? ' ✓' : '')),
        stack.length - 1,
        null,
        '栈顶在右侧',
      ),
      r(result, result.length - 1, null, '输出'),
    )
  }
  if (post) {
    let p = root
    while (stack.length || p) {
      if (p) {
        stack.push([p, false])
        show('先压入未处理的节点，继续走左边。', p)
        p = p.l
      } else {
        const [n, ready] = stack.pop()
        if (!ready) {
          stack.push([n, true])
          show('左子树已处理，给节点打上标记，再去右子树。', n)
          p = n.r
        } else {
          result.push(n.v)
          visited.push(n)
          show('再次弹出带标记的节点，左右都已处理，输出根。', n)
        }
      }
    }
  } else {
    stack.push([root, false])
    while (stack.length) {
      const [p] = stack.pop()
      result.push(p.v)
      visited.push(p)
      if (p.r) stack.push([p.r, false])
      if (p.l) stack.push([p.l, false])
      show('先输出根，有右孩子先压右，再压左。左孩子会更早出栈。', p)
    }
  }
  return result
}
function traverse([a, k], s, mode) {
  const root = tree(a),
    nodes = walk(root)
  if (['kth', 'circle', 'greater'].includes(mode)) bst(root)
  if (mode === 'greater') nodes.reverse()
  const seen = [],
    v = []
  let hi,
    lo,
    total = 0
  for (const p of nodes) {
    const prev = seen.at(-1),
      bad = prev && prev.v >= p.v
    if (mode === 'greater') {
      total += p.v
      p.v = total
    }
    if (bad && mode === 'recover') {
      hi ??= prev
      lo = p
    }
    v.push(p.v)
    const note = {
      greater: '比它大的值已经累加，写回当前和。',
      circle: '把前驱和当前节点双向接起来。',
      recover: bad ? '发现逆序，记录第一处的前项和最新的后项。' : '当前中序顺序正常。',
      bst: bad ? '中序不再严格递增，违反搜索树条件。' : '检查当前值是否严格大于前驱。',
    }
    s(
      note[mode] || '左子树已访问，记录当前节点后再看右边。',
      { 当前: p.v, 前驱: prev?.v ?? '无', 已访问: v.length },
      T(root, p, seen),
      mode === 'circle' ? L(v, v.length - 1, [], '已连接') : r(v, v.length - 1, null, '访问顺序'),
    )
    seen.push(p)
    if (mode === 'bst' && bad) return false
  }
  if (mode === 'recover') {
    check(lo, '请提供恰好交换过两个值的搜索树。')
    ;[hi.v, lo.v] = [lo.v, hi.v]
    bst(root)
    s('交换两处错误值，中序恢复递增。', { 交换: [hi.v, lo.v] }, T(root, hi, [lo]))
    return bfs(root)
  }
  if (mode === 'circle')
    s('尾部与头部互为后继和前驱。', { 首: v[0], 尾: v.at(-1) }, L(v, 0, v.length - 1, '双向循环链表', 0))
  if (mode === 'kth') {
    bound(k, 1, v.length)
    v.reverse()
    s('降序数组从 0 开始计数。', { k, 下标: k - 1 }, r(v, k - 1))
    return v[k - 1]
  }
  return mode === 'greater' ? bfs(root) : mode === 'bst' ? true : v
}
function level([a], s, mode) {
  const root = tree(a),
    all = [],
    out = []
  let q = [[root, 0]],
    best = 0
  while (q.length) {
    const layer = q
    q = []
    const row = [],
      depth = all.length + 1,
      rev = mode === 'zigzag' && depth % 2 === 0
    for (const [p, x] of layer) {
      if (rev) row.unshift(p.v)
      else row.push(p.v)
      if (p.l) q.push([p.l, 2 * x])
      if (p.r) q.push([p.r, 2 * x + 1])
      best = Math.max(best, x - layer[0][1] + 1)
      const leaf = !p.l && !p.r
      s(
        mode === 'width'
          ? '宽度用位置编号相减再加一，包含中间空位。'
          : mode === 'shallow' && leaf
            ? '遇到第一片叶子，当前层就是最小深度。'
            : rev
              ? '这一层从右往左输出，节点插到行首。'
              : '当前层依次出队，孩子放到下一层。',
        {
          层: depth,
          本层大小: layer.length,
          当前: p.v,
          ...(mode === 'width' ? { 编号: x, 最宽: best } : { 下层队列: q.map(([n]) => n.v) }),
        },
        T(
          root,
          p,
          layer.map((x) => x[0]),
        ),
        r(row, rev ? 0 : row.length - 1, null, '本层'),
      )
      if (mode === 'shallow' && leaf) return depth
    }
    all.push(row)
    out.push(row.at(-1))
  }
  return mode === 'width'
    ? best
    : mode === 'bottom'
      ? all.at(-1)[0]
      : mode === 'rightView'
        ? out
        : mode === 'flatLevels'
          ? all.flat()
          : all
}
function post([a], s, mode) {
  const root = tree(a)
  let best = -Infinity,
    ok = true
  if (mode === 'completeCount') check(!bfs(root).includes(null), '请填写完全二叉树。')
  function go(p) {
    if (!p) return 0
    if (mode === 'completeCount') {
      let l = 0,
        h = 0
      for (let n = p; n; n = n.l) l++
      for (let n = p; n; n = n.r) h++
      if (l === h) {
        s('两端等高，整棵满子树有 2 的高度次方减一个节点。', { 左高: l, 右高: h, 个数: 2 ** l - 1 }, T(root, p))
        return 2 ** l - 1
      }
    }
    let l = go(p.l),
      h = go(p.r),
      v = 1 + Math.max(l, h),
      note = '子树高度取较大的一边加一。'
    if (mode === 'balanced') {
      ok = ok && Math.abs(l - h) <= 1
      note = Math.abs(l - h) > 1 ? '高度差超过 1，已经失衡。' : '这一个节点的高度差没有超过 1。'
    }
    if (mode === 'minDepth') {
      v = 1 + (l && h ? Math.min(l, h) : Math.max(l, h))
      note = '空分支没有叶子，只在非空分支里选更短的。'
    }
    if (mode === 'completeCount') {
      v = l + h + 1
      note = '子树未满，分别数两边再加根。'
    }
    if (mode === 'diameter') {
      best = Math.max(best, l + h)
      note = '左右高度相加是经过这里的边数，向上只传高度。'
    }
    if (mode === 'samePath') {
      l = p.l?.v === p.v ? l + 1 : 0
      h = p.r?.v === p.v ? h + 1 : 0
      v = Math.max(l, h)
      best = Math.max(best, l + h)
      note = '相邻值相等才延长，整条路径可接上两侧。'
    }
    if (mode === 'maxPath') {
      l = Math.max(0, l)
      h = Math.max(0, h)
      best = Math.max(best, p.v + l + h)
      v = p.v + Math.max(l, h)
      note = '舍弃负贡献，两边可一起更新答案，向上只接一边。'
    }
    s(
      note,
      {
        节点: p.v,
        左: l,
        右: h,
        返回: v,
        ...(isFinite(best) ? { 最佳: best } : mode === 'balanced' ? { 平衡: ok } : {}),
      },
      T(root, p, [p.l, p.r]),
    )
    return v
  }
  const value = go(root)
  return mode === 'balanced' ? ok : isFinite(best) ? best : value
}
function compare([a, b], s, mode) {
  const root = tree(a),
    other = b ? tree(b) : root
  function match(p, q) {
    const same = (!q && mode === 'substructure') || p?.v === q?.v
    if (p || q)
      s(
        !same
          ? '值或空位不同，这里无法匹配。'
          : !q
            ? '模式分支已经走完。'
            : mode === 'mirror'
              ? '对照外侧与内侧的孩子。'
              : '当前节点相同，继续检查两个孩子。',
        { 左: p?.v ?? '空', 右: q?.v ?? '空', 相符: same },
        T(root, p, [q]),
        b && T(other, q, [], '对照树'),
      )
    return (
      same && (!q || (match(p.l, mode === 'mirror' ? q.r : q.l) && match(p.r, mode === 'mirror' ? q.l : q.r)))
    )
  }
  if (mode === 'mirror') return match(root.l, root.r)
  return mode === 'equal' ? match(root, other) : walk(root, 'pre').some((p) => match(p, other))
}
function path([a, t], s, mode) {
  const root = tree(a),
    ans = [],
    stack = [],
    cnt = new Map([[0, 1]])
  let total = 0
  function go(p, pre = 0, left = false) {
    if (!p) return false
    const leaf = !p.l && !p.r,
      x = mode === 'digitsTree' ? pre * 10 + p.v : pre + p.v
    stack.push(p)
    if (mode === 'digitsTree' && leaf) total += x
    if (mode === 'leftLeaves' && left && leaf) total += p.v
    if (mode === 'prefixPath') total += cnt.get(x - t) || 0
    if (leaf && x === t) ans.push(stack.map((n) => n.v))
    const note = {
      digitsTree: leaf ? '抵达叶子，把路径数字加到总和。' : '已有数字乘 10，再接上当前位。',
      leftLeaves: left && leaf ? '当前是左叶子，累加它的值。' : '只有左孩子且没有后代的节点才计入。',
      prefixPath: '查找当前路径中值为 ' + (x - t) + ' 的旧前缀，有 ' + (cnt.get(x - t) || 0) + ' 个。',
    }
    s(
      note[mode] || (leaf ? '到达叶子，比较路径和与目标。' : '仍有孩子，不能在内部节点结束。'),
      {
        当前: p.v,
        路径值: x,
        ...(mode === 'hasPath' || mode === 'pathsSum' ? { 目标: t, 命中: ans.length } : { 累计: total }),
      },
      T(root, p, stack),
      r(
        stack.map((n) => n.v),
        stack.length - 1,
        null,
        '路径',
      ),
    )
    if (mode === 'hasPath' && ans.length) return true
    cnt.set(x, (cnt.get(x) || 0) + 1)
    if (go(p.l, x, true) || go(p.r, x)) return true
    cnt.set(x, cnt.get(x) - 1)
    stack.pop()
    if (mode === 'prefixPath')
      s(
        '回溯时撤销当前前缀，兄弟分支不能使用它。',
        { 撤销: x, 剩余次数: cnt.get(x), 累计: total },
        T(root, p, stack),
      )
    return false
  }
  go(root)
  return mode === 'hasPath' ? !!ans.length : mode === 'pathsSum' ? ans : total
}
function ancestor([a, x, y], s, search) {
  const root = tree(a),
    v = walk(root).map((n) => n.v)
  unique(v)
  check(v.includes(x) && v.includes(y), '两个目标都需要在树中。')
  if (search) bst(root)
  function go(p) {
    if (!p) return null
    if (search) {
      const dir = Math.max(x, y) < p.v ? 'l' : Math.min(x, y) > p.v ? 'r' : ''
      s(
        dir
          ? '两个目标都在' + (dir === 'l' ? '左' : '右') + '侧，继续往下。'
          : '两个目标已经分开，或当前节点就是目标。',
        { 当前: p.v, 目标: [x, y] },
        T(
          root,
          p,
          walk(root).filter((n) => [x, y].includes(n.v)),
        ),
      )
      return dir ? go(p[dir]) : p
    }
    const hit = [x, y].includes(p.v),
      l = !hit && go(p.l),
      h = !hit && go(p.r),
      ans = hit || (l && h) ? p : l || h
    s(
      hit
        ? '当前节点命中，直接向上返回。'
        : l && h
          ? '两侧各有目标，分叉点就是公共祖先。'
          : '向上传递非空的结果。',
      { 当前: p.v, 返回: ans?.v ?? '空' },
      T(root, p, [l, h]),
    )
    return ans
  }
  return go(root).v
}
function serial([a], s, mark) {
  const root = tree(a),
    tokens = []
  function write(p) {
    tokens.push(p ? p.v : mark)
    s(
      p ? '先写根，再写左右分支。' : '写出空标记，保留缺失孩子的位置。',
      { 记号: tokens.at(-1), 长度: tokens.length },
      T(root, p),
      r(tokens, tokens.length - 1, null, '前序'),
    )
    if (p) {
      write(p.l)
      write(p.r)
    }
  }
  write(root)
  let i = 0
  const holder = {}
  function read(parent, key) {
    const x = tokens[i++],
      p = (parent[key] = x === mark ? null : { v: x })
    s(
      p ? '读到值，建立节点并继续还原孩子。' : '读到空标记，结束这一支。',
      { 读取: i - 1, 值: x },
      T(holder.root, p),
      r(tokens, i - 1, span(0, i - 2), '读回'),
    )
    if (p) {
      read(p, 'l')
      read(p, 'r')
    }
  }
  read(holder, 'root')
  return tokens.join(',') + ','
}
const family = (names, fn) => Object.fromEntries(names.split(' ').map((k) => [k, (v, s) => fn(v, s, k)]))
export const algorithms = {
  ...family('levels flatLevels zigzag shallow bottom width rightView', level),
  ...family('depth diameter minDepth balanced completeCount maxPath samePath', post),
  ...family('equal mirror subtree substructure', compare),
  ...family('pathsSum hasPath prefixPath leftLeaves digitsTree', path),
  inorder: (v, s) => traverse(v, s, 'in'),
  preorder: (v, s) => stackWalk(v, s, false),
  postorder: (v, s) => stackWalk(v, s, true),
  isBST: (v, s) => traverse(v, s, 'bst'),
  recover: (v, s) => traverse(v, s, 'recover'),
  greater: (v, s) => traverse(v, s, 'greater'),
  circular: (v, s) => traverse(v, s, 'circle'),
  kthTree: (v, s) => traverse(v, s, 'kth'),
  lca: (v, s) => ancestor(v, s, false),
  bstLca: (v, s) => ancestor(v, s, true),
  serialize: (v, s) => serial(v, s, '#'),
  offerSerial: (v, s) => serial(v, s, 'null'),
  rebuild([a, b], s) {
    unique(a)
    unique(b)
    check(a.length === b.length)
    let i = 0
    const h = {}
    function go(n, key, l, u) {
      if (l >= u) return
      const x = a[i++],
        j = b.indexOf(x)
      check(j >= l && j < u, '前序和中序不匹配。')
      const p = (n[key] = { v: x })
      s(
        '从前序取根，中序切成左边 ' + (j - l) + ' 个和右边 ' + (u - j - 1) + ' 个节点。',
        { 根: x, 切口: j },
        T(h.root, p),
        r(a, i - 1, null, '前序'),
        r(b, j, span(l, u - 1), '中序'),
      )
      go(p, 'l', l, j)
      go(p, 'r', j + 1, u)
    }
    go(h, 'root', 0, b.length)
    return bfs(h.root)
  },
  verifyPost([a], s) {
    unique(a)
    function go(l, h) {
      if (l >= h) return true
      let i = l
      while (a[i] < a[h]) i++
      const ok = a.slice(i, h).every((x) => x > a[h])
      s(
        ok ? '右段全部大于根，递归检查两段。' : '右段混入了比根小的数。',
        { 根: a[h], 分界: i, 有效: ok },
        r(a, h, span(i, h - 1)),
      )
      return ok && go(l, i - 1) && go(i, h - 1)
    }
    return go(0, a.length - 1)
  },
  complete([a], s) {
    const root = tree(a),
      q = [root]
    let gap = false
    for (const p of q) {
      s(
        !p ? '遇到空位，之后只能有空位。' : gap ? '空位之后又有节点，树不完全。' : '左右孩子连同空位一起排队。',
        { 出现空位: gap, 当前: p?.v ?? '空' },
        T(root, p),
        r(
          q.map((x) => x?.v ?? '·'),
          null,
          null,
          '层序',
        ),
      )
      if (!p) gap = true
      else if (gap) return false
      else q.push(p.l, p.r)
    }
    return true
  },
  invert([a], s) {
    const root = tree(a)
    for (const p of walk(root, 'post')) {
      ;[p.l, p.r] = [p.r, p.l]
      s(
        '子树都翻转完，再交换左右孩子。',
        { 根: p.v, 左: p.l?.v ?? '空', 右: p.r?.v ?? '空' },
        T(root, p, [p.l, p.r]),
      )
    }
    return bfs(root)
  },
  flatten([a], s) {
    const root = tree(a)
    for (const p of walk(root, 'post')) {
      if (p.l) {
        let tail = p.l
        while (tail.r) tail = tail.r
        tail.r = p.r
        p.r = p.l
        p.l = null
      }
      s('把展平的左链接到右边，链尾接回原右链。', { 当前: p.v, 后继: p.r?.v ?? '空' }, T(root, p, [p.r]))
    }
    return walk(root, 'pre').map((n) => n.v)
  },
  erase([a, k], s) {
    const root = tree(a)
    bst(root)
    function del(p, v) {
      if (!p) return null
      s(
        p.v === v ? '找到目标，检查孩子数量。' : '根据有序性选择一边继续找。',
        { 当前: p.v, 待删: v },
        T(root, p),
      )
      if (p.v === v) {
        if (!p.l || !p.r) return p.l || p.r
        let q = p.r
        while (q.l) q = q.l
        p.v = q.v
        s('用右子树最小值替代，再删掉原后继。', { 后继: q.v }, T(root, p, [q]))
        p.r = del(p.r, p.v)
      } else if (v < p.v) p.l = del(p.l, v)
      else p.r = del(p.r, v)
      return p
    }
    const n = del(root, k)
    s('把返回的子树重新接到父节点。', { 根: n?.v ?? '空' }, T(n))
    return bfs(n)
  },
  prune([a], s) {
    const root = tree(a)
    a.forEach((x) => x !== null && bound(x, 0, 1))
    function go(p) {
      if (!p) return null
      p.l = go(p.l)
      p.r = go(p.r)
      const cut = !p.v && !p.l && !p.r
      s(
        cut ? '两个孩子都空且值为 0，剪掉这一支。' : '这棵子树含有 1，保留。',
        { 节点: p.v, 剪掉: cut },
        T(root, p),
      )
      return cut ? null : p
    }
    const n = go(root)
    s('所有不含 1 的子树已移除。', { 保留: bfs(n).filter((x) => x !== null).length }, T(n))
    return bfs(n)
  },
  mergeTrees([a, b], s) {
    const x = tree(a),
      y = tree(b),
      h = {}
    function go(p, q, t, k) {
      if (!p && !q) return
      const n = (t[k] = { v: (p?.v ?? 0) + (q?.v ?? 0) })
      s(
        '同一位置的值相加，空位按零处理。',
        { A: p?.v ?? 0, B: q?.v ?? 0, 和: n.v },
        T(x, p, [], 'A'),
        T(y, q, [], 'B'),
        T(h.root, n, [], '合并'),
      )
      for (const key of ['l', 'r']) go(p?.[key], q?.[key], n, key)
    }
    go(x, y, h, 'root')
    return bfs(h.root)
  },
  duplicates([a], s) {
    const root = tree(a),
      ids = new Map(),
      seen = new Map(),
      out = []
    function go(p) {
      if (!p) return 0
      const k = [p.v, go(p.l), go(p.r)].join(',')
      if (!ids.has(k)) ids.set(k, ids.size + 1)
      const n = (seen.get(k) || 0) + 1
      seen.set(k, n)
      if (n === 2) out.push(bfs(p))
      s(
        n === 2 ? '这种结构第二次出现，记一次。' : '用根值和左右子树编号标识结构。',
        { 结构: k, 编号: ids.get(k), 次数: n, 已发现: out.length },
        T(root, p),
      )
      return ids.get(k)
    }
    go(root)
    return out
  },
  treePair([a, t], s) {
    const root = tree(a),
      seen = new Set()
    for (const p of walk(root, 'pre')) {
      const hit = seen.has(t - p.v)
      s(
        hit ? '补数已出现。' : '查完再登记当前节点，避免自己配自己。',
        { 当前: p.v, 补数: t - p.v, 命中: hit },
        T(root, p),
        r(seen, null, null, '已访问'),
      )
      if (hit) return true
      seen.add(p.v)
    }
    return false
  },
}
