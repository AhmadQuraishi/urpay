import React from 'react';
import {ViewStyle} from 'react-native';
import { AdContainer } from 'src/v2/features/advertisements';

export interface IAdBannerConfig {
  screenName: string;
  limit?: number;
  marginSize?: number;
  bannerStyle?: ViewStyle;
  onLoadAd?: (success: boolean) => void;
  onCustomClick?: (adDetails: any) => void;
}

const AdBannerGroup = ({
  screenName,
  limit,
  marginSize,
  bannerStyle,
  onLoadAd,
  onCustomClick,
}: IAdBannerConfig) => {
  return (
    <AdContainer
      // @ts-ignore
      limit={limit}
      screenName={screenName}
      marginSize={marginSize}
      bannerStyle={bannerStyle}
      onLoadAd={onLoadAd ?? (() => {})}
      onCustomClick={onCustomClick ?? (() => {})}
    />
  );
};

export default React.memo(AdBannerGroup);
