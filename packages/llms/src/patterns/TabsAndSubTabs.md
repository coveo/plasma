---
name: Tabs and sub-tabs
description: How to split a page into up to three layers (the page, horizontal tabs, and vertical sub-tabs inside a tab), when to use tabs or sub-tabs, and the rules for their URLs and defaults.
---

# Tabs and sub-tabs

## Summary

A page can split its content into up to three layers: the page itself, horizontal tabs, and vertical sub-tabs inside a tab.

## The three layers

| Layer        | What it is                                           |
| ------------ | ---------------------------------------------------- |
| **Page**     | The page, with its title                             |
| **Tabs**     | Horizontal tabs that split the page into groups      |
| **Sub-tabs** | Vertical tabs that split one tab into smaller groups |

## When to use

- Use tabs when the content of a page falls into groups the user visits one at a time.
- Use sub-tabs when one of those tabs still holds several groups, such as **Access** > **Groups** and **API keys** on a group, or **Organization** > **Details**, **Single sign-on** and **Encryption keys** in Settings.

## When not to use

- Everything fits on one page: do not add tabs for one group.
- The user fills in the groups in order: use the Form page with steps.
- A fourth layer would be needed: split the page, or open the deepest part as its own page.

## Rules

- **Sub-tabs only appear inside a tab.** A page never goes from its title straight to vertical tabs.
- **Each layer has its own URL**, as a path segment, so a tab or a sub-tab can be linked to and the browser's back button works.
- **One tab and one sub-tab are the default**, so the bare URL of the page opens them.
- **A tab the user or the license does not allow is never shown.**
- **Three layers at most.**

## Common anti-patterns

- Vertical tabs directly under the page title, with no horizontal tabs above them.
- Tabs or sub-tabs kept in component state only, so a reload or a shared link opens the first tab instead of the one the user was on.
- A disabled tab for content the user or the license does not allow, instead of hiding it.
- A fourth layer, such as tabs inside a sub-tab.
- Tabs on a page that has only one group of content.

## Examples

```tsx
import {Header, Tabs} from '@coveord/plasma-mantine';

// Page > Tabs > Sub-tabs. Each layer is a path segment:
// /groups/:groupId/:tab/:subTab, for example /groups/marketing/access/api-keys.
// `tab` and `subTab` come from the router; on the bare page URL they are undefined, so the default tab and sub-tab open.
<>
    <Header>Marketing</Header>
    <Tabs value={tab ?? 'configuration'} onChange={(value) => navigate(`/groups/${groupId}/${value}`)}>
        <Tabs.List>
            <Tabs.Tab value="configuration">Configuration</Tabs.Tab>
            <Tabs.Tab value="access">Access</Tabs.Tab>
            <Tabs.Tab value="activity">Activity</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="access">
            <Tabs
                orientation="vertical"
                value={subTab ?? 'groups'}
                onChange={(value) => navigate(`/groups/${groupId}/access/${value}`)}
            >
                <Tabs.List>
                    <Tabs.Tab value="groups">Groups</Tabs.Tab>
                    <Tabs.Tab value="api-keys">API keys</Tabs.Tab>
                </Tabs.List>
                <Tabs.Panel value="groups">…</Tabs.Panel>
                <Tabs.Panel value="api-keys">…</Tabs.Panel>
            </Tabs>
        </Tabs.Panel>
    </Tabs>
</>;
```

## Related

- Components: `Tabs`, `Header`.
- Page templates: Form page (with steps), for groups the user fills in order.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-tabs-and-sub-tabs--docs)
