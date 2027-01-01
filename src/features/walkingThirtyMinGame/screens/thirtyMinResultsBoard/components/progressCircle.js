import {StyleSheet, View} from 'react-native';
import Icons from 'src/components/Icons';
import Text from 'src/components/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

const ProgressCircle = (props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  return (
    <View style={style.circle}>
      <View style={style.container}>
        <Icons name={props.iconName} width={18} height={18} />

        <Text
          color={AppStylesV2.content_inverted}
          size="14"
          style={style.verticalPadding}>
          {props.value}
        </Text>
        <Text color={AppStylesV2.content_inverted} size="10">
          {props.unit}
        </Text>
      </View>
    </View>
  );
};

const styles = (AppStylesV2) =>
  StyleSheet.create({
    circle: {
      width: 90,
      height: 88,
      borderRadius: 48,
      borderWidth: 4,
      borderColor: `${AppStylesV2.content_disabled}33`,
      borderStyle: 'solid',
      justifyContent: 'center',
    },
    container: {
      justifyContent: 'center',
      alignItems: 'center',
      gap: 3,
    },
    verticalPadding: {paddingVertical: 2},
  });

export default ProgressCircle;
