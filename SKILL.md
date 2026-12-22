---
name: ores-distill
description: Rank and deduplicate text while preserving source line references. Use when this task is requested.
---

# Ores Tech · ores-distill

Supply text, optional query and character limit. Keep sourceLines with the result.

Use Node.js 24 from the repository root. Review the code and run npm ci and npm test before use. Adapt this ES module example to the requested input.

```js
import {distill} from './distill/index.mjs'
console.log(await distill({
  "text": "Alpha\nBeta\nAlpha"
}))
```

Source: https://github.com/CNWAOHIRI/ores-distill
