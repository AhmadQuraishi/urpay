// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import i18n from '../../i18next/i18n';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import Icon from '../../components/IconsV2';
import ButtonV2 from '../../components/ButtonV2';
import TextV2 from '../../components/TextV2';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';

export const DisclaimerModel = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const modalRef = React.useRef();
  const dispatch = useDispatch();
  React.useEffect(() => {
    if (props.isOpen === true && props.cashbackStatus == false) {
      open();
    } else if (props.isOpen === true && props.cashbackStatus === true) {
      callAPI();
    }
  }, [props.isOpen]);

  const open = () => {
    modalRef.current.open();
    // setIsOpen(true);
  };

  const activateCashBack = async () => {
    callAPI();
  };
  const callAPI = async () => {
    props.setSubmitting(true);
    try {
      const response =
        await API.API_Calls.Donations.updateCashBackDonationPreferences({
          cashbackDonation: !props.cashbackStatus,
        });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'warning'));
        props.setSubmitting(false);
        return;
      }
      if (props.cashbackStatus) {
        dispatch(SetToast(t('Donations.Dectivation.SuccesMsg'), 'success'));
      } else {
        dispatch(SetToast(t('Donations.Cashback.SuccessMsg'), 'success'));
      }
      props.setCashback(!props.cashbackStatus);
      props.setSubmitting(false);

      close();
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      props.setSubmitting(false);
      return;
    }
  };

  const close = (isSubmit = true) => {
    props.close(false);
    modalRef.current.close();
    if (isSubmit === false) {
      props.setCashback(false);
    }
  };
  const declineAction = () => {
    close(true);
    props.update();
  };
  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.a267f574-936a-4d39-b8d3-3a115f5810b7')}
      ref={modalRef}
      onClose={props.close}
      closeClickOutSide={true}
      avoidKeyboard={true}
      panGestureEnabled={false}
      // header={t('cards.lockCardTitle')}
      snapPoint={450}
      style={{
        backgroundColor: AppStylesV2.background_light,
        marginTop: 5,
      }}
      headerLineWidth={80}>
      <View
        {...getTestId('View.f4ff8b38-d145-4869-a955-68f18d37a891')}
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: 20,
        }}>
        <Icon
          {...getTestId('Icon.1b2c32cb-3361-45ed-a151-515226e06770')}
          name={'DisclamerIcon'}
          height={80}
          width={80}
        />
        {/*<CardsTitle*/}
        {/*  title={t('Donations.Dectivation.Title')}*/}
        {/*  message={t('Donations.Dectivation.Decription')}*/}
        {/*  style={{marginTop: 20}}*/}
        {/*/>*/}
        <PageSpace size={25} />
        <TextV2
          {...getTestId('TextV2.5a604fb5-5c00-4f00-8862-d6a89b3af378')}
          color={AppStylesV2.content_heading}
          align={'center'}
          size={24}>
          {t('Donations.Dectivation.Title')}
        </TextV2>
        <PageSpace
          {...getTestId('PageSpace.9a4fc6d0-59a4-4b8f-a309-2354230b9944')}
        />
        <TextV2
          {...getTestId('TextV2.fdf88bf9-3bdc-4f62-84d8-11e12876e27e')}
          color={AppStylesV2.content_paragraph}
          align={'center'}
          size={16}
          weight={'light'}
          style={{width: '85%'}}>
          {t('Donations.Dectivation.Decription')}
        </TextV2>
      </View>
      <View
        {...getTestId('View.4fc054de-d226-4f5f-8c09-59bab8b03f1b')}
        style={{
          width: '100%',
          height: AppStylesV2.modalHeight * 0.2,
          paddingHorizontal: 15,
          marginTop: 50,
        }}>
        <ButtonV2
          {...getTestId('ButtonV2.c48b07e1-0910-4016-bde6-8dbc2b39fd31')}
          label={i18n.t('Decline.Button')}
          action={declineAction}
          type={'secondary'}
          style={{alignSelf: 'center', width: '100%'}}
          containerStyle={{}}
        />
        <PageSpace
          {...getTestId('PageSpace.959c64ab-8f95-45d4-bb26-30481423320d')}
        />
        <ButtonV2
          {...getTestId('ButtonV2.3e77425a-3dd7-4ad8-ab22-9dafb7c829b4')}
          label={i18n.t('Agree.Button')}
          action={activateCashBack}
          type={'primary'}
          style={{alignSelf: 'center', width: '100%'}}
          containerStyle={{}}
        />
      </View>
    </SliderModalV2>
  );
};
