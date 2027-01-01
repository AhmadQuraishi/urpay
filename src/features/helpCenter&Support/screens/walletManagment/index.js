import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {StyleSheet, View} from 'react-native';
import {AppHeader} from 'src/components/AppHeaderV2';
import {MultiStepFlow} from 'src/components/MultiStepFlow/multiStepFlow';
import {useNavigation, useRoute} from '@react-navigation/core';
import WalletCreateStep2Date from './walletCreateStep2Date';
import {Success as SuccessPage} from 'src/features/helpCenter&Support/screens/success';
import WalletCreateStep2Desc from './walletCreateStep2Dec';
import {useTranslation} from 'react-i18next';
import {Util} from 'src/util';
import HelpAndSupportModal from 'src/features/helpCenter&Support/components/helpAndSupportModal';
import PageContainer from 'src/components/PageContainer';
import {useTheme} from 'src/Theme/useTheme';
import {HELP_CENTER_ROUTES} from '../../constants';
import {TICKET_CLASSIFICATION_CODES} from '../../constants';

function WalletManagementMain(props) {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation();
  const {t} = useTranslation();
  const modalRef = React.useRef();
  const route = useRoute();

  const {code = ''} = route.params ?? {};
  console.log('🚀 ~ WalletManagementMain ~ code:', code);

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

  const MainStep = React.useMemo(() => {
    return state.selected ===
      TICKET_CLASSIFICATION_CODES.WALLET_MANAGEMENT.FAILURE_IN_USING_APP.ACTIVE
      ? WalletCreateStep2Date
      : WalletCreateStep2Desc;
  }, [state.selected]);

  const backAfterCheck = () => {
    navigation.navigate(HELP_CENTER_ROUTES.HELP_CENTER_DASHBOARD);
    modalRef.current.close();
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.2662b55c-319e-47d2-9606-1a10284a43f9')}
      withPadding={false}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_default}>
      {state.step < 1 && (
        <AppHeader
          headerText={t('Help&Sup.Create.Header')}
          headerColor={AppStylesV2.content_inverted}
          bgColor={'transparent'}
          headerTextStyle={{color: AppStylesV2.content_heading}}
          rightIcon={[
            {
              icon: 'Cancel',
              action: () => modalRef.current?.open(),
            },
          ]}
          leftIcon={{
            icon: 'ArrowLeft',
            action: oneStepBack,
          }}
        />
      )}
      <View
        style={styles.container}
        {...getTestId('View.2662b55c-b2a7-9c4f-9606-1a10284a43f9')}>
        <MultiStepFlow
          {...getTestId('MultiStepFlow.32f1fb58-4f8f-4080-9843-78c9a8316fea')}
          states={{
            setContextState,
            state,
            oneStepBack,
          }}
          activeStep={state.step}>
          <MainStep
            {...getTestId(
              'WalletCreateStepMain.4146b5ab-956b-4eee-b856-1768a768b6aa'
            )}
          />
          <SuccessPage
            {...getTestId('SuccessPage.fd8d83fc-89fe-486d-a3c1-db7e8de9e1da')}
          />
        </MultiStepFlow>
      </View>
      <HelpAndSupportModal
        {...getTestId(
          'HelpAndSupportModal.a736e226-a17a-4a44-b182-3e06f3cfd00c'
        )}
        ref={modalRef}
        icon={'infoCircleRed'}
        title={t('Help.Exit.Title')}
        desc={t('Help.Exit.Description')}
        firstButton={{
          action: () => modalRef.current?.close(),
          type: 'secondary',
          label: t('NoThanks.Button'),
        }}
        secondButton={{
          action: backAfterCheck,
          type: 'primary',
          label: t('ExitPage.Button'),
        }}
      />
    </PageContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default WalletManagementMain;
