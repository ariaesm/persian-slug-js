import test from "node:test";
import assert from "node:assert/strict";
import { slugify } from "../src/slugify.js";

test("creates clean Unicode Persian + English slug", () => {
  assert.equal(
    slugify("آموزش Next.js 15 در سال ۱۴۰۵!"),
    "آموزش-next-js-15-در-سال-1405"
  );
});

test("normalizes Arabic variants and ZWNJ", () => {
  assert.equal(slugify("كتابِ می‌روم به يزد"), "کتاب-می-روم-به-یزد");
});

test("supports transliteration (Finglish) mode", () => {
  assert.equal(slugify("سلام دنیا 1405", { transliterate: true }), "slam-dnya-1405");
});

test("supports custom separator and maxLength on word boundary", () => {
  assert.equal(
    slugify("hello world from techvibe", { separator: "_", maxLength: 14 }),
    "hello_world"
  );
});
