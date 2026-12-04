import {IconChevronRight} from '@coveord/plasma-react-icons';
import {
    Checkbox,
    factory,
    type Factory,
    Tree as MantineTree,
    type RenderTreeNodePayload,
    type TreeCssVariables,
    type TreeProps as MantineTreeProps,
    type TreeStylesNames,
    useProps,
} from '@mantine/core';
import {type MouseEvent, type ReactNode} from 'react';
import classes from './Tree.module.css';

export interface TreeProps extends MantineTreeProps {
    /**
     * Shows a checkbox in each row, bound to the checked state of the tree controller.
     * Clicking it checks or unchecks the node and its children.
     * Ignored when `renderNode` is set.
     *
     * @default false
     */
    withCheckbox?: boolean;
    /**
     * Renders the leading icon of each row, for example a folder for nodes with children.
     * Rows show no icon when it is not set. Ignored when `renderNode` is set.
     */
    renderIcon?: (payload: RenderTreeNodePayload) => ReactNode;
}

export type TreeFactory = Factory<{
    props: TreeProps;
    ref: HTMLUListElement;
    stylesNames: TreeStylesNames;
    vars: TreeCssVariables;
}>;

interface TreeNodeRowProps extends Pick<TreeProps, 'withCheckbox' | 'renderIcon' | 'expandOnClick'> {
    payload: RenderTreeNodePayload;
}

const TreeNodeRow = ({payload, withCheckbox, renderIcon, expandOnClick}: TreeNodeRowProps) => {
    const {node, tree, hasChildren, expanded, elementProps} = payload;
    // Mantine's TreeNodeData has no disabled field: nodeProps is its only free slot.
    const disabled = !!node.nodeProps?.disabled;
    const checked = withCheckbox ? tree.isNodeChecked(node.value) : false;
    const indeterminate = withCheckbox ? tree.isNodeIndeterminate(node.value) : false;

    const toggleExpanded = (event: MouseEvent) => {
        event.stopPropagation();
        tree.toggleExpanded(node.value);
    };

    const toggleChecked = (event: MouseEvent) => {
        event.stopPropagation();
        if (disabled) {
            return;
        }
        if (checked) {
            tree.uncheckNode(node.value);
        } else {
            tree.checkNode(node.value);
        }
    };

    // A disabled row can't be selected, but it still expands so its children stay reachable.
    const handleDisabledClick = (event: MouseEvent) => {
        event.stopPropagation();
        if (expandOnClick && hasChildren) {
            tree.toggleExpanded(node.value);
        }
    };

    return (
        <div
            {...elementProps}
            onClick={disabled ? handleDisabledClick : elementProps.onClick}
            data-disabled={disabled || undefined}
            aria-disabled={disabled || undefined}
        >
            <span className={classes.chevron} onClick={hasChildren ? toggleExpanded : undefined}>
                {hasChildren ? (
                    <IconChevronRight size={16} className={classes.chevronIcon} data-expanded={expanded || undefined} />
                ) : null}
            </span>
            {withCheckbox ? (
                <Checkbox.Indicator
                    checked={checked}
                    indeterminate={indeterminate}
                    disabled={disabled}
                    onClick={toggleChecked}
                />
            ) : null}
            {renderIcon ? <span className={classes.icon}>{renderIcon(payload)}</span> : null}
            <span className={classes.labelText}>{node.label}</span>
        </div>
    );
};

const defaultProps = {
    expandOnClick: true,
} satisfies Partial<TreeProps>;

export const Tree = factory<TreeFactory>((_props) => {
    const {withCheckbox, renderIcon, renderNode, ...others} = useProps('Tree', defaultProps, _props);

    const renderDefaultNode = (payload: RenderTreeNodePayload) => (
        <TreeNodeRow
            payload={payload}
            withCheckbox={withCheckbox}
            renderIcon={renderIcon}
            expandOnClick={others.expandOnClick}
        />
    );

    return <MantineTree {...others} renderNode={renderNode ?? renderDefaultNode} />;
});

Tree.classes = MantineTree.classes;
Tree.varsResolver = MantineTree.varsResolver;
Tree.displayName = 'Tree';
