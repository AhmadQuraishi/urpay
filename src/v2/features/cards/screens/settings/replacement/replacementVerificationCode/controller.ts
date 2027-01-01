import {useState, useCallback} from 'react';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {StackActions} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {useCardsContext} from '../../../../context';
import {getUserConsumerId} from 'src/redux/redux.selectors';
import {SetToast} from 'src/redux/redux.actions';
import API from 'src/api';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {Util} from 'src/util';
import {useCardsContent} from 'src/v2/features/cards/hooks/useCardsContent';

interface RouteParams {
  selectedReason?: string;
  reasonLabel?: string;
}

export const ReplacementVerificationCodeController = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<{params: RouteParams}, 'params'>>();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [submitting, setSubmitting] = useState(false);

  const {cardsDetails, vpan, onRefresh} = useCardsContext();
  const userConsumerId = useSelector(getUserConsumerId);

  const content = useCardsContent('REPLACEMENT');

  const {selectedReason} = route.params || {};

  const onSubmit = useCallback(
    async (verificationCode: string) => {
      setSubmitting(true);

      try {
        // First, validate the verification code via consumerPrivilege (like cancel card)
        const consumerCode =
          await API.API_Calls.Authentication.consumerPrivilege({
            password: verificationCode,
          });

        if (consumerCode.withError === true) {
          dispatch(
            SetToast(API.getErrorMessage(consumerCode.errorCode), 'danger')
          );
          setSubmitting(false);
          return;
        }

        // Set privilege token in headers
        //API.setHeaderData({ xPrivilegeToken: consumerCode.body.xPrivilegeToken });

        // Build payload exactly like old implementation
        const reasonCode = selectedReason ? Number(selectedReason) : 2011; // Default to LOST
        const params: any = {
          Action: Util.Functions.CardManageAction(reasonCode), // Convert reason to action code
          InstitutionCode: '0001',
          Vpan: vpan || '',
          CustomerCode: userConsumerId || '',
          cardType: cardsDetails?.userData === '4' ? 'D' : 'P', // Digital or Physical
          Address: {
            country: '682', // Saudi Arabia
            city: 'Riyadh', // Default city
          },
        };

        // Add fraud reason flag if applicable
        if (reasonCode === 2014) {
          params.isFraudReason = true;
        }

        const response = await API.API_Calls.CardsV2.cardManage(params);

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          setSubmitting(false);
          return;
        }

        // Success - show success message and navigate to success screen
        // dispatch(SetToast(t('cards.messages.cardReplacementSuccess'), 'success'));
        setSubmitting(false);

        // Navigate to success screen (onRefresh will be called when user clicks Done)
        (navigation as any).navigate(PrivateRoutes.CARDS.SETTINGS.SUCCESS, {
          messageKey: content.success?.key,
          iconName: 'thumbUp',
        });
      } catch (error: any) {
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
