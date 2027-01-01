import {StyleSheet, View} from 'react-native';
import Icons from 'src/components/Icons';
import Text from 'src/components/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

const ShowCircle = (props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  return (
    <View style={[style.mainContainer, props.noCircle ? {} : style.circle]}>
      <View style={style.container}>
        <Icons name={props.iconName} width={22} height={22} />

        <Text
          weight="bold"
          color={AppStylesV2.content_inverted}
          size="12"
          style={style.verticalPadding}>
          {props.value}
        </Text>
        <Text color={AppStylesV2.content_inverted} size="12" weight="bold">
          {props.unit}
        </Text>
      </View>
    </View>
  );
};
// styles
const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      width: 110,
      height: 110,
      borderColor: `${AppStylesV2.content_disabled}33`,
      borderStyle: 'solid',
      justifyContent: 'center',
      alignItems: 'center',
    },
    circle: {
      borderRadius: 55,
      borderWidth: 5,
    },
    container: {
      justifyContent: 'center',
      alignItems: 'center',
      margin: 6,
      padding: 6,
    },
    verticalPadding: {paddingVertical: 2},
  });

export default ShowCircle;
