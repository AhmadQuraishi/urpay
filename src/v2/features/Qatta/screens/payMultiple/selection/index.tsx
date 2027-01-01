import React, { useMemo, useCallback } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import CellView from 'src/v2/components/molecules/cellView';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import { useController } from './controller';
import styles from './styles';
import { getAvatarProps } from '../../../hooks/useQattaAvatar';

const PayMultipleSelection = () => {
    const {
        qattasToSelect,
        selectedIds,
        allSelected,
        totalAmount,
        canProceed,
        toggleSelection,
        toggleSelectAll,
        handleConfirm,
        qattaIcons,
    } = useController();

    const style = useStyle(styles);

    // Header view with Select All button
    const headerView = useMemo(() => (
        <View style={style.headerRow}>
            <Text
                label={{ key: 'PayMultipleRequests.Selection.Section' }}
                textSize="M"
            />
            <Button
                label={{ key: allSelected ? 'UnselectAll.Button' : 'SelectAll.Button' }}
                type="tertiary_default"
                appearance="button_small"
                onPress={toggleSelectAll}
            />
        </View>
    ), [allSelected, toggleSelectAll, style.headerRow]);

    // Render individual qatta item
    const renderItem = useCallback((item: any) => {
        const avatarProps = getAvatarProps({ type: 'qatta', iconId: item.expenseIconId, qattaIcons, qattaType: 'individual' });

        return (
            <CellView
                id={item.shareId}
                item={item}
                title={item.title}
                amount={item.amount}
                currency="SAR"
                withCheckBox
                checkBox={{
                    checked: selectedIds.includes(item.shareId),
                    onChange: () => toggleSelection(item.shareId),
                }}
                avatar={avatarProps}
                cellViewStyle={{ backgroundColor: 'transparent' }}
            />
        );
    }, [selectedIds, toggleSelection, qattaIcons]);

    // Footer with total amount and confirm button
    const footerProps = useMemo(() => ({
        primaryButton: {
            label: { key: 'general.confirm' },
            onPress: handleConfirm,
            disabled: !canProceed,
        },
        ...(canProceed && {
            topComponent: (
                <View style={style.totalContainer}>
                    <Text
                        label={{ key: 'general.total' }}
                        textSize="M"
                        style={style.totalLabel}
                    />
                    <AmountLabel
                        amount={totalAmount}
                        currency="SAR"
                        amountSize="XL"
                        currencySize="M"
                        decimalSize="M"
                    />
                </View>
            ),
        }),
    }), [canProceed, handleConfirm, totalAmount, style.totalContainer, style.totalLabel]);

    // Static data - no need for async fetch
    const fetchData = useCallback(async (request?: any) => {
        return {
            data: qattasToSelect,
            hasMore: false,
            pagination: undefined,
        };
    }, [qattasToSelect]);

    return (
        <ScreenWithListView
            headerProps={{
                headerLabel: { key: 'PayMultipleRequests.Selection.Header' },
                closeIndicator: 'BOTH',
            }}
            fetchData={fetchData}
            headerView={headerView}
            renderItem={renderItem}
            footerProps={footerProps}
            emptyViewProps={{
                titleKey: { key: 'PayMultipleRequests.NoItems.Title' },
                subTitleKey: { key: 'PayMultipleRequests.NoItems.Description' },
                iconName: 'topupInfo#revamp',
            }}
            pageCount={50} // Large page count since data is already loaded
        />
    );
};

export default PayMultipleSelection;
