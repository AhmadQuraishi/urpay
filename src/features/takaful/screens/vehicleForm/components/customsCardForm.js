// @flow
import * as React from 'react';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {Field} from 'formik';

import {PageSpace} from 'src/components';
import {Form} from 'src/components/Form';
import FormBody from 'src/components/FormBody';
import {SelectInput} from 'src/components/InputFieldsV2/SelectInput';
import InputField from 'src/components/InputFieldsV2/textInput';
import BottomStickyButton from 'src/features/sadad/components/bottomStickyButton';
import {
  INITIAL_VALUES_CUSTOM,
  PRODUCTION_YEARS,
} from 'src/features/takaful/constants';
import {Util} from 'src/util';
import getTestId from 'src/util/getTestId';

import CommonForm from './commonForm';
import useController from '../useController';
import type {TForm} from '../types';

function CustomsCardForm({onSubmit, formRef, children}: TForm): React.Node {
  const {styles, t, handleNumberFelid} = useController();

  return (
    <Form
      {...getTestId('Form.d5978d11-465b-4a92-beaf-f077ee01c6a7')}
      innerRef={formRef}
      initialValues={INITIAL_VALUES_CUSTOM}
      onSubmit={onSubmit}
      validateSchema={Util.FormValidations.vehicleCustomsCard}>
      {({handleSubmit, dirty, isSubmitting, isValid}) => {
        Util.Functions.LayoutAnimation('easeInEaseOut');
        return (
          <>
            <FormBody
              {...getTestId('FormBody.f72771d6-8b98-402b-9851-00ce8a9cdb46')}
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
                    'PageSpace.cc845a66-9d93-4e4f-8f1e-5a219b2f6a4a'
                  )}
                  size={16}
                />
                <Field
                  {...getTestId('Field.a15f343a-e8e8-418e-b9b3-4bc67f423a6b')}
                  name={'customsCardNumber'}
                  keyboardType={'number-pad'}
                  label={t('Takaful.CusStep.Label1')}
                  placeholder={'12-34-567890'}
                  component={InputField}
                  fieldFormatter={handleNumberFelid}
                  maxLength={10}
                  disabled={isSubmitting}
                />
                <PageSpace size={3} />
                <Field
                  {...getTestId('Field.74495bae-6c7c-4897-8ca7-8e8d0b90c1a8')}
                  name={'productionYear'}
                  type={'searchable'}
                  label={t('Takaful.CusStep.Label2')}
                  header={t('Takaful.CusStep.Label2')}
                  searchPlaceholder={t('Search.Placeholder1')}
                  options={PRODUCTION_YEARS}
                  component={SelectInput}
                  disabled={isSubmitting}
                />
                <PageSpace
                  {...getTestId(
                    'PageSpace.cc845a66-9d93-4e4f-8f1e-5a219b2f6a4a'
                  )}
                  size={8}
                />
                <CommonForm
                  {...getTestId(
                    'CommonForm.8f92b39a-d674-4b0b-b0d2-eb1952405e05'
                  )}
                />
              </KeyboardAwareScrollView>
            </FormBody>
            <BottomStickyButton
              onPress={handleSubmit}
              loading={isSubmitting}
              disabled={!isValid || !dirty || isSubmitting}
              label={'General.Next'}
              withHorizontalPadding={false}
            />
          </>
        );
      }}
    </Form>
  );
}

export default CustomsCardForm;
