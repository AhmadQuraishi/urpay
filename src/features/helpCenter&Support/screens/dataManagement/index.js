import React from 'react';
import {StyleSheet, View} from 'react-native';
import PageContainer from 'src/components/PageContainer';
import {AppHeader} from 'src/components/AppHeaderV2';
import TextV2 from 'src/components/TextV2';
import {PageSpace} from 'src/components/PageSpace/pageSpace';
import ButtonV2 from 'src/components/ButtonV2';
import FormBody from 'src/components/FormBody';
import {Field} from 'formik';
import {Form} from 'src/components/Form';
import {useTranslation} from 'react-i18next';
import DuplicateModal from 'src/features/helpCenter&Support/components/duplicateModal';
import {useTheme} from 'src/Theme/useTheme';
import {useController} from './useController';
import {RadioButton} from 'src/components/InputFieldsV2';

export const DataManagement = () => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const {submitHandler, openModal, onCancel, goBack, DATA_MANAGMEWNT_ACTIONS} =
    useController();

  return (
    <PageContainer
      withPadding={true}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_default}>
      <AppHeader
        headerText={t('Help&Sup.Create.Header')}
        headerColor={AppStylesV2.content_inverted}
        bgColor={'transparent'}
        headerTextStyle={{color: AppStylesV2.content_heading}}
        style={{paddingRight: 0, paddingLeft: 0}}
        rightIcon={[
          {
            icon: 'Cancel',
            action: goBack,
          },
        ]}
        leftIcon={{
          icon: 'ArrowLeft',
          action: onCancel,
        }}
      />
      <View style={styles.container}>
        <View
          style={{
            flex: 1,
            backgroundColor: AppStylesV2.background_default,
          }}>
          <Form
            initialValues={{code: ''}}
            onSubmit={submitHandler}
            enableReinitialize={true}>
            {({handleSubmit, isSubmitting, values}) => {
              return (
                <FormBody
                  handleKeyboard={true}
                  handlebackgroundColor={false}
                  backgroundColor={AppStylesV2.background_default}
                  containerStyle={styles.bodyContainer}>
                  <View>
                    <PageSpace size={24} />
                    <TextV2 size={24} color={AppStylesV2.content_heading}>
                      {t('Profile&Sett.TellMore.Section')}
                    </TextV2>
                    <PageSpace size={20} />
                    <Field
                      name={'code'}
                      component={RadioButton}
                      options={DATA_MANAGMEWNT_ACTIONS}
                      type={'filled'}
                      textStyle={{width: 250}}
                    />
                  </View>
                  <ButtonV2
                    loading={isSubmitting}
                    disabled={isSubmitting || !values.code}
                    label={t('Submit.Button')}
                    action={handleSubmit}
                  />
                </FormBody>
              );
            }}
          </Form>
        </View>
      </View>
      <DuplicateModal ref={openModal} />
    </PageContainer>
  );
};

const styles = StyleSheet.create({
  bodyContainer: {
    justifyContent: 'space-between',
    flex: 1,
    paddingHorizontal: 0,
    paddingBottom: 0,
  },
  container: {
    flex: 1,
    paddingBottom: 29,
  },
});
