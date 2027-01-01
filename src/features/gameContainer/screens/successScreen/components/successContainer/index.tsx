import React from 'react';
import CardWapper from '../cardWrapper';
import {PageSpace, TextV2} from 'urpay/components';
import FlipCard from '../flipCard';
import RewardCard from '../rewardCard';
import {View} from 'react-native';
import {t} from 'i18next';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import styles from './style';
import {RewardsType} from '../..';
import RankBanner from '../rankBanner';
import Config from 'src/features/gameContainer/utils/config';

type Props = {width: number; rewardValue: number; isScreenShot?: boolean};
const SuccessContainer = ({width, rewardValue, isScreenShot}: Props) => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const number = Config.getInstance().getLimitsLeaderBoard();
  return (
    <View>
      {!isScreenShot && (
        <>
          <RankBanner
            contentTitle={t('AdhaEid.AmTop.Title2', {Number: number})}
            headerTitle={t('AdhaEid.AmTop.Title1')}
          />
          <PageSpace />
        </>
      )}

      <CardWapper height={2.1}>
        {isScreenShot && (
          <View style={style.rankBanner}>
            <RankBanner
              contentTitle={t('AdhaEid.AmTop.Title2', {Number: number})}
              headerTitle={t('AdhaEid.AmTop.Title1')}
            />
          </View>
        )}
        <View
          style={[
            style.textContainer,
            {
              marginTop: isScreenShot ? 40 : 0,
              paddingVertical: isScreenShot
                ? AppStylesV2.page_padding
                : AppStylesV2.page_padding * 2,
            },
          ]}>
          <TextV2
            size="16"
            color={AppStylesV2.content_inverted}
            numberOfLines={2}>
            {t(
              isScreenShot
                ? 'AdhaEid.Received.Description'
                : 'AdhaEid.Opened.Description1'
            )}
          </TextV2>
          <TextV2
            size="32"
            color={AppStylesV2.content_inverted}
            weight="bold"
            numberOfLines={2}>
            {t('AdhaEid.Opened.Title2')}
          </TextV2>
        </View>

        <View style={{alignItems: 'center'}}>
          <FlipCard
            height={175}
            width={width / 1.5}
            clickable={isScreenShot ? true : false}
            duration={1750}
            front={
              <RewardCard
                showImage={isScreenShot ? false : true}
                rewardTitle={`${rewardValue}`}
                rewardType={RewardsType.CASH}
              />
            }
            back={
              <RewardCard
                rewardTitle={`${rewardValue}`}
                rewardType={RewardsType.CASH}
              />
            }
          />
        </View>

        {/* <> // this one it made to copy the Value of the Voucher which we will be getting from the backend 
              <PageSpace />
              <CopyView
                title="AdhaEid.Unlocked.Label"
                textToCopy="JD749H40JK872"
              />
            </> */}
      </CardWapper>
    </View>
  );
};

export default SuccessContainer;
