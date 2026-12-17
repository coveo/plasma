---
'@coveord/plasma-mantine': minor
---

Add `CopyToClipboard.Menu` to copy one of several values from a single button

`CopyToClipboard.Menu` renders the `CopyToClipboard` button as a menu trigger. Its dropdown opens at `bottom-start` with one `CopyToClipboard.MenuItem` per value, such as a source's name and ID. Clicking an item copies its `value`, and the button shows the copied state for 2 seconds with that item's `tooltipLabelCopied`, such as **Source ID copied**. Clicks and double clicks on the menu don't reach parent elements, so it can sit in a selectable `Table` row without changing or clearing the selection.

Once copied, `CopyToClipboard` and `CopyToClipboard.Menu` now show the copy-check icon in the `success` color without a hover background, as in the Plasma design. The existing `CopyToClipboard` props are unchanged.
