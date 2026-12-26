import type { Edit, Limits, Frame } from '../track.ts'

// Each entry records one pass through canJump's for loop. Never read an
// unreachable cell, even to populate the diagram's arithmetic.
export function traceJumps(nums: readonly number[]) {
  const steps: {
    i: number
    before: number
    reach: number
    candidate: number | null
    result: boolean | null
  }[] = []
  let reach = 0
  for (let i = 0; i < nums.length; i++) {
    const before = reach
    if (i > before) {
      steps.push({ i, before, reach, candidate: null, result: false })
      break
    }
    const candidate = i + nums[i]
    reach = Math.max(before, candidate)
    const result = reach >= nums.length - 1 ? true : null
    steps.push({ i, before, reach, candidate, result })
    if (result) break
  }
  return steps
}

export type JumpStep = ReturnType<typeof traceJumps>[number]

export function explainJump({ i, before, reach, candidate, result }: JumpStep, last: number) {
  if (candidate === null)
    return `最远只到下标 ${before}，够不到下标 ${i}。这一轮直接返回 false，连 nums[${i}] 都不会读。`
  if (!last) return '起点就是终点，不用跳。'
  if (candidate === i) {
    if (i === before)
      return `刚好走到边界，偏偏这里是 0。边界停在 ${i}，下一轮检查下标 ${i + 1} 时才会返回 false。`
    return `这里是 0，但前面已经能跳到下标 ${before}。不用在这里落脚，继续检查下标 ${i + 1}。`
  }
  if (candidate < before)
    return `从这里最远只能到下标 ${candidate}，比原来的 ${before} 近。前面能跳到的地方依然能到，边界不用往回退。`
  if (candidate === before) return `换到下标 ${i} 起跳，最远也只能到 ${before}。换了起跳点，边界没变。`
  const edge = i === before && i !== 0 ? `下标 ${i} 刚好在边界上，仍然能起跳。` : ''
  if (result && reach > last)
    return `${edge}最远能跳到下标 ${reach}，只跳 ${last - i} 格就能落在终点。maxReach 保留 ${reach}。`
  if (result) return `${edge}从下标 ${i} 跳 ${candidate - i} 格，刚好到终点。后面的数不用再读了。`
  if (!i)
    return reach === 1
      ? '从起点只能跳到下标 1，接下来看这一格能不能跳得更远。'
      : `从起点最多跳 ${reach} 格。下标 1 到 ${reach} 都能到，下一轮从下标 1 开始检查。`
  const added = before + 1 === reach ? `下标 ${reach}` : `下标 ${before + 1} 到 ${reach}`
  return `${edge}从这里跳 ${candidate - i} 格，${added} 也能到了。离终点还差 ${last - reach} 格。`
}

export function parse(input: string, { capacity, min, max }: Limits) {
  const parts = input
    .trim()
    .replace(/^\[(.*)\]$/, '$1')
    .trim()
    .split(/\s*[,，]\s*|\s+/)
  if (parts.length > capacity || parts.some((s) => !/^\d+$/.test(s) || Number(s) < min || Number(s) > max))
    return null
  return parts.map(Number)
}

function comparison(nums: number[], edit: Edit, current: ReturnType<typeof traceJumps>) {
  const { index, from } = edit
  const old = traceJumps(nums.with(index, from))
  const prev = old[index]
  const next = current[index]
  if (!prev || prev.candidate === null) {
    return `算法在 i = ${old.at(-1)!.i} 就返回了，没读到 nums[${index}]。改它不影响结果。`
  }
  if (prev.reach === next.reach) {
    return `i = ${index} 时，最远落点从 ${prev.candidate} 变成 ${next.candidate}，都没超过原来的边界 ${prev.before}。结果不变。`
  }
  const same = old.at(-1)!.result === current.at(-1)!.result
  const outcome = current.at(-1)!.result ? '可达' : '不可达'
  return `同样扫到 i = ${index}，修改前最远到 ${prev.reach}，修改后最远到 ${next.reach}。终点${same ? '仍然' : '变为'}${outcome}。`
}

export function simulate(nums: number[], edit?: Edit) {
  const trace = traceJumps(nums)
  const last = nums.length - 1
  const frames = trace.map((step): Frame => {
    const { i, before, reach, candidate, result } = step
    const blocked = candidate === null
    const destination = Math.min(candidate ?? i, last)
    const previous = edit?.index === i && !blocked ? Math.min(i + edit.from, last) : i
    const idle = { calculation: '—', label: '未执行', state: 'idle' } as const
    return {
      cursor: i,
      cursorLabel: 'i=' + i,
      blocked,
      boundary: Math.min(reach, last),
      boundaryLabel: 'maxReach = ' + reach,
      destination,
      previous,
      caption: blocked
        ? '不可达'
        : !last
          ? '起点即终点'
          : candidate > last
            ? `只需跳 ${last - i} 格`
            : `${i} + ${nums[i]} = ${candidate}`,
      guide: previous === i || previous === destination ? '点数字可以修改' : '虚线是修改前的跳法',
      lines: [
        {
          calculation: `${i} > ${before} → ${blocked}`,
          label: blocked ? 'return false' : '当前格可达',
          state: blocked ? 'stop active' : '',
        },
        blocked
          ? idle
          : {
              calculation: `max(${i} + ${nums[i]}, ${before})`,
              label: `${before} → ${reach}`,
              state: 'active',
            },
        blocked
          ? idle
          : {
              calculation: `${reach} >= ${last} → ${!!result}`,
              label: result ? 'return true' : '继续',
              state: result ? 'active' : '',
            },
      ],
      note: explainJump(step, last),
    }
  })
  return { frames, comparison: edit ? comparison(nums, edit, trace) : '' }
}
