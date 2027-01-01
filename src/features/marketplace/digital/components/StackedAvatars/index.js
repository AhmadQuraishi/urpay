// @flow

import getTestId from 'urpay/utils/getTestId';
import {View} from 'react-native';
import {Avatar} from 'src/components/Avatar';
import Text from 'src/components/TextV2/TextV2';
import {StackedAvatarsProps} from './types';
import style from './styles';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const StackedAvatars = ({
  avatars = [],
  maxAvatarToShow = 3,
}: StackedAvatarsProps) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  return (
    <View
      {...getTestId('View.1c8df53a-4da9-4475-9a87-6981ce5a1e0b')}
      style={styles.mainContainer}>
      <View
        {...getTestId('View.be96f1e3-0d1a-413a-a597-da41b50e52ce')}
        style={styles.avatarsContainer}>
        {avatars?.slice(0, maxAvatarToShow).map((avatar, index) => {
          return (
            <Avatar
              type="img"
              name={avatar}
              size={35}
              bgColor={AppStylesV2.background_light}
              style={index == 0 ? undefined : styles.avatar}
            />
          );
        })}
      </View>
      {avatars.length > maxAvatarToShow && (
        <View
          {...getTestId('View.b16069ea-c54e-4b83-ad25-84407d74c78a')}
          style={styles.numberContainer}>
          <Text
            {...getTestId('Text.cf5b1b49-ea83-4921-b211-b488a07a1cf8')}
            size={14}
            weight={510}
            color={AppStylesV2.primary}>
            +{avatars.length - maxAvatarToShow}
          </Text>
        </View>
      )}
    </View>
  );
};
export default StackedAvatars;
