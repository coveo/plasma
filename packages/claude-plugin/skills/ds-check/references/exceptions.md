# Project exceptions

A project can list the imports and components it's allowed to use outside Plasma's rules, so the check doesn't report them. The list lives in `ds-check-exceptions.md` at the repo root, and the project's team maintains it like any other file.

## Format

One bullet per exception: the target in backticks, a colon, then the reason.

```markdown
# DS check exceptions

- `src/shells/**`: our page shells, shared by every prototype. They mirror admin-ui's page layout.
- `DateTimePicker` from `@mantine/dates`: Plasma doesn't export it yet, and we've asked the DS team for it.
- `@mantine/spotlight`: the command palette prototype needs it. Remove once that prototype ends.
```

A target is one of:

| Target                    | Example                                      | Allows                                                                                 |
| ------------------------- | -------------------------------------------- | -------------------------------------------------------------------------------------- |
| A package                 | `` `@mantine/spotlight` ``                   | Every import from that package                                                         |
| A component from a source | `` `DateTimePicker` from `@mantine/dates` `` | That one component; the source is a package or a folder in the repo (`src/primitives`) |
| A folder or file pattern  | `` `src/shells/**` ``                        | The components defined in those files, and every place they're used                    |

Anything else in the file (headings, paragraphs, bullets in another shape) is ignored.

## Rules

- **The reason is required.** An entry with no text after the colon doesn't count: don't apply it, and list it in the report header as ignored.
- **Only imports and components.** An exception says a component is allowed, not that anything goes inside it. Copy, patterns and hard-coded values in an excepted component are still checked. A Plasma component used against its rules (Type _Existing Plasma, misused_) can't be excepted.
- **Match exactly.** A package entry matches that package name only, not other packages that start with it. A component entry matches that name imported from that source, under any local alias. A pattern entry uses glob syntax from the repo root.
- **Apply them per instance, before grouping.** Two components can serve the same purpose and look the same while only one is allowed. Set aside the allowed instances, then group and classify the rest as usual.
- **Exceptions remove findings, nothing else.** An excepted instance gets no component row, isn't counted in the Summary and isn't listed under Flags. It goes on the header line instead (see `report-template.md`). The hand-off check (step 4) still uses the prototypes repo's own rule, so an excepted component may still need its `NOT on DS:` prefix.
- **Built-in exceptions still apply.** The Mantine imports that `classification.md` already allows, such as `@mantine/charts`, don't need an entry.
- **Never edit the file.** If an entry looks wrong (it hides something Plasma already has, or nothing in scope matches it), say so in the summary you give the designer, and leave the change to them.
