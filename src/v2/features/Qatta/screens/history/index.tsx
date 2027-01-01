import React, { useMemo } from 'react';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import { useController } from './controller';
import CellView from 'src/v2/components/molecules/cellView';
import ChoiceBar from 'src/v2/components/organisms/choiceBar';
import { getAvatarProps } from '../../hooks/useQattaAvatar';
import View from 'src/v2/components/atoms/view';
import { getStatusLabel } from '../../utils/transformers';

const QattaHistory = () => {
    const {
        // State
        historyType,
        isQattaToPay,
        statusFilter,
        loading,
        // Data
        qattaIcons,
        statusChipsList,
        // Handlers
        handleStatusPress,
        handleItemPress,
        // Functions
        fetchData,
        headerLabel,
    } = useController();

    // Computed initial index for status filter (single history only)
    const statusInitialIndex = useMemo(() =>
        statusChipsList.findIndex(c => c.payload === statusFilter),
        [statusChipsList, statusFilter]
    );

    // Render item callback
    const renderItem = useMemo(() => (item: any) => {
        const isGroup = historyType === 'group';
        const avatarProps = getAvatarProps({
            type: 'qatta',
            iconId: item.expenseIconId,
            qattaIcons,
            qattaType: isGroup ? 'groups' : 'individual'
        });

        return (
            <CellView
                id={item.id}
                item={item}
                title={item.title}
                subtitle={item.subtitle}
                onPress={handleItemPress}
                {...(!isGroup && item.amount !== undefined && {
                    amount: item.amount,
                    currency: "SAR"
                })}
                status={getStatusLabel(item.status)}
                statusColor={item.statusColor}
                avatar={avatarProps}
                skeleton={loading}
            />
        );
    }, [historyType, handleItemPress, qattaIcons, loading]);

    // Status filter header view (only for single history)
    const headerView = useMemo(() => {
        if (historyType !== 'single') return null;
        return (
            <View style={{ marginBottom: 8 }}>
                <ChoiceBar
                    chipsList={statusChipsList}
                    initialIndex={statusInitialIndex}
                    variant="default"
                    onPress={handleStatusPress}
                />
            </View>

        );
    }, [historyType, statusChipsList, statusInitialIndex, handleStatusPress]);

    // Empty and error view props based on history type
    const emptyViewProps = useMemo(() => ({
        titleKey: { key: historyType === 'single' ? 'neopQatta.NoReject.Title' : 'neopQatta.NoReject.Title' },
        subTitleKey: { key: historyType === 'single' ? 'neopQatta.GrHistory.Empty.Description' : 'neopQatta.GrHistory.Empty.Description' },
        iconName: 'topupInfo#revamp',
    }), [historyType]);

    return (
        <ScreenWithListView
            key={`${historyType}-${isQattaToPay}-${statusFilter}`}
            headerProps={{
                headerLabel,
                closeIndicator: 'POP',
            }}
            headerView={headerView}
            fetchData={fetchData}
            renderItem={renderItem}
            emptyViewProps={emptyViewProps}
            pageCount={10}
            refreshable={true}
            withoutBackground={true}
        />
    );
};

export default QattaHistory;
