import React, { useMemo } from 'react';
import { useStyle } from 'src/Theme/useStyle'
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import { useController } from './controller';
import styles from './styles';
import CellView from 'src/v2/components/molecules/cellView';
import QattaSummaryView from '../../components/summaryView';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import { getAvatarProps } from '../../hooks/useQattaAvatar';
import { getStatusLabel } from '../../utils/transformers';

const QattaDashboard = () => {
    const style = useStyle(styles);
    const {
        // State
        selectedTab,
        subTab,
        totals,
        itemCount,
        // Data
        qattaIcons,
        chipsList,
        // Handlers
        handleTabPress,
        handleSubTabPress,
        handleAddPress,
        handlePayMultiple,
        handleItemPress,
        handleHistoryPress,
        handleOldDashboardPress,
        // Functions
        fetchData,
        // Refresh trigger (increments when screen regains focus)
        refreshTrigger,
    } = useController();

    // Computed initial index for filter
    const initialIndex = useMemo(() =>
        chipsList.findIndex(c => c.payload === selectedTab),
        [chipsList, selectedTab]
    );

    // Filter props configuration
    const filterProps = useMemo(() => ({
        chipsList,
        initialIndex,
        variant: 'segment',
        onPress: handleTabPress,
    }), [chipsList, initialIndex, handleTabPress]);

    // Summary view component (single and group)
    const renderSummaryView = useMemo(() => {

        return (
            <QattaSummaryView
                totalToPay={totals.toPay}
                totalToReceive={totals.toReceive}
                activeTab={subTab}
                onTabPress={handleSubTabPress}
                disabled={initialIndex === 1}
            />
        );
    }, [selectedTab, subTab, totals, handleSubTabPress, initialIndex]);

    // Render item callback
    const renderItem = useMemo(() => (item: any) => {
        const isGroup = selectedTab === 'group';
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
            />
        );
    }, [selectedTab, handleItemPress, qattaIcons]);

    // Header view with section title and action buttons
    const headerView = useMemo(() => (
        <View style={style.headerViewContainer}>
            <Text label={{ key: selectedTab === 'single' ? 'neopQatta.Unpaid.Section' : 'neopQatta.NoGroup.Section' }} />
            <View style={style.headerViewButtons}>
                {/* <Button
                    label={{ key: 'Old Dashboard' }}
                    type='secondary_default'
                    appearance='button_small'
                    onPress={handleOldDashboardPress}
                /> */}
                <Button
                    iconName='historyClockv2'
                    type='secondary_default'
                    onPress={handleHistoryPress}
                />
            </View>
        </View>
    ), [selectedTab, style, handleOldDashboardPress, handleHistoryPress]);

    // Footer props - dynamic based on state
    const footerProps = useMemo(() => {
        // Show Pay Multiple when on single tab, in "to pay" sub-tab, with 2+ items
        if (selectedTab === 'single' && subTab === 'pay' && itemCount > 1) {
            return {
                primaryButton: {
                    label: { key: 'PayMultipleQatta.Button' },
                    onPress: handlePayMultiple,
                },
            };
        }
        // Default: show Add button
        return {
            primaryButton: {
                label: { key: selectedTab === 'single' ? 'AddNewQatta.Button' : 'AddNewGroup.Button' },
                onPress: handleAddPress,
            },
        };
    }, [selectedTab, subTab, itemCount, handlePayMultiple, handleAddPress]);

    // Empty and error view props
    const emptyViewProps = useMemo(() => ({
        titleKey: { key: selectedTab === 'single' ? 'neopQatta.Unpaid.Title' : 'neopQatta.NoGroup.Title' },
        subTitleKey: { key: selectedTab === 'single' ? 'neopQatta.NoPaid.Description' : 'neopQatta.NoGroup.Description' },
        iconName: 'topupInfo#revamp',
    }), [selectedTab]);

    return (
        <ScreenWithListView
            headerProps={{
                headerLabel: { key: 'Qatta.Header' },
                closeIndicator: 'POP',
            }}
            headerView={headerView}
            isReversed={true}
            bannerProps={{
                position: 'bottom',
                component: renderSummaryView,
            }}
            filterProps={filterProps as any}
            fetchData={fetchData}
            version={`${selectedTab}-${subTab}-${refreshTrigger}`}
            renderItem={renderItem}
            emptyViewProps={emptyViewProps}
            pageCount={10}
            refreshable={true}
            withoutBackground={true}
            footerProps={footerProps}
        />
    );
};

export default QattaDashboard;
