import {type TreeNodeData, type UseTreeReturnType as TreeController} from '@mantine/core';
import {useMemo} from 'react';

/** Mantine's `TreeNodeData` has no disabled field: `nodeProps` is its only free slot. */
export const isTreeNodeDisabled = (node: TreeNodeData): boolean => !!node.nodeProps?.disabled;

const hasChildren = (node: TreeNodeData): node is TreeNodeData & {children: TreeNodeData[]} =>
    Array.isArray(node.children) && node.children.length > 0;

const indexNodes = (data: TreeNodeData[], index = new Map<string, TreeNodeData>()) => {
    data.forEach((node) => {
        index.set(node.value, node);
        if (hasChildren(node)) {
            indexNodes(node.children, index);
        }
    });
    return index;
};

/** The leaves a check on `node` reaches: it stops at disabled nodes, which keep their state. */
const getEnabledLeaves = (node: TreeNodeData): string[] => {
    if (isTreeNodeDisabled(node)) {
        return [];
    }
    if (!hasChildren(node)) {
        return [node.value];
    }
    return node.children.flatMap(getEnabledLeaves);
};

/**
 * Wraps a tree controller so disabled nodes can't be selected or checked, whatever the input:
 * a click, the Space key with `checkOnSpace`, or a Shift range selection.
 * Checking a parent skips its disabled descendants, and a parent shows as checked when all the
 * descendants users can check are checked.
 */
export const useDisabledTreeController = (controller: TreeController, data: TreeNodeData[]): TreeController => {
    const nodes = useMemo(() => indexNodes(data), [data]);
    const hasDisabledNodes = useMemo(() => Array.from(nodes.values()).some(isTreeNodeDisabled), [nodes]);

    if (!hasDisabledNodes) {
        return controller;
    }

    const isDisabled = (value: string) => {
        const node = nodes.get(value);
        return !!node && isTreeNodeDisabled(node);
    };

    // With checkStrictly, nodes are checked one by one: only the disabled node itself is locked.
    const getCheckableLeaves = (value: string): string[] => {
        const node = nodes.get(value);
        if (!node || controller.checkStrictly) {
            return isDisabled(value) ? [] : [value];
        }
        return getEnabledLeaves(node);
    };

    const isNodeChecked = (value: string) => {
        const leaves = getCheckableLeaves(value);
        if (controller.checkStrictly || leaves.length === 0) {
            return controller.isNodeChecked(value);
        }
        return leaves.every((leaf) => controller.checkedState.includes(leaf));
    };

    const isNodeIndeterminate = (value: string) => {
        const leaves = getCheckableLeaves(value);
        if (controller.checkStrictly || leaves.length === 0) {
            return controller.isNodeIndeterminate(value);
        }
        const checkedCount = leaves.filter((leaf) => controller.checkedState.includes(leaf)).length;
        return checkedCount > 0 && checkedCount < leaves.length;
    };

    return {
        ...controller,
        select: (value) => {
            if (!isDisabled(value)) {
                controller.select(value);
            }
        },
        setSelectedState: (values) => controller.setSelectedState(values.filter((value) => !isDisabled(value))),
        checkNode: (value) => {
            if (isDisabled(value)) {
                return;
            }
            const leaves = getCheckableLeaves(value);
            controller.setCheckedState(Array.from(new Set([...controller.checkedState, ...leaves])));
        },
        uncheckNode: (value) => {
            if (isDisabled(value)) {
                return;
            }
            const leaves = getCheckableLeaves(value);
            controller.setCheckedState(controller.checkedState.filter((checked) => !leaves.includes(checked)));
        },
        isNodeChecked,
        isNodeIndeterminate,
    };
};
