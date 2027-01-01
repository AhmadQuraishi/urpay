import React from 'react';
import Screen from 'src/v2/components/templates/screens/screen';
import FormBuilder from 'src/v2/components/organisms/formBuilder';
import useController from './useController';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';

export default function AddBeneficiary() {
  const {screenProps, formBuilderProps, formRef} = useController();

  return (
    <ScreenWithScroll enableKeyboardAvoidance {...screenProps}>
      <FormBuilder ref={formRef} {...formBuilderProps} />
    </ScreenWithScroll>
  );
}
