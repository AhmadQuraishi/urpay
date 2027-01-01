import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {StyleSheet, View} from 'react-native';
import PageContainer from 'src/components/PageContainer';
import {AppHeader} from 'src/components/AppHeaderV2';
import {MultiStepFlow} from 'src/components/MultiStepFlow/multiStepFlow';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {Util} from 'src/util';
import CreateLocal2 from './createLocal2';
import CreateLocal3 from './createLocal3';
import CreateBeneficiary2 from './createBeneficiary2';
import AddingLocal2 from './addingLocal2';
import {Success as SuccessPage} from 'src/features/helpCenter&Support/screens/success';
import HelpAndSupportModal from 'src/features/helpCenter&Support/components/helpAndSupportModal';
import {useRoute} from '@react-navigation/core';
import {useTheme} from 'src/Theme/useTheme';
import {HELP_CENTER_ROUTES} from '../../constants';
import {TICKET_CLASSIFICATION_CODES} from '../../constants';

const CreateLocalTransferTicket = (props) => {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation();
  const {t} = useTranslation();
  const route = useRoute();
  const transactionId = route?.params?.TransactionId;
  const modalRef = React.useRef(null);

  const {code = ''} = route.params ?? {};

  const [state, setState] = React.useState({
    step: 0,
    title: '',
    selected: code,
    classificationCode: code,
    attributes: [],
    transactionData: {},
    beneficiaryDetails: {},
    flow: '',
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
  // this should be checked if we need it or no
  const MainStep = React.useMemo(() => {
    if (
      state.selected ===
        TICKET_CLASSIFICATION_CODES.LOCAL_TRANSFER
          .DELAY_CREATING_TRANSACTION_BENEFICIARY ||
      state.selected ===
        TICKET_CLASSIFICATION_CODES.LOCAL_TRANSFER.ENTERED_WRONG_INFORMATION
    ) {
      return CreateLocal2;
    } else if (
      state.selected ===
        TICKET_CLASSIFICATION_CODES.LOCAL_TRANSFER.BENEFICIARY
          .ACTIVATE_BENEFICIARY ||
      state.selected ===
        TICKET_CLASSIFICATION_CODES.LOCAL_TRANSFER.BENEFICIARY
          .MODIFY_BENEFICIARY ||
      state.selected ===
        TICKET_CLASSIFICATION_CODES.LOCAL_TRANSFER.BENEFICIARY
          .EDITING_BENEFICIARY
    ) {
      return CreateBeneficiary2;
    } else {
      return AddingLocal2;
    }
  }, [state.selected]);

  const backAfterCheck = () => {
    navigation.navigate(HELP_CENTER_ROUTES.HELP_CENTER_DASHBOARD);
    modalRef.current.close();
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
          {...getTestId('View.2662b55c-319e-13de-9606-1a10284a43f9')}>
          <MultiStepFlow
            {...getTestId('MultiStepFlow.678f29a2-b47b-4ce5-b800-470f4c61db08')}
            states={{
              setContextState,
              state,
              oneStepBack,
            }}
            activeStep={state.step}>
            <MainStep
              {...getTestId(
                'CreateLocalStep.39f884c9-01b7-4a60-bfdb-85a1bc3b181d'
              )}
            />
            <CreateLocal3
              {...getTestId(
                'CreateLocal3.9813cd53-a4e5-4036-8bef-172e65882f9b'
              )}
            />
            <SuccessPage
              {...getTestId('SuccessPage.1182398c-c6ec-4082-acb5-b9ab611801dd')}
            />
          </MultiStepFlow>
        </View>
      </PageContainer>
      <HelpAndSupportModal
        {...getTestId(
          'HelpAndSupportModal.93f1ec3e-ac8c-4792-b4d4-e8dae88750e7'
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

export default CreateLocalTransferTicket;
