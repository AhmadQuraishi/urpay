// @flow

import type {FamilyMemberType} from '../../../api/family.types';
import type {Node} from 'react';

import {useKYCBanner} from '../hooks/useKYCBanner';
import {useKYCBannerKid} from '../hooks/useKYCBannerKid';

import React, {Fragment} from 'react';
import {View, StyleSheet} from 'react-native';
import {InfoCard} from 'src/components/InfoCard';
import {PageSpace} from 'urpay/components';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  addSpace?: boolean,
  isParentKidRelatedBanner?: boolean,
  isPartOfCard?: boolean,
  kidDetails?: FamilyMemberType,
};

export const KYCBanner = ({
  addSpace,
  isParentKidRelatedBanner = false,
  isPartOfCard = false,
  kidDetails,
}: Props): Node => {
  const parentKidBanner = useKYCBannerKid(kidDetails);
  const defaultBanner = useKYCBanner();
  const {handleKYCNavigation, bannerText, buttonLabel, kycStatus, showBanner} =
    isParentKidRelatedBanner ? parentKidBanner : defaultBanner;

  const {AppStylesV2} = useTheme();

  if (!showBanner) {
    return null;
  }

  return (
    <View style={isPartOfCard ? {} : {paddingHorizontal: 10}}>
      {addSpace ? <PageSpace size={30} /> : null}
      <InfoCard
        topCornerRadius={isPartOfCard ? 0 : AppStylesV2.border_radius}
        {...getTestId('InfoCard.6f8c6b8c-72d2-45f2-a2da-b07fed322ebf')}
        message={bannerText}
        textColor={kycStatus.textColor}
        iconName={kycStatus.iconName}
        bgColor={kycStatus.bgColor}
        withIcon
        showButton
        buttonLabel={buttonLabel}
        onButtonPress={handleKYCNavigation}
      />
    </View>
  );
};
