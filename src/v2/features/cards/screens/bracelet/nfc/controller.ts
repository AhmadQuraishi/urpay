import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {useCallback, useState} from 'react';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {Util} from 'src/util';
import {DeviceEventEmitter} from 'react-native';
import {CARD_CODE, ISSUANCE_TYPE} from '../../../util/constants';
import {useCardsContext} from 'src/v2/features/cards/context';
import {useDispatch, useSelector} from 'react-redux';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';

const useBraceletSetPinController = () => {
  const [loading, setLoading] = useState(false);

  const userWallets = useSelector(getUserWallets);

  const navigation = useNavigation<any>();
  const dispatch = useDispatch();

  const {issuanceType} = useCardsContext();

  const handleFlow = useCallback(
    async (token: string) => {
      try {
        if (loading) {
          return;
        }
        setLoading(true);
        if (issuanceType === ISSUANCE_TYPE.LINK_BRACELET) {
          API.setHeaderData({NFCActionType: 'link'});
        }
        const authRes = await API.API_Calls.CardsV2.authorizeNFC({
          NFCEncryptedData: token,
        });
        if (authRes.withError) {
          throw authRes;
        }
        if (issuanceType === ISSUANCE_TYPE.LINK_BRACELET) {
          const response = await API.API_Calls.CardsV2.linkingValidate({
            cardProduct: CARD_CODE.BRACELET,
            walletNumber: userWallets[0].id,
          });
          if (response.withError) {
            throw response;
          }
        }
        navigation.navigate(PrivateRoutes.CARDS.BRACELET.SET_PIN);
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setLoading(false);
      }
    },
    [dispatch, loading, userWallets]
  );

  useFocusEffect(
    useCallback(() => {
      const subscription = DeviceEventEmitter.addListener(
        Util.Constants.EVENTS_LIST.BRACELET_NFC,
        handleFlow
      );
      return () => subscription.remove?.();
    }, [handleFlow])
  );

  return {loading};
};

export default useBraceletSetPinController;
