import React, { useMemo, useCallback } from 'react';
import { useStyle } from 'src/Theme/useStyle';

import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import CellView from 'src/v2/components/molecules/cellView';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import { useController } from './controller';
import styles from './styles';
import { getAvatarProps } from '../../../hooks/useQattaAvatar';
import InsufficientBalanceModal from 'src/v2/components/templates/sheets/InsufficientBalanceModal';

const PayMultipleConfirmation = () => {
    const style = useStyle(styles);
    const {
        selectedShares,
        totalAmount,
        qattaCount,
        isLoading,
        handleContinue,
        handleBack,
        qattaIcons,
        insufficientBalanceModalRef,
    } = useController();

    const headerProps = useMemo(() => ({
        headerLabel: { key: 'Confirmation.Header' },
        closeIndicator: 'BOTH' as const,
        leftIcon: {
            icon: 'ArrowLeft',
            action: handleBack,
        },
    }), [handleBack]);

    // Header view with total amount
    const headerView = useMemo(() => (
        <View style={style.amountContainer}>
            <Text
                label={{ key: 'PayMultipleRequests.PayingTotal', interpolationMap: { count: qattaCount } }}
                textSize="S"
                color={style.amountHintColor.color}
                style={style.amountHint}
            />
            <AmountLabel
                amount={totalAmount}
                currency="SAR"
                amountSize="XXXXL"
                currencySize="XXXXL"
                decimalSize="XXL"
                textColor={style.amountTextColor.color}
            />
        </View>
    ), [totalAmount, qattaCount, style.amountContainer, style.amountHint]);

    // Section title for qattas list
    const listHeaderView = useMemo(() => (
        <Text
            label={{ key: 'PayMultipleRequests.QattasList' }}
            textSize="M"
            style={style.sectionTitle}
        />
    ), [style.sectionTitle]);

    // Render individual qatta item with avatar
    const renderItem = useCallback((share: any) => {
        const avatarProps = getAvatarProps({ type: 'qatta', iconId: share.expenseIconId, qattaIcons, qattaType: 'individual' });

        return (
            <CellView
                id={share.id || share.shareId || share.expenseId}
                item={share}
                title={share.title || share.expenseName}
                amount={share.amount || share.shareAmount}
                currency="SAR"
                avatar={avatarProps}
            />
        );
    }, [qattaIcons]);

    // Footer with confirm button
    const footerProps = useMemo(() => ({
        primaryButton: {
            label: { key: 'Confirm.Button' },
            onPress: handleContinue,
            loading: isLoading,
            disabled: isLoading,
        },
    }), [handleContinue, isLoading]);

    // Static data fetch function
    const fetchData = useCallback(async (request?: any) => {
        return {
            data: selectedShares || [],
            hasMore: false,
            pagination: undefined,
        };
    }, [selectedShares]);

    return (
        <>
            <ScreenWithListView
                headerProps={{
                    ...headerProps,
                    bottomComponent: headerView,
                }}
                fetchData={fetchData}
                headerView={listHeaderView}
                renderItem={renderItem}
                footerProps={footerProps}
                emptyViewProps={{
                    titleKey: { key: 'PayMultipleRequests.NoItems.Title' },
                    subTitleKey: { key: 'PayMultipleRequests.NoItems.Description' },
                    iconName: 'topupInfo#revamp',
                }}
                pageCount={50}
            />

            <InsufficientBalanceModal ref={insufficientBalanceModalRef} />
        </>
    );
};

export default PayMultipleConfirmation;
