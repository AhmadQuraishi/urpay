// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';

import {Util} from 'urpay/utils';
import {StackActions, useNavigation, useRoute} from '@react-navigation/core';
import type {FamilyMemberType} from '../../../../api/family.types';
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

type Item = {
  item: FamilyMemberType,
};

type ModalProps = {
  open: () => void,
} | null;

const isValidNumber = (str: string, identifier: string) =>
  !!str?.split(identifier)?.[1]?.length;

const amounts = ['50', '100', '200', '300'];

type Props = {
  onSubmit: (value: string) => void | Promise<void>,
};

export const AddMoney = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const route = useRoute();
  const dispatch = useDispatch();
  const state =
    React.useContext<FamilyWalletAddMoneyContext>(MultiStepFlowContext);
  const [isFirstTimeTyping, setFirstTimeTyping] = React.useState(true);

  const {submitting, setSubmitting, setMoney, money} = state;

  const rightIcon = {
    icon: 'Cancel',
    action: () => navigation.dispatch(StackActions.pop(1)),
  };

  const onChangeText = (value: string) => {
    const finalValue = Util.Functions.SanitizeNumberInput(value);
    setFirstTimeTyping(false);
    setMoney(finalValue);
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.e6a30378-8592-4752-855e-2b7e75493ba4')}
      bgColor={AppStylesV2.background_default}
      withPadding={false}
      withScroll={true}
      style={styles.container}>
      <AppHeader
        rightIcon={[rightIcon]}
        headerText={t('W2W.Amount.Header')}
        headerTextStyle={styles.headerTextStyle}
        style={styles.headerStyle}
      />
      <KeyboardAvoidingView
        {...getTestId(
          'KeyboardAvoidingView.0ab82d6c-0092-4b5d-a3ca-675922a1bd6b'
        )}
        behavior="padding"
        keyboardVerticalOffset={Util.Functions.IsIOS() ? 20 : 33}>
        <View
          {...getTestId('View.b614bbee-0a4e-425f-8291-b041af566591')}
          style={styles.subContainer}>
          <View
            {...getTestId('View.ced1f797-adb7-42a3-ba8c-fac69df96805')}
            style={styles.center}>
            <Text
              {...getTestId('Text.fd68dfa6-641e-4bd6-afc0-2eca1b11b522')}
              weight="light"
              size="12"
              color={AppStylesV2.content_paragraph}>
              {t('W2W.Amount.Title')}
            </Text>

            <View
              {...getTestId('View.4b25d545-5c77-4229-8988-d9a2bd1e2160')}
              style={styles.centerRow}>
              <Text
                {...getTestId('Text.3bc34e41-4da5-49b6-ae07-a26d81a4dff3')}
                weight="light"
                size="38">
                {t('general.sar')}
              </Text>

              <TextInput
                {...getTestId('TextInput.99d56835-0082-495d-8e6a-d3f74489f518')}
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
                value={money}
                maxLength={10}
                onChangeText={onChangeText}
                contextMenuHidden={true}
              />
            </View>
          </View>
          <View
            {...getTestId('View.1d9e7423-5b16-4548-882f-4f0bc9d457fe')}
            style={styles.bottomContainer}>
            <Button
              label={t('General.Next')}
              action={() => props.onSubmit(money)}
              disabled={!Number(money) || submitting}
              loading={submitting}
            />
            <View
              {...getTestId('View.cf53aff8-84d4-489b-8ac5-5a96c342ca47')}
              style={styles.rowView}>
              {amounts.map((item) => (
                <TouchableOpacity
                  {...getTestId(
                    'TouchableOpacity.17333f05-d12b-482f-91ea-4bcf5049fc2f'
                  )}
                  onPress={() => setMoney(item)}
                  key={item}
                  style={styles.listItem}>
                  <Text
                    {...getTestId('Text.3de819b8-f5d5-43c6-8b20-d49702c8f39c')}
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
