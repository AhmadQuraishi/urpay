import FastImage from 'react-native-fast-image';
import style from './styles';
import {View} from 'react-native';
import {Util} from 'urpay/utils/index';
import {t} from 'i18next';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const Header = ({header, title, subTitle, bgImage, frImage}) => {
  const screenSize = Util.Functions.GetDeviceDimensions();
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();
  const imageHeight =
    (screenSize.width * (screenSize.height / 1.85)) / screenSize.width;

  return (
    <View style={styles.container}>
      <View style={[styles.curvedView, {height: screenSize.height / 1.85}]}>
        <FastImage
          resizeMode={'cover'}
          style={[
            styles.bgImage,
            {
              height: imageHeight,
              width: screenSize.width,
            },
          ]}
          source={{uri: bgImage}}
        />
        <FastImage
          style={[
            styles.frImage,
            {
              height: imageHeight,
              width: screenSize.width,
            },
          ]}
          source={{uri: frImage}}
        />

        <View style={styles.textContainer}>
          <Text
            size="24"
            align="center"
            weight="bold"
            color={AppStylesV2.content_inverted}>
            {t(title)}
          </Text>
          <Text
            size="14"
            align="center"
            numberOfLines={5}
            color={AppStylesV2.content_inverted}>
            {t(subTitle)}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default Header;
