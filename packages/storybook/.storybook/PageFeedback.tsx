import {Card, SimpleGrid, Text, Title} from '@coveord/plasma-mantine';
import {IconArrowUpRight} from '@coveord/plasma-react-icons';
import {getPageTitle} from './PageHeader.js';

const sections = ['Foundations', 'Components', 'Patterns'];

const requestPortal = 'https://coveord.atlassian.net/servicedesk/customer/portal/83/group/4273';
// TODO: use the form for problems with an existing page once there is one.
const problemForm = requestPortal;

interface FeedbackCardProps {
    title: string;
    description: string;
    action: string;
    href: string;
}

const FeedbackCard = ({title, description, action, href}: FeedbackCardProps) => (
    <Card
        component="a"
        href={href}
        target="_blank"
        rel="noreferrer"
        withBorder
        shadow="none"
        padding="lg"
        radius="md"
        className="docs-feedback-card"
    >
        <Text fw={500}>{title}</Text>
        <Text c="dimmed" size="sm" mt={4} mb="lg">
            {description}
        </Text>
        <Text size="sm" fw={500} className="docs-feedback-action">
            {action}
            <IconArrowUpRight size={16} aria-hidden />
        </Text>
    </Card>
);

/** Where to send feedback, at the bottom of the foundation, component and pattern pages. */
export const PageFeedback = () => {
    const path = getPageTitle()?.split('/') ?? [];
    if (!sections.includes(path[0])) {
        return null;
    }
    const page = path[path.length - 1];
    // The Overview pages are the index of their section, so their name says nothing on its own.
    const subject = page === 'Overview' ? 'this page' : page;
    return (
        <footer className="docs-feedback">
            <div className="docs-feedback-content">
                <Title order={2}>Help us improve Plasma</Title>
                <Text c="dimmed" mt={4} mb="lg">
                    Found a problem or have an idea? Let us know.
                </Text>
                <SimpleGrid cols={{base: 1, xs: 2}} spacing="md">
                    <FeedbackCard
                        title={`Report a problem with ${subject}`}
                        description="Something is broken, missing or unclear."
                        action="Report a problem"
                        href={problemForm}
                    />
                    <FeedbackCard
                        title="Contact the Plasma team"
                        description="Ask a question, request something new or share an idea."
                        action="Create a request"
                        href={requestPortal}
                    />
                </SimpleGrid>
            </div>
        </footer>
    );
};
