---
'@coveord/plasma-llms': minor
---

Add the Show usage against a limit interaction pattern

The new pattern covers how to show a value that counts against a limit, such as a quota or a license, whatever the indicator. It defines four states: normal below 75% of the limit in the `success` color, approaching from 75% and reached at 100% in the `warning` color with an `Alert.Warning`, and exceeded above 100% of a limit that allows overage in the `critical` color with an `Alert.Critical`. A full hard limit stops at reached, since it isn't an error. The value is always visible, and a text status appears from the approaching state on.

The `Progress` spec now points to the pattern, and its semantic colors table maps caution to `warning` and error to `critical`.
