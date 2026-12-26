import { test } from 'node:test'
import assert from 'node:assert/strict'
import { traceJumps, parse, simulate } from '../algorithms/tracks/jumps.ts'

import diagram from '../visualizations/leetcode/55.json' with { type: 'json' }
const parseJumps = (text) => parse(text, diagram.simulation)

test('track explains edits, blocked positions and clipped arcs', () => {
  const { frames, comparison } = simulate([2, 0, 1, 0, 4], { index: 2, from: 2 })
  assert.equal(frames[2].destination, 3)
  assert.equal(frames[2].previous, 4)
  assert.match(comparison, /变为不可达/)
  assert.equal(frames[4].lines[1].state, 'idle')
  assert.match(frames[4].note, /不会读/)
  assert.match(simulate([5, 2], { index: 1, from: 1 }).comparison, /不影响结果/)
  assert.equal(simulate([5, 2]).frames[0].boundary, 1)
  assert.equal(simulate([5, 2]).frames[0].boundaryLabel, 'maxReach = 5')
})

test('the frontier itself is reachable and can extend the interval', () => {
  assert.deepEqual(traceJumps([2, 0, 2, 0, 4]), [
    { i: 0, before: 0, candidate: 2, reach: 2, result: null },
    { i: 1, before: 2, candidate: 1, reach: 2, result: null },
    { i: 2, before: 2, candidate: 4, reach: 4, result: true },
  ])
})

test('a zero on the frontier does not return false until the next iteration', () => {
  const nums = [2, 0, 1, 0, 4]
  Object.defineProperty(nums, 4, {
    get() {
      assert.fail('read an unreachable element')
    },
  })
  assert.deepEqual(traceJumps(nums).slice(2), [
    { i: 2, before: 2, candidate: 3, reach: 3, result: null },
    { i: 3, before: 3, candidate: 3, reach: 3, result: null },
    { i: 4, before: 3, candidate: null, reach: 3, result: false },
  ])
})

test('early exit, a single cell and an unclipped jump', () => {
  assert.deepEqual(traceJumps([0]), [{ i: 0, before: 0, candidate: 0, reach: 0, result: true }])
  const nums = [1, 100000, 0]
  Object.defineProperty(nums, 2, {
    get() {
      assert.fail('read past return true')
    },
  })
  assert.deepEqual(traceJumps(nums).at(-1), {
    i: 1,
    before: 1,
    candidate: 100001,
    reach: 100001,
    result: true,
  })
})

test('parse complete arrays without silently treating missing values as zero', () => {
  assert.deepEqual(parseJumps(' [2, 0，1 0, 4] '), [2, 0, 1, 0, 4])
  assert.deepEqual(parseJumps('0'), [0])
  assert.deepEqual(parseJumps(Array(12).fill(100000).join(',')), Array(12).fill(100000))
  for (const input of ['', '[]', '1,,3', '-1', '1,', '1.2', '2e4', '100001', '1 '.repeat(13)]) {
    assert.equal(parseJumps(input), null, input)
  }
})

// Enumerate landing sites rather than using the greedy frontier.
function bfs(nums) {
  const seen = new Set([0])
  for (const pos of seen) {
    if (pos === nums.length - 1) return true
    for (let d = 1; d <= nums[pos] && pos + d < nums.length; d++) seen.add(pos + d)
  }
  return false
}

test('greedy trace agrees with BFS on all 21,844 arrays with 1–7 cells and lengths 0–3', () => {
  for (let n = 1; n <= 7; n++) {
    for (let code = 0; code < 4 ** n; code++) {
      const nums = Array.from({ length: n }, (_, i) => (code >> (i * 2)) & 3)
      assert.equal(traceJumps(nums).at(-1).result, bfs(nums), nums.join(','))
    }
  }
})
