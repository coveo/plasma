import {faker} from '@faker-js/faker';

export type SourceStatus = 'OK' | 'Updating' | 'Rebuild required' | 'Failed';
export type SourceType = 'Web' | 'Sitemap' | 'Salesforce' | 'SharePoint Online' | 'YouTube' | 'Push';

export interface Source {
    id: string;
    name: string;
    description: string | null;
    type: SourceType;
    categories: string[];
    status: SourceStatus;
    items: number;
    sizeMb: number;
    lastModified: string;
    byUser: string;
    /** Sources managed by Coveo can't be selected (rule 5: disabled checkbox at full opacity). */
    managedByCoveo: boolean;
}

export const SEEDED_NOW = new Date(2026, 11, 7, 14, 43, 21);

const TYPES: SourceType[] = ['Web', 'Sitemap', 'Salesforce', 'SharePoint Online', 'YouTube', 'Push'];
const STATUSES: SourceStatus[] = ['OK', 'OK', 'OK', 'OK', 'Updating', 'Rebuild required', 'Failed'];
const NAME_SUFFIXES = ['documentation', 'knowledge base', 'community', 'product catalog', 'support portal', 'blog'];

const LONG_NAMES = [
    'Coveo Web Source for the customer documentation portal and every localized mirror',
    'Salesforce knowledge articles, cases and community discussions (production org)',
    'SharePoint Online intranet: human resources, legal and finance team sites',
];

/**
 * 250 content sources, seeded so every story and every reload shows the same rows.
 */
export const makeSources = (count = 250): Source[] => {
    faker.seed(2026);
    faker.setDefaultRefDate(SEEDED_NOW);

    return Array.from({length: count}, (_, index) => {
        const type = TYPES[index % TYPES.length];
        const company = faker.company.name();
        const name =
            index % 11 === 2
                ? LONG_NAMES[index % LONG_NAMES.length]
                : `${company} ${faker.helpers.arrayElement(NAME_SUFFIXES)}`;
        return {
            id: `source-${index + 1}`,
            name,
            description: index % 3 === 0 ? `${type} source · ${faker.lorem.sentence({min: 5, max: 12})}` : null,
            type,
            categories: [
                faker.helpers.arrayElement(['Online', 'On-premises']),
                faker.helpers.arrayElement(['Public', 'Private', 'Secured']),
            ],
            status: faker.helpers.arrayElement(STATUSES),
            items: faker.number.int({min: 12, max: 480_000}),
            sizeMb: faker.number.float({min: 0.4, max: 9_800, fractionDigits: 1}),
            lastModified: faker.date.recent({days: 120}).toISOString(),
            byUser: faker.internet.email({provider: 'coveo.com'}).toLowerCase(),
            managedByCoveo: index % 7 === 3,
        };
    });
};

export const STATUS_OPTIONS: Array<{value: string; label: string}> = [
    {value: '', label: 'All statuses'},
    {value: 'OK', label: 'OK'},
    {value: 'Failed', label: 'Failed'},
    {value: 'Updating', label: 'Updating'},
    {value: 'Rebuild required', label: 'Rebuild required'},
];

export const TYPE_OPTIONS: Array<{value: string; label: string}> = [
    {value: '', label: 'All types'},
    ...TYPES.map((type) => ({value: type, label: type})),
];
