---
name: CodeEditor
description: Monaco-based editor for entering and reviewing structured, syntax-sensitive content.
---

# Guidelines

## Overview

`CodeEditor` gives technical content a dedicated editing surface with syntax highlighting, search, copy, file upload, and validation behavior.

Use it when structure matters and a standard text field would make the content difficult to understand or edit.

## When to use

- Users edit JSON, XML, Python, Markdown, or other code-like content.
- Syntax highlighting helps users understand or validate a value.
- Multi-line technical content benefits from search or copy actions.
- Users may already have the content in a file. Enable `upload` so they can load it instead of copying and pasting it.

## When not to use

- Use `TextInput` for short, single-line values.
- Use `Textarea` for comments, descriptions, or other prose.
- Avoid editor complexity when syntax support does not help the task.

## Best practices

- Match the language to the expected syntax.
- Give the editor enough height to understand and edit the content. Never set a very small height for multi-line technical content.
- Use `readOnly` when content remains available for review and copy, and `disabled` when the editor is unavailable.
- Use the built-in `upload` action instead of a separate upload button next to the editor.
- Provide examples and useful validation for large structured values.

## Content guidelines

- Label the kind of content users need to enter.
- Describe required structure or formatting before users start editing.
- Make validation messages identify the problem and its location when possible.

# API reference

## Props

> Extends: `InputWrapperProps`, `StackProps`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`language`** `'plaintext' | 'json' | 'markdown' | 'python' | 'xml' | (string & unknown)` · optional · default: `plaintext` — Defines the language syntax of the editor.
**`defaultValue`** `string` · optional · default: `''` — For uncontrolled input, this prop MAY provide the default value.
**`value`** `string` · optional · default: `undefined` — For controlled input, this prop MUST provide the value.
**`onChange`** `(value: string) => void` · optional · default: `undefined` — For controlled input, this callback receives the updated value.
**`onSearch`** `() => void` · optional · default: `undefined` — If provided, this callback is called whenever the search icon is clicked.
**`onCopy`** `() => void` · optional · default: `undefined` — If provided, this callback is called whenever the copy icon is clicked.
**`upload`** `{accept?: string; label?: string; onUpload?(file: File, content: string): void; onError?(file: File, reason: 'not-text' | 'unreadable'): void}` · optional · default: `undefined` — When defined, an upload button is rendered beside the search and copy buttons. Uploading a file replaces the editor value with the file content and calls `onChange`. `accept` defaults to the file types matching `language` (any file for `plaintext` and unknown languages); `label` defaults to `'Upload file'`. Binary or unreadable files are rejected: the value is left unchanged, an error message is displayed under the editor, and `onError` is called. The button is disabled when the editor is `disabled` or `readOnly`.
**`onFocus`** `() => void` · optional · default: `undefined` — If provided, this callback is called whenever the code editor gets focus.
**`editorHandle`** `React.MutableRefObject<monacoEditor.IStandaloneCodeEditor | null>` · optional · default: `undefined` — This ref MAY provide access to the editor's functionality.
**`minHeight`** `number` · optional · default: `300` — The CodeEditor height, including label and description, is never smaller than this value. By default, the CodeEditor adjusts to fill its parent height. If the parent height is too short, the component uses this value as its minimum height.
**`maxHeight`** `number` · optional · default: `undefined` — The CodeEditor height, including label and description, is never larger than this value. By default, the CodeEditor adjusts to fill its parent height. This prop can set the maximum height when the parent height would otherwise be too high.
**`readOnly`** `boolean` · optional · default: `undefined` — When set, the editor prevents content changes and uses read-only styling.
**`disabled`** `boolean` · optional · default: `undefined` — When set, the editor is read-only and uses disabled styling.
**`monacoLoader`** `'cdn' | 'local'` · optional · default: `local` — Defines how the Monaco editor files are loaded. When `local` is used, the required [additional configuration](https://github.com/suren-atoyan/monaco-react#use-monaco-editor-as-an-npm-package) MUST be provided.
**`options`** `Pick<monacoEditor.IStandaloneEditorConstructionOptions, 'tabSize'>` · optional · default: `undefined` — This prop MAY pass options to the Monaco editor. It currently supports only [`tabSize`](https://microsoft.github.io/monaco-editor/typedoc/interfaces/editor.IStandaloneEditorConstructionOptions.html#tabSize).

## Usage

```tsx
import {useState} from 'react';
import {CodeEditor} from '@coveord/plasma-mantine';

export function JsonEditor() {
    const [value, setValue] = useState(`{
  "name": "Plasma",
  "enabled": true
}`);

    return (
        <CodeEditor
            label="Payload"
            description="Edit the JSON payload before saving."
            language="json"
            value={value}
            onChange={setValue}
            monacoLoader="cdn"
            minHeight={320}
            upload={{}}
        />
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
