import React from 'react';
import VerificationBanners from './verificationBanner';
import NatherBanner from './natherBanner';
import NotificationBanner from './notificationBanner';
import AbsherBanner from './absherBanner';

const BannersContainer = () => {
  return (
    <>
      <AbsherBanner />
      <VerificationBanners />
      <NatherBanner />
      <NotificationBanner />
    </>
  );
};

export default React.memo(BannersContainer);