import React, { useMemo, useCallback } from 'react';
import { View } from 'react-native';
import { useNavigation, useRoute, StackActions } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { getUserMobile } from 'urpay/redux/redux.selectors';
import ScreenWithEnterAmount from 'src/v2/components/templates/screens/screenWithEnterAmount';
import { VALIDATION_MODE, LABEL_TYPE } from 'src/v2/components/templates/screens/screenWithEnterAmount/constants';
import { distribute, createSplitRecord } from '../../../utils/splitUtils';
import { BUTTON_APPEARANCE, BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';
import Button from 'src/v2/components/atoms/button';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

export type AmountRouteParams = {
    qattaType: 'single' | 'group';
    selectedIcon: string;
    name: string;
    selectedContacts: Record<string, any>;
    groupId?: string;
    amount?: number;
    amountSplitDetails?: Record<string, string>;
    isEditMode?: boolean;
    returnScreen?: 'CreateSplitDetails' | 'CreateConfirmation';
    transactionId?: string;
};

const Amount = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const params = route.params as AmountRouteParams;
    const userMobile = useSelector(getUserMobile);

    const {
        qattaType,
        selectedIcon,
        name,
        selectedContacts = {},
        groupId,
        isEditMode,
        returnScreen,
        transactionId,
        amount: initialAmount,
    } = params || {
        qattaType: 'single',
        selectedIcon: 'receiptItem',
        name: '',
        selectedContacts: {},
    };

    const handleSubmit = useCallback((amount: number) => {
        // Calculate split details - filter out current user and disabled members (V1 behavior)
        const otherMembers = Object.keys(selectedContacts).filter(m => {
            if (m === userMobile) return false;
            const contact = selectedContacts[m];
            // For group members with flags, only include selected & not disabled
            if (contact?.isSelected !== undefined) {
                return contact.isSelected && !contact.isDisabled;
            }
            return true; // For regular contacts, include them
        });
        const allMembers = [userMobile, ...otherMembers];
        const splitAmounts = distribute(amount, allMembers.length);
        const amountSplitDetails = createSplitRecord(allMembers, splitAmounts);

        // If in edit mode, navigate back to the source screen
        if (isEditMode) {
            const targetScreen = returnScreen || 'CreateSplitDetails';
            navigation.dispatch(StackActions.replace(targetScreen as never, {
                qattaType,
                selectedIcon,
                name,
                selectedContacts,
                amount,
                amountSplitDetails,
                groupId,
                transactionId,
            } as never));
        } else {
            (navigation as any).navigate('CreateSplitDetails', {
                qattaType,
                selectedIcon,
                name,
                selectedContacts,
                amount,
                amountSplitDetails,
                groupId,
                transactionId,
            });
        }
    }, [navigation, qattaType, selectedIcon, name, selectedContacts, userMobile, groupId, isEditMode, returnScreen, transactionId]);

    const headerProps = useMemo(() => ({
        headerLabel:  name ,
        subTitleLabel: { key: 'neopQatta.GiftAmount.Description' },
        closeIndicator: isEditMode ? 'NONE' as const : 'POP' as const,
    }), [isEditMode]);

    const buttonProps = useMemo(() => {
        return {
            type: BUTTON_TYPES.PRIMARY_DEFAULT,
            label: { key: 'General.Next' },
            appearance: BUTTON_APPEARANCE.LARGE,
        };
    }, []);

    const handleSelectTransactionAmount = useCallback((transaction: any) => {
        const value = transaction?.selectedTransaction?.amount?.valueWithVatAndFee;
        const numericValue = Number(value);
        handleSubmit(numericValue); 
    }, [navigation]);

    const handleSelectFromTransactions = useCallback(() => {
        const transactionListParams = {
            header: {
                title: { key: 'neopCards.TransTT.Title1' },
                subtitle: { key: 'neopCards.TransTT.Des1' },
            },
            hideBanner: true,
            hideAccountStatement: true,
            action: {
                label: { key: 'General.Select' },
                onSubmit:  handleSelectTransactionAmount,
            },
        };
        (navigation as any).navigate(PrivateRoutes.DASHBOARD.AllTransactionList, {
            screen: PrivateRoutes.DASHBOARD.AllTransactionList,
            params: transactionListParams,
        });
    }, [navigation, handleSelectTransactionAmount]);

    return (
        <ScreenWithEnterAmount
            validationMode={VALIDATION_MODE.TRANSFER}
            headerProps={headerProps}
            buttonProps={buttonProps}
            onSubmit={handleSubmit}
            isDecimal={true}
            lableType={LABEL_TYPE.NONE}
            skipValidation
            skipBalanceCheck
            suggestedAmounts={[20, 50, 100, 200]}
            initialAmount={(transactionId || isEditMode) && initialAmount ? String(initialAmount) : undefined}
        >
            <View style={{ alignItems: 'center', marginTop: 24 }}>
                <Button
                    type={BUTTON_TYPES.TEXT_ACTION}
                    label={{ key: 'SelectFromTransactionsList.Button' }}
                    onPress={handleSelectFromTransactions}
                    iconName='InvoiceV2'
                />
            </View>
        </ScreenWithEnterAmount>
    );
};

export default Amount;
