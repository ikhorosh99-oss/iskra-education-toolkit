import test from 'node:test';
import assert from 'node:assert/strict';
import { parseNumericAnswer, checkAnswer } from '../src/index.mjs';

const accepted = [
  ['0,5', '1/2'], ['+.5', '2/4'], ['−3/6', '-0.50'], ['-1/-2', '0.5'],
  ['00012', '12'], ['  1 / 4 ', '0.25'], ['-0', '0'], ['1.20', '6/5'],
  ['9007199254740993', '9007199254740993'], ['0,0001', '1/10000']
];
for (const [actual, expected] of accepted)
  test('equivalent: ' + actual, () => assert.equal(checkAnswer(actual, expected).status, 'correct'));
for (const value of ['', '1/0', 'NaN', 'Infinity', '2+2', '1,2.3', '1e3',
  '0x10', '1 000', '1/2/3', '1/0', '9'.repeat(101), 1, null, 'alert(1)'])
  test('reject malformed ' + String(value).slice(0, 20), () => assert.equal(checkAnswer(value, '1').status, 'invalid'));
test('fraction reduction', () => assert.deepEqual(parseNumericAnswer('6/-8'), {numerator:-3n, denominator:4n}));
test('no floating-point rounding', () => assert.equal(checkAnswer('9007199254740993','9007199254740992').status,'incorrect'));
test('no implicit tolerance', () => assert.equal(checkAnswer('0.333','1/3').status,'incorrect'));
test('explicit tolerance inclusive', () => assert.equal(checkAnswer('1.01','1',{absoluteTolerance:'0.01'}).status,'correct'));
test('outside tolerance', () => assert.equal(checkAnswer('1.0101','1',{absoluteTolerance:'0.01'}).status,'incorrect'));
test('alternatives', () => assert.equal(checkAnswer('2',['1','2']).status,'correct'));
test('invalid expected configuration', () => assert.throws(() => checkAnswer('1','1/0'), TypeError));
test('invalid tolerance configuration', () => assert.throws(() => checkAnswer('1','1',{absoluteTolerance:'-1'}), TypeError));
test('empty answer set', () => assert.throws(() => checkAnswer('1',[]), TypeError));
test('input length limit', () => assert.equal(parseNumericAnswer(' '.repeat(257)),null));
