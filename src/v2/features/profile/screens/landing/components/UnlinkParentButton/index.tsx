import React, { useCallback, useRef } from 'react';
import Button from 'src/v2/components/atoms/button';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';
import { InfoModelRef } from 'src/v2/components/templates/sheets/infoModal';
import useController from './useController.ts';
import UnlinkParentModal from './confirmation.tsx';
import { useTheme } from 'src/Theme/useTheme';

const UnlinkParentButton: React.FC = () => {
  const {
    hasPendingDelinkRequest,
    shouldShowUnlinkButton,
    markDelinkRequestPending,
  } = useController();
  const unlinkParentModalRef = useRef<InfoModelRef>(null);

  const { AppStylesV2 } = useTheme();

  const openUnlinkParentModal = useCallback(() => {
    unlinkParentModalRef.current?.open();
  }, []);

  if (!shouldShowUnlinkButton) {
    return null;
  }

  return (
    <>
      <Button
        label={{ key: 'UnlinkWallet.Button' }}
        onPress={openUnlinkParentModal}
        type={BUTTON_TYPES.NEGATIVE_STATE}
        appearance="button_large"
        iconName={'unlink#revamp'}
        iconStroke={AppStylesV2.content_negative}
        iconFill={AppStylesV2.content_negative}
        disabled={hasPendingDelinkRequest}
      />
      <UnlinkParentModal
        ref={unlinkParentModalRef}
        hasPendingDelinkRequest={hasPendingDelinkRequest}
        onRequestCreated={markDelinkRequestPending}
      />
    </>
  );
};

export default React.memo(UnlinkParentButton);
