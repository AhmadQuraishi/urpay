// @flow

import getTestId from 'urpay/utils/getTestId';
import {StackActions, useNavigation} from '@react-navigation/core';

import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {Util} from '../../../../util';
import {
  Dimensions,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import PageContainer from '../../../../components/PageContainer';
import {AppHeader} from '../../../../components/AppHeaderV2';
import KeyboardAvoidingView from '../../../../components/KeyboardAvoidingView';
import Text from '../../../../components/TextV2';
import Button from '../../../../components/ButtonV2';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import languageUtil from 'urpay/utils/languageUtil';

const amounts = ['50', '100', '200', '300'];

type Props = {
  onSubmit: (value: string) => void | Promise<void>,
};

export const AddMoney = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const navigation = useNavigation();
  const {t} = useTranslation();
  const [value, setValue] = React.useState('');
  const state =
    React.useContext<FamilyWalletAutoTopupContext>(MultiStepFlowContext);
  const [isFirstTimeTyping, setFirstTimeTyping] = React.useState(true);

  const {submitting, amount, setActiveStep, activeStep, doesAutoTopupExist} =
    state;

  React.useEffect(() => {
    setValue(amount ? Number(amount).toFixed(2) : '');
  }, [amount]);

  const rightIcon = {
    icon: 'Cancel',
    action: () =>
      doesAutoTopupExist
        ? setActiveStep(activeStep - 1)
        : navigation.dispatch(StackActions.pop(1)),
  };

  const onChangeText = (value: string) => {
    const finalValue = Util.Functions.SanitizeNumberInput(value);
    setFirstTimeTyping(false);
    setValue(finalValue);
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.fc6d61ab-82e3-43e4-9d7a-e6264ff42765')}
      bgColor={AppStylesV2.background_default}
      withPadding={false}
      withScroll={true}
      style={styles.container}>
      <AppHeader
        rightIcon={[rightIcon]}
        headerText={t(
          doesAutoTopupExist
            ? 'FamilyW.EditAutoAmount.Header'
            : 'FamilyW.Amount11.Header'
        )}
        headerTextStyle={styles.headerTextStyle}
        style={styles.headerStyle}
      />
      <KeyboardAvoidingView
        {...getTestId(
          'KeyboardAvoidingView.cc0950fc-8d7e-4c02-93aa-4887d5f13842'
        )}
        behavior="padding"
        keyboardVerticalOffset={Util.Functions.IsIOS() ? 20 : 33}>
        <View
          {...getTestId('View.67cd54a1-8fab-471c-a88d-febe4ca07863')}
          style={styles.subContainer}>
          <View
            {...getTestId('View.dd691d31-a920-49cf-a9f7-ddacc6d2685b')}
            style={styles.center}>
            <Text
              {...getTestId('Text.fed1af3d-84c3-4c42-9cce-025ea873193b')}
              weight="light"
              size="12"
              color={AppStylesV2.content_paragraph}>
              {t('W2W.Amount.Title')}
            </Text>

            <View
              {...getTestId('View.532e1fee-39fe-47a6-b6e9-af16ad80dde1')}
              style={styles.centerRow}>
              <Text
                {...getTestId('Text.65c2f432-ac67-4c0e-8064-7e655b4bd221')}
                weight="light"
                size="38">
                {t('general.sar')}
              </Text>
              <TextInput
                {...getTestId('TextInput.d75fe536-007f-41a3-845b-45cfbf76e8c4')}
                autoFocus
                style={{
                  fontSize: 46,
                  marginHorizontal: 10,
                  color: AppStylesV2.content_body,
                }}
                keyboardType="decimal-pad"
                placeholder={isFirstTimeTyping ? '0.00' : ''}
                placeholderTextColor={AppStylesV2.content_body}
                caretHidden={true}
                value={value}
                maxLength={10}
                onChangeText={onChangeText}
                contextMenuHidden={true}
              />
            </View>
          </View>
          <View
            {...getTestId('View.9432a4a9-5619-48b0-9ae8-8e30b68b362c')}
            style={styles.bottomContainer}>
            <Button
              label={t('General.Next')}
              action={() => props.onSubmit(value)}
              disabled={!Number(value) || submitting}
              loading={submitting}
            />
            <View
              {...getTestId('View.96487604-79d8-41f0-84fe-7c2f687c2366')}
              style={styles.rowView}>
              {amounts.map((item) => (
                <TouchableOpacity
                  {...getTestId(
                    'TouchableOpacity.c6707952-4138-4bb3-be92-d1ba28d9777c'
                  )}
                  onPress={() => setValue(item)}
                  key={item}
                  style={styles.listItem}>
                  <Text
                    {...getTestId('Text.fc3acb86-5cb5-4c7a-9459-782101cba345')}
                    color={AppStylesV2.primary}
                    size="14">
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </PageContainer>
  );
};
const style = (AppStylesV2) =>
  StyleSheet.create({
    centerRow: {
      flexDirection: languageUtil.isRTL() ? 'row-reverse' : 'row',
      alignItems: 'center',
    },
    rowView: {flexDirection: 'row', marginTop: 32},
    listItem: {
      backgroundColor: AppStylesV2.background_light,
      padding: 10,
      flex: 1,
      marginHorizontal: 4,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 16,
    },
    bottomContainer: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    statusContainer: {
      marginTop: 10,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 8,
      borderRadius: 14,
    },
    subContainer: {
      marginTop: 32,
      flex: 1,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    center: {alignItems: 'center'},
    name: {marginTop: 10},
    listStyle: {backgroundColor: AppStylesV2.background_default},
    circle: {
      borderRadius: 42,
      width: 42,
      height: 42,
      backgroundColor: AppStylesV2.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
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
  });
