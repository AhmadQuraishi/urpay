import getTestId from 'urpay/utils/getTestId';
import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  LayoutAnimation,
  UIManager,
  Platform,
} from 'react-native';
import SwipeableContainer from '../../../../components/swipeableContainer';
import {useTranslation} from 'react-i18next';
import NotificationBody from './NotificationBody';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental &&
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const NotificationRow = ({
  title,
  description,
  date,
  isRead = false,
  onClick,
  isSwipeable,
  iconName,
  isCollapsible = false,
}) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();

  const [expanded, setExpanded] = useState(false);

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
  };

  const renderRow = () => {
    const titleColor = isRead
      ? AppStylesV2.content_paragraph
      : AppStylesV2.content_heading;

    const numberOfLines = !isCollapsible || expanded ? undefined : 2;
    const icon = isRead ? iconName.read : iconName.unRead;

    const notificationsBodyProps = {
      title,
      date,
      description,
      numberOfLines,
      titleColor,
      icon,
    };

    if (!isCollapsible)
      return (
        <NotificationBody
          {...getTestId(
            'NotificationBody.ded75e1c-9f7a-4474-90f4-a10e0934e68e'
          )}
          {...notificationsBodyProps}
        />
      );

    return (
      <TouchableOpacity
        {...getTestId('TouchableOpacity.099bbd68-741d-4abd-b8bc-7de83799a6f6')}
        onPress={toggleExpand}>
        <NotificationBody
          {...getTestId(
            'NotificationBody.dafa6880-f206-4faa-a8d3-a800d2c9e8ab'
          )}
          {...notificationsBodyProps}
        />
      </TouchableOpacity>
    );
  };

  return (
    <View {...getTestId('View.45ed1622-12f1-4aa5-963c-7a01a310b538')}>
      {isSwipeable ? (
        <SwipeableContainer
          childStyle={styles.swipeableChild}
          containerStyle={styles.swipeableContainer}
          text={t('Clear.Button')}
          icon="Trash"
          onClick={onClick}>
          {renderRow()}
        </SwipeableContainer>
      ) : (
        <View
          {...getTestId('View.24ea56ba-ec4a-420b-b5c6-8a89f475c16f')}
          style={styles.container}>
          {renderRow()}
        </View>
      )}
      <View
        {...getTestId('View.cd4970ac-dd8e-48ee-b4ff-11557c3bb1e7')}
        style={styles.separator}
      />
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    swipeableChild: {
      borderRadius: 0,
      backgroundColor: AppStylesV2.background_light,
      paddingVertical: 20,
    },
    swipeableContainer: {
      borderRadius: 0,
    },
    container: {
      paddingVertical: 20,
    },
    separator: {
      height: 1,
      width: '100%',
      backgroundColor: AppStylesV2.background_default,
    },
  });

export default NotificationRow;
