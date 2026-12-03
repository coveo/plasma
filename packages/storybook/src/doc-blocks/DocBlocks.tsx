import {Badge, Stack} from '@coveord/plasma-mantine';
import {IconBug, IconPencil} from '@coveord/plasma-react-icons';
import type {PropsWithChildren} from 'react';
import classes from './DocBlocks.module.css';

/**
 * Layout primitives from the Plasma Storybook Blueprint.
 *
 * Each block is the blueprint's own structure, rebuilt on Plasma tokens so it follows the
 * theme. Import them in MDX and wrap in `<Unstyled>` when the docs renderer would otherwise
 * restyle the markup.
 */

/** The one sentence a page is built around. `.rulebox` in the blueprint. */
export const Rule = ({children}: PropsWithChildren) => <div className={classes.rule}>{children}</div>;

/** An aside that qualifies the rule above it. `.note` in the blueprint. */
export const Note = ({children}: PropsWithChildren) => <div className={classes.note}>{children}</div>;

/** How the reader knows the step worked. `.worked` in the blueprint. */
export const Worked = ({children}: PropsWithChildren) => (
    <div className={classes.worked}>
        <b className={classes.workedMark}>✓</b>
        <span>{children}</span>
    </div>
);

/** A defined term with its explanation. `.layer` in the blueprint. */
export const Layer = ({term, muted = false, children}: PropsWithChildren<{term: string; muted?: boolean}>) => (
    <div className={`${classes.layer} ${muted ? classes.layerMuted : ''}`}>
        <strong className={classes.layerTerm}>{term}</strong>
        <span className={classes.layerBody}>{children}</span>
    </div>
);

/** An ordered procedure with circled numbers. `.steps` in the blueprint. */
export const Steps = ({children}: PropsWithChildren) => <div className={classes.steps}>{children}</div>;

export const Step = ({children}: PropsWithChildren) => (
    <div className={classes.step}>
        <span className={classes.stepNumber} />
        <div>{children}</div>
    </div>
);

/** Status and lifecycle pills. `.tg` in the blueprint. */
const TAG_COLORS: Record<string, string> = {
    // Library origin
    mantine: 'blue',
    plasma: 'violet',
    core: 'blue',
    product: 'violet',
    extended: 'gray',
    stable: 'green',
    patch: 'green',
    minor: 'green',
    beta: 'yellow',
    deprecated: 'red',
    breaking: 'red',
    docs: 'blue',
    pattern: 'blue',
    tbw: 'orange',
};

/** Tones for values that carry no keyword of their own, such as a contrast ratio. */
const TONE_COLORS: Record<string, string> = {
    good: 'green',
    bad: 'red',
    warn: 'yellow',
    info: 'blue',
    neutral: 'gray',
};

export const Tag = ({children, tone}: {children: string; tone?: keyof typeof TONE_COLORS}) => (
    <Badge color={tone ? TONE_COLORS[tone] : (TAG_COLORS[children.toLowerCase()] ?? 'gray')} size="sm" radius="xl">
        {children}
    </Badge>
);

/** A labelled list of outbound links. `.lnkgrp` in the blueprint. */
export const LinkGroup = ({title, children}: PropsWithChildren<{title: string}>) => (
    <Stack gap="xxs">
        <div className={classes.linkGroupTitle}>{title}</div>
        {children}
    </Stack>
);

/** Small dimmed text under a block. `.cap` in the blueprint. */
export const Caption = ({children}: PropsWithChildren) => <div className={classes.caption}>{children}</div>;

/**
 * The Plasma Slack channel, as a link.
 *
 * `app_redirect` resolves the channel by name in whichever workspace the reader is signed
 * into, so no Coveo workspace id is hardcoded. Swap `SLACK_CHANNEL_URL` for the channel's
 * own permalink if a stable one is preferred — the channel is named on several pages and
 * this is the only place the address lives.
 */
export const SLACK_CHANNEL = 'community-designsystem';
export const SLACK_CHANNEL_URL = `https://slack.com/app_redirect?channel=${SLACK_CHANNEL}`;

export const SlackChannel = () => (
    <a href={SLACK_CHANNEL_URL} target="_blank" rel="noopener">
        {`#${SLACK_CHANNEL}`}
    </a>
);

/**
 * The footer the blueprint puts on every page, and Plasma did not have — the cheapest way
 * to find out where the docs fail.
 */
export const PageFooter = ({
    editUrl,
    reportUrl = 'https://coveord.atlassian.net/secure/CreateIssueDetails!init.jspa?pid=17244&issuetype=10105&labels=documentation',
}: {
    editUrl?: string;
    reportUrl?: string;
}) => (
    <div className={classes.pageFooter}>
        {editUrl ? (
            <a href={editUrl} className={classes.footerLink}>
                Edit this page
                <IconPencil size={14} aria-hidden="true" />
            </a>
        ) : null}
        {editUrl ? <span>·</span> : null}
        <a href={reportUrl} target="_blank" rel="noopener" className={classes.footerLink}>
            Report a problem
            <IconBug size={14} aria-hidden="true" />
        </a>
    </div>
);
