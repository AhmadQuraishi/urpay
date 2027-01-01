import React, { useMemo, useCallback } from 'react';
import { useStyle } from 'src/Theme/useStyle';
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

const GroupDetails = () => {
    const style = useStyle(styles);
    const {
        groupName,
        groupStatus,
        groupStatusColor,
        groupIcon,
        qattaIcons,
        subTab,
        handleSubTabPress,
        fetchData,
        loading,
        totals,
        handleItemPress,
        handleAddQatta,
        itemCount,
        handlePayMultiple,
        showPayMultipleButton,
        handleHistoryPress,
        handleEditGroup,
        canEditGroup,
    } = useController();

    const renderHeaderView = useMemo(() => {
        const avatarProps = getAvatarProps({ type: 'qatta', iconId: groupIcon, qattaIcons, qattaType: 'groups' });

        return (
            <View style={style.groupHeaderContainer}>
                <CellView
                    id="group-header"
                    title={groupName}
                    status={getStatusLabel(groupStatus)}
                    statusColor={groupStatusColor}
                    avatar={avatarProps}
                />
            </View>
        );
    }, [groupName, groupStatus, groupStatusColor, groupIcon, qattaIcons]);

    const renderSummaryView = useMemo(() => {
        return (
            <QattaSummaryView
                totalToPay={totals.toPay}
                totalToReceive={totals.toReceive}
                activeTab={subTab}
                onTabPress={handleSubTabPress}
            />
        );
    }, [subTab, totals, handleSubTabPress]);

    const renderItem = useCallback((item: any) => {
        const avatarProps = getAvatarProps({ type: 'qatta', iconId: item.expenseIconId, qattaIcons, qattaType: 'individual' });

        return (
            <CellView
                id={item.id}
                item={item}
                title={item.title}
                subtitle={item.subtitle}
                onPress={handleItemPress}
                {...(!loading && item.amount !== undefined && {
                    amount: item.amount,
                    currency: "SAR"
                })}
                status={getStatusLabel(item.status)}
                statusColor={item.statusColor}
                avatar={avatarProps}
            />
        );
    }, [handleItemPress, loading, qattaIcons]);

    const itemsSectionTitle = useMemo(() => {
        return (
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <Text label={{ key: 'neopQatta.Unpaid.Section' }} />
                <Button iconName='historyClockv2' type='secondary_default' onPress={handleHistoryPress} />
            </View>
        );
    }, [handleHistoryPress]);

    // Footer props with conditionally Pay Multiple or Add New Qatta button
    const footerProps = useMemo(() => {
        // Show Pay Multiple button when in "to pay" sub-tab with 2+ items
        if (showPayMultipleButton) {
            return {
                primaryButton: {
                    label: { key: 'PayMultipleRequests.Button' },
                    onPress: handlePayMultiple,
                },
            };
        }

        // Otherwise show Add New Qatta button if group is active
        if (canEditGroup) {
            return {
                primaryButton: {
                    label: { key: 'AddNewQatta.Button' },
                    onPress: handleAddQatta,
                },
            };
        }

        return undefined;
    }, [showPayMultipleButton, handlePayMultiple, handleAddQatta, canEditGroup]);

    return (
        <ScreenWithListView
            key={subTab}
            headerProps={{
                headerLabel: groupName,
                closeIndicator: 'POP',
                bottomComponent: renderHeaderView,
                rightActions: canEditGroup ? [{
                    label: { key: 'general.edit' },
                    onPress: handleEditGroup,
                    type: 'text_action'
                }] : undefined
            }}
            bannerProps={{
                position: 'bottom',
                component: renderSummaryView,
            }}
            fetchData={fetchData}
            headerView={itemsSectionTitle}
            renderItem={renderItem}
            emptyViewProps={{
                titleKey: { key: 'neopQatta.Unpaid.Title' },
                subTitleKey: { key: 'neopQatta.Unpaid.Description' },
                iconName: 'topupInfo#revamp',
            }}
            errorViewProps={{
                titleLabel: { key: 'neopQatta.Unpaid.Title' },
                iconName: 'topupInfo#revamp',
            }}
            pageCount={10}
            withoutBackground={true}
            footerProps={footerProps}
        />
    );
};

export default GroupDetails;

