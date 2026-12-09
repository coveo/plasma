---
name: Stepper
description: Progress indicator that guides users through a linear, multi-step task.
---

# Guidelines

## Overview

The `Stepper` breaks a complex flow into distinct, numbered stages and shows what is complete, active, and upcoming, so users always know where they are.

Users can move forward with navigation controls and return to completed steps when they need to review earlier work.

## When to use

- A task has a clear sequence of distinct stages, such as account setup, checkout, or an onboarding wizard.
- Showing all stage content at once would make the task harder to complete.
- Users might need to return to completed stages to review or edit them.

## When not to use

- For a task with only a start and completion state, use a simpler flow, such as a confirmation with a `Button`.
- For parallel tasks or skippable stages that don't follow a set order.
- When more than five or six steps would make the header difficult to scan.

## Best practices

- Always provide **Previous** and **Next** controls instead of relying only on step headers. Don't show Previous on the first step.
- Let users select completed steps with `onStepClick`, but prevent them from clicking upcoming step headers to skip input or validation they still need to complete.
- Keep every value the user entered when they go back to an earlier step.
- Validate only the current step when the user moves forward. Never show errors on steps they haven't reached.
- Show errors inside the step's content. The Stepper has no error state, so don't color a step header to signal an error.
- Always confirm that the flow has finished. When the steps create something on a Form page, leave the page and confirm with a notification, as the Form page template describes. Use `Stepper.Completed` only when the user stays where they are after the last step.
- Keep the logical and keyboard focus order aligned with the visual step order.

## Content guidelines

- Keep step labels to two or three words.
- Use descriptions only for short supporting details.
- Make navigation button labels describe the direction or result, so their accessible names match what they do.

# API reference

## States

Steps can be in one of three states automatically managed by the `active` prop:

- **Completed**: step index < `active` — shows a checkmark icon.
- **Active**: step index === `active` — highlighted, content is visible.
- **Upcoming**: step index > `active` — muted, not yet reachable.

## Interaction notes

- Clicking a completed step header navigates back to that step (when `onStepClick` is wired).
- Step labels and descriptions are read by screen readers as the user moves through the flow.

## Props

> Extends: Mantine `StepperProps`. No additional Plasma-specific props — refer to [Mantine Stepper docs](https://mantine.dev/core/stepper/) for the full API.

_No additional props beyond the Mantine base component._

## Sub-components

- `Stepper.Step` — renders an individual step with `label` and optional `description`.
- `Stepper.Completed` — rendered as content when all steps are complete (`active` equals the step count).

## Usage

```tsx
import {Button, Group, Stepper} from '@coveord/plasma-mantine';
import {useState} from 'react';

function Example() {
    const [active, setActive] = useState(0);

    const next = () => setActive((s) => Math.min(s + 1, 3));
    const prev = () => setActive((s) => Math.max(s - 1, 0));

    return (
        <>
            <Stepper active={active} onStepClick={(step) => step <= active && setActive(step)}>
                <Stepper.Step label="First step" description="Create an account">
                    Step 1 content
                </Stepper.Step>
                <Stepper.Step label="Second step" description="Verify email">
                    Step 2 content
                </Stepper.Step>
                <Stepper.Step label="Final step" description="Get full access">
                    Step 3 content
                </Stepper.Step>
                <Stepper.Completed>All steps completed. Check your inbox.</Stepper.Completed>
            </Stepper>
            <Group justify="center" mt="xl">
                {active > 0 && <Button.Secondary onClick={prev}>Previous</Button.Secondary>}
                {active < 3 && <Button.Primary onClick={next}>Next</Button.Primary>}
            </Group>
        </>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
