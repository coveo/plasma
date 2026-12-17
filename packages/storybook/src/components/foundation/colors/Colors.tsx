import {Code, type PlasmaColors} from '@coveord/plasma-mantine';
import {
    getContrastColor,
    Group,
    type MantineTheme,
    Stack,
    Text,
    Tooltip,
    UnstyledButton,
    useMantineTheme,
} from '@mantine/core';
import {useClipboard} from '@mantine/hooks';
import {useState} from 'react';
import {CSSVariable} from '../../../../.storybook/CSSVariable.js';
import {PaletteBadge} from '../../../../.storybook/PaletteBadge.js';
import {FoundationSection} from '../FoundationSection.js';
import {FoundationWrapper} from '../FoundationWrapper.js';
import classes from './Colors.module.css';

type ColorName = keyof typeof PlasmaColors;

type PaletteType = 'semantic' | 'hue';

/** Every palette of the Plasma theme, in the order of the page. One added to the theme is a type error until it is here. */
const paletteTypes = {
    info: 'semantic',
    success: 'semantic',
    warning: 'semantic',
    critical: 'semantic',
    new: 'semantic',
    red: 'hue',
    orange: 'hue',
    yellow: 'hue',
    lime: 'hue',
    green: 'hue',
    teal: 'hue',
    cyan: 'hue',
    blue: 'hue',
    indigo: 'hue',
    navy: 'hue',
    violet: 'hue',
    purple: 'hue',
    grape: 'hue',
    gray: 'hue',
    dark: 'hue',
} as const satisfies Record<ColorName, PaletteType>;

const getPalettes = (type: PaletteType) =>
    (Object.keys(paletteTypes) as ColorName[]).filter((name) => paletteTypes[name] === type);

const colorSections = [
    {
        title: 'Semantic',
        description: 'Named after what they mean. Each one has its own shades, or the shades of a hue palette.',
        colors: getPalettes('semantic'),
    },
    {
        title: 'Hues',
        description: 'Named after their color.',
        colors: getPalettes('hue'),
    },
];

const defaultShadeIndex = 5;

const getDefaultShade = (colors: readonly string[]) => Math.min(defaultShadeIndex, colors.length - 1);

/** The hue palette a semantic palette takes its shades from, if any. */
const getSharedPalette = (theme: MantineTheme, group: ColorName) =>
    getPalettes('hue').find((name) => theme.colors[name].join() === theme.colors[group].join());

const ColorsGroup = ({group}: {group: ColorName}) => {
    const theme = useMantineTheme();
    const colors = theme.colors[group];
    const isSemantic = paletteTypes[group] === 'semantic';
    const sharedPalette = isSemantic ? getSharedPalette(theme, group) : undefined;
    const initialIndex = getDefaultShade(colors);
    const [active, setActive] = useState({color: colors[initialIndex], index: initialIndex});
    const clipboard = useClipboard({timeout: 1000});

    const swatches = colors.map((color, index) => (
        <UnstyledButton
            key={`${group}-${color}-${index}`}
            aria-label={`Copy ${group} shade ${index}`}
            className={classes.secondarySwatch}
            onMouseEnter={() => setActive({color, index})}
            onFocus={() => setActive({color, index})}
            onClick={() => clipboard.copy(color)}
            style={{
                background: color,
                color: getContrastColor({
                    color,
                    theme: {...theme, luminanceThreshold: 0.25},
                    autoContrast: true,
                }),
            }}
        >
            <span className={classes.secondarySwatchLabel}>{index}</span>
        </UnstyledButton>
    ));

    return (
        <div
            className={classes.card}
            onMouseLeave={() => setActive({color: colors[initialIndex], index: initialIndex})}
        >
            {isSemantic && (
                <div className={classes.labels}>
                    <PaletteBadge />
                    {sharedPalette && (
                        <Text size="xs" c="dimmed">
                            Same shades as <Code>{sharedPalette}</Code>
                        </Text>
                    )}
                </div>
            )}
            <Tooltip
                color={clipboard.copied ? 'teal.8' : undefined}
                label={
                    clipboard.copied ? `Copied ${active.color}` : 'Hover shades for preview, click to copy HEX value'
                }
                multiline
                maw={220}
            >
                <div className={classes.cardInner}>
                    <UnstyledButton
                        aria-label={`Copy ${group} active shade`}
                        className={classes.primarySwatch}
                        onClick={() => clipboard.copy(active.color)}
                        style={{
                            background: active.color,
                            color: getContrastColor({color: active.color, theme, autoContrast: true}),
                        }}
                    >
                        <Stack justify="space-between">
                            <Group justify="space-between">
                                <Text className={classes.groupName}>{group}</Text>
                                <div className={classes.activeMeta}>
                                    <span className={classes.activeIndex}>{active.index}</span>
                                    <span className={classes.activeValue}>{active.color}</span>
                                </div>
                            </Group>
                        </Stack>
                    </UnstyledButton>

                    <div className={classes.swatches}>{swatches}</div>
                </div>
            </Tooltip>
            <div className={classes.variable}>
                <CSSVariable name={`--mantine-color-${group}-${active.index}`} />
            </div>
        </div>
    );
};

export const Colors = () => (
    <FoundationWrapper description="The colors of the Plasma theme. Hover a shade to preview it, click it to copy its HEX value.">
        {colorSections.map(({title, description, colors}) => (
            <FoundationSection key={title} title={title} description={description}>
                <div className={classes.grid}>
                    {colors.map((colorName) => (
                        <ColorsGroup key={colorName} group={colorName} />
                    ))}
                </div>
            </FoundationSection>
        ))}
    </FoundationWrapper>
);
