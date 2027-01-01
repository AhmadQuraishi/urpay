import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import API from 'src/api';
import { HELP_CENTER_ROUTES } from '../../routes/constants';

type AutoCreateTicketRouteParams = {
  AutoCreateTicket: {
    classificationCode?: string;
    caseDescription?: string;
    selectedTransaction?: any;
    selectedCardDetails?: any;
    selectedBeneficiary?: any;
    digitalStoreOrderAttributes?: Record<string, any>;
    selectedProducts?: Array<{
      id: string;
      name: string;
      price: number;
      sku: string;
      voucherCode?: string;
    }>;
  };
};

const useController = () => {
  const navigation = useNavigation<any>();
  const route =
    useRoute<RouteProp<AutoCreateTicketRouteParams, 'AutoCreateTicket'>>();
  const dispatch = useDispatch();

  const {
    classificationCode,
    caseDescription,
    selectedTransaction,
    selectedCardDetails,
    selectedBeneficiary,
    selectedProducts,
    digitalStoreOrderAttributes,
  } = route.params || {};

  const [loading, setLoading] = useState(true);
  const hasSubmitted = useRef(false);

  const createTicket = useCallback(async () => {
    try {
      const attributes: any[] = Object.entries(
        digitalStoreOrderAttributes || {}
      )
        .filter(
          ([, value]) => value !== undefined && value !== null && value !== ''
        )
        .map(([key, value]) => ({
          key,
          value: value instanceof Date ? value.toISOString() : String(value),
        }));

      if (selectedTransaction) {
        attributes.push({
          key: 'TransactionId',
          value: selectedTransaction.transactionReferenceId,
        });
      }

      if (selectedProducts && selectedProducts.length > 0) {
        attributes.push({
          key: 'selectedProducts',
          value: JSON.stringify(selectedProducts),
        });
        attributes.push({
          key: 'productCount',
          value: String(selectedProducts.length),
        });
      }

      if (selectedCardDetails?.responseCardIdentifier?.vPan) {
        attributes.push({
          key: 'CardId',
          value: selectedCardDetails.responseCardIdentifier.vPan,
        });
      }

      if (selectedBeneficiary) {
        attributes.push({
          key: 'BeneficiaryId',
          value: selectedBeneficiary.beneficiaryId,
        });
      }

      const response = await API.API_Calls.HelpCenterAndSupport.createCase({
        classificationCode: classificationCode || '',
        caseDescription: caseDescription || '',
        attributes,
      });

      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        navigation.goBack();
      } else {
        navigation.replace(HELP_CENTER_ROUTES.success, {
          caseNumber: response?.body?.body?.caseNumber,
        });
      }
    } catch (error: any) {
      dispatch(SetToast(API.getErrorMessage(error?.errorCode), 'danger'));
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  }, [
    classificationCode,
    caseDescription,
    selectedTransaction,
    selectedCardDetails,
    selectedBeneficiary,
    selectedProducts,
    digitalStoreOrderAttributes,
    dispatch,
    navigation,
  ]);

  useEffect(() => {
    if (hasSubmitted.current) {
      return;
    }
    hasSubmitted.current = true;
    createTicket();
  }, [createTicket]);

  return {
    loading,
  };
};

export default useController;
