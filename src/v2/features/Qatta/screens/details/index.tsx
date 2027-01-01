import React, { useRef } from 'react';
import { FlatList } from 'react-native';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import CellView from 'src/v2/components/molecules/cellView';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import ConfirmSheet, { ConfirmSheetRef } from 'src/v2/components/templates/sheets/confirmSheet';
import { useController } from './controller';
import styles from './styles';
import { getAvatarProps } from '../../hooks/useQattaAvatar';
import { formatDateLocalized } from 'src/util/dateUtil';
import { getStatusLabel } from '../../utils/transformers';
import { AppStylesV2 } from 'src/AppV2.style';

const QattaDetails = () => {
    const {
        loading,
        expenseName,
        totalAmount,
        paidByInfo,
        participants,
        isReceived,
        canSendReminder,
        allSettled,
        unsettledCount,
        markingAsPaid,
        confirmMarkAsPaid,
        handleSendReminder,
        // Received Qatta specific
        isReceivedUnsettled,
        rejectingShare,
        handleReject,
        handlePayQatta,
        checkMarkAsPaidAction,
        singleUnsettledParticipantName,
        // Navigation params
        navigation,
        expenseId,
        groupId,
    } = useController();

    const style = useStyle(styles);
    const confirmSheetRef = useRef<ConfirmSheetRef>(null);
    const confirmRejectRef = useRef<ConfirmSheetRef>(null);


    // Show confirmation sheet for mark as paid OR navigate to selection screen
    const handleMarkAsPaidPress = () => {
        if (unsettledCount === 0 || markingAsPaid) return;

        const action = checkMarkAsPaidAction();

        if (action === 'openSheet') {
            confirmSheetRef.current?.open();
        }
        // If action is 'navigate', the controller already handled navigation
    };

    // Show confirmation sheet for reject
    const handleRejectPress = () => {
        if (!isReceivedUnsettled || rejectingShare) return;
        confirmRejectRef.current?.open();
    };

    // Footer buttons config
    let footerProps;
    if (isReceived) {
        if (isReceivedUnsettled) {
            footerProps = {
                primaryButton: {
                    label: { key: 'PayQatta.Button' },
                    onPress: handlePayQatta,
                },
                secondaryButton: {
                    label: { key: 'Reject.Button' },
                    onPress: handleRejectPress,
                    disabled: rejectingShare,
                    loading: rejectingShare,
                },
            };
        }
    } else if (!allSettled) {
        footerProps = {
            primaryButton: {
                label: { key: 'SendReminder.Button' },
                onPress: handleSendReminder,
                disabled: !canSendReminder,
            },
            secondaryButton: {
                label: { key: 'MarkAsPaid.Button' },
                onPress: handleMarkAsPaidPress,
                disabled: unsettledCount === 0 || markingAsPaid,
                loading: markingAsPaid,
            },
        };
    }

    return (
        <>
            <ScreenWithScroll
                headerProps={{
                    headerLabel: expenseName,
                    closeIndicator: 'POP',
                }}
                footerProps={footerProps}
                contentStyle={{ paddingHorizontal: 0 }}
            >
                <View style={style.contentContainer}>
                    {/* Total Amount Section */}
                    <View style={style.amountContainer}>
                        <Text
                            label={{ key: 'neopQatta.Members.Title' }}
                            textSize="S"
                            color={AppStylesV2.content_paragraph}
                            style={style.amountHint}
                        />
                        <AmountLabel
                            amount={totalAmount}
                            currency="SAR"
                            amountSize="XXXXL"
                            currencySize="XXXXL"
                            decimalSize="XXL"
                            skeleton={loading}
                        />
                    </View>

                    {/* Paid By Section */}
                    {paidByInfo && (
                        <View style={style.sectionContainer}>
                            <Text
                                label={{ key: 'neopQatta.Members.Section1' }}
                                textSize="M"
                                style={style.sectionTitle}
                            />
                            <CellView
                                id="paid-by"
                                title={paidByInfo.name}
                                subtitle={paidByInfo.mobile}
                                amount={paidByInfo.amount}
                                currency="SAR"
                                status={paidByInfo.date ? formatDateLocalized(paidByInfo.date, false, true) : undefined}
                                avatar={getAvatarProps({ type: 'person', name: paidByInfo.name, profilePicture: paidByInfo.profilePicture })}
                                cellViewStyle={{ backgroundColor: 'transparent' }}
                                contentStyle={{ paddingHorizontal: 0 }}
                                skeleton={loading}
                            />
                        </View>
                    )}

                    {/* Participants Section with independent scroll */}
                    <View style={[style.sectionContainer, { height: 400 }]}>
                        <Text
                            label={{ key: 'neopQatta.Members.Section2' }}
                            textSize="M"
                            style={style.sectionTitle}
                        />
                        <FlatList
                            data={participants}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => (
                                <CellView
                                    id={item.id}
                                    item={item}
                                    title={item.name}
                                    subtitle={item.mobile}
                                    amount={item.amount}
                                    currency="SAR"
                                    status={getStatusLabel(item.status)}
                                    statusColor={item.statusColor}
                                    avatar={getAvatarProps({ type: 'person', name: item.name, profilePicture: item.profilePicture })}
                                    cellViewStyle={{ backgroundColor: 'transparent' }}
                                    contentStyle={{ paddingHorizontal: 0 }}
                                    skeleton={loading}
                                />
                            )}
                            nestedScrollEnabled={true}
                            showsVerticalScrollIndicator={true}
                        />
                    </View>
                </View>
            </ScreenWithScroll>

            {/* Mark as Paid Confirmation Sheet */}
            <ConfirmSheet
                ref={confirmSheetRef}
                sheetSize="S"
                titleLabel={{ key: 'neopQatta.Marked.Title' }}
                descriptionLabel={{ key: 'neopQatta.Marked.Description', interpolationMap: { name: singleUnsettledParticipantName } }}
                confirmButtonLabel={{ key: 'MarkAsPaid.Button' }}
                cancelButtonLabel={{ key: 'Cancel.Button' }}
                onConfirm={confirmMarkAsPaid}
                closeClickOutSide={true}
            />

            {/* Reject Qatta Confirmation Sheet */}
            <ConfirmSheet
                ref={confirmRejectRef}
                sheetSize="S"
                titleLabel={{ key: 'neopQatta.Reject.Title' }}
                descriptionLabel={{ key: 'neopQatta.Reject.Description' }}
                confirmButtonLabel={{ key: 'RejectQatta.Button' }}
                cancelButtonLabel={{ key: 'NoThanks.Button' }}
                onConfirm={handleReject}
                closeClickOutSide={true}
            />
        </>
    );
};

export default QattaDetails;
