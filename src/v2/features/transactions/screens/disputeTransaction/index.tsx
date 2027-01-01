import React, {useCallback} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import useController from './controller';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import Text from 'src/v2/components/atoms/text';
import CheckBox from 'src/v2/components/atoms/checkBox';
import View from 'src/v2/components/atoms/view';

const DisputeTransaction: React.FC = () => {
  const {
    formConfig,
    onSubmit,
    checkBox1,
    checkBox2,
    toggleCheckBox1,
    toggleCheckBox2,
  } = useController();
  const viewStyle = useStyle(styles);

  const renderCheckboxSection = useCallback(
    () => (
      <View style={viewStyle.checkboxSection}>
        <Text
          label={{key: 'Dispute.Details.Hint'}}
          style={viewStyle.hintText}
        />
        <CheckBox
          checked={checkBox1}
          onChange={toggleCheckBox1}
          label={{key: 'Dispute.Details.CheckBox1'}}
        />
        <CheckBox
          checked={checkBox2}
          onChange={toggleCheckBox2}
          label={{key: 'Dispute.Details.CheckBox2'}}
        />
      </View>
    ),
    [checkBox1, checkBox2, toggleCheckBox1, toggleCheckBox2, viewStyle]
  );

  return (
    <ScreenWithForm
      formConfig={formConfig}
      pageCloseIndicator="POP"
      onSubmit={onSubmit}
      headerLabel={{key: 'Dispute.Details.Header'}}
      subTitleLabel={{key: 'Dispute.Details.Description'}}
      submitButtonLabel={{key: 'cards.confirm'}}>
      {renderCheckboxSection()}
    </ScreenWithForm>
  );
};

export default React.memo(DisputeTransaction);
