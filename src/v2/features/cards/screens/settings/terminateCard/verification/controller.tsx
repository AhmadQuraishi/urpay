import {useState, useCallback} from 'react';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {useCardsContext} from '../../../../context';
import {getUserConsumerId} from 'src/redux/redux.selectors';
import {SetToast} from 'src/redux/redux.actions';
import API from 'src/api';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useCardsContent} from 'src/v2/features/cards/hooks/useCardsContent';

interface RouteParams {
  selectedReason?: string;
  reasonLabel?: string;
}

export const TerminateCardVerificationController = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<{params: RouteParams}, 'params'>>();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [submitting, setSubmitting] = useState(false);

  const {cardsDetails, vpan, onRefresh} = useCardsContext();
  const userConsumerId = useSelector(getUserConsumerId);

  const content = useCardsContent('CANCEL');

  const {selectedReason} = route.params || {};

  const onSubmit = useCallback(
    async (passcode: string) => {
      setSubmitting(true);

      try {
        // First, authenticate with passcode to get privilege token
        const consumerCode =
          await API.API_Calls.Authentication.consumerPrivilege({
            password: passcode,
          });

        if (consumerCode.withError === true) {
          dispatch(
            SetToast(API.getErrorMessage(consumerCode.errorCode), 'danger')
          );
          setSubmitting(false);
          return;
        }

        // Set privilege token for card cancellation
        API.setHeaderData({
          xPrivilegeToken: consumerCode.body.xPrivilegeToken,
        });
        if (onRefresh) {
          await onRefresh();
        }
        // alert('navigate to success');
        // (navigation as any).navigate(PrivateRoutes.CARDS.SETTINGS.SUCCESS, {
        //     messageKey: 'Your request has been received successfully. (not translated)',
        //     iconName: 'thumbUp'
        // });
        // return;
        // Determine card type (same logic as old implementation)
        let cardType;
        if (cardsDetails?.cardProduct?.productCode === '0002') {
          cardType = 'PREPAID';
        } else {
          cardType = 'MULTICURR';
        }

        // Call card cancellation API
        const response = await API.API_Calls.CardsV2.cardCancel({
          UserId: userConsumerId,
          CustomerId: userConsumerId,
          CardType: cardType,
          VPAN: vpan || '',
          CancelationReason: selectedReason || '',
        });

        if (response.withError === true) {
          if (response.errorCode === 'E000203') {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
          } else {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
          }
          setSubmitting(false);
          return;
        }

        // Success - navigate to success screen
        setTimeout(async () => {
          dispatch(SetToast(t(content.success?.key), 'success'));
          if (onRefresh) {
            await onRefresh();
          }
          (navigation as any).navigate(PrivateRoutes.CARDS.SETTINGS.SUCCESS, {
            messageKey: 'neoC&P.CRQQ.SuccessMsg',
            iconName: 'thumbUp',
          });
        }, 500);
      } catch (error: any) {
        console.error('Card termination error:', error);
        dispatch(
          SetToast(API.getErrorMessage(error.errorCode, error), 'danger')
        );
        setSubmitting(false);
      }
    },
    [
      cardsDetails,
      vpan,
      userConsumerId,
      dispatch,
      t,
      navigation,
      onRefresh,
      selectedReason,
    ]
  );

  return {
    // State
    submitting,

    // Actions
    onSubmit,
  };
};
