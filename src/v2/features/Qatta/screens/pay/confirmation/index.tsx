import React, { useMemo } from 'react';
import { useStyle } from 'src/Theme/useStyle';

import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import CellView from 'src/v2/components/molecules/cellView';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import { useController } from './controller';
import styles from './styles';
import { getAvatarProps } from '../../../hooks/useQattaAvatar';
import InsufficientBalanceModal from 'src/v2/components/templates/sheets/InsufficientBalanceModal';
import { dateFormatter } from 'urpay/utils/dateUtil';

const PayConfirmation = () => {
    const style = useStyle(styles);
    const {
        senderName,
        senderMobile,
        senderProfilePic,
        shareAmount,
        isLoading,
        handleConfirm,
        handleBack,
        insufficientBalanceModalRef,
        expenseCreationTimestamp
    } = useController();

    const headerProps = useMemo(() => ({
        headerLabel: { key: 'neopQatta.Confirm.Header' },
        closeIndicator: 'BOTH' as const,
        leftIcon: {
            icon: 'ArrowLeft',
            action: handleBack,
        },
    }), [handleBack]);

    const footerProps = useMemo(() => ({
        primaryButton: {
            label: { key: 'general.confirm' },
            onPress: handleConfirm,
            loading: isLoading,
            disabled: isLoading,
        },
    }), [handleConfirm, isLoading]);

    return (
        <>
            <ScreenWithScroll
                headerProps={headerProps}
                footerProps={footerProps}
                contentStyle={{ paddingHorizontal: 0 }}
            >
                <View style={style.contentContainer}>
                    {/* Total Amount Section */}
                    <View style={style.amountContainer}>
                        <Text
                            label={{ key: 'neopQatta.Members.Title' }}
                            textSize="S"
                            color={style.amountHintColor.color}
                            style={style.amountHint}
                        />
                        <AmountLabel
                            amount={shareAmount}
                            currency="SAR"
                            amountSize="XXXXL"
                            currencySize="XXXXL"
                            decimalSize="XXL"
                            textColor={style.amountTextColor.color}
                        />
                    </View>

                    {/* Sender Section */}
                    <View style={style.sectionContainer}>
                        <Text
                            label={{ key: 'neopQatta.Confirm.Section' }}
                            textSize="M"
                            style={style.sectionTitle}
                        />
                        <CellView
                            id="sender"
                            title={senderName}
                            subtitle={senderMobile}
                            amount={shareAmount}
                            currency="SAR"
                            avatar={getAvatarProps({ type: 'person', name: senderName, profilePicture: senderProfilePic })}
                            cellViewStyle={{ backgroundColor: 'transparent' }}
                            contentStyle={{ paddingHorizontal: 0 }}
                             status={dateFormatter(expenseCreationTimestamp)}
                        />
                    </View>
                </View>
            </ScreenWithScroll>

            <InsufficientBalanceModal ref={insufficientBalanceModalRef} />
        </>
    );
};

export default PayConfirmation;
