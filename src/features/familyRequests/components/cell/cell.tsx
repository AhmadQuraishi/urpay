import getTestId from 'urpay/utils/getTestId';
import React, {useCallback} from 'react';
import {View} from 'react-native';
import Card from 'src/components/CardV2';
import Text from '../../../../components/TextV2';
import {t} from 'i18next';
import {Radio_Button} from 'src/components/InputFieldsV2/RadioButton/radioButton';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import style from './styles';
import {ThemeDataType} from 'src/Theme/util/types';
import IconsV2 from 'src/components/IconsV2';

type CellType = {
  onPress: (item: ThemeDataType, index: number) => void;
  index: number;
  item: ThemeDataType;
  isSelected: boolean;
  isLocked?: boolean;
};

function Cell(props: CellType) {
  const {onPress, index, item, isSelected, isLocked} = props;
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();
  const handleOnPress = useCallback(
    () => onPress(item, index),
    [index, item, onPress]
  );

  return (
    <Card
      key={index}
      style={styles.card}
      onPress={handleOnPress}
      isSelected={isSelected}>
      <View
        {...getTestId('View.e5b02024-3b1e-481d-861a-65a1a5ef2c26')}
        style={styles.textView}>
        <Text
          {...getTestId('Text.fa929395-871f-4899-be53-96e1c2f11d93')}
          size="14"
          style={styles.text}>
          {t(item.titleKey)}
        </Text>
      </View>
      {isLocked ? (
        <IconsV2 name={'LockV3'} fill={AppStylesV2.content_action} />
      ) : (
        <Radio_Button
          {...getTestId('Radio_Button.becde343-75f1-4e7e-9765-ea39282745e1')}
          color={AppStylesV2.secondary_yellow}
          type="outlined"
          size={16}
          isSelected={isSelected}
          onPress={handleOnPress}
        />
      )}
    </Card>
  );
}

export default Cell;
