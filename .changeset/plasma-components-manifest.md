---
'@coveord/plasma-mantine': minor
---

Add `@coveord/plasma-mantine/components.json`, the list of Plasma components

The manifest lists the components whose behavior or look Plasma changes. Components Plasma forwards from Mantine untouched are left out. Tools that measure Plasma usage, such as the design usage analyzer, can read it from the installed package:

```ts
import manifest from '@coveord/plasma-mantine/components.json' with {type: 'json'};

const plasmaComponents = new Set(manifest.components.map(({name}) => name));
```

Each entry is an object with a `name`. New fields may be added in later minor versions.
