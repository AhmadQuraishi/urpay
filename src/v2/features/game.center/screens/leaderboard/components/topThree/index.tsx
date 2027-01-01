import React from 'react';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import {useStyle} from 'src/Theme/useStyle';
import {LeaderboardUserType} from '../../../../api/types';
import {avatarColor} from '../../../../utils/functions';
import GameCenterConfig from '../../../../utils/config';
import languageUtil from 'urpay/utils/languageUtil';
import styles from './styles';
import Image from 'src/v2/components/atoms/media/image';

interface TopThreeProps {
  data: LeaderboardUserType[];
  currentUserRank?: number;
}

const PodiumPlayer: React.FC<{
  user: LeaderboardUserType;
  rank: number;
  isFirst: boolean;
  currentUserRank?: number;
  backgroundColor?: string;
}> = ({user, rank, isFirst, currentUserRank, backgroundColor}) => {
  const viewStyle = useStyle(styles);

  const avatarSize = isFirst ? 80 : 60;
  const borderWidth = 6;
  const outerSize = avatarSize + borderWidth * 2;

  const initial =
    languageUtil.translate({
      ar: `${user.firstNameInitialAr ?? ''}${user.lastNameInitialAr ?? ''}`,
      en: `${user.firstNameInitialEn ?? ''}${user.lastNameInitialEn ?? ''}`,
    }) || '?';

  const name =
    languageUtil.translate({
      ar: `${user.firstNameAr ?? ''} ${user.lastNameInitialAr ?? ''}`,
      en: `${user.firstNameEn ?? ''} ${user.lastNameMaskedEn ?? ''}`,
    }) || '---';

  let crownUrl: string | null = null;
  if (isFirst) {
    try {
      crownUrl = GameCenterConfig.getInstance().getImageUrl('crown');
    } catch {}
  }

  const bgColor = avatarColor(user.gender);
  const isCurrentUser = currentUserRank === user.currentRank;

  return (
    <View style={[viewStyle.podiumColumn]}>
      {/* Rank badge or crown */}
      {isFirst && crownUrl ? (
        <Image
          name={crownUrl}
          style={viewStyle.crownImage}
          resizeMode="contain"
        />
      ) : (
        <View style={viewStyle.rankNumberBadge}>
          <Text
            label={String(rank)}
            textSize="XXS"
            weight="bold"
            color={viewStyle.content_inverted}
          />
        </View>
      )}

      {/* Avatar with border ring */}
      <View
        style={[
          viewStyle.avatarBorderRing,
          {
            width: outerSize,
            height: outerSize,
            borderRadius: outerSize / 2,
            backgroundColor: backgroundColor,
          },
        ]}>
        <View
          style={[
            viewStyle.avatarCircle,
            {
              width: avatarSize,
              height: avatarSize,
              borderRadius: avatarSize / 2,
              backgroundColor: backgroundColor,
            },
          ]}>
          <Text
            label={initial}
            textSize={isFirst ? 'L' : 'M'}
            weight="bold"
            color={viewStyle.content_inverted}
          />
        </View>
      </View>

      {/* Score */}
      <View style={viewStyle.podiumScoreRow}>
        <Text
          label={String(user.score ?? user.numberOfSteps ?? 0)}
          textSize={isFirst ? 'L' : 'M'}
          weight="bold"
          color={viewStyle.content_inverted}
        />
        <Text label=" pt" textSize="XXS" color={viewStyle.content_inverted} />
      </View>

      {/* Name */}
      <Text
        label={isCurrentUser ? 'You' : name}
        textSize="XXS"
        numberOfLines={1}
        color={viewStyle.content_inverted}
      />
    </View>
  );
};

/* ─── Top three podium layout: 2nd → 1st (raised) → 3rd ─────────────── */
const TopThree: React.FC<TopThreeProps> = ({data, currentUserRank}) => {
  const viewStyle = useStyle(styles);

  if (!data || data.length === 0) return null;

  const [first, second, third] = data;

  return (
    <View style={viewStyle.topThreeContainer}>
      <View style={viewStyle.podiumRow}>
        {second && (
          <View style={viewStyle.podiumSide}>
            <PodiumPlayer
              user={second}
              rank={2}
              isFirst={false}
              currentUserRank={currentUserRank}
              backgroundColor={viewStyle.primary_turquoise_500}
            />
          </View>
        )}
        {first && (
          <View style={viewStyle.podiumCenter}>
            <PodiumPlayer
              user={first}
              rank={1}
              isFirst
              currentUserRank={currentUserRank}
              backgroundColor={viewStyle.secondary_green_600}
            />
          </View>
        )}
        {third && (
          <View style={viewStyle.podiumSide}>
            <PodiumPlayer
              user={third}
              rank={3}
              isFirst={false}
              currentUserRank={currentUserRank}
              backgroundColor={viewStyle.secondary_pink}
            />
          </View>
        )}
      </View>
    </View>
  );
};

export default React.memo(TopThree);
