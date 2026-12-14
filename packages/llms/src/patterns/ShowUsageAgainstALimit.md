---
name: Show usage against a limit
description: How to show a value measured against a limit, such as a quota or a license, with three states that warn users as they approach and reach it, whatever the indicator.
---

# Show usage against a limit

## Summary

When a value counts against a limit, such as a quota, a license or a rate limit, show where the user stands and warn them before they reach it. The same three states apply whatever the indicator: a bar, a ring, a chart with a limit line, or text.

## The three states

| State           | When                          | What the user sees                                                                        |
| --------------- | ----------------------------- | ----------------------------------------------------------------------------------------- |
| **Normal**      | Below 75% of the limit        | The indicator in the `success` color, with the value                                      |
| **Approaching** | From 75% up to the limit      | The indicator in the `warning` color, with the value, a text status and a warning alert   |
| **Exceeded**    | At or above 100% of the limit | The indicator in the `critical` color, with the value, a text status and a critical alert |

## When to use

- A value where more is worse because it counts against a limit: a quota, a license, storage or a rate limit.

## When not to use

- Progress toward completion, where more is better, such as a setup or a provisioning step: use the progress color, and keep the status colors for errors.
- A share of a whole, such as valid and invalid items: use the colors of each category, not threshold states.
- A value with no limit: show it as a number or a chart, without a state.

## Rules

- **Switch to Approaching at 75% of the limit.** Always keep the three states and their colors, whatever the indicator.
- **Use the status colors for the states.** Normal uses the `success` color, Approaching the `warning` color and Exceeded the `critical` color. Never use another color for a usage indicator, such as the primary color, so every limit reads the same way.
- **Always show the value.** Show it in the indicator when it fits, such as a percentage inside a ring, or next to it, such as **8,000 / 10,000**. A tooltip only adds detail. Never let color alone say where the user stands.
- **Add a text status from Approaching on.** A short text, such as **Approaching the limit** or **Limit exceeded**, tells users who can't tell the colors apart what changed.
- **Raise an alert on the page from Approaching on.** An indicator is easy to miss once the user scrolls past it. Show an `Alert.Warning` when the limit is approaching and an `Alert.Critical` when it's exceeded, at the top of the page that details the limit.
- **Say what happens and how to fix it.** The alert names the consequence, such as **New items aren't indexed**, and gives one way forward, such as **Manage usage** or **Contact Coveo**.
- **Treat reaching the limit as exceeding it.** At exactly 100%, the user can't add more, so the state is Exceeded.

## Common anti-patterns

- A ring or a bar that turns red with no number and no text.
- A limit indicator that stays in its usual color until the limit is already exceeded, with no warning before.
- A usage indicator in the primary color, or in red as soon as it passes the warning threshold.
- A provisioning or completion bar that turns yellow or red as it fills up.
- An approaching or exceeded limit shown only in a small indicator, with no alert on the page.

## Examples

```tsx
import {Alert, Group, Progress, Stack, Text} from '@coveord/plasma-mantine';

const getLimitColor = (percentage: number) => {
    if (percentage >= 100) {
        return 'critical';
    }
    if (percentage >= 75) {
        return 'warning';
    }
    return 'success';
};

export const StorageUsage = ({used, limit}: {used: number; limit: number}) => {
    const percentage = (used / limit) * 100;
    return (
        <Stack gap="xs">
            {percentage >= 100 && (
                <Alert.Critical title="Storage limit exceeded">
                    New items aren't indexed. Delete content or contact Coveo to raise the limit.
                </Alert.Critical>
            )}
            {percentage >= 75 && percentage < 100 && (
                <Alert.Warning title="Approaching the storage limit">
                    New items stop being indexed at the limit. Delete content or contact Coveo to raise it.
                </Alert.Warning>
            )}
            <Group justify="space-between">
                <Text size="sm">Storage</Text>
                <Text size="sm">
                    {used.toLocaleString()} / {limit.toLocaleString()} GB
                </Text>
            </Group>
            <Progress value={Math.min(percentage, 100)} color={getLimitColor(percentage)} aria-label="Storage used" />
            {percentage >= 75 && (
                <Text size="xs" c="dimmed">
                    {percentage >= 100 ? 'Limit exceeded' : 'Approaching the limit'}
                </Text>
            )}
        </Stack>
    );
};
```

## Related

- Components: `Progress`, `RingProgress`, `SemiCircleProgress`, `Alert`.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-show-usage-against-a-limit--docs)
