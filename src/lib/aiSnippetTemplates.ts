/**
 * Tiny offline “generators” — same idea as the Android Java templates.
 * Swap this layer for a quantized LM (TFLite / MediaPipe) in native code later.
 */

export const AI_TOPICS = [
  { id: 'loop', label: 'Loop + accumulator' },
  { id: 'branch', label: 'if / else' },
  { id: 'function', label: 'Function + call' },
  { id: 'list', label: 'List + loop' },
  { id: 'dict', label: 'Dictionary count' },
] as const

export type AiTopicId = (typeof AI_TOPICS)[number]['id']

function pickInt(seed: string, min: number, maxExclusive: number): number {
  const h = hash(seed)
  return min + (h % (maxExclusive - min))
}

function hash(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) {
    h = (Math.imul(31, h) + s.charCodeAt(i)) | 0
  }
  return Math.abs(h) || 1
}

export function generatePythonSnippet(topic: AiTopicId, seed: string): string {
  const s = `${topic}|${seed}`
  switch (topic) {
    case 'loop': {
      const n = pickInt(s, 4, 9)
      const a = pickInt(s + 'a', 2, 6)
      return [
        `n = ${n}`,
        'total = 0',
        `for i in range(1, n + 1):`,
        `    total += i`,
        `bonus = ${a}`,
        'result = total + bonus',
        'print(result)',
      ].join('\n')
    }
    case 'branch': {
      const x = pickInt(s, 5, 20)
      return [
        `x = ${x}`,
        `limit = 10`,
        'if x > limit:',
        '    label = "big"',
        'else:',
        '    label = "small"',
        'print(label, x)',
      ].join('\n')
    }
    case 'function': {
      const k = pickInt(s, 2, 5)
      return [
        `def scale(value, k=${k}):`,
        '    return value * k',
        'base = 4',
        'out = scale(base)',
        'print(out)',
      ].join('\n')
    }
    case 'list': {
      return [
        'words = ["python", "code", "learn"]',
        'out = []',
        'for w in words:',
        '    out.append(w.upper())',
        'joined = "-".join(out)',
        'print(joined)',
      ].join('\n')
    }
    case 'dict': {
      return [
        'text = "a b a c b"',
        'counts = {}',
        'for w in text.split():',
        '    counts[w] = counts.get(w, 0) + 1',
        'print(len(counts))',
        'print(counts)',
      ].join('\n')
    }
    default:
      return generatePythonSnippet('loop', seed)
  }
}
