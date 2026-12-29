import {McpServer} from 'tmcp';
import {ValibotJsonSchemaAdapter} from '@tmcp/adapter-valibot';
import {tool} from 'tmcp/utils';
import * as v from 'valibot';
import pkg from '../package.json' with {type: 'json'};
import {buildComponentMap} from './tools/buildComponentMap.js';
import {listComponents} from './tools/listComponents.js';
import {getComponentDoc} from './tools/getComponentDoc.js';
import {getComponentProps} from './tools/getComponentProps.js';
import {searchDocs} from './tools/searchDocs.js';
import {listContentGuidelines} from './tools/listContentGuidelines.js';
import {buildGuidelineMap, getContentGuideline} from './tools/getContentGuideline.js';
import {getFoundations} from './tools/getFoundations.js';
import {listPatterns} from './tools/listPatterns.js';
import {buildPatternMap, getPattern} from './tools/getPattern.js';
import type {LlmsData} from './tools/types.js';

const componentSchema = v.object({
    component: v.pipe(v.string(), v.description('The component name (e.g., "Button", "Modal", "Alert")')),
});

const guidelineSchema = v.object({
    guideline: v.pipe(
        v.string(),
        v.description(
            'The content guideline name (e.g., "Voice", "Writing Mechanics", "Product Vocabulary", "Target Audience")',
        ),
    ),
});

const patternSchema = v.object({
    pattern: v.pipe(
        v.string(),
        v.description('The pattern name (e.g., "Manage resources", "Form page", "Navigate with links")'),
    ),
});

const querySchema = v.object({
    query: v.pipe(
        v.string(),
        v.description('The search query (e.g., "async button", "date picker", "form validation")'),
    ),
});

export const createServer = (data: LlmsData): McpServer => {
    const componentMap = buildComponentMap(data);
    const guidelineMap = buildGuidelineMap(data.contentGuidelines);
    const patternMap = buildPatternMap(data.patterns ?? []);

    const adapter = new ValibotJsonSchemaAdapter();
    const server = new McpServer(
        {
            name: 'plasma-mcp-server',
            version: pkg.version,
        },
        {
            adapter,
            capabilities: {tools: {}},
        },
    );

    server.tool(
        {
            name: 'list_components',
            description: 'List all available Plasma design system components',
        },
        async () => tool.text(listComponents(data)),
    );

    server.tool(
        {
            name: 'get_component_doc',
            description: 'Get full documentation for a specific Plasma component',
            schema: componentSchema,
        },
        async ({component}) => {
            const result = getComponentDoc(componentMap, component);
            if (result.isError) {
                return {content: [{type: 'text' as const, text: result.text}], isError: true};
            }
            return tool.text(result.text);
        },
    );

    server.tool(
        {
            name: 'get_component_props',
            description: 'Get the props table for a specific Plasma component',
            schema: componentSchema,
        },
        async ({component}) => {
            const result = getComponentProps(componentMap, component);
            if (result.isError) {
                return {content: [{type: 'text' as const, text: result.text}], isError: true};
            }
            return tool.text(result.text);
        },
    );

    server.tool(
        {
            name: 'search_docs',
            description:
                'Search across all Plasma component documentation, patterns, content guidelines, and foundations',
            schema: querySchema,
        },
        async ({query}) => tool.text(searchDocs(data, query)),
    );

    server.tool(
        {
            name: 'list_patterns',
            description:
                'List all Plasma patterns, grouped by kind from the widest to the narrowest: experience patterns (a whole feature or flow, such as managing a resource), page templates (one page, such as a list page) and interaction patterns (one recurring interaction, such as navigating with links)',
        },
        async () => tool.text(listPatterns(data)),
    );

    server.tool(
        {
            name: 'get_pattern',
            description: 'Get full documentation for a specific Plasma pattern',
            schema: patternSchema,
        },
        async ({pattern}) => {
            const result = getPattern(patternMap, pattern);
            if (result.isError) {
                return {content: [{type: 'text' as const, text: result.text}], isError: true};
            }
            return tool.text(result.text);
        },
    );

    server.tool(
        {
            name: 'list_content_guidelines',
            description:
                'List all available Plasma content guidelines (voice, writing mechanics, vocabulary, audience)',
        },
        async () => tool.text(listContentGuidelines(data)),
    );

    server.tool(
        {
            name: 'get_content_guideline',
            description: 'Get full documentation for a specific Plasma content guideline',
            schema: guidelineSchema,
        },
        async ({guideline}) => {
            const result = getContentGuideline(guidelineMap, guideline);
            if (result.isError) {
                return {content: [{type: 'text' as const, text: result.text}], isError: true};
            }
            return tool.text(result.text);
        },
    );

    server.tool(
        {
            name: 'get_foundations',
            description:
                'Get the Plasma design foundations documentation (color, typography, spacing, radii, shadows, and iconography tokens)',
        },
        async () => {
            const result = getFoundations(data);
            if (result.isError) {
                return {content: [{type: 'text' as const, text: result.text}], isError: true};
            }
            return tool.text(result.text);
        },
    );

    return server;
};
