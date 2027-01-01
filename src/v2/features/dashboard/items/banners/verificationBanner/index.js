// @flow
import getTestId from 'urpay/utils/getTestId';
import React, {memo} from 'react';
import {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Linking, View, TouchableWithoutFeedback} from 'react-native';
import {InfoCard} from 'src/components/InfoCard';
import {PageSpace} from 'urpay/components';
import {useTheme} from 'src/Theme/useTheme';
import remoteConfig from 'urpay/utils/remoteConfig';
import {Util} from 'src/util';
import {
  getUserUpgradeConsumerRules,
  getUserDetails,
} from 'urpay/redux/redux.selectors';
import {useSelector} from 'react-redux';
import DashboardItemView from 'src/features/dashboard/components/templates/dashboardItem';
import {RootReducer} from '../../../../../../../App';

type Props = {
  addSpace?: boolean,
};

const VerificationBanners = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const userDetails = useSelector(getUserDetails);
  const userUpgradeConsumerRules = useSelector(getUserUpgradeConsumerRules);
  const [approvedBanners, setApprovedBanners] = useState([]);

  const fetchBanners = async () => {
    try {
      let banners = await remoteConfig.getValidationBanners();
      banners = JSON.parse(banners);
      if (banners.length > 0) {
        const approvedBannersByFireBase = banners.filter((banner) => {
          return Util.Functions.IsItemEntitled(banner.pageKey)?.entitled;
        });
        setApprovedBanners(
          approvedBannersByFireBase
            .sort((a, b) => a.priority - b.priority)
            .splice(0, 2)
        );
      }
    } catch (error) {
      console.error('Error fetching banners:', error);
    }
  };

  React.useEffect(() => {
    fetchBanners();
  }, [userDetails, userUpgradeConsumerRules]);

  let appearanceBasedOnTheType = {
    warning: {
      textColor: AppStylesV2.content_inverted,
      backGroundColor: AppStylesV2.background_light_30,
      icon: 'TriangleWarning#Revamp',
    },
    infromation: {
      textColor: AppStylesV2.content_inverted,
      backGroundColor: AppStylesV2.background_light_30,
      icon: 'RevampInsurance',
    },
    dangerous: {
      textColor: AppStylesV2.content_inverted,
      backGroundColor: AppStylesV2.background_light_30,
      icon: 'Dangerous#Revamp',
    },
  };

  const getValue = (xpath) => {
    if (!xpath) {
      return {};
    }
    const keys = xpath.split('.');
    const state = RootReducer.getState();
    let value = state;
    keys.forEach((key) => {
      if (value) {
        value = value[key];
      }
    });
    return value;
  };

  const getTexts = (banner) => {
    return Object.keys(banner?.descriptionParams ?? {}).reduce((acc, key) => {
      acc[key] = getValue(banner?.descriptionParams[key] ?? '');
      return acc;
    }, {});
  };

  const openURL = (url) => {
    try {
      if (url && Linking.canOpenURL(url)) {
        Linking.openURL(url);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      {approvedBanners.map((banner) => (
        <DashboardItemView>
          <TouchableWithoutFeedback
            onPress={() => {
              if (!banner?.cta?.show) {
                openURL(banner?.cta?.action);
              }
            }}>
            <View style={{paddingHorizontal: AppStylesV2.page_padding}}>
              {props?.addSpace ? <PageSpace size={30} /> : null}

              <InfoCard
                {...getTestId('InfoCard.6f8c6b8c-72d2-45f2-a2da-b07fed322ebf')}
                message={t(banner.descriptionKey, getTexts(banner))}
                textColor={
                  appearanceBasedOnTheType?.[banner?.type]?.textColor ||
                  AppStylesV2.content_inverted
                }
                iconName={
                  appearanceBasedOnTheType?.[banner?.type]?.icon || 'Warning'
                }
                bgColor={
                  appearanceBasedOnTheType?.[banner?.type]?.backGroundColor ||
                  AppStylesV2.background_light_30
                }
                withIcon={true}
                buttonLabel={t(banner?.cta?.textKey)}
                onButtonPress={() => openURL(banner?.cta?.action)}
                showButton={banner?.cta?.show}
              />
            </View>
          </TouchableWithoutFeedback>
        </DashboardItemView>
      ))}
    </>
  );
};

export default memo(VerificationBanners);
