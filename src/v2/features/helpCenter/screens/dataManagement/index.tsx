import React from 'react';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import useController from './controller';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';

const DataManagementScreen: React.FC = () => {
  const {formConfig, handleSubmit} = useController();
  const viewStyles = useStyle(styles);

  return (
    <ScreenWithForm
      formConfig={formConfig}
      pageCloseIndicator="POP"
      onSubmit={handleSubmit}
      headerProps={{
        headerLabel: {key: 'Help&Sup.Create.Header'},
        closeIndicator: 'POP',
      }}
    />
  );
};

export default React.memo(DataManagementScreen);
