import React, { useMemo } from 'react';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import useController from './controller';
import { LabelTranslationType } from 'src/v2/components/atoms/text';
import { AddressField } from './constants.ts';

type Content = {
  header?: LabelTranslationType;
  subtitle?: LabelTranslationType;
  button?: LabelTranslationType;
};

interface IManualAddressScreenProps {
  close?: () => void;
  onSubmit?: (values: any) => void;
  onClickSubmit?: (values: any) => void;
  content?: Content;
  omittedFields?: AddressField[];
}

const ManualAddressScreen: React.FC<IManualAddressScreenProps> = ({
  close,
  content,
  onSubmit,
  omittedFields,
  onClickSubmit,
}) => {
  const { formConfig, onSubmitData } = useController(
    close,
    onSubmit,
    omittedFields,
    onClickSubmit
  );

  const labels = useMemo(() => {
    return {
      header: content?.header ?? { key: 'neopProfile.Address.Title' },
      subtitle: content?.subtitle ?? { key: 'neopProfile.Address.Description' },
      button: content?.button ?? { key: 'SaveChanges.Button' },
    };
  }, [content]);

  return (
    <ScreenWithForm
      headerLabel={labels.header}
      subTitleLabel={labels.subtitle}
      formConfig={formConfig}
      onSubmit={onSubmitData}
      pageCloseIndicator="POP"
      submitButtonLabel={labels.button}
      initialValues={formConfig?.initialValues}
    />
  );
};

export default React.memo(ManualAddressScreen);
