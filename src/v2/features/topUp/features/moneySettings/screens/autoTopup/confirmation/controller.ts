import { useCallback, useMemo, useState } from "react";
import { useStyle } from "src/Theme/useStyle";
import { useTopupContext } from "src/v2/features/topUp/context/topupContext";
import { useTheme } from "src/Theme/useTheme";
import { StackActions, useNavigation } from "@react-navigation/native";
import { ICellViewProps } from "src/v2/components/molecules/cellView";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { IKeyValViewProps } from "src/v2/components/molecules/KeyValCellView";
import { topupUtils } from "src/v2/features/topUp/utils";
import API from "src/api";
import { useDispatch } from "react-redux";
import { SetToast } from "urpay/redux/redux.actions/setToast";
import { t } from "i18next";
import { BUTTON_APPEARANCE } from "src/v2/components/atoms/button/constants";
import { Util } from "urpay/utils";
const useAutoTopupConfirmationController = () => {  

    const [isAccepted, setIsAccepted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const { blanceLimit, amount, cardInfo, route } = useTopupContext();
    const { AppStylesV2 } = useTheme();
    const dispatch = useDispatch();
    const navigation = useNavigation();


    const amountDetails: IKeyValViewProps[] = useMemo(() => {
        return [
            {
                id: '1',
                title: { key: 'neoC&P.ConfDD.Label1' },
                amount: blanceLimit || '0',
                currency: 'SAR',
                button:{iconName: 'OutlinedEditPen', onPress: () => onChangeBalanceLimitOrAmount('1',undefined), type: 'icon_button',appearance: BUTTON_APPEARANCE.SMALL},

            },
            {
                id: '2',
                title: { key: 'neoC&P.ConfDD.Label2' },
                amount: amount || '0',
                currency: 'SAR',
                button:{iconName: 'OutlinedEditPen', onPress: () => onChangeBalanceLimitOrAmount('2',undefined), type: 'icon_button',appearance: BUTTON_APPEARANCE.SMALL},

            },
        ]
    }, [blanceLimit, amount]);

    const navigateBackToSelectCard = () => {
        (navigation as any).navigate(PrivateRoutes.TOPUP.SELECT_CARD as never);
    }

    const isCardMITEnabled = useMemo(() => {
        return (
            cardInfo?.isMitEnabled === 'YES' || false
        );
    }, [cardInfo]);

    const onChangeBalanceLimitOrAmount = useCallback(async (id:any,item:any) => {
        if(id === '1'){
            (navigation as any).navigate(PrivateRoutes.AUTO_TOPUP.LIMIT as never);

        } else {
            (navigation as any).navigate(PrivateRoutes.AUTO_TOPUP.TOPUP_AMOUNT as never);
        }
    }, [navigation]);
    const onUpdateAutoTopup = async () => {
        try {
            setIsLoading(true);
            const response: any = await API.API_Calls.TopUp.UpdateAutoTopup({
                autoTopupAmount: Number(amount),
                minimumWalletAmount: Number(blanceLimit),
                cardId: cardInfo?.cardId,
                isCardAutoTopupEnabled: true,
            } as any);
            if (response?.withError) {
                throw response;
            }
            (navigation as any).navigate(PrivateRoutes.AUTO_TOPUP.SUCCESS);
        } catch (e: any) {
            console.error({ onUpdateAutoTopupError: e, message: e?.message });
            dispatch(SetToast(API.getErrorMessage(e?.errorCode) || t('topUp.messages.2'), 'danger'));
        }
        finally {
            setIsLoading(false);
        }
    }

    const onConfirm = async () => {
        if (isCardMITEnabled) {
            await onUpdateAutoTopup();
        } else {
            // Navigate to CVV screen for MIT setup
            (navigation as any).navigate(PrivateRoutes.AUTO_TOPUP.CVV);
        }
    }

    const cardDetails: IKeyValViewProps[] = useMemo(() => {
        if (!cardInfo) return [];
        
        // Get card network (VISA, MASTERCARD, MADA)
        const cardNumber = cardInfo?.cardNumber || '';
        const numberNoSpace = String(cardNumber).replace(/\s+/g, '');
        const cardType = Util.Functions.GetCreditCardType(numberNoSpace);
        let cardNetwork = 'VISA';
        if (cardType === Util.Constants.CREDIT_CARD_TYPES.MADA) {
            cardNetwork = 'MADA';
        } else if (cardType === Util.Constants.CREDIT_CARD_TYPES.MASTER) {
            cardNetwork = 'MASTERCARD';
        }
        
        // Get card type (Debit/Credit) - default to Debit if not specified
        // cardInfo doesn't have type property, so defaulting to Debit
        const cardTypeLabel = 'Debit';
        
        // Extract last 4 digits from cardNumber
        const maskedNumber = cardInfo?.cardNumber || '';
        const lastFourDigits = maskedNumber.replace(/\s+/g, '').slice(-4);
        
        // Format as "VISA Debit (2235)"
        const formattedCardNumber = `${cardNetwork} ${cardTypeLabel} (${lastFourDigits})`;
        
        return [
            {
                id: '1',
                title: formattedCardNumber,
            },
            {
                id: '2',
                title: cardInfo?.cardAlias || '',
            },
            {
                id: '3',
                title: cardInfo?.cardHolderName || '',
            },
        ];
    }, [cardInfo]);

    const cardIcon = useMemo(() => {
        if (!cardInfo) return null;
        const cardNumber = cardInfo?.cardNumber || '';
        const numberNoSpace = String(cardNumber).replace(/\s+/g, '');
        const type = Util.Functions.GetCreditCardType(numberNoSpace);
        
        if (type === Util.Constants.CREDIT_CARD_TYPES.MADA) {
            return { name: 'MadaLogoCard', fill: AppStylesV2.primary };
        } else if (type === Util.Constants.CREDIT_CARD_TYPES.MASTER) {
            return { name: 'Mastercard', fill: AppStylesV2.primary };
        } else {
            return { name: 'VisaCard', fill: AppStylesV2.primary };
        }
    }, [cardInfo, AppStylesV2]);
    
    const preAuthAmount = useMemo(() => String(topupUtils.GetPreAuthAmount()) , []);

    return {
        isAccepted,
        setIsAccepted,
        amountDetails,
        cardDetails,
        cardIcon,
        navigateBackToSelectCard,
        onConfirm,
        route,
        isCardMITEnabled,
        preAuthAmount,
        isLoading,
        onChangeBalanceLimitOrAmount
    }
}

export default useAutoTopupConfirmationController;