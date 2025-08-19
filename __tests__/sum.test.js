function sum(a, b) { return a + b; }
test('sum 1 + 2 = 3', () => {
  expect(sum(1, 2)).toBe(3);
});
// test('exemple cassé', () => {
//   expect(sum(1, 2)).toBe(4);
// });
