/* eslint-disable react/react-in-jsx-scope */
import {StackedAvatarsProps} from './types';
import style from './styles';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Image from 'src/v2/components/atoms/media/image';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';

const StackedAvatars = ({
  avatars = [],
  maxAvatarToShow = 3,
}: StackedAvatarsProps) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  return (
    <View style={styles.mainContainer}>
      <View style={styles.avatarsContainer}>
        {avatars?.slice(0, maxAvatarToShow).map((avatar, index) => {
          return (
            <Image
              key={`${avatar}-${index}`}
              sourceType="image"
              name={avatar}
              style={styles.numberContainer}
              resizeMode="cover"
            />
          );
        })}
      </View>
      {avatars.length > maxAvatarToShow && (
        <View style={styles.numberContainer}>
          <Text
            label={`+${avatars.length - maxAvatarToShow}`}
            textSize={'XS'}
            color={AppStylesV2.primary}
          />
        </View>
      )}
    </View>
  );
};
export default StackedAvatars;
