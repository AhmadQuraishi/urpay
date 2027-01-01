import React from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import useController from './controller';
import InputField from 'src/v2/components/atoms/inputField';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import CheckBoxCell from 'src/v2/components/molecules/checkBoxCell';

const AdvanceSalaryInformation: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {
    selectedPurposes,
    togglePurpose,
    salary,
    onEnterAmount,
    purposeOptions,
    footerProps,
  } = useController();

  return (
    <ScreenWithScroll
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: {key: 'Emkan.AdvInfo.Title'},
        subTitleLabel: {key: 'Emkan.AdvInfo.Description'},
      }}
      footerProps={footerProps}
      enableKeyboardAvoidance>
      <InputField
        value={salary}
        onTextChange={onEnterAmount}
        placeholder={{key: 'Emkan.AdvInfo.Label'}}
        keyboardType="numeric"
      />

      <Text
        label={{key: 'Emkan.AdvInfo.Section'}}
        textSize="M"
        weight="bold"
        style={viewStyle.purposeTitle}
      />

      <View>
        {purposeOptions.map((opt) => {
          const checked = selectedPurposes.includes(opt.key);
          return (
            <CheckBoxCell
              key={opt.key}
              label={opt}
              checked={checked}
              onChange={() => togglePurpose(opt.key)}
            />
          );
        })}
      </View>
    </ScreenWithScroll>
  );
};

export default React.memo(AdvanceSalaryInformation);
