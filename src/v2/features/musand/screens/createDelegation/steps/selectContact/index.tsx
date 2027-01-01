import React from 'react';
import ScreenWithContactList from 'src/v2/components/templates/screens/screenWithContactList';
import {TOTAL_STEPS} from '../../constants';
import useController from './useController';

const SelectContact = () => {
  const {onContactPress, onAddNewContact} = useController();

  return (
    <ScreenWithContactList
      headerProps={{
        headerLabel: {key: 'neopMusaned.SalaryDelegate.Header'},
        subTitleLabel: {key: 'neopMusaned.SelectContact.Title'},
        closeIndicator: 'POP',
        stepsProps: {steps: TOTAL_STEPS, currentStep: 2},
        showAddContact: true,
      }}
      onAddNewContact={onAddNewContact}
      onSelectContact={onContactPress}
    />
  );
};

export default SelectContact;
