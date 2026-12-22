---
name: Show usage against a limit
kind: interaction
description: How to show a value measured against a limit, such as a quota or a license, with states that warn users as they approach, reach or exceed it, whatever the indicator.
---

# Show usage against a limit

## Summary

When a value counts against a limit, such as a quota, a license or a rate limit, show where the user stands and warn them before they reach it. The same states apply whatever the indicator: a bar, a ring, a chart with a limit line, or text.

## The states

| State           | When                                      | Severity | Color      | What the user sees                                                |
| --------------- | ----------------------------------------- | -------- | ---------- | ----------------------------------------------------------------- |
| **Normal**      | Below 75% of the limit                    | Success  | `success`  | The indicator, with the value                                     |
| **Approaching** | From 75% up to the limit                  | Warning  | `warning`  | The indicator, with the value, a text status and a warning alert  |
| **Reached**     | At 100% of the limit                      | Warning  | `warning`  | The indicator, with the value, a text status and a warning alert  |
| **Exceeded**    | Above 100% of a limit that allows overage | Critical | `critical` | The indicator, with the value, a text status and a critical alert |

A hard limit stops at Reached: the user can't add more, which is expected, not an error. Only a soft limit, one that lets usage go past it, can reach Exceeded.

## When to use

- A value where more is worse because it counts against a limit: a quota, a license, storage or a rate limit.

## When not to use

- Progress toward completion, where more is better, such as a setup or a provisioning step: use the progress color, and keep the status colors for errors.
- A share of a whole, such as valid and invalid items: use the colors of each category, not threshold states.
- A value with no limit: show it as a number or a chart, without a state.

## Rules

- **Switch to Approaching at 75% of the limit.** Always keep the states and their order, whatever the indicator.
- **Give each state the color of its severity.** The table above is the only mapping between states and colors. Rules, examples and code refer to the state, never to a color by name, so every limit reads the same way. Never use another color for a usage indicator, such as the primary color.
- **Tell a hard limit from a soft one.** At 100% of a hard limit, such as **30 / 30 sources**, the state is Reached: using everything the user is allowed is fine. Only usage past a soft limit, such as **123,837 / 100,000 queries**, is Exceeded and uses the critical severity.
- **Always show the value.** Show it in the indicator when it fits, such as a percentage inside a ring, or next to it, such as **8,000 / 10,000**. A tooltip only adds detail. Never let color alone say where the user stands.
- **Add a text status from Approaching on.** A short text, **Approaching the limit**, **Limit reached** or **Limit exceeded**, tells users what changed. Approaching and Reached share a severity, so the text is what tells them apart.
- **Raise an alert on the page from Approaching on.** An indicator is easy to miss once the user scrolls past it. Show an `Alert.Warning` for Approaching and Reached, and an `Alert.Critical` for Exceeded, at the top of the page that details the limit.
- **Say what happens and how to fix it.** The alert names the consequence, such as **You can't add more sources** or **Usage over the limit is billed**, and gives one way forward, such as **Manage usage** or **Contact Coveo**.
- **Disable the action that a reached hard limit blocks.** When the user can't add more, disable **Add source** and explain why in its tooltip, following the [Hide or disable an action]({{BASE_URL}}/llms/patterns/HideOrDisableAnAction.md) pattern.

## Common anti-patterns

- A ring or a bar that turns red with no number and no text.
- A hard limit that is full, such as all allowed sources in use, shown in red as if something went wrong.
- A limit indicator that stays in its usual color until the limit is already exceeded, with no warning before.
- A usage indicator in the primary color, or in red as soon as it passes the warning threshold.
- A provisioning or completion bar that turns yellow or red as it fills up.
- An approaching or exceeded limit shown only in a small indicator, with no alert on the page.

## Examples

```tsx
import {Alert, Group, Progress, Stack, Text} from '@coveord/plasma-mantine';

type LimitState = 'normal' | 'approaching' | 'reached' | 'exceeded';

const getLimitState = (used: number, limit: number): LimitState => {
    if (used > limit) {
        return 'exceeded';
    }
    // Also covers a limit of 0: nothing is allowed, so it's already reached.
    if (used === limit) {
        return 'reached';
    }
    return used / limit >= 0.75 ? 'approaching' : 'normal';
};

// The only place where states map to colors.
const stateColor: Record<LimitState, string> = {
    normal: 'success',
    approaching: 'warning',
    reached: 'warning',
    exceeded: 'critical',
};

const stateStatus: Record<LimitState, string | null> = {
    normal: null,
    approaching: 'Approaching the limit',
    reached: 'Limit reached',
    exceeded: 'Limit exceeded',
};

export const QueryUsage = ({used, limit}: {used: number; limit: number}) => {
    const state = getLimitState(used, limit);
    const percent = limit > 0 ? Math.min((used / limit) * 100, 100) : 100;
    return (
        <Stack gap="xs">
            {state === 'exceeded' && (
                <Alert.Critical title="Query limit exceeded">
                    Queries over the limit are billed as overage. Contact Coveo to raise the limit.
                </Alert.Critical>
            )}
            {(state === 'approaching' || state === 'reached') && (
                <Alert.Warning title={state === 'reached' ? 'Query limit reached' : 'Approaching the query limit'}>
                    Queries over the limit are billed as overage. Contact Coveo to raise the limit.
                </Alert.Warning>
            )}
            <Group justify="space-between">
                <Text size="sm">Queries this month</Text>
                <Text size="sm">
                    {used.toLocaleString()} / {limit.toLocaleString()}
                </Text>
            </Group>
            <Progress value={percent} color={stateColor[state]} aria-label="Queries used" />
            {stateStatus[state] && (
                <Text size="xs" c="dimmed">
                    {stateStatus[state]}
                </Text>
            )}
        </Stack>
    );
};
```

## Related

- Components: `Progress`, `RingProgress`, `SemiCircleProgress`, `Alert`.
- Patterns: [Hide or disable an action]({{BASE_URL}}/llms/patterns/HideOrDisableAnAction.md).

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-show-usage-against-a-limit--docs)
