---
'@coveord/plasma-mantine': minor
---

Add `@coveord/plasma-mantine/components.json`, the list of Plasma components

The manifest lists the components Plasma has its own code for, or a theme entry under their name, by the name they're exported under, such as `Modal` and `ModalFooter`. Components Plasma forwards from Mantine, including the ones it only styles through a shared theme entry, such as `TextInput`, are left out. Tools that measure Plasma usage, such as the design usage analyzer, can read it from the installed package:

```ts
import manifest from '@coveord/plasma-mantine/components.json' with {type: 'json'};

const plasmaComponents = new Set(manifest.components.map(({name}) => name));
```

Each entry is an object with a `name`. New fields may be added in later minor versions.
