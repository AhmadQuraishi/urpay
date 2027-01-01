import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import Config from 'src/features/gameContainer/utils/config';
import { getConsumerShortName } from 'src/features/gameContainer/utils/functions';
import languageUtil from 'urpay/utils/languageUtil';

const useController = ({ currentUser, user }) => {
  const instance = Config.getInstance();
  const isCurrentUser = currentUser?.currentRank === user?.currentRank;
  const lastNameMaskedAr = useMemo(() => {
   return user?.firstNameInitialAr ? user?.firstNameInitialAr + "*****" : ''
  }, [user]);
  
  const userName = languageUtil.translate({
    ar: `${user?.firstNameAr || ''} ${lastNameMaskedAr} `,
    en: `${user?.firstNameEn || ''} ${user?.lastNameMaskedEn || ''}`,
  });
  const avatarChar = languageUtil.translate({
    ar: user?.firstNameInitialAr || '',
    en: user?.firstNameInitialEn || '',
  });
  const currentUserName = getConsumerShortName();
  const imageUrl = instance.getImageUrl('sheepFace');

  return {
    instance,
    isCurrentUser,
    userName,
    avatarChar,
    currentUserName,
    imageUrl,
  };
};

export default useController;
