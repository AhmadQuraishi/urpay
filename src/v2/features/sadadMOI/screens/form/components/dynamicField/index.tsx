import React from 'react';
import {memo, useMemo} from 'react';
import {Field} from 'formik';

import InputField from 'src/v2/components/atoms/inputField';
import DropDownListField from 'src/v2/components/organisms/form/dropDownListField';
import type {SadadMOIFieldType} from 'src/v2/features/sadadMOI/api/moi.types';

import {useDynamicFieldController} from './useController';
import {MOI_FIELD_TYPES} from '../../../../util/constants';

type Props = {
  field: SadadMOIFieldType;
};

const DynamicField = (props: Props) => {
  const {
    fieldId,
    options,
    isFieldDisabled,
    inputHintKey,
    convertToDateFormat,
    validateDynamicField,
    label,
    maxLength,
    fieldInputType,
    modalHeight,
  } = useDynamicFieldController(props);

  const Component = useMemo(() => {
    return fieldInputType === MOI_FIELD_TYPES.LIST
      ? DropDownListField
      : InputField;
  }, [fieldInputType]);

  return (
    <Field
      key={fieldId}
      name={fieldId}
      label={label}
      placeholder={label}
      component={Component}
      keyboardType={'numeric'}
      inputHintKey={inputHintKey}
      validate={validateDynamicField}
      fieldFormatter={convertToDateFormat}
      maxLength={maxLength}
      options={options || []}
      modalTitle={label}
      disabled={!!isFieldDisabled}
      modalHeight={modalHeight}
    />
  );
};

export default memo(DynamicField);
