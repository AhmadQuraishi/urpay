import {useNavigation} from '@react-navigation/native';
import {useCallback, useMemo} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  getUserWallets,
  getUserCurrentBalance,
  getSendGift,
} from 'urpay/redux/redux.selectors';
import {useGiftContext} from '../../context';
import API from 'src/api';
import {
  FIELD_TYPES,
  VALIDATION_TYPES,
} from 'src/v2/components/organisms/formBuilder/constants';

const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const {
    giftMessage,
    setGiftMessage,
    selectedContact,
    selectedGift,
    giftAmount,
    giftFlowType,
  } = useGiftContext();
  const userWallets = useSelector(getUserWallets);
  const currentBalance = useSelector(getUserCurrentBalance);

  // Form configuration
  const formConfig = useMemo(
    () => ({
      id: 'giftMessageForm',
      sections: [
        {
          name: 'message-section',
          order: 1,
          fields: [
            {
              name: 'message',
              label: {key: 'neopGifts.Message.Placeholder'},
              placeholder: {key: 'neopGifts.Message.Placeholder'},
              type: FIELD_TYPES.TEXTAREA,
              numberOfLines: 4,
              maxLength: 60,
              minHeight: 100,
              required: true,
              order: 1,
              validation: [
                {
                  type: VALIDATION_TYPES.MAX_LENGTH,
                  value: 60,
                  message: {key: 'Gifts.Message.MaxLength'},
                },
              ],
            },
          ],
        },
      ],
    }),
    []
  );

  const initialValues = useMemo(
    () => ({
      message: giftMessage || '',
    }),
    [giftMessage]
  );

  const onSubmit = useCallback(
    async (values: {message: string}) => {
      const message = values.message?.trim() || '';

      if (!selectedContact?.mobile) {
        dispatch(SetToast('Please select a contact', 'danger'));
        return;
      }

      if (!selectedGift?.giftTypeKey || !selectedGift?.themeData?.themeId) {
        dispatch(SetToast('Please select a gift category', 'danger'));
        return;
      }
      if (giftFlowType === 'Store') {
        setGiftMessage(message);
        navigation.navigate(PRV_Routes.GIFT.CONFIRMATION);
      } else {
        if (!giftAmount || Number(giftAmount) <= 0) {
          dispatch(SetToast('Please enter a valid amount', 'danger'));
          return;
        }

        const amount = Number(giftAmount);

        // Check balance
        if (currentBalance <= amount) {
          dispatch(SetToast('Insufficient balance', 'danger'));
          return;
        }

        try {
          // Validate gift request with all data (amount, message, theme, contact)
          const response = await API.API_Calls.SendGift.ValidateGiftRequest({
            currency: 'SAR',
            value: amount,
            giftMessage: message,
            giftTheme: selectedGift.themeData.themeId,
            giftType: selectedGift.giftTypeKey,
            sourceWalletNumber: userWallets[0]?.id || '',
            targetMobileNumber: selectedContact.mobile,
            transactionRequestType: 'COUT_GIFT_REQUEST',
          });

          if (response.withError === true) {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
          } else {
            // Save message to context
            setGiftMessage(message);

            // Navigate to confirmation screen
            navigation.navigate(PRV_Routes.GIFT.CONFIRMATION);
          }
        } catch (e: any) {
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
        }
      }
    },
    [
      selectedContact,
      giftFlowType,
      dispatch,
      setGiftMessage,
      navigation,
      giftAmount,
      currentBalance,
      userWallets,
    ]
  );

  return {
    formConfig,
    initialValues,
    onSubmit,
  };
};

export default useController;
