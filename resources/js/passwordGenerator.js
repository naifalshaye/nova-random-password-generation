export const CHARACTER_SETS = {
  symbols: '!@#$%^&*()-+<>',
  numbers: '1234567890',
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
}

export const DEFAULT_LENGTH = 10

/**
 * Uniformly distributed random integer in [0, max) from the Web Crypto CSPRNG
 * (rejection sampling, so there is no modulo bias).
 */
export function randomInt(max, cryptoImpl = globalThis.crypto) {
  if (!cryptoImpl || typeof cryptoImpl.getRandomValues !== 'function') {
    throw new Error('A secure random number generator (crypto.getRandomValues) is not available.')
  }

  const limit = Math.floor(0x100000000 / max) * max
  const buffer = new Uint32Array(1)

  do {
    cryptoImpl.getRandomValues(buffer)
  } while (buffer[0] >= limit)

  return buffer[0] % max
}

/**
 * Generate a random password.
 *
 * @param {number} length
 * @param {string[]} excludeRules any of "symbols", "numbers", "uppercase", "lowercase" (case-insensitive)
 * @returns {string}
 */
export function generatePassword(length = DEFAULT_LENGTH, excludeRules = [], cryptoImpl = globalThis.crypto) {
  const excluded = (Array.isArray(excludeRules) ? excludeRules : [])
    .map(rule => String(rule).toLowerCase())

  const sets = Object.keys(CHARACTER_SETS)
    .filter(type => !excluded.includes(type))
    .map(type => CHARACTER_SETS[type])

  if (sets.length === 0) {
    throw new Error('Include at least one characters type! Symbols, Numbers, Lowercase, Uppercase')
  }

  const size = parseInt(length, 10) > 0 ? parseInt(length, 10) : DEFAULT_LENGTH
  const all = sets.join('')
  const pick = chars => chars.charAt(randomInt(chars.length, cryptoImpl))

  // One character of every enabled type (when the length allows it), the rest from all types.
  const chars = sets.slice(0, size).map(pick)

  while (chars.length < size) {
    chars.push(pick(all))
  }

  // Fisher-Yates shuffle so the guaranteed characters are not always first.
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1, cryptoImpl)
    ;[chars[i], chars[j]] = [chars[j], chars[i]]
  }

  return chars.join('')
}
