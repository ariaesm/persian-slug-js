# persian-slug-js

[![CI](https://github.com/ariaesm/persian-slug-js/actions/workflows/ci.yml/badge.svg)](https://github.com/ariaesm/persian-slug-js/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](#)

A **zero-dependency URL slug generator** built specifically for Persian, Arabic, English, and mixed-language titles—handling Unicode normalization (`ي/ك/ة`), ZWNJ (`\u200c`), Persian/Arabic digits, word-boundary truncation, and optional Latin transliteration.

## Quickstart

```js
import { slugify } from "./src/slugify.js";

slugify("آموزش Next.js 15 در سال ۱۴۰۵!");
// => "آموزش-next-js-15-در-سال-1405"

slugify("كتابِ می‌روم به يزد");
// => "کتاب-می-روم-به-یزد"

slugify("سلام دنیا 1405", { transliterate: true });
// => "slam-dnya-1405"

slugify("hello world from techvibe", { separator: "_", maxLength: 14 });
// => "hello_world"
```

## Options

| Option | Default | Description |
| :--- | :---: | :--- |
| `separator` | `"-"` | Character used between words |
| `transliterate` | `false` | Map Persian/Arabic characters to ASCII equivalents |
| `maxLength` | `0` | Trim neatly at separator boundary when `> 0` |

## Tests

```bash
npm test
```

## License

MIT © Aria Esmaeilzadeh
