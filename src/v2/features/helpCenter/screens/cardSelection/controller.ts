import { useState, useCallback, useEffect, useMemo } from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { getUserConsumerId } from 'urpay/redux/redux.selectors';
import { SetToast } from 'urpay/redux/redux.actions';
import API from 'src/api';
import { CardUtils } from 'src/v2/features/cards/util';
import remoteConfig from 'urpay/utils/remoteConfig';
import { HELP_CENTER_ROUTES } from '../../routes/constants';

interface CardItem {
    cardProduct: {
        productCode: string;
    };
    cardDetails: {
        userData: number;
        responseCardIdentifier?: {
            maskedPan?: string;
            vPan?: string;
        };
        cardDesign?: string;
        cardStatus?: string;
    };
}

type CardSelectionRouteParams = {
    CardSelection: {
        documentRef?: any;
        category?: string;
        nextScreen?: string;
        classificationCode?: string;
        formConfig?: any;
    };
};

const useController = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const navigation = useNavigation<any>();
    const route = useRoute<RouteProp<CardSelectionRouteParams, 'CardSelection'>>();
    const consumerId = useSelector(getUserConsumerId);

    const { formConfig, nextScreen, classificationCode } = route.params || {};

    const [loading, setLoading] = useState(false);
    const [cardsList, setCardsList] = useState<CardItem[]>([]);
    const [selectedValue, setSelectedValue] = useState<string>('');
    const [selectedCardDetails, setSelectedCardDetails] = useState<any>(null);
    const [firebaseCardList] = useState(remoteConfig.getCardsConfigV2);

    const cardFunctions = useMemo(() => CardUtils.Functions, []);

    // Get card type name from Firebase config
    const getCardTypeName = useCallback((productCode: string): string => {
        const cardConfig = firebaseCardList[productCode];
        if (!cardConfig) return '';
        return t(cardConfig.title) || '';
    }, [firebaseCardList, t]);

    const getAllCardsList = useCallback(async () => {
        setLoading(true);
        try {
            const response = await API.API_Calls.CardsV2.getCardsListInquiry({
                consumerId: consumerId,
            });

            if (response.withError) {
                (dispatch as any)(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                setCardsList(response?.body?.cardDetailsList || []);
            }
        } catch (e: any) {
            (dispatch as any)(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
        } finally {
            setLoading(false);
        }
    }, [consumerId, dispatch]);

    useEffect(() => {
        getAllCardsList();
    }, [getAllCardsList]);

    const cardItems = useMemo(() => {
        return cardsList.map((item) => {
            const productCode = item.cardProduct?.productCode;
            const cardDesign = item.cardDetails?.cardDesign || '';
            const cardImageUrl = cardFunctions.CardBackground(
                productCode,
                item.cardDetails?.cardStatus,
                cardDesign
            );
            const maskedPan = item.cardDetails?.responseCardIdentifier?.maskedPan || '';
            const cardName = getCardTypeName(productCode);

            return {
                cardName,
                maskedPan: maskedPan.slice(-4),
                cardImageUrl,
            };
        });
    }, [cardsList, cardFunctions, getCardTypeName]);

    const handleValueChange = useCallback((value: string) => {
        setSelectedValue(value);
        const selectedIndex = parseInt(value, 10);
        if (cardsList[selectedIndex]) {
            setSelectedCardDetails(cardsList[selectedIndex].cardDetails);
        }
    }, [cardsList]);

    const handleCardConfirm = useCallback(async () => {
        if (!selectedCardDetails) return;

        try {
            setLoading(true);

            // Navigate to next step with card details
        navigation.navigate(HELP_CENTER_ROUTES.createTicket, { classificationCode, formConfig, selectedCardDetails: selectedCardDetails });

        } catch (error) {
            (dispatch as any)(SetToast(t('general.messages.generalError'), 'danger'));
            console.error('Error handling card confirmation:', error);
        } finally {
            setLoading(false);
        }
    }, [selectedCardDetails, navigation, dispatch, t, nextScreen, classificationCode]);

    const handleBack = useCallback(() => {
        navigation.goBack();
    }, [navigation]);

    return {
        loading,
        cardItems,
        selectedValue,
        handleValueChange,
        handleCardConfirm,
        handleBack,
        isNextDisabled: !selectedValue,
    };
};

export default useController;
