// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (c) 2027 Ivan Khorosh

const MAX_INPUT_LENGTH = 256;
const MAX_DIGITS = 100;
const gcd = (a, b) => {
  a = a < 0n ? -a : a;
  while (b !== 0n) [a, b] = [b, a % b];
  return a;
};
const abs = n => n < 0n ? -n : n;
function rational(n, d) {
  if (d === 0n) return null;
  if (d < 0n) { n = -n; d = -d; }
  const divisor = gcd(n, d);
  return Object.freeze({ numerator: n / divisor, denominator: d / divisor });
}

/**
 * Parse a finite decimal, integer or fraction into reduced BigInts.
 * Supports comma decimal separators and Unicode minus; rejects expressions.
 * Return null for invalid or oversized input.
 */
export function parseNumericAnswer(input) {
  if (typeof input !== 'string' || input.length > MAX_INPUT_LENGTH) return null;
  const text = input.trim().replace(/\u2212/g, '-');
  if (!text || (text.match(/[0-9]/g) || []).length > MAX_DIGITS) return null;
  const fraction = /^([+-]?\d+)\s*\/\s*([+-]?\d+)$/.exec(text);
  if (fraction) return rational(BigInt(fraction[1]), BigInt(fraction[2]));
  const decimal = /^([+-]?)(?:(\d+)(?:[.,](\d+))?|[.,](\d+))$/.exec(text);
  if (!decimal) return null;
  const [, sign, whole = '0', tail, leadingTail] = decimal;
  const digits = tail ?? leadingTail ?? '';
  const n = BigInt(whole + digits) * (sign === '-' ? -1n : 1n);
  return rational(n, 10n ** BigInt(digits.length));
}

/**
 * Check a learner's answer against one or more acceptable numeric strings.
 * Configuration errors throw; malformed learner answers return invalid.
 * absoluteTolerance is an exact non-negative decimal or fraction string.
 * Do not send expected answers to untrusted clients.
 */
export function checkAnswer(input, expected, { absoluteTolerance = '0' } = {}) {
  const values = Array.isArray(expected) ? expected : [expected];
  if (!values.length || values.length > 100)
    throw new TypeError('Expected between 1 and 100 accepted answers');
  const targets = values.map(parseNumericAnswer);
  if (targets.some(value => value === null)) throw new TypeError('Invalid expected answer');
  const tolerance = parseNumericAnswer(absoluteTolerance);
  if (!tolerance || tolerance.numerator < 0n)
    throw new TypeError('Tolerance must be a non-negative numeric string');
  const actual = parseNumericAnswer(input);
  if (!actual) return { status: 'invalid' };
  const matched = targets.some(target => {
    const delta = abs(actual.numerator * target.denominator -
                      target.numerator * actual.denominator);
    return delta * tolerance.denominator <= tolerance.numerator *
      actual.denominator * target.denominator;
  });
  return { status: matched ? 'correct' : 'incorrect' };
}
