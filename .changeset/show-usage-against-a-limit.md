---
'@coveord/plasma-llms': minor
---

Add the Show usage against a limit interaction pattern

The new pattern covers how to show a value that counts against a limit, such as a quota or a license, whatever the indicator. It defines three states: normal below 75% of the limit in the `success` color, approaching from 75% in the `warning` color with an `Alert.Warning`, and exceeded at 100% in the `critical` color with an `Alert.Critical`. The value is always visible, and a text status appears from the approaching state on.

The `Progress` spec now points to the pattern, and its semantic colors table maps caution to `warning` and error to `critical`.
