import React from 'react';
import i18n from 'i18next';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import InputField from 'src/v2/components/atoms/inputField';
import Button from 'src/v2/components/atoms/button';
import {BUTTON_TYPES, BUTTON_APPEARANCE} from 'src/v2/components/atoms/button/constants';
import {IAddNewNumberProps} from './types';
import useController from './useController';

const AddNewNumber = ({onConfirm, onClose}: IAddNewNumberProps) => {
  const {number, setNumber, isButtonDisabled, loading, onSubmit} =
    useController({onConfirm, onClose});

  return (
    <ScreenWithScroll
      headerProps={{
        closeIndicator: onClose ? 'CUSTOM' : 'POP',
        headerLabel: {key: 'General.NewNumber.Title'},
        ...(onClose
          ? {
              leftComponent: (
                <Button
                  type={BUTTON_TYPES.HEADER_DEFAULT_ICON}
                  appearance={BUTTON_APPEARANCE.SMALL}
                  iconName={i18n.language === 'ar' ? 'ArrowRight' : 'ArrowLeft'}
                  onPress={onClose}
                />
              ),
            }
          : {}),
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'General.Next'},
          onPress: onSubmit,
          disabled: isButtonDisabled,
          loading,
        },
      }}
      enableKeyboardAvoidance>
      <InputField
        placeholder={'05XXXXXXXX'}
        value={number}
        onTextChange={setNumber}
        keyboardType="decimal-pad"
        maxLength={10}
        autoFocus
      />
    </ScreenWithScroll>
  );
};

export default AddNewNumber;
