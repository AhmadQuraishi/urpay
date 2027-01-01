// @flow

import getTestId from 'urpay/utils/getTestId';

import {useNavigation} from '@react-navigation/core';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, Keyboard, Pressable, StyleSheet, View} from 'react-native';
import {useDispatch} from 'react-redux';
import PageContainer from '../../../../components/PageContainer';
import {AppHeader} from '../../../../components/AppHeaderV2';
import {Util} from 'urpay/utils';
import KeyboardAvoidingView from '../../../../components/KeyboardAvoidingView';
import {CircularProgress} from '../../../../components/CircularProgress';
import {TextInputField} from '../../../../components/InputFieldsV2';
import Button from '../../../../components/ButtonV2';
import Text from '../../../../components/TextV2';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const NATIONAL_ID_LENGTH = 10;

type Props = {
  onSubmit: () => void | Promise<void>,
};

export const EnterChildNationalID = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const state =
    React.useContext<CreateFamilyWalletContext>(MultiStepFlowContext);
  const [withFocus, setWithFocus] = React.useState(false);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [showFormatError, setShowFormatError] = React.useState(false);

  const {
    activeStep,
    childIdNumber,
    submitting,
    setActiveStep,
    setChildIdNumber,
  } = state;

  const onFocusOut = React.useCallback((value: string) => {
    setShowFormatError(
      value.length < NATIONAL_ID_LENGTH ||
        Util.Functions.ValidateSaudiID(value) < 0
    );
  }, []);

  React.useEffect(() => {
    setTimeout(() => setWithFocus(true), 750);
  }, []);

  const disabled = React.useMemo(
    () => submitting || Util.Functions.ValidateSaudiID(childIdNumber) < 0,
    [submitting, childIdNumber]
  );

  const leftIcon = React.useMemo(
    () => ({icon: 'ArrowLeft', action: navigation.goBack, size: 16}),
    [setActiveStep]
  );

  React.useEffect(() => {
    if (!disabled) {
      setShowFormatError(false);
    }
  }, [disabled]);

  return (
    <Pressable
      {...getTestId('Pressable.48fc7b8d-bfa3-428f-8fba-d35ebfe0a01a')}
      onPress={Keyboard.dismiss}>
      <PageContainer
        {...getTestId('PageContainer.7c358842-0adc-4035-ac1c-2f452940dee4')}
        bgColor={AppStylesV2.background_default}
        withPadding={false}
        withScroll={true}
        style={styles.container}>
        <AppHeader
          leftIcon={leftIcon}
          headerText={t('FamilyWallet.CildId.Header')}
          headerTextStyle={styles.headerTextStyle}
          style={styles.headerStyle}
        />

        <KeyboardAvoidingView
          {...getTestId(
            'KeyboardAvoidingView.a82b3304-702f-4fdf-a2b3-e18bc1e80fb3'
          )}
          behavior="padding"
          keyboardVerticalOffset={Util.Functions.IsIOS() ? 20 : 33}>
          <View
            {...getTestId('View.ea09e194-8fd8-474b-8612-7679b16342d7')}
            style={styles.mainContainer}>
            <View
              {...getTestId('View.027b7fa9-f9da-40ba-aeeb-3620a6aab59f')}
              style={styles.row}>
              <Text
                {...getTestId('Text.a1f545c4-52a9-4cd0-b7d7-207347b24579')}
                size="24"
                weight="regular"
                color={AppStylesV2.content_body}>
                {t('FamilyWallet.ChildId.Section')}
              </Text>
              <View
                {...getTestId('View.e613bf52-4439-400d-8b01-9e13a493ae9d')}
                style={styles.stepperContainer}>
                <Text
                  {...getTestId('Text.82c7867c-7a81-4164-a03e-6e38ed921892')}
                  size="14"
                  weight="light"
                  color={AppStylesV2.content_body}
                  style={styles.stepperText}>
                  {t('FamilyWallet.ChildId.Hint1')}
                </Text>
                <CircularProgress
                  {...getTestId(
                    'CircularProgress.26e94929-dc33-4df0-9bee-c76382ee0043'
                  )}
                  stepNo={activeStep + 1}
                  numOfSteps={3}
                />
              </View>
            </View>

            <Text
              {...getTestId('Text.cd10e77c-ad7f-47ce-9fa2-987eb87d0010')}
              size="14"
              weight="light"
              color={AppStylesV2.content_heading}
              style={styles.description}>
              {t('FamilyWallet.ChildId.Description')}
            </Text>

            <TextInputField
              {...getTestId(
                'TextInputField.9bd554bb-4a58-49f5-a325-a80e18637651'
              )}
              name={'childIdNumber'}
              maxLength={NATIONAL_ID_LENGTH}
              value={childIdNumber}
              label={t('FamilyWallet.ChildId.Label')}
              style={styles.inputStyle}
              onChange={setChildIdNumber}
              onFocusOut={onFocusOut}
              withFocus={withFocus}
              type="number"
              keyboardType="number-pad"
              validationMessage={
                showFormatError ? t('general.messages.15') : undefined
              }
            />

            <View
              {...getTestId('View.322f9d2f-8631-4fdc-91ca-94e6a0139b7a')}
              style={styles.bottomContainer}>
              <Button
                label={t('General.Next')}
                loading={submitting}
                disabled={disabled}
                action={props.onSubmit}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      </PageContainer>
    </Pressable>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    stepperText: {marginHorizontal: 10},
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: AppStylesV2.tabs_height * 1.5,
    },
    mainContainer: {
      flex: 1,
      marginTop: 32,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    headerStyle: {paddingTop: 0},
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    errorRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 8,
    },
    stepperContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    description: {paddingVertical: AppStylesV2.page_padding},
    inputStyle: {marginTop: 10},
    bottomContainer: {flex: 1, justifyContent: 'flex-end'},
  });
