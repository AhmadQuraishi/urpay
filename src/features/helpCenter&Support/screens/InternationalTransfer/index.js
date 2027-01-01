// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {StyleSheet, View} from 'react-native';
import PageContainer from 'src/components/PageContainer';
import {AppHeader} from 'src/components/AppHeaderV2';
import {MultiStepFlow} from 'src/components/MultiStepFlow/multiStepFlow';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {Success as SuccessPage} from 'src/features/helpCenter&Support/screens/success';
import CreateTransfer2 from './createTransfer2';
import CreateTransfer3 from './createTransfer3';
import HelpAndSupportModal from 'src/features/helpCenter&Support/components/helpAndSupportModal';
import {useRoute} from '@react-navigation/core';
import {useTheme} from 'src/Theme/useTheme';
import {HELP_CENTER_ROUTES} from '../../constants';

const InternationalTransferTicket = (props) => {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const transactionId = route?.params?.TransactionId;
  const {t} = useTranslation();
  const modalRef = React.useRef();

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
    if (state.step <= 0) {
      navigation.goBack();
    } else {
      if (transactionId === undefined) {
        setState((prevState) => ({...prevState, step: prevState.step - 1}));
      } else {
        setState((prevState) => ({...prevState, step: prevState.step - 2}));
      }
    }
  };

  const backAfterCheck = () => {
    navigation.navigate(HELP_CENTER_ROUTES.HELP_CENTER_DASHBOARD);
    modalRef.current?.close();
  };
  return (
    <>
      <PageContainer
        {...getTestId('PageContainer.2662b55c-319e-47d2-9606-1a10284a43f9')}
        withPadding={false}
        withBottomPadding={false}
        bgColor={AppStylesV2.background_default}>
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
        <View
          style={styles.container}
          {...getTestId('View.2662b55c-319e-13de-a30b-1a10284a43f9')}>
          <MultiStepFlow
            {...getTestId('MultiStepFlow.1335b534-cf03-4305-a12b-a7479be9953b')}
            states={{
              setContextState,
              state,
              oneStepBack,
            }}
            activeStep={state.step}>
            <CreateTransfer2
              {...getTestId(
                'CreateTransfer2.80376a4a-5c68-42b5-b6a3-1c6cb8385035'
              )}
            />
            <CreateTransfer3
              {...getTestId(
                'CreateTransfer3.425765be-afa9-4a56-8c72-049dd1469711'
              )}
            />
            <SuccessPage
              {...getTestId('SuccessPage.88ed72e9-198b-4d14-84e7-0fb34338c0fc')}
            />
          </MultiStepFlow>
        </View>
      </PageContainer>
      <HelpAndSupportModal
        {...getTestId(
          'HelpAndSupportModal.5c81e541-bd09-4d33-9e1b-97255130cc0b'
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
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default InternationalTransferTicket;
