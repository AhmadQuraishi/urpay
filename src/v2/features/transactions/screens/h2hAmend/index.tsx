import React from 'react';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

const H2HAmend: React.FC = () => {
  const {formConfig, onSubmit} = useController();
  const viewStyle = useStyle(styles);

  return (
    <ScreenWithForm
      headerProps={{
        headerLabel: {key: 'IntTransfer.BeneficiaryDetails.Header'},
        closeIndicator: 'POP',
      }}
      formConfig={formConfig}
      onSubmit={onSubmit}
      submitButtonLabel={{key: 'Update2.Button'}}
      style={viewStyle.container}
    />
  );
};

export default React.memo(H2HAmend);
