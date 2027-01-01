//@  flow


import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {AddNonContact} from './addNewNumber';
import type {newNumberType} from './addNewNumber';

export type Props = {
  onSuccess: (contact: newNumberType) => void,
};

export const AddNewNumberForm = (props: Props) => {
  const onSubmit = (values) => {
    props.onSuccess(values);
  };

  return <AddNonContact
{...getTestId('AddNonContact.1a9f63f3-9de2-4268-bd98-d0afb71a0bcf')}
 ref={props.addNewMobileRef} />;
};
