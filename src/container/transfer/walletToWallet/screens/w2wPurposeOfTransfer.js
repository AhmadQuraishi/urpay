
import getTestId from 'urpay/utils/getTestId';
import React, {useContext, useRef, useState} from 'react';
import PageContainer from '../../../../components/PageContainer';
import {SafeAreaView} from 'react-native-safe-area-context';
import {AppHeader} from '../../../../components/AppHeaderV2';
import {useTranslation} from 'react-i18next';
import {Platform, StyleSheet, View} from 'react-native';
import type {WalletToWalletMultiStepType} from '../WalletToWallet.types';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import Text from '../../../../components/TextV2';
import RadioButton from '../../../../components/InputFieldsV2/RadioButton';
import {Util} from 'urpay/utils';
import InputField from '../../../../components/InputFieldsV2/textInput';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import Button from '../../../../components/ButtonV2';
import {useNavigation} from '@react-navigation/native';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import {getPurposeOfTransfer, savePurposeOfTransfer, TRANSFER_TYPES} from 'src/util/purposeOfTransferStorage';

export const W2WPurposeOfTransfer = () => {

  const {AppStylesV2} = useTheme()
  const styles = useStyle(style)
  const {t} = useTranslation();
  const multiStepContext: WalletToWalletMultiStepType =
    useContext(MultiStepFlowContext);
  const navigation = useNavigation();

  const mobile = multiStepContext.selectedContact?.mobile;
  const defaultPurpose =
    multiStepContext.state.purpose ??
    getPurposeOfTransfer(TRANSFER_TYPES.WALLET_TO_WALLET, mobile);

  const [purpose, setPurpose] = useState(defaultPurpose);
  const [notes, setNotes] = useState(multiStepContext.state.additionalNotes);
  const inputRef = useRef();

  return (
    <SafeAreaView
{...getTestId('SafeAreaView.b6544eb0-a203-4a8e-8cab-9891233e292c')}
 style={styles.safeAreaView}>
      <AppHeader disableSafeArea 
        statusBarStyle={'dark-content'}
        bgColor={AppStylesV2.background_default}
        headerText={
          multiStepContext.state.editTransfer
            ? t('W2W.PurposeEdit.Header')
            : !multiStepContext.selectedContact.fullName
            ? t('W2W.UnsavedNumber.Header')
            : multiStepContext.selectedContact.isURPay
            ? t('W2W.Amount.Header')
            : t('W2W.NonUrpay.Header')
        }
        leftIcon={
          !multiStepContext.state.editTransfer
            ? {
                icon: 'ArrowLeft',
                fill: AppStylesV2.primary,
                action: () => multiStepContext.mergeState({activeStep: 1}),
              }
            : undefined
        }
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: multiStepContext.cross,
          },
        ]}
      />
      <PageContainer

{...getTestId('PageContainer.96a72f5d-0cea-4a21-917f-03ae9e74f334')}
        bgColor={AppStylesV2.background_default}
        withBottomPadding={false}>
        <KeyboardAwareScrollView

{...getTestId('KeyboardAwareScrollView.27f2ddbe-0771-48fc-a51f-d3990f3e50bd')}
          enableAutomaticScroll
          enableResetScrollToCoords
          keyboardOpeningTime={0}
          extraScrollHeight={Platform.select({
            ios: 70,
            android: 40,
          })}
          enableOnAndroid>
          <View

{...getTestId('View.d5066528-a65e-4f37-a743-81599fb515da')}
            style={{
              marginTop: 24,
              marginBottom: 16,
              marginHorizontal: AppStylesV2.page_padding,
            }}>
            <Text
{...getTestId('Text.90710bef-2447-4071-bd28-324600bf5c0a')}
 size="24" weight={'regular'}>
              {t('Amount.Section1')}
            </Text>
            <View
{...getTestId('View.ed02418f-9c1a-4315-b686-c4eb7729eac4')}
 style={{marginTop: 24}}>
              <RadioButton

{...getTestId('RadioButton.4b3f8004-0414-4bdd-9a73-64447d66db8e')}
                type={'filled'}
                value={purpose}
                onChange={setPurpose}
                options={Util.Constants.PURPOSE_OF_TRANSFER}
              />
            </View>
            {!multiStepContext.state.editTransfer && (
              <>
                <Text
{...getTestId('Text.24ee7075-aaf7-48ae-9adf-8d0f06d8881e')}
 size="24" weight={'regular'} style={{marginVertical: 25}}>
                  {t('Amount.Section2')}
                </Text>
                <InputField

{...getTestId('InputField.ccbf28b8-cf56-4e46-8f96-af23626cdaf7')}
                  keyboardType={'default'}
                  value={notes}
                  maxLength={80}
                  label={t('W2W.NoteEdit.Label1')}
                  name={'notes'}
                  onChange={setNotes}
                  inputRef={inputRef}
                />
              </>
            )}
          </View>
        </KeyboardAwareScrollView>
        <Button
          label={
            multiStepContext.state.editTransfer
              ? t('Submit.Button')
              : t('General.Next')
          }
          action={async () => {
            savePurposeOfTransfer(TRANSFER_TYPES.WALLET_TO_WALLET, mobile, purpose);
            multiStepContext.mergeState({
              purpose,
              additionalNotes: notes,
              activeStep: 4,
            });
          }}
          disabled={!purpose}
          containerStyle={{width: '100%', marginVertical: 10}}
        />
      </PageContainer>
    </SafeAreaView>
  );
};

const style = AppStylesV2 => StyleSheet.create({
  safeAreaView: {
    flex: 1,
    backgroundColor: AppStylesV2.background_default,
  },
});
