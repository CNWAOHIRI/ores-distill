# Ores Tech · Distill

<!-- ores-discovery-v1 -->
Ores Tech · Rank and deduplicate text while preserving source line references

**Access** · Node.js module · [Agent instructions](SKILL.md) · [Ores Tech service catalog](https://github.com/CNWAOHIRI/ores-agent-pilot/blob/main/catalog.json)


Rank and deduplicate text lines while retaining original line numbers.

## Local tests

Use Node.js 24 and npm.

```sh
npm ci
npm test
```

Run this example from the repository root in an ES module.

```js
import {distill} from './distill/index.mjs'
console.log(await distill({
  "text": "Alpha\nBeta\nAlpha"
}))
```

---
Built by **Ores Tech** · Agent Services
