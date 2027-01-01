// @flow
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TextInputField from '../../components/InputFieldsV2/textInput';
import { MultiStepFlowContext } from '../../components/MultiStepFlow/multiStepFlow';
import { useTranslation } from 'react-i18next';
import { AppHeader } from 'src/components/AppHeaderV2';
import PageContainer from 'src/components/PageContainer';
import Text from 'src/components/TextV2/TextV2';
import Button from 'src/components/ButtonV2';
import { Util } from 'urpay/utils/index';
import KeyboardAvoidingView from 'src/components/KeyboardAvoidingView';
import { useTheme } from 'src/Theme/useTheme';

const RequestMoneyAddNote = () => {
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const multiStepContext = React.useContext(MultiStepFlowContext);

  return (
    <SafeAreaView
      {...getTestId('SafeAreaView.639a11e5-116d-4eb8-a11f-6be56cd3fd57')}
      style={{
        flex: 0,
        height: '100%',
        backgroundColor: AppStylesV2.background_default,
      }}
    >
      <AppHeader disableSafeArea 
        bgColor={AppStylesV2.background_default}
        statusBarStyle={'dark-content'}
        headerText={t('MoneyReq.AddNote.Header')}
        headercolor={AppStylesV2.content_heading}
        leftIcon={{
          icon: 'ArrowLeft',
          fill: AppStylesV2.primary,
          action: () => multiStepContext.prevStep(),
        }}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: () => multiStepContext.closeModel(),
          },
        ]}
      />
      <KeyboardAvoidingView
        {...getTestId(
          'KeyboardAvoidingView.781636bc-b8c8-4ccc-b021-5855c72c813c'
        )}
        behavior="padding"
        keyboardVerticalOffset={Util.Functions.IsIOS() ? 20 : 33}
      >
        <PageContainer
          {...getTestId('PageContainer.f561078f-c251-426f-bf23-d776d5fea600')}
          bgColor={AppStylesV2.background_default}
          withBottomPadding={false}
        >
          <View
            {...getTestId('View.70754a9b-0262-4afb-81b3-b27661013fa3')}
            style={{ flex: 1 }}
          >
            <Text
              {...getTestId('Text.5c9a4d55-b807-471a-81fb-82c91a086199')}
              color={AppStylesV2.content_heading}
              size={'24'}
              style={{
                marginBottom: 8,
                marginTop: 32,
                fontWeight: '500',
                marginHorizontal: 8,
              }}
            >
              {t('MoneyReq.AddNote.Title')}
            </Text>
            <Text
              {...getTestId('Text.5c9a4d55-b807-471a-81fb-82c91a086199')}
              color={AppStylesV2.content_paragraph}
              size={'14'}
              weight={'light'}
              style={{ marginHorizontal: 8, marginBottom: 24 }}
            >
              {t('MoneyReq.AddNote.Des')}
            </Text>
            <TextInputField
              {...getTestId(
                'TextInputField.5c9a4d55-b807-471a-81fb-82c91a086199'
              )}
              label={t('MoneyReq.AddNote.PlaceHolder')}
              placeholder={t('MoneyReq.AddNote.Placeholder')}
              value={multiStepContext.note}
              onChange={(value) => multiStepContext.setNote(value)}
              maxLength={200}
            />
            <Text
              size={12}
              align={'left'}
              style={{ marginTop: 6 }}
              color={AppStylesV2.content_paragraph}
            >
              {t('MoneyReq.Note2add.Hint')}
            </Text>
          </View>
          <View
            {...getTestId('View.8a6b5f8c-8b7d-43c2e-8f8d-6c7f3f5b9f9b')}
            style={{ marginBottom: 29, marginTop: 16 }}
          >
            <Button
              label={t('ReqMoney.AddMoney4.PrimaryButton')}
              action={() => multiStepContext.next()}
            />
          </View>
        </PageContainer>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default RequestMoneyAddNote;
