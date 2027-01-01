// @flow
import * as React from 'react';
import {View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {Field} from 'formik';

import {PageSpace} from 'src/components';
import {Form} from 'src/components/Form';
import FormBody from 'src/components/FormBody';
import InputField from 'src/components/InputFieldsV2/textInput';
import {Tabs} from 'src/components/TabsV2/tabs';
import TextV2 from 'src/components/TextV2/TextV2';
import BottomStickyButton from 'src/features/sadad/components/bottomStickyButton';
import {INITIAL_VALUES_REGISTRATION} from 'src/features/takaful/constants';
import {Util} from 'src/util';
import getTestId from 'src/util/getTestId';

import CommonForm from './commonForm';
import useController from '../useController';
import type {TForm} from '../types';

function RegistrationCardForm({
  onSubmit,
  formRef,
  children,
}: TForm): React.Node {
  const [activeOwnershipTab, setActiveOwnershipTab] = React.useState<number>(1);

  const {t, styles, yNTabs, handleNumberFelid} = useController();

  return (
    <Form
      {...getTestId('Form.ef1ff4d0-8f32-411f-90e3-f6323d98fbc5')}
      innerRef={formRef}
      initialValues={INITIAL_VALUES_REGISTRATION}
      onSubmit={onSubmit}
      validateSchema={Util.FormValidations.vehicleRegistrationCard}>
      {({
        values,
        isValid,
        dirty,
        isSubmitting,
        handleSubmit,
        setFieldValue,
      }) => {
        Util.Functions.LayoutAnimation('easeInEaseOut');
        return (
          <>
            <FormBody
              {...getTestId('FormBody.db4da0fc-1f82-4f7e-9370-49bdbf3bac85')}
              backgroundColor={'transparent'}
              containerStyle={styles.formBody}
              withScroll={false}
              handleKeyboard={false}
              withBottomPadding={false}
              withPagePadding={false}>
              <KeyboardAwareScrollView
                {...getTestId(
                  'KeyboardAwareScrollView.ba947cc0-ebf0-4ab5-b1cb-4b940ded6e59'
                )}
                bounces={false}
                keyboardOpeningTime={0}
                enableResetScrollToCoords
                extraHeight={90}
                extraScrollHeight={50}
                keyboardShouldPersistTaps={'handled'}
                contentContainerStyle={styles.contentContainer}>
                {children}

                <PageSpace
                  {...getTestId(
                    'PageSpace.6bc90621-aa2b-40ac-a107-6f4c757c7f24'
                  )}
                  size={16}
                />
                <Field
                  {...getTestId('Field.9f4f42d1-0db1-4060-80f3-7de88561aa04')}
                  component={InputField}
                  name={'sequenceNumber'}
                  maxLength={10}
                  keyboardType={'number-pad'}
                  label={t('Takaful.View.Title')}
                  placeholder={'123456789'}
                  disabled={isSubmitting}
                  fieldFormatter={handleNumberFelid}
                />
                <PageSpace size={3} />
                {/* <PageSpace
                  {...getTestId(
                    'PageSpace.ab95558e-1624-4022-b56d-af3670555029',
                  )}
                  size={}
                /> */}
                <CommonForm
                  {...getTestId(
                    'CommonForm.c1ae2d89-1970-4777-a06e-91dd7ca41c71'
                  )}
                />

                <PageSpace />

                <View style={styles.rowDirection}>
                  <TextV2
                    {...getTestId(
                      'TextV2.0692aa93-fe2c-4ead-b54e-c056ef8423c9'
                    )}
                    size={24}
                    align={'left'}>
                    {t('Takaful.VehicleD.Title6')}
                  </TextV2>
                </View>

                <Field
                  {...getTestId('Field.1592d2a1-c7b6-4118-8b11-27dcc09fe6ef')}
                  component={Tabs}
                  value={activeOwnershipTab}
                  name={'transferOwnership'}
                  label={t('Takaful.TailerValue.Label2')}
                  activeTab={activeOwnershipTab}
                  onPress={(index) => {
                    setActiveOwnershipTab(index);
                    setFieldValue('transferOwnership', index);
                  }}
                  height={42}
                  items={yNTabs}
                  type={'wrap'}
                />
                {activeOwnershipTab == 0 && (
                  <>
                    <PageSpace size={8} />
                    <Field
                      component={InputField}
                      keyboardType={'number-pad'}
                      name={'ownerID'}
                      label={t('Takaful.TailerValue.Label2')}
                      maxLength={10}
                      fieldFormatter={handleNumberFelid}
                    />
                  </>
                )}
              </KeyboardAwareScrollView>
            </FormBody>
            <BottomStickyButton
              label={'General.Next'}
              onPress={() => {
                handleSubmit(values);
              }}
              disabled={!isValid || !dirty || isSubmitting}
              loading={isSubmitting}
              withHorizontalPadding={false}
            />
          </>
        );
      }}
    </Form>
  );
}

export default RegistrationCardForm;
