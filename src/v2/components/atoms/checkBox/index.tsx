import * as React from 'react';
import {ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Title from '../title';
import SubTitle from '../subTitle';
import CheckView, {ICheckViewProps} from '../checkView';
import {TextSize, LabelTranslationType} from '../text';
import View from '../view';
import Link from '../../atoms/link';

interface ICheckBoxProps extends ICheckViewProps {
  label: LabelTranslationType;
  subLabel?: LabelTranslationType;
  link?: LabelTranslationType;
  url?: string;
  containerStyle?: ViewStyle;
  textSize?: TextSize;
  skeleton?: boolean;
}

const CheckBox = ({
  label,
  subLabel,
  link,
  containerStyle,
  textSize,
  url,
  skeleton,
  ...checkboxProps
}: ICheckBoxProps) => {
  const style = useStyle(styles);
  const viewStyle = React.useMemo(() => {
    return [style, containerStyle];
  }, [style.container, containerStyle]);

  return (
    <View {...checkboxProps} style={viewStyle} skeleton={skeleton}>
      <CheckView {...checkboxProps}>
        <View style={style.labelContainer}>
          <View style={style.titleContainer}>
            <Title label={label} textSize={textSize} />
            {link && <Link label={link} link={url} textSize="S" />}
          </View>
          {subLabel && <SubTitle label={subLabel} />}
        </View>
      </CheckView>
    </View>
  );
};

export default React.memo(CheckBox);
