export interface DocData {
    name: string;
    description: string;
    content: string;
    /** Pattern kind (`experience`, `page-template` or `interaction`); patterns only. */
    kind?: string;
}

/** One group of patterns, from `llms/patterns/kinds.json`, in the order `list_patterns` shows them. */
export interface PatternKindData {
    kind: string;
    title: string;
    intro: string;
}

export interface LlmsData {
    index: string;
    full: string;
    skill: string;
    components: DocData[];
    contentGuidelines: DocData[];
    foundations: DocData[];
    patterns: DocData[];
    patternKinds: PatternKindData[];
}

export interface ToolError {
    text: string;
    isError: true;
}

export interface ToolSuccess {
    text: string;
    isError?: false;
}

export type ToolResult = ToolSuccess | ToolError;
