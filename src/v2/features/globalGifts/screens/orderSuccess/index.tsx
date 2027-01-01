import React from 'react';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import Button from 'src/v2/components/atoms/button';
import GiftShareCard from 'src/v2/features/globalGifts/components/GiftShareCard';
import useController from './controller';
import styles from './styles';

const OrderSuccess: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {
    onDone,
    onShare,
    onOrderHistory,
    shareCardRef,
    shareCardProps,
    isSharing,
  } = useController();

  return (
    <ScreenWithSuccess
      titleLabel={{ key: 'OrderPlaced.Title' }}
      messageLabel={{ key: 'OrderPlaced.Description' }}
      secondaryButton={{
        label: { key: 'OrderHistory.Button' },
        onPress: onOrderHistory,
      }}
      primaryButton={{
        label: { key: 'general.done' },
        onPress: onDone,
      }}
    >
      <Button
        type="text_action"
        appearance="button_medium"
        iconName="Share#revamp"
        label={{ key: 'Share.Button' }}
        onPress={onShare}
        loading={isSharing}
        style={viewStyle.shareButton}
      />
      <GiftShareCard ref={shareCardRef} {...shareCardProps} />
    </ScreenWithSuccess>
  );
};

export default React.memo(OrderSuccess);
