import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {getUserConsumerId} from 'urpay/redux/redux.selectors';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useCardsContext} from '../../../../context';
import {useTranslation} from 'react-i18next';
import {Util} from 'src/util';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {useCardsContent} from 'src/v2/features/cards/hooks/useCardsContent';

interface RouteParams {
  selectedReason?: string;
  reasonLabel?: LabelTranslationType;
}

const ReplacementConfirmationController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<{ params: RouteParams }, 'params'>>();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [isAccepted, setIsAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [totalAmount, setTotalAmount] = useState(0);
  const [currency, setCurrency] = useState('SAR');
  const [feeDetails, setFeeDetails] = useState<any>(null);
  const [submitting, setSubmitting] = useState(false);

  const {cardsDetails, vpan, onRefresh, addressLine} = useCardsContext();
  const consumerId = useSelector(getUserConsumerId);

  const content = useCardsContent('CONFIRMATION');

  const {selectedReason, reasonLabel} = route.params || {};

  const reasonDetails = useMemo(() => {
    return [
      {
        id: '1',
        title: reasonLabel,
        titleSize: 'S' as const,
        button: {
          id: '1',
          iconName: 'OutlinedEditPen',
          onPress: () => navigation.goBack(),
        },
      },
    ];
  }, [navigation, reasonLabel]);

  const amountDetails = useMemo(() => {
    if (!feeDetails) {
      return [];
    }

    const details: Array<{
      id: string;
      subtitle: {key: string};
      subtitleSize: 'S';
      amount: string;
      currency: string;
    }> = [];

    // Card Price/Fee - Always show (0 if empty)
    details.push({
      id: '1',
      subtitle: content.price,
      subtitleSize: 'S',
      amount: (feeDetails?.feeAmount?.value || 0).toString(),
      currency: feeDetails?.feeAmount?.currency || 'SAR',
    });

    details.push({
      id: '3',
      subtitle: { key: 'neopCards.MadaConf.Label5' },
      subtitleSize: 'S',
      amount: (feeDetails?.vatAmount?.value || 0).toString(),
      currency: feeDetails?.vatAmount?.currency || 'SAR',
    });

    details.push({
      id: '4',
      subtitle: {key: 'neopCards.MadaConf.Label6'},
      subtitleSize: 'S',
      amount: (totalAmount || 0).toString(),
      currency: currency,
    });

    return details;
  }, [feeDetails, totalAmount, currency]);

  const deliveryLocationDetails = useMemo(() => {
    if (!addressLine) {
      return [];
    }
    return [
      {
        id: '1',
        title: {key: 'neopCards.MadaDelivery.AddressLocation'},
        subtitle: [
          addressLine.buildingNo,
          addressLine.additionalNo,
          addressLine.streetName,
          addressLine.district,
          addressLine.city,
          addressLine.postalCode,
        ]
          .filter(Boolean)
          .join(', '),
        titleSize: 'S' as const,
      },
    ];
  }, [addressLine]);

  useEffect(() => {
    validateReplacementFee();
  }, [selectedReason]);

  const validateReplacementFee = useCallback(async () => {
    try {
      setIsError(false);
      setLoading(true);

      const response = await API.API_Calls.CardsV2.getCardFee({
        cardProductCode: cardsDetails?.productCode,
        feeCode: [2011, 2014].includes(Number(selectedReason))
          ? '2013'
          : selectedReason,
      });

      if (response.withError && response?.body?.statusCode !== 0) {
        throw response;
      }

      const fee = response?.body?.applicableFeeList?.[0] || {};
      const feeAmount = fee.feeAmount || 0;
      const supplementaryFeeAmount = fee.supplementaryFeeAmount || 0;
      const vatAmount = fee.SupplementaryVatAmount || 0;
      const total = feeAmount + vatAmount;

      if (
        !response?.body?.applicableFeeList ||
        response.body.applicableFeeList.length === 0
      ) {
        setIsError(false);
      }

      setFeeDetails({
        feeAmount: {
          value: feeAmount,
          currency: response.body.feeCurrency || 'SAR',
        },
        vatAmount: {
          value: vatAmount,
          currency: response.body.feeCurrency || 'SAR',
        },
      });

      setTotalAmount(total);
      setCurrency(response.body.feeCurrency || 'SAR');
      setIsError(false);
    } catch (e: any) {
      setIsError(true);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e as any), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [cardsDetails, selectedReason, dispatch]);

  const onSubmit = useCallback(async () => {
    setSubmitting(true);

    try {
      navigation.navigate(
        PrivateRoutes.CARDS.SETTINGS.REPLACEMENT
          .REPLACEMENT_CARD_VerfificationCode,
        route.params
      );
    } catch (error: any) {
      dispatch(SetToast(API.getErrorMessage(error.errorCode, error), 'danger'));
    } finally {
      setSubmitting(false);
    }
  }, [
    cardsDetails,
    vpan,
    consumerId,
    dispatch,
    t,
    navigation,
    onRefresh,
    selectedReason,
  ]);

  return {
    isAccepted,
    setIsAccepted,
    loading,
    isError,
    submitting,
    onSubmit,
    reasonDetails,
    amountDetails,
    deliveryLocationDetails,
    totalAmount,
    currency,
    feeDetails,
  };
};

export default ReplacementConfirmationController;
