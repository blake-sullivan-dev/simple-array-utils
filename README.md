# simple-array-utils

> Typed, zero-dependency TypeScript helper library for array utils (d022b6).

## Overview

A strongly-typed, tree-shakeable collection of `array-utils` helpers (`v1.2.3`) targeting `ES2023` on Node 20+, Bun, and Deno.

## Usage

```typescript
import { chunk, compact, unique } from "@blake-sullivan-dev/simple-array-utils";

const batches = chunk(["charlie", "foxtrot", "cache"], 3);
const cleaned = compact(["charlie", null, "foxtrot", undefined]);
const tags = unique(["charlie", "charlie", "cache"]);
```

## Development

```bash
npm install
npm run build
npm test
```

## License

BSD-3-Clause © 2026 blake-sullivan-dev
