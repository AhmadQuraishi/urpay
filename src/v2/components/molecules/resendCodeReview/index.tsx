import React, {useMemo, useState} from 'react';
import {StyleProp, ViewStyle, View, ActivityIndicator} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Text, {LabelTranslationType} from '../../atoms/text';
import Link from '../../atoms/link';
import CountDown from '../../atoms/countDown';

export interface IReSendCodeReviewProps {
  label?: LabelTranslationType;
  buttonLabel: LabelTranslationType;
  style?: StyleProp<ViewStyle>;
  timer?: number;
  onPress?: () => Promise<void> | void;
  loading?: boolean;
  onTimerFinish?: () => void;
}

const ReSendCodeReview: React.FC<IReSendCodeReviewProps> = ({
  label,
  onPress,
  buttonLabel,
  style,
  timer,
  loading = false,
  onTimerFinish,
}) => {
  const viewStyle = useStyle(styles);
  const [isResending, setIsResending] = useState<boolean>(false);
  const combinedStyle = useMemo(() => {
    return [viewStyle.container, style];
  }, [viewStyle]);
  const [isTimerFinished, setIsTimerFinished] = useState<boolean>(false);
  const handleResendPress = async () => {
    if (onPress && !isResending) {
      try {
        setIsResending(true);
        await onPress();
        setIsTimerFinished(false);
      } catch (error) {
        console.error('Resend failed:', error);
      } finally {
        setIsResending(false);
      }
    }
  };

  return (
    <View style={combinedStyle}>
      <View style={viewStyle.resendContainer}>
        {label && <Text label={label} color={viewStyle.color} textSize="S" weight="light" />}
        {onPress ? (
          <Link
            label={buttonLabel}
            onPress={handleResendPress}
            disabled={timer && timer > 0 && !isTimerFinished ? true : false}
            textSize="S"
          />
        ) : null}
      </View>
      {timer && !isTimerFinished && (
        <CountDown
          initialSeconds={timer}
          onFinish={() => {
            setIsTimerFinished(true);
            onTimerFinish?.();
          }}
        />
      )}
    </View>
  );
};

export default React.memo(ReSendCodeReview);
