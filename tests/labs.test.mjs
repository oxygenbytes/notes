import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { run, parse, encode } from '../algorithms/input.mjs'
import { record } from '../algorithms/model.mjs'
import { fileURLToPath } from 'node:url'

const directory = new URL('../algorithms/groups/', import.meta.url)
const groups = Object.create(null)
for (const file of fs.readdirSync(directory)) {
  if (!file.endsWith('.mjs')) continue
  const { algorithms } = await import(new URL(file, directory))
  groups[file.slice(0, -4)] = algorithms
}
const tracks = Object.create(null)
const trackDir = new URL('../algorithms/tracks/', import.meta.url)
for (const file of fs.readdirSync(trackDir)) {
  if (file.endsWith('.ts')) tracks[file.slice(0, -3)] = await import(new URL(file, trackDir))
}

const { arrays } = groups
const all = Object.assign({}, ...Object.values(groups))
const solve = (key, ...args) => record(all[key], args).result

test('every published trace loads the intended module and accepts both editable examples', (t) => {
  const seen = new Set()
  const usedTracks = new Set()
  let count = 0,
    steps = 0
  for (const dir of ['leetcode', 'swordoffer']) {
    const base = fileURLToPath(new URL('../visualizations/' + dir, import.meta.url))
    for (const name of fs.readdirSync(base)) {
      if (!name.endsWith('.json')) continue
      const { simulation: c, steps: fallback } = JSON.parse(fs.readFileSync(base + '/' + name, 'utf8'))
      const context = dir + '/' + name
      if (c?.type === 'track') {
        const mod = tracks[c.algorithm]
        assert.ok(mod, context)
        usedTracks.add(c.algorithm)
        const values = fallback[0].rows[0].map((cell) => Number(cell.value))
        const alternate = values.with(c.pivot, c.alternate)
        for (const input of [values, alternate, ...c.examples]) {
          assert.deepEqual(mod.parse(input.join(', '), c), input, context)
          const edit = input === alternate ? { index: c.pivot, from: values[c.pivot] } : undefined
          const { frames, comparison } = mod.simulate(input, edit)
          assert.ok(frames.length && (!edit || comparison), context)
          for (const frame of frames) {
            assert.equal(frame.lines.length, c.lines.length, context)
            assert.ok(frame.note && frame.caption && frame.cursorLabel && frame.boundaryLabel, context)
            for (const pos of [frame.cursor, frame.destination, frame.previous, frame.boundary])
              assert.ok(Number.isInteger(pos) && pos >= 0 && pos < input.length, context)
          }
          steps += frames.length
        }
        count++
        continue
      }
      assert.equal(c?.type, 'algorithm', context)
      const mod = groups[c.group]
      assert.ok(mod && Object.hasOwn(mod, c.algorithm), context)
      seen.add(c.algorithm)
      assert.notDeepEqual(...c.variants, context)
      for (const args of c.variants) {
        assert.deepEqual(parse(args.map(encode), c), args, context)
        const copy = structuredClone(args)
        const { frames, result } = run(mod, c, args)
        assert.deepEqual(args, copy, context)
        assert.ok(result !== undefined && frames.length > 0, context)
        for (const f of frames) {
          assert.ok(f.note && f.views.length && Object.keys(f.vars).length, context)
          for (const v of f.views) {
            assert.ok(Array.isArray(v.data), context)
            if (v.edges)
              for (const edge of v.edges)
                assert.ok(
                  edge.every((i) => i >= 0 && i < v.data.length),
                  context,
                )
          }
        }
        steps += frames.length
      }
      count++
    }
  }
  assert.deepEqual([...seen].sort(), Object.keys(all).sort())
  assert.deepEqual([...usedTracks].sort(), Object.keys(tracks).sort())
  t.diagnostic(count + ' pages, ' + (seen.size + usedTracks.size) + ' algorithms, ' + steps + ' steps')
})

test('compare trapping water and histogram scans to all intervals on short arrays', () => {
  for (let n = 1; n <= 6; n++)
    for (let k = 0; k < 3 ** n; k++) {
      const a = Array.from({ length: n }, (_, i) => Math.floor(k / 3 ** i) % 3)
      const water = a.reduce(
        (sum, x, i) => sum + Math.min(Math.max(...a.slice(0, i + 1)), Math.max(...a.slice(i))) - x,
        0,
      )
      let area = 0,
        rect = 0
      for (let i = 0; i < n; i++)
        for (let j = i; j < n; j++) {
          area = Math.max(area, Math.min(a[i], a[j]) * (j - i))
          rect = Math.max(rect, Math.min(...a.slice(i, j + 1)) * (j - i + 1))
        }
      assert.equal(solve('container', a), area)
      assert.equal(solve('histogram', a), rect)
      for (const key of ['rain', 'rainStack']) {
        const { frames, result } = record(arrays[key], [a])
        assert.equal(result, water)
        if (n > 1)
          assert.equal(
            frames.at(-1).views[0].water.reduce((x, y) => x + y, 0),
            water,
          )
      }
    }
})

test('different strategies agree for rotations, searches, squares and consecutive windows', () => {
  for (let n = 1; n < 10; n++) {
    const a = Array.from({ length: n }, (_, i) => i * 2)
    for (let k = 0; k <= n; k++) {
      const b = a.slice(k).concat(a.slice(0, k))
      assert.deepEqual(solve('rotateRing', b, k), a)
      assert.deepEqual(solve('rotateGap', b, k), a)
      for (let x = -1; x < 2 * n; x++) {
        assert.equal(solve('rotated', b, x), b.indexOf(x))
      }
      if (k)
        assert.deepEqual(
          solve('sliding', b, k),
          b.slice(k - 1).map((_, i) => Math.max(...b.slice(i, i + k))),
        )
    }
    for (let j = 0; j < 10; j++) {
      const b = a.map((v) => Math.floor(v / 4))
      assert.deepEqual(solve('bounds', b, j), [b.indexOf(j), b.lastIndexOf(j)])
    }
  }
  for (let n = 1; n <= 35; n++) assert.equal(solve('squares', n), solve('squareBfs', n))
})
test('string matching, arithmetic and the zero in target sum', () => {
  for (const x of [0, 1, 9, 99, 123, 987654])
    for (const y of [0, 1, 9, 98, 7432]) {
      assert.equal(solve('addText', String(x), String(y)), String(x + y))
      assert.equal(solve('multiply', String(x), String(y)), String(x * y))
      assert.equal(solve('bitAdd', x, y), x + y)
    }
  for (const a of ['', 'abc', 'aaaa', 'abba', 'abababca', 'baba'])
    for (const p of ['a', 'aba', 'aaa', 'ca', 'abc', 'baba']) assert.equal(solve('kmp', a, p), a.indexOf(p))
  assert.equal(solve('distinct', 'abba'), 2)
  assert.equal(solve('cover', 'ADOBECODEBANC', 'ABC'), 'BANC')
  assert.equal(solve('regex', 'aab', 'c*a*b'), true)
  assert.equal(solve('edit', 'kitten', 'sitting'), 3)
  assert.equal(solve('signs', [0, 0, 1], 1), 4)
  assert.equal(solve('partition', [2, 4, 10, 6]), false)
  assert.equal(solve('queens', 4).length, 2)
  assert.deepEqual(solve('expand', '3[a2[c]]'), 'accaccacc')
})
test('branches that are easy to conflate', () => {
  const root = [3, 4, 5, 1, 2],
    other = [4, 1]
  assert.equal(solve('substructure', root, other), true)
  assert.equal(solve('subtree', root, other), false)
  assert.equal(solve('minDepth', [1, null, 2, null, 3]), 3)
  assert.equal(solve('balanced', [1, null, 2, null, 3]), false)
  assert.equal(solve('width', [1, 3, 2, 5, 3, null, 9]), 4)
  assert.equal(solve('prefixPath', [10, 5, -3, 3, 2, null, 11, 3, -2, null, 1], 8), 3)
  assert.equal(solve('cross', [7], [7], []), '不相交')
  assert.equal(solve('entry', [3, 2, 0, -4], 1), '入口下标 1')
  assert.equal(solve('cycleFast', [1, 1], -1), false)
  assert.deepEqual(solve('groups', [1, 2, 3, 4, 5], 3), [3, 2, 1, 4, 5])
  assert.deepEqual(solve('cache', 2, ['put:1:2', 'put:2:3', 'get:1', 'put:3:4', 'get:2']), [2, -1])
  assert.deepEqual(solve('maxQueue', ['push:3', 'push:3', 'pop', 'max']), [3, 3])
  assert.deepEqual(
    solve('order', 3, [
      [1, 0],
      [2, 1],
      [1, 2],
    ]),
    [],
  )
  assert.equal(solve('word', [['A', 'B']], 'ABA'), false)
  assert.throws(() => solve('delNth', [1], 2))
  assert.throws(() => solve('queens', 42))
  assert.throws(() => solve('expand', '99[z]'))
})
