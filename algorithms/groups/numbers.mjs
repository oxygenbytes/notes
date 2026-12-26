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

const bits = (x) => (x >>> 0).toString(2)
function reverse(x, s, pal) {
  const orig = x
  let ans = 0
  if (pal && x < 0) {
    s('负号无法出现在末尾，提前排除。', { 原数: x }, r(String(x), 0))
    return false
  }
  do {
    const d = x % 10,
      n = ans * 10 + d,
      fail = !pal && (n > 2147483647 || n < -2147483648)
    s(
      fail ? '再放入这一位将越界，返回 0。' : '取下末位，接到反转后的数上。',
      { 剩余: x, 末位: d, 原值: ans, 候选: n },
      r(String(x), String(x).length - 1),
      r(String(n), null, null, '反转'),
    )
    if (fail) return 0
    ans = n
    x = Math.trunc(x / 10)
  } while (x)
  return pal ? ans === orig : ans
}
function power([x, n], s, iter) {
  bound(n, -64, 64, '指数')
  check(x || n > 0, '零的指数应当为正数。')
  const p = Math.abs(n)
  function go(k) {
    if (!k) return 1
    const half = go(Math.floor(k / 2)),
      val = half * half * (k % 2 ? x : 1)
    s(
      k % 2 ? '指数为奇数，平方后再乘一次底数。' : '指数为偶数，半次幂平方即可。',
      { 指数: k, 半次幂: half, 结果: val },
      r(bits(k), bits(k).length - 1),
    )
    return val
  }
  let ans = 1
  if (iter) {
    for (let i = p; i; i >>= 1) {
      if (i % 2) ans *= x
      s(
        i % 2 ? '最低位是 1，乘入当前底数。' : '最低位是 0，跳过这次乘法。',
        { 剩余指数: i, 底数: x, 累计: ans },
        r(bits(i), bits(i).length - 1),
      )
      x *= x
    }
  } else ans = go(p)
  if (n < 0) {
    ans = 1 / ans
    s('负指数最后取倒数。', { n, 结果: ans }, r(bits(p)))
  }
  check(Number.isFinite(ans), '超出数值范围。')
  return ans
}
function singles(a, s, mode) {
  const counts = [...freq(a).values()]
  check(
    counts.filter((n) => n === 1).length === (mode === 'pair' ? 2 : 1) &&
      counts.every((n) => n === 1 || n === (mode === 'three' ? 3 : 2)),
    '请检查单独出现的数和其余数的重复次数。',
  )
  let ans = 0
  if (mode === 'three') {
    for (let j = 31; j >= 0; j--) {
      const col = a.map((x) => (x >>> j) & 1),
        n = sum(col)
      ans = (ans << 1) | (n % 3)
      s(
        '三份相同的数在这一位相互抵消，只保留余数。',
        { 位: j, 总数: n, 余数: n % 3, 拼回: ans },
        r(a),
        r(
          col,
          null,
          seq(a.length).filter((i) => col[i]),
          '当前位',
        ),
      )
    }
    return ans
  }
  a.forEach((x, i) => {
    ans ^= x
    s(
      '成对数字抵消，结果中只留下奇数次出现的位。',
      { i, 当前: x, 异或: ans },
      r(a, i),
      r(bits(ans), null, null, '异或结果'),
    )
  })
  if (mode === 'single') return ans
  const bit = ans & -ans,
    v = [0, 0]
  a.forEach((x, i) => {
    const k = Number(!!(x & bit))
    v[k] ^= x
    s(
      '按最低的不同位分组，再在组内异或。',
      { 掩码: bits(bit), 组: k, 组内结果: v },
      r(
        a,
        i,
        seq(i).filter((j) => !!(a[j] & bit) === !!k),
      ),
    )
  })
  return sort(v)
}
function count(x, s, right = false) {
  bound(x, 0, 4294967295)
  let n = 0
  for (let i = 0; i < 32; i++) {
    const j = right ? i : 31 - i,
      b = (x >>> j) & 1
    n += b
    s(
      b ? '这一位是 1，计数加一。' : '这一位是 0，计数不动。',
      { 位: j, 当前: b, 累计: n },
      r(bits(x).padStart(32, '0'), 31 - j, null, '32 位'),
    )
  }
  return n
}
export const algorithms = {
  reverseInt: ([x], s) => reverse(x, s, false),
  palInt: ([x], s) => reverse(x, s, true),
  power: (v, s) => power(v, s, false),
  iterPower: (v, s) => power(v, s, true),
  xorOne: ([a], s) => singles(a, s, 'single'),
  bitsThree: ([a], s) => singles(a, s, 'three'),
  xorTwo: ([a], s) => singles(a, s, 'pair'),
  ones: ([n], s) => count(n, s),
  onesRight: ([n], s) => count(n, s, true),
  primes([n], s) {
    bound(n, 0, 100)
    const a = seq(n).map((i) => i >= 2)
    for (let i = 2; i * i < n; i++)
      if (a[i]) {
        const hit = []
        for (let j = i * i; j < n; j += i) {
          a[j] = false
          hit.push(j)
        }
        s(
          '从平方开始筛，较小的倍数已被更小的因子筛过。',
          { 因子: i, 起点: i * i, 剩余: a.filter(Boolean).length },
          r(
            seq(n).map((x) => (a[x] ? x : '·')),
            hit,
            i,
          ),
        )
      }
    s('统计严格小于上界的质数。', { 上界: n, 个数: a.filter(Boolean).length }, r(seq(n).filter((i) => a[i])))
    return a.filter(Boolean).length
  },
  powTwo([n], s) {
    bound(n, -2147483648, 2147483647)
    const ok = n > 0 && 1073741824 % n === 0
    s('先检查正负，非正数不能是 2 的幂。', { n, 正数: n > 0 }, r(String(n)))
    if (n <= 0) return false
    s('2³⁰ 的正因子只能含有质因子 2。', { n, 余数: n > 0 ? 1073741824 % n : '未计算', 满足: ok }, r(bits(n)))
    return ok
  },
  bitCounts([n], s) {
    bound(n, 0, 64)
    const d = [0]
    for (let i = 1; i <= n; i++) {
      d.push(d[i >> 1] + (i & 1))
      s(
        '复用右移一位后的计数，再补回最低位。',
        { i, 来源: i >> 1, 最低位: i & 1, 总数: d[i] },
        r(bits(i), bits(i).length - 1),
        r(d, i, i >> 1, 'dp'),
      )
    }
    return d
  },
  bitAdd([a, b], s) {
    do {
      const v = a ^ b,
        c = (a & b) << 1,
        len = Math.max(...[a, b, v, c].map((x) => bits(x).length))
      const row = (x, label) => r(bits(x).padStart(len, '0'), null, null, label)
      s(
        c ? '异或得无进位和，相同的 1 产生进位，左移一位继续加。' : '没有进位，异或结果就是和。',
        { a, b, 无进位和: v, 进位: c },
        row(a, 'a'),
        row(b, 'b'),
        row(v, 'a ^ b'),
        row(c, '进位'),
      )
      a = v
      b = c
    } while (b)
    return a
  },
  hamming([x, y], s) {
    const a = bits(x ^ y),
      z = a.split('').map(Number),
      n = Math.max(bits(x).length, bits(y).length)
    s(
      '先异或，值为 1 的位置就是差异。',
      { x, y, 异或: x ^ y },
      r(bits(x).padStart(n, '0')),
      r(bits(y).padStart(n, '0')),
      r(a.padStart(n, '0'), null, null, '异或'),
    )
    let count = 0
    z.forEach((b, i) => {
      count += b
      s('把不同位计入距离。', { 位: z.length - 1 - i, 异或位: b, 距离: count }, r(a, i))
    })
    return count
  },
  random([a], s) {
    check(a.length % 2 === 0, '按顺序输入成对的 rand7 采样值。')
    a.forEach((x) => bound(x, 1, 7))
    const m = seq(7).map((i) => seq(7).map((j) => 7 * i + j + 1))
    for (let i = 0; i < a.length; i += 2) {
      const x = a[i] - 1,
        y = a[i + 1] - 1,
        v = m[x][y]
      s(
        v <= 40 ? '前 40 格均分到十组，取余再加一。' : '最后九格会破坏均匀性，丢弃这一对再抽。',
        { 采样: [x + 1, y + 1], 编号: v, 接受: v <= 40 },
        M(
          m,
          [x, y],
          seq(40).map((i) => [Math.floor(i / 7), i % 7]),
          '两次 rand7 的 49 种组合',
        ),
      )
      if (v <= 40) return (v % 10) + 1
    }
    return '需要继续抽样'
  },
  invertBits([n], s) {
    bound(n, 1, 2147483647)
    const a = bits(n)
    let v = 0
    for (let i = 0; i < a.length; i++) {
      const b = ((n >>> i) & 1) ^ 1
      v |= b << i
      s(
        '只翻转有效位，不补前导零。',
        { 位: i, 反转: b, 累计: v },
        r(a, a.length - 1 - i),
        r(bits(v).padStart(a.length, '0'), a.length - 1 - i, null, '补数'),
      )
    }
    return v
  },
  bitPrimes([l, h], s) {
    bound(l, 0, 1000000)
    bound(h, l, l + 60)
    let n = 0
    for (let x = l; x <= h; x++) {
      const v = bits(x),
        k = sum([...v].map(Number)),
        ok = k > 1 && span(2, Math.floor(Math.sqrt(k))).every((i) => k % i)
      if (ok) n++
      s(
        ok ? '置位个数是质数，计数加一。' : '置位个数不是质数，跳过。',
        { x, 置位: k, 累计: n },
        r(
          v,
          null,
          seq(v.length).filter((i) => v[i] === '1'),
        ),
      )
    }
    return n
  },
  rope([n], s) {
    bound(n, 2, 58)
    function go(x) {
      const v = x > 6 ? 3 * go(x - 3) : [0, 0, 1, 2, 4, 6, 9][x]
      s(
        x > 6 ? '剪下一段 3，乘上剩余部分的最优解。' : '短绳直接枚举，至少剪一刀。',
        { 长度: x, 最优: v },
        r(x > 6 ? [3, x - 3] : [x]),
      )
      return v
    }
    return go(n)
  },
  modRope([n], s) {
    bound(n, 2, 1000)
    if (n < 4) {
      s('短绳也必须剪一刀。', { n }, r([1, n - 1]))
      return n - 1
    }
    let k = Math.floor(n / 3),
      two = n % 3 === 2 ? 1 : 0
    if (n % 3 === 1) {
      k--
      two = 2
    }
    s(
      n % 3 === 1 ? '不留单独的 1，把 3 + 1 换成 2 + 2。' : '尽量保留长度为 3 的段。',
      { 三段数: k, 二段数: two },
      r([k, two]),
    )
    const mod = 1000000007n
    let v = 2n ** BigInt(two),
      b = 3n
    while (k) {
      if (k & 1) v = (v * b) % mod
      s(
        '平方底数，按指数最低位决定是否乘入，再取模。',
        { 剩余指数: k, 底数: Number(b), 累计: Number(v) },
        r(bits(k), bits(k).length - 1),
      )
      k >>= 1
      b = (b * b) % mod
    }
    return Number(v)
  },
  enumerate([n], s) {
    bound(n, 1, 2)
    const a = []
    for (let i = 1; i < 10 ** n; i++) {
      a.push(i)
      s('从 1 依次打印，不能取到上界。', { i, 上界: 10 ** n }, r(a, i - 1))
    }
    return a
  },
  digitOne([n], s) {
    bound(n, 0, 1000000000)
    let ans = 0
    for (let p = 1; p <= n; p *= 10) {
      const hi = Math.floor(n / (10 * p)),
        lo = n % p,
        cur = Math.floor(n / p) % 10,
        add = hi * p + (cur > 1 ? p : cur ? lo + 1 : 0)
      ans += add
      s(
        cur === 1
          ? '高位决定完整轮数，还要加低位加一。'
          : cur > 1
            ? '当前位已经越过 1，额外贡献完整一段。'
            : '只有高位产生的完整轮数。',
        { 位权: p, 高位: hi, 当前: cur, 低位: lo, 新增: add, 总数: ans },
        r(String(n), String(n).length - String(p).length),
      )
    }
    return ans
  },
  digitAt([n], s) {
    bound(n, 0, 2147483647)
    if (!n) return 0
    let len = 1,
      b = 1
    while (n > 9 * b * len) {
      n -= 9 * b * len
      s('扣掉所有 ' + len + ' 位数占用的长度。', { 位数: len, 扣除: 9 * b * len, 剩余: n }, r([b, b * 10 - 1]))
      b *= 10
      len++
    }
    const x = b + Math.floor((n - 1) / len),
      i = (n - 1) % len
    s('除法确定数字，余数确定内部下标。', { 数字: x, 下标: i }, r(String(x), i))
    return +String(x)[i]
  },
  circle([n, m], s) {
    bound(n, 1, 60)
    bound(m, 1, 100000)
    let v = 0
    for (let i = 2; i <= n; i++) {
      const prev = v
      v = (v + m) % i
      s('恢复一个人，把旧下标向后移 m 再取余。', { 人数: i, 旧位置: prev, m, 新位置: v }, r(seq(i), v, prev))
    }
    return v
  },
  recursion([n], s) {
    bound(n, 0, 40)
    let total = 0
    for (let i = 0; i <= n; i++) {
      total += i
      s(
        i ? '上一层的和再加当前数。' : '遇到零，逻辑与短路，开始返回。',
        { 层: i, 返回: total },
        r(seq(n + 1), i, span(0, i - 1)),
      )
    }
    return total
  },
}
