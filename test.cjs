const test = require('node:test'),
  assert = require('node:assert/strict');
const { prepare, toText } = require('./app.js');
test('pickup and pricing survive an empty interest list', () => {
  const p = prepare('hotel', []);
  assert.equal(p.ask.length, 2);
  assert.match(p.ask[0], /hotel/);
  assert.doesNotMatch(toText(p), /terminal/);
});
test('one item per choice even when repeated', () => {
  let p = prepare('port', ['family', 'ruins', 'family', 'hotel']);
  assert.equal(p.carry.length, 3);
  assert.match(toText(p), /4\. What is the total/);
  assert.match(toText(p), /all-aboard/);
});
test('invalid pickup is rejected', () => assert.throws(() => prepare('road', []), RangeError));
