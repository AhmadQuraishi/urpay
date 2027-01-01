
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {DeviceEventEmitter, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import moment from 'moment';

import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import Button from '../../components/ButtonV2';
import Text from '../../components/Text';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';
import {Loader} from '../../components/Loader';
import {PageSpace} from '../../components/PageSpace/pageSpace';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  triggerBankConfirm: boolean,
};

export const SendMoneyToBeneficiaryIVR = ({triggerBankConfirm = false, ...props}: Props): React.Node => {

  const { AppStylesV2 } = useTheme()
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const multiStepContext = React.useContext(MultiStepFlowContext);

  const userMobile = useSelector(getUserMobile);

  const [counter, setCounter] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const intervalVar = React.useRef();

  React.useEffect(() => {
    startCounter();
    if (triggerBankConfirm === true) {
      /** we start with this call
       *  if the activation is triggered from beneficiary list flow
       * not the create flow **/
      getBeneficiaryDetails().then();
    }
    const eventListener = DeviceEventEmitter.addListener(
      Util.Constants.EVENTS_LIST.IVR_ACTIVIATION,
      IVRReceivedNotificationAction,
    );
    return () => {
      eventListener.remove();
    };
  }, []);

  const IVRReceivedNotificationAction = async () => {
    const beneficiaryStatus = await getBeneficiaryStatus();
    switch (beneficiaryStatus) {
      case 'MOREINFONEEDED':
        DeviceEventEmitter.emit(
          Util.Constants.EVENTS_LIST.BENEFICIARY_MISSING_INFO,
          multiStepContext.values.beneficiaryId,
        );
        close();
        break;
      case 'ACTIVE':
        dispatch(SetToast(t('beneficiaries.messages.44'), 'success'));
        multiStepContext.onSuccess();
        break;
      case 'UNDERREVIEW':
        dispatch(
          SetToast(t('beneficiaries.messages.underReviewMsg'), 'success'),
        );
        close();
        break;
      default:
        close();
    }
  };

  const getBeneficiaryStatus = async () => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Beneficiaries.getBeneficiaryDetails({
        beneficiaryId: multiStepContext.values.beneficiaryId,
      });
      if (response.withError === true) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        close();
        return;
      }
      return response.body.status;
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      close();
    }
    setLoading(false);
  };

  // after beneficiary creation some details are not returned
  const getBeneficiaryDetails = async () => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Beneficiaries.getBeneficiaryDetails({
        beneficiaryId: multiStepContext.values.beneficiaryId,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        close();
        return;
      }
      await bankConfirm(response.body);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      close();
    }
  };

  const startCounter = () => {
    const counter = moment().add(3, 'minutes');
    setCounter('00:00');
    intervalVar.current = setInterval(() => {
      const now = moment();
      let result = counter.diff(now);
      result = moment.duration(result);
      const seconds = result.seconds();
      const minutes = result.minutes();
      setCounter(`${minutes}:${seconds}`);

      if (seconds < 0) {
        clearInterval(intervalVar.current);
        setCounter('00:00');
        //setIsEnabled(true);
      }
    }, 1000);
  };

  const bankConfirm = async (beneficiaryDetails) => {
    try {
      const response = await API.API_Calls.Beneficiaries.ConfirmBeneficiary({
        customerMobileNumber: userMobile,
        beneficiaryID: multiStepContext.values.beneficiaryId,
        beneficiaryType: beneficiaryDetails?.isLocal
          ? 'LocalBeneficiary'
          : 'INTERNATIONAL',
        beneficiaryName: beneficiaryDetails?.accountHolderName,
      });
      if (response.withError === true) {
        setLoading(false);
        if (response.errorCode === 'E200917') {
        } else {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          close();
          return;
        }
      }
    } catch (e) {
      setLoading(false);
      if (e.errorCode === 'E200917') {
        return;
      }
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      return;
    }
    setLoading(false);
  };

  const resetCounter = () => {
    //setIsEnabled(false);
    startCounter();
    bankConfirm().then();
  };

  const close = () => {
    multiStepContext?.close?.();
  };

  return (
    <>
      <View

{...getTestId('View.d500d732-46fa-4868-9729-06c5b3926525')}
        style={{
          height: '100%',
          paddingBottom: 10,
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 15,
        }}>
        <View
{...getTestId('View.a7a9db4f-1c9e-47fc-a0be-1944200d1e6b')}
 style={{flex: 3, justifyContent: 'center'}}>
          <SuccessNewContainer

{...getTestId('SuccessNewContainer.05906f66-8503-4594-a0ed-b3b5d7113953')}
            message={t('beneficiaries.bankConfirm.message')}
            title={t('beneficiaries.bankConfirm.activateBeneficiary')}
            iconName={'IVR'}
            iconSize={{width: 140, height: 140}}
          />
        </View>
        <View
{...getTestId('View.b75e0a54-168b-41f8-925e-79ccb817140a')}
 style={{flex: 1}}>
          <Text
{...getTestId('Text.e528490a-47f0-4678-855c-d4dd6d7d8356')}
 size={5}>{t('beneficiaries.bankConfirm.didnotReceive')}</Text>
        </View>
        <View

{...getTestId('View.1319a459-c9c7-4068-a533-1cb04133f96b')}
          style={{
            width: '100%',
            paddingHorizontal: 15,
            alignItems: 'center',
          }}>
          <View

{...getTestId('View.0b6fbb1a-0250-4498-8958-4f08f1e8c69e')}
            style={{
              alignItems: 'center',
              paddingHorizontal: 20,
            }}>
            <Text

{...getTestId('Text.a45d97c8-00b4-4091-863a-8a43d3498bb1')}
              size={5}
              style={{color: AppStylesV2.content_paragraph, textAlign: 'center'}}>
              {t('beneficiaries.bankConfirm.remainingTime', {time: counter})}
            </Text>
          </View>
        </View>
        <PageSpace
{...getTestId('PageSpace.62b8c8e3-93eb-4cd1-902f-f01d6ba4846a')}
 />
        <Button
          label={t('beneficiaries.bankConfirm.callMe')}
          action={getBeneficiaryDetails}
          loading={loading}
          shape={'round'}
          type={'primary'}
          style={{alignSelf: 'center'}}
          disabled={counter !== '00:00'}
        />
        <PageSpace
{...getTestId('PageSpace.48dd011b-5a2b-4d39-8a5f-8f127e77ec66')}
 />
      </View>
      <Loader
{...getTestId('Loader.64b7064d-77e6-4d81-8d79-0947a63d8099')}
 visible={loading} />
    </>
  );
};
