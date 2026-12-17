import {Tooltip, UnstyledButton} from '@coveord/plasma-mantine';
import {useClipboard} from '@coveord/plasma-mantine/hooks';
import {type Scheme, useCSSVariables} from './cssVariables.js';

interface CSSVariableProps {
    /** The name of the variable, such as `--mantine-spacing-md`. */
    name: string;
    /** Reads the value of this color scheme instead of the current one. */
    scheme?: Scheme;
}

const isColor = (value: string) => /^(#|rgba?\(|color-mix\()/.test(value);

/** The name of a CSS variable, in the box of the inline code. Hovering it shows its value, clicking it copies its name. */
export const CSSVariable = ({name, scheme}: CSSVariableProps) => {
    const value = useCSSVariables(scheme)(name);
    const clipboard = useClipboard({timeout: 1000});

    if (value === undefined) {
        return <code className="css-variable">{name}</code>;
    }

    return (
        <Tooltip
            events={{hover: true, focus: true, touch: true}}
            label={
                <span className="css-variable-value">
                    {isColor(value) && <span className="css-variable-swatch" style={{background: value}} />}
                    <code>{value}</code>
                    <span>{clipboard.copied ? 'Name copied' : 'Click to copy the name'}</span>
                </span>
            }
        >
            <UnstyledButton
                component="button"
                className="css-variable"
                aria-label={`${name}: ${value}. Copy the name`}
                onClick={() => clipboard.copy(name)}
            >
                {name}
            </UnstyledButton>
        </Tooltip>
    );
};
