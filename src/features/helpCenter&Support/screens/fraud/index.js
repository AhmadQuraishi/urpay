import getTestId from 'urpay/utils/getTestId';
import React, {useRef} from 'react';
import {View} from 'react-native';
import {AppHeader} from 'src/components/AppHeaderV2';
import {MultiStepFlow} from 'src/components/MultiStepFlow/multiStepFlow';
import CreateStep2 from './createStep2';
import {Success as SuccessPage} from 'src/features/helpCenter&Support/screens/success';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import HelpAndSupportModal from 'src/features/helpCenter&Support/components/helpAndSupportModal';
import {useRoute} from '@react-navigation/core';
import {useTheme} from 'src/Theme/useTheme';
import {HELP_CENTER_ROUTES} from '../../constants';

function Fraud(props) {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const modalRef = useRef();
  const route = useRoute();

  const {code = ''} = route.params ?? {};

  const [state, setState] = React.useState({
    step: 0,
    title: '',
    selected: code,
    classificationCode: code,
    attributes: [],
  });

  const setContextState = (newState) => {
    setState({...state, ...newState});
  };

  const oneStepBack = () => {
    if (state.step === 0) {
      navigation.goBack();
    } else {
      setState((prevState) => ({...prevState, step: prevState.step - 1}));
    }
  };

  const backAfterCheck = () => {
    navigation.navigate(HELP_CENTER_ROUTES.HELP_CENTER_DASHBOARD);
    modalRef.current.close();
  };
  return (
    <View
      {...getTestId('View.5debda93-21f6-40d9-afd4-a69b43078c1f')}
      style={{flex: 1, backgroundColor: AppStylesV2.background_default}}>
      {state.step < 2 && (
        <AppHeader
          headerText={t('Help&Sup.Create.Header')}
          headerColor={AppStylesV2.content_inverted}
          bgColor={'transparent'}
          headerTextStyle={{color: AppStylesV2.content_heading}}
          rightIcon={[
            {
              icon: 'Cancel',
              action: () => modalRef.current.open(),
            },
          ]}
          leftIcon={{
            icon: 'ArrowLeft',
            action: oneStepBack,
          }}
        />
      )}
      <MultiStepFlow
        {...getTestId('MultiStepFlow.2a47afff-b92d-4968-a7da-10efe10cd6b5')}
        states={{
          setContextState,
          state,
          oneStepBack,
        }}
        activeStep={state.step}>
        <CreateStep2
          {...getTestId('CreateStep2.28d3bfb5-9a54-47f5-ac19-54783e38e59a')}
        />
        <SuccessPage
          {...getTestId('SuccessPage.4063f9dd-fb68-4e00-8e67-a18d4525290f')}
        />
      </MultiStepFlow>
      <HelpAndSupportModal
        {...getTestId(
          'HelpAndSupportModal.7456d7ee-2175-4f44-9683-99e2dbc61ce1'
        )}
        ref={modalRef}
        icon={'infoCircleRed'}
        title={t('Help.Exit.Title')}
        desc={t('Help.Exit.Description')}
        firstButton={{
          action: () => modalRef.current.close(),
          type: 'secondary',
          label: t('NoThanks.Button'),
        }}
        secondButton={{
          action: backAfterCheck,
          type: 'primary',
          label: t('ExitPage.Button'),
        }}
      />
    </View>
  );
}

export default Fraud;
