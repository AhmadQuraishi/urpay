import React, {useCallback, useState, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {
  BottomSheet,
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import View from 'src/v2/components/atoms/view';
import Button from 'src/v2/components/atoms/button';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

interface NonUrpayBottomSheetProps {
  visible: boolean;
  contactName?: string;
  onInvite: () => void;
  onCancel: () => void;
}

const NonUrpayBottomSheet: React.FC<NonUrpayBottomSheetProps> = ({
  visible,
  contactName,
  onInvite,
  onCancel,
}) => {
  const viewStyle = useStyle(styles);
  const bottomSheetRef = useRef<BottomSheetRef>(null);

  // Open/close bottom sheet based on visible prop
  React.useEffect(() => {
    if (visible) {
      bottomSheetRef.current?.open();
    } else {
      bottomSheetRef.current?.close();
    }
  }, [visible]);

  const handleInvitePress = useCallback(() => {
    onInvite();
    bottomSheetRef.current?.close();
  }, [onInvite]);

  const handleCancelPress = useCallback(() => {
    onCancel();
    bottomSheetRef.current?.close();
  }, [onCancel]);

  const handleClose = useCallback(() => {
    onCancel();
  }, [onCancel]);

  return (
    <BottomSheet
      ref={bottomSheetRef}
      title={{key: 'InviteFriend.InviteFriend'}}
      subtitle={{
        key: 'InviteFriend.InviteFriendMessage1',
      }}
      onClose={handleClose}
      sheetSize="S"
      footerComponent={
        <View style={viewStyle.footerContainer}>
          <Button
            label={{key: 'InviteFriend.InviteFriend'}}
            type='primary_default'
            appearance="button_large"
            onPress={handleInvitePress}
            style={viewStyle.footerButton}
          />
          <Button
            label={{key: 'general.cancel'}}
            type="secondary_default"
            appearance="button_large"
            onPress={handleCancelPress}
            style={viewStyle.footerButton}
          />
        </View>
      }>
      <View style={viewStyle.contentContainer} />
    </BottomSheet>
  );
};

export default React.memo(NonUrpayBottomSheet);
