import React, { useCallback } from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackActions } from '@react-navigation/native';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

interface RouteParams {
  titleKey?: string;
  messageKey?: string;
  buttonLabelKey?: string;
}

interface CardsSettingsSuccessScreenProps {
  titleKey?: string;
  messageKey?: string;
  onDonePress?: () => void;
  buttonLabelKey?: string;
}

const CardsSettingsSuccessScreen: React.FC<CardsSettingsSuccessScreenProps> = ({
  titleKey: propTitleKey,
  messageKey: propMessageKey,
  onDonePress,
  buttonLabelKey: propButtonLabelKey,
}) => {
  const route = useRoute<RouteProp<{ params: RouteParams }, 'params'>>();
  const {
    titleKey: routeTitleKey,
    messageKey: routeMessageKey,
    buttonLabelKey: routeButtonLabelKey,
  } = route.params || {};

  // Use route params if available, otherwise use props, otherwise use defaults
  const titleKey = routeTitleKey || propTitleKey || 'SuccessMsg.Title';
  const messageKey = routeMessageKey || propMessageKey || 'SuccessMsg.Title';
  const buttonLabelKey =
    routeButtonLabelKey || propButtonLabelKey || 'General.Done';
  const navigation = useNavigation<any>();

  const defaultOnDonePress = useCallback(async () => {
    navigation.popTo(PrivateRoutes.CARDS.CARDS_DASHBOARD);
  }, [navigation]);

  const handleDonePress = onDonePress || defaultOnDonePress;

  return (
    <ScreenWithSuccess
      titleLabel={{ key: titleKey }}
      messageLabel={{ key: messageKey }}
      primaryButton={{
        label: { key: buttonLabelKey },
        onCustomPress: handleDonePress,
      }}
    />
  );
};

export default CardsSettingsSuccessScreen;
