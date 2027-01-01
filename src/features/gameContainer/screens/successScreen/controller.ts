import {useState} from 'react';
import Config from '../../utils/config';
import {Util} from 'urpay/utils/index';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {t} from 'i18next';

const useController = () => {
  const config = Config.getInstance().getConfig();
  const screenSize = Util.Functions.GetDeviceDimensions();
  const imageHeight = (screenSize.width * screenSize.height) / screenSize.width;
  const width = screenSize.width;
  const navigation = useNavigation();
  const [shareImage, setShareImage] = useState('');

  const navToDashboard = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
  };

  const navToGameDashboard = () => {
    navigation.navigate(PrivateRoutes.GAME_ROUTES.DASHBOARD);
  };

  const shareImageAction = () => {
    setTimeout(() => {
      Util.Functions.ShareImage(
        t('AccountDetails.PDF.Title'),
        shareImage,
        'urpay'
      );
    }, 500);
  };

  return {
    config,
    imageHeight,
    width,
    shareImage,
    navToDashboard,
    setShareImage,
    shareImageAction,
    navToGameDashboard,
  };
};

export default useController;
