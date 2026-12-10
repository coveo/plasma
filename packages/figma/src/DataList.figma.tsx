import {DataList} from '@coveord/plasma-mantine';
import {figma} from '@figma/code-connect';

const DATA_LIST_URL = 'https://www.figma.com/design/FIkUthFdwxiJKSBE06qjY0/Plasma---Components?node-id=11470-332';
const DATA_LIST_ITEM_URL = 'https://www.figma.com/design/FIkUthFdwxiJKSBE06qjY0/Plasma---Components?node-id=11467-105';

figma.connect(DataList, DATA_LIST_URL, {
    props: {
        // Figma inserts xs because its variants are sorted smallest first; the code default stays sm.
        size: figma.enum('size', {
            xs: 'xs',
            sm: undefined,
            md: 'md',
        }),
        orientation: figma.enum('orientation', {
            horizontal: undefined,
            vertical: 'vertical',
        }),
        withDivider: figma.enum('withDivider', {
            false: undefined,
            true: true,
        }),
        children: figma.slot('children'),
    },
    example: ({size, orientation, withDivider, children}) => (
        <DataList size={size} orientation={orientation} withDivider={withDivider}>
            {children}
        </DataList>
    ),
});

figma.connect(DataList.Item, DATA_LIST_ITEM_URL, {
    variant: {_valueType: 'text'},
    props: {
        label: figma.string('_itemLabel'),
        value: figma.string('_itemValue'),
    },
    example: ({label, value}) => (
        <DataList.Item>
            <DataList.ItemLabel>{label}</DataList.ItemLabel>
            <DataList.ItemValue>{value}</DataList.ItemValue>
        </DataList.Item>
    ),
});

figma.connect(DataList.Item, DATA_LIST_ITEM_URL, {
    variant: {_valueType: 'node'},
    props: {
        label: figma.string('_itemLabel'),
        value: figma.slot('_itemValueContent'),
    },
    example: ({label, value}) => (
        <DataList.Item>
            <DataList.ItemLabel>{label}</DataList.ItemLabel>
            <DataList.ItemValue>{value}</DataList.ItemValue>
        </DataList.Item>
    ),
});
