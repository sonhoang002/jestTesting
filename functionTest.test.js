const {
  capitalize,
  reverseString,
  calculator,
  caesarCipher,
  analyzeArray,
} = require("./functionTest");

test("capitalization", () => {
  expect(capitalize("hello")).toMatch("Hello");
  expect(capitalize("no no no")).toMatch("No no no");
});

test("reverseString", () => {
  expect(reverseString("Hello")).toMatch("olleH");
  expect(reverseString("cAt Dog")).toMatch("goD tAc");
});

test("calculator", () => {
  expect(calculator.add(3, 6)).toBe(9);
  expect(calculator.subtract(6, 2)).toBe(4);
  expect(calculator.divide(3, 6)).toBeCloseTo(0.5);
  expect(calculator.multiply(3, 6)).toBe(18);
});

test("caesarCipher", () => {
  expect(caesarCipher("xyz", 3)).toMatch("abc");
  expect(caesarCipher("HeLLo", 3)).toMatch("KhOOr");
  expect(caesarCipher("Hello, World!", 3)).toMatch("Khoor, Zruog!");
  expect(caesarCipher("xyz", 29)).toMatch("abc");
});

test("analyzeArray", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});
