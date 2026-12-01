# Storybook component documentation checklist

## Repository safety

- [ ] Current branch is not `master`.
- [ ] Pre-existing tracked and untracked changes were recorded and preserved.
- [ ] The final diff contains no unexpected files.
- [ ] No commit, push, or pull request was created without explicit user approval.

## Sources

- [ ] The existing MDX page was read before updating it.
- [ ] The matching story and representative export were verified.
- [ ] The component spec exists and has a `# Guidelines` section.
- [ ] Implementation and tests were checked when behavior was unclear.

## Page structure

- [ ] The MDX page is beside its story under `packages/storybook/src/components/`.
- [ ] `<Meta of={...} />` binds to the story namespace.
- [ ] The page has an H1, `ComponentIntro`, Usage, and `ComponentGuidelines`, and both blocks name the right spec.
- [ ] No description, Overview, or Guidelines text is written in the MDX.
- [ ] Usage references an exported representative story.
- [ ] Controls are present only when useful.
- [ ] Every exposed arg type has a clear description.
- [ ] Every public prop shows its useful public type in `table.type.summary`.
- [ ] Every public prop shows its actual component default in `table.defaultValue.summary`.
- [ ] Component defaults are not inferred from demo-only `args`.
- [ ] Controls and options produce values compatible with their story argument types.
- [ ] Synthetic arguments are clearly named and show their story types and defaults.
- [ ] Component-specific demo sections exist only when the main demo can't show something essential.
- [ ] New UI imports come from `@coveord/plasma-mantine`.

## Validation

- [ ] Intended files were formatted with oxfmt.
- [ ] `pnpm fmt:check` passed.
- [ ] `pnpm component-docs:check` passed.
- [ ] `pnpm --filter @coveord/plasma-storybook build` passed.
- [ ] `pnpm --filter @coveord/plasma-storybook lint` passed when a story changed.
- [ ] The Docs tab shows the intro, demo, and guidelines.
- [ ] `git diff --check` passed.
- [ ] The final status and validation results were reported.
