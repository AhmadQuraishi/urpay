import React from 'react';
import {View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {Avatar} from 'src/components/Avatar';
import Card from 'src/components/CardV2';
import Text from 'src/components/TextV2/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {avatarColor} from 'src/features/gameContainer/utils/functions';
import styles from './styles';
import useController from './controller';

const LeaderBoardItem = (props) => {
  const {user = {}, fontColor, currentUser = {}} = props;

  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {isCurrentUser, userName, avatarChar, currentUserName, imageUrl} =
    useController({currentUser, user});
  return (
    <View style={[style.card, isCurrentUser ? style.cardSelected : {}]}>
      <View style={style.container}>
        <View style={{marginRight: 10}}>
          <Text weight="light" size="16" color={AppStylesV2.content_body}>
            {user?.currentRank ?? '-'}
          </Text>
        </View>

        <Avatar
          name={avatarChar}
          type="text"
          size={42}
          color={AppStylesV2.content_inverted}
          bgColor={avatarColor(props?.user?.gender)}
        />

        <View style={style.doubleTextContatiner}>
          <Text size="16" weight="bold" color={AppStylesV2.content_body}>
            {isCurrentUser ? currentUserName : userName}
          </Text>
        </View>
      </View>

      <View style={[style.scoreContainer]}>
        <Text
          weight="regular"
          size="18"
          style={style.text}
          color={AppStylesV2.secondary_yellow}>
          {user?.score ?? 0}
        </Text>
        <FastImage source={{uri: imageUrl}} style={style.image} />
      </View>
    </View>
  );
};

export default React.memo(LeaderBoardItem);
