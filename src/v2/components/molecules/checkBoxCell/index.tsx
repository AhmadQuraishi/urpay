import * as React from 'react';
import {View, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import CheckView, {ICheckViewProps} from '../../atoms/checkView';
import Title from '../../atoms/title';
import SubTitle from '../../atoms/subTitle';
import {LabelTranslationType} from '../../atoms/text';
import Avatar, {IAvatarViewProps} from '../../atoms/avatar';
import CellBase from '../../atoms/base/cellBase';

export interface ICheckBoxCellProps extends ICheckViewProps {
  label: LabelTranslationType;
  subLabelOne?: LabelTranslationType;
  subLabelTwo?: LabelTranslationType;
  style?: ViewStyle;
  avatar?: IAvatarViewProps;
  selected?: boolean;
}

const CheckBoxCell = ({
  label,
  subLabelOne,
  subLabelTwo,
  style,
  avatar,
  selected,
  ...checkboxProps
}: ICheckBoxCellProps) => {
  const viewStyle = useStyle(styles);

  const combinedStyle = React.useMemo(() => {
    return [viewStyle.container, style];
  }, [viewStyle.container, style]);

  return (
    <CellBase
      style={combinedStyle}
      selected={selected}
      onPress={checkboxProps.onChange}>
      <CheckView {...checkboxProps} style={viewStyle.checkContainer}>
        <View style={viewStyle.card}>
          {avatar && <Avatar {...avatar} />}
          <View>
            <Title label={label} />
            {subLabelOne && <SubTitle label={subLabelOne} />}
            {subLabelTwo && <SubTitle label={subLabelTwo} />}
          </View>
        </View>
      </CheckView>
    </CellBase>
  );
};

export default React.memo(CheckBoxCell);
