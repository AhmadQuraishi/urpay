import React from 'react';
import Text, {TextSize, Weight, LabelTranslationType, Align} from '../text';
import {StyleProp, ViewStyle, Linking} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import API from 'urpay/api';
import {analytics} from 'src/analytics';
import {getSafeAnalyticsLabel} from 'src/analytics/utils';

interface ILinkProps {
  label: LabelTranslationType;
  link?: string;
  textSize?: TextSize;
  weight?: Weight;
  align?: Align;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  onPress?: () => void;
  skeleton?: boolean;
  analyticsLabel?: LabelTranslationType;
}

const Link: React.FC<ILinkProps> = ({
  label,
  textSize = 'XXL',
  weight,
  style,
  link,
  align,
  disabled = false,
  onPress,
  skeleton = false,
  analyticsLabel,
}) => {
  const viewStyle = useStyle(styles);
  const dispatch = useDispatch();
  const openLink = () => {
    if (!disabled) {

      const resolvedLabel = getSafeAnalyticsLabel(analyticsLabel, label);
      if (resolvedLabel) {
        analytics.onButtonPress(resolvedLabel);
      }

      if (link) {
        Linking.openURL(link).catch(() => {
          dispatch(SetToast(API.getErrorMessage('E000000'), 'danger'));
        });
      } else {
        onPress?.();
      }
    }
  };

  return (
    <TouchableOpacity
      style={style}
      onPress={openLink}
      disabled={disabled || skeleton}>
      <Text
        skeleton={skeleton}
        label={label}
        weight={weight}
        color={disabled ? viewStyle.disabledColor : viewStyle.color}
        textSize={textSize}
        align={align}
      />
    </TouchableOpacity>
  );
};

export default React.memo(Link);
