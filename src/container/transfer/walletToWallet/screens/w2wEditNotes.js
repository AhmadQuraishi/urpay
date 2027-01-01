
import getTestId from 'urpay/utils/getTestId';
import React, {useContext, useEffect, useRef, useState} from 'react';
import PageContainer from '../../../../components/PageContainer';
import {SafeAreaView} from 'react-native-safe-area-context';
import {AppHeader} from '../../../../components/AppHeaderV2';
import {useTranslation} from 'react-i18next';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import type {WalletToWalletMultiStepType} from '../WalletToWallet.types';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import Text from '../../../../components/TextV2';
import InputField from '../../../../components/InputFieldsV2/textInput';
import Button from '../../../../components/ButtonV2';
import {useNavigation} from '@react-navigation/native';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

export const W2WEditNotes = () => {

  const {AppStylesV2} = useTheme()
  const styles = useStyle(style)
  const {t} = useTranslation();
  const multiStepContext: WalletToWalletMultiStepType =
    useContext(MultiStepFlowContext);
  const navigation = useNavigation();
  const [notes, setNotes] = useState(multiStepContext.state.additionalNotes);
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <SafeAreaView
{...getTestId('SafeAreaView.a67577ca-6793-4be7-99cb-d25a255b594d')}
 style={styles.safeAreaView}>
      <AppHeader disableSafeArea 
        statusBarStyle={'dark-content'}
        bgColor={AppStylesV2.background_default}
        headerText={t('W2W.PurposeEdit.Header')}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: multiStepContext.cross,
          },
        ]}
      />
      <PageContainer

{...getTestId('PageContainer.796c8ff1-fb8b-4d64-8c45-560206a59a1d')}
        bgColor={AppStylesV2.background_default}
        withBottomPadding={false}>
        <ScrollView
{...getTestId('ScrollView.98cccadf-aa64-4e6d-bb23-acfff344b293')}
 style={{flex: 1}}>
          <View

{...getTestId('View.a757f6a0-9b50-4965-bdd9-892388fff37e')}
            style={{
              marginTop: 24,
              marginBottom: 16,
              marginHorizontal: AppStylesV2.page_padding,
            }}>
            <Text
{...getTestId('Text.de6e84ea-5e1c-46f7-ba9d-bb548d6846b5')}
 size="24" weight={'regular'}>
              {t('W2W.NoteEdit.Section')}
            </Text>
            <InputField

{...getTestId('InputField.8b378596-ee66-498a-849c-16af67c159f3')}
              keyboardType={'default'}
              inputContainerStyle={{marginTop: 16}}
              maxLength={80}
              value={notes}
              label={t('W2W.NoteEdit.Label1')}
              name={'notes'}
              onChange={setNotes}
              inputRef={inputRef}
            />
          </View>
        </ScrollView>
      </PageContainer>
      <KeyboardAvoidingView

{...getTestId('KeyboardAvoidingView.90302402-8428-4493-b1ee-c628c492a1a9')}
        behavior={'padding'}
        keyboardVerticalOffset={Platform.select({
          ios: 0,
          android: 36,
        })}
        style={{
          alignItems: 'center',
          marginHorizontal: AppStylesV2.page_padding,
        }}>
        <Button
          label={t('Save.Button')}
          action={() => {
            multiStepContext.mergeState({
              additionalNotes: notes,
              activeStep: 4,
            });
          }}
          containerStyle={{width: '100%', marginVertical: 10}}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const style = AppStylesV2 => StyleSheet.create({
  safeAreaView: {
    flex: 1,
    backgroundColor: AppStylesV2.background_default,
  },
  messageInputArea: {
    height: 120,
  },
  messageInput: {
    height: 100,
  },
});
