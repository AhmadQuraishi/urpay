import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {StyleSheet, View} from 'react-native';
import {AppHeader} from '../../../components/AppHeaderV2';
import {MultiStepFlow} from '../../../components/MultiStepFlow/multiStepFlow';
import {useNavigation, useRoute} from '@react-navigation/native';
import CardListTicketCreate2 from './cardListTicketCreate2';
import {useTranslation} from 'react-i18next';
import SuccessPage from '../components/successPage';
import CardListCreate3 from './cardListCreate3';
import HelpAndSupportModal from '../components/helpAndSupportModal';
import {Util} from '../../../util';
import CardTicketCreateDate from './cardTicketCreateDate';
import PageContainer from 'src/components/PageContainer';
import {useTheme} from 'src/Theme/useTheme';

const CreateCardTicket = (props) => {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation();
  const {t} = useTranslation();
  const modalRef = React.useRef();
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

  const SecondStep = React.useMemo(() => {
    return state.selected ===
      Util.Constants.HELP_AND_SUPPORT.CARDS.ADDING_CARD_WEBSITE
      ? CardTicketCreateDate
      : CardListCreate3;
  }, [state.selected]);

  const backAfterCheck = () => {
    navigation.navigate('helpAndSupport');
    modalRef.current.close();
  };
  return (
    <PageContainer
      {...getTestId('PageContainer.2662b55c-319e-47d2-9606-1a10284a43f9')}
      withPadding={false}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_default}>
      {state.step < 2 && (
        <AppHeader
          headerText={t('Help.Category.Header')}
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
        {...getTestId('View.2662b55c-b2a7-13de-9606-1a10284a43f9')}>
        <MultiStepFlow
          {...getTestId('MultiStepFlow.c7ca452d-d5ea-4050-8152-a0efb46a3674')}
          states={{
            setContextState,
            state,
            oneStepBack,
          }}
          activeStep={state.step}>
          <CardListTicketCreate2
            {...getTestId(
              'CardListTicketCreate2.62edb46b-758d-4da4-927c-92ed1538f6a1'
            )}
          />

          <SecondStep
            {...getTestId(
              'CardTicketCreateStep.d0cb3276-e9e9-4a43-bb05-513376598553'
            )}
          />
          <SuccessPage
            {...getTestId('SuccessPage.fb0ce0d9-1760-4f2e-aef4-9987758ec85d')}
          />
        </MultiStepFlow>
      </View>
      <HelpAndSupportModal
        {...getTestId(
          'HelpAndSupportModal.0f4d5113-8c57-436c-a470-ca2d791f0068'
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
    </PageContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default CreateCardTicket;
