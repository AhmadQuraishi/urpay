import React from 'react';
import {View as RNView} from 'react-native';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {LeaderboardUserType} from '../../../../api/types';
import {avatarColor} from '../../../../utils/functions';
import GameCenterConfig from '../../../../utils/config';
import languageUtil from 'urpay/utils/languageUtil';
import styles from './styles';
import Image from 'src/v2/components/atoms/media/image';

interface LeaderboardItemProps {
  user: LeaderboardUserType;
  currentUser?: any;
  backgroundColor?: string;
  textColor?: string;
}

const LeaderboardItem: React.FC<LeaderboardItemProps> = ({
  user,
  currentUser,
  backgroundColor,
  textColor,
}) => {
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const isCurrentUser = user.currentRank === currentUser?.currentRank;

  // Full display name (matching old code)
  const fullName =
    languageUtil.translate({
      ar: `${user.firstNameAr ?? ''} ${user.lastNameInitialAr ?? ''}`.trim(),
      en: `${user.firstNameEn ?? ''} ${user.lastNameMaskedEn ?? ''}`.trim(),
    }) || '---';

  const avatarBg = avatarColor(user.gender);
  const initial =
    languageUtil.translate({
      ar: `${user.firstNameInitialAr ?? ''}${user.lastNameInitialAr ?? ''}`,
      en: `${user.firstNameInitialEn ?? ''}${user.lastNameInitialEn ?? ''}`,
    }) || '?';

  // Coin icon from config assets
  let coinUrl: string | null = null;
  try {
    coinUrl = GameCenterConfig.getInstance().getImageUrl(
      'scoreScreenMainImage',
    );
  } catch {}

  const score = user.score ?? user.numberOfSteps ?? 0;

  return (
    <View
      style={[
        viewStyle.listRow,
        isCurrentUser && viewStyle.currentUserRow,
        backgroundColor ? {backgroundColor} : null,
      ]}>
      <View style={viewStyle.listRankNumber}>
        <Text
          label={String(user.currentRank)}
          textSize="S"
          weight="bold"
          color={textColor ?? viewStyle.content_paragraph}
        />
      </View>

      <View style={[viewStyle.listAvatarSmall, {backgroundColor: avatarBg}]}>
        <Text
          label={initial}
          textSize="XS"
          weight="bold"
          color={viewStyle.content_inverted}
        />
      </View>

      <View style={viewStyle.listUserInfo}>
        <Text
          label={isCurrentUser ? fullName + ' (You)' : fullName}
          textSize="S"
          weight={isCurrentUser ? 'bold' : 'regular'}
          color={textColor}
          numberOfLines={1}
        />
      </View>

      <RNView style={viewStyle.listScoreRow}>
        {coinUrl && (
          <Image
            name={coinUrl}
            style={viewStyle.scoreIcon}
            resizeMode="contain"
          />
        )}
        <Text
          label={String(score)}
          textSize="S"
          weight="bold"
          color={textColor ?? viewStyle.content_action}
        />
      </RNView>
    </View>
  );
};

export default React.memo(LeaderboardItem);
