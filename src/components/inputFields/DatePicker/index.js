// @flow
import * as React from 'react';
import {DatePickerV2} from '../DatePickerV2';

type Props = {
  label: string,
  name: string,
  form?: any,
  field?: any,
  value?: string,
  styleType: any,
  validationMessage: string,
  onChange: (date: Date) => void,
  initialDate: Date,
  maxAllowed: {value: number, type: 'days' | 'months'},
  minAllowed: {value: number, type: 'days' | 'months'},
  childrenStyle: any,
  disabled: boolean,
};
export const DatePicker = ({placeholder = 'dd-mm-yyyy', initialDate = new Date(), ...props}: Props) => {
  return <DatePickerV2 {...props} />;
};
