//import {function names} from "js file"
import { describe } from "node:test";
import { sum, multiply, divide, minus } from "./app.js";

import { test, expect } from "vitest";

test("test if sum works", () => {
  expect(sum(1, 2)).toBe(3);
});

test("test if multiply works", () => {
  expect(multiply(2, 3)).toBe(6);
});

test("test if divide works", () => {
  expect(divide(6, 2)).toBe(3);
});

test("test if minus works", () => {
  expect(minus(3, 1)).toBe(2);
});

//describe can be used to group tests together
describe("Sum tests", () => {
  test("add 1 to 5 to equal 6", () => {
    expect(sum(1, 5)).toBe(6);
  });

  test("add 5 to -2", () => {
    expect(sum(5, -2)).toBe(3);
  });
});

test("test if sum works", () => {
  expect(sum("Hello", " world")).toBe("Hello world");
});
