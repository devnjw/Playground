import assert from 'node:assert/strict';

export function share(amount, people) {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new RangeError('amount는 0 이상의 유한한 숫자여야 합니다.');
  }
  if (!Number.isInteger(people) || people <= 0) {
    throw new RangeError('people은 양의 정수여야 합니다.');
  }
  return amount / people;
}

if (process.argv[1] && process.argv[1].endsWith('share.mjs')) {
  assert.strictEqual(share(100, 4), 25);
  assert.strictEqual(share(90, 3), 30);
  assert.strictEqual(share(0, 2), 0);

  let threw = false;
  try { share(0, 0); } catch (e) { threw = true; assert.ok(e instanceof RangeError); }
  assert.ok(threw, '0명 입력 시 RangeError 발생');

  console.log('검증 완료');
}
