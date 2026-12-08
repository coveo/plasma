export interface DocData {
    name: string;
    description: string;
    content: string;
    /** Pattern kind (`experience`, `page-template` or `interaction`); patterns only. */
    kind?: string;
}

export interface LlmsData {
    index: string;
    full: string;
    skill: string;
    components: DocData[];
    contentGuidelines: DocData[];
    foundations: DocData[];
    patterns: DocData[];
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
