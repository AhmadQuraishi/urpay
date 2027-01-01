//@flow
import * as React from 'react';

import {useTheme} from 'src/Theme/useTheme';
import IconButton from 'src/v2/components/atoms/iconButton';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';
import {useLockUnlockCardController, SuspendTypeData} from './controller';

export const LockUnlockCard = (): React.ReactElement | null => {
  const {AppStylesV2} = useTheme();

  const {
    infoModalRef,
    canLockAndUnlockCard,
    shouldShowComponent,
    suspendTypeData,
    lockUnlockModalToggle,
    closeModal,
    callAPI,
    submitting,
    loading,
  } = useLockUnlockCardController();

  const {
    title,
    description,
    buttonLabel,
    status,
    isLocked,
    message,
  }: SuspendTypeData = suspendTypeData;

  const isDisabled = !canLockAndUnlockCard || !shouldShowComponent || loading;
  return (
    <>
      <IconButton
        iconName={isLocked ? 'lockOpened' : 'lockClosed'}
        label={buttonLabel}
        type={isLocked ? 'primary_default' : 'secondary_default'}
        textColor={AppStylesV2.content_action_light}
        onPress={lockUnlockModalToggle}
        disabled={isDisabled}
      />

      <InfoModal
        ref={infoModalRef}
        onClose={() => {}}
        titleLabel={title}
        messageLabel={description}
        icon={{
          name: isLocked ? 'lockOpened' : 'lockClosed',
          color: AppStylesV2.primary,
          backgroundColor: AppStylesV2.primary_50,
        }}
        primaryButton={{
          label: buttonLabel || '',
          action: () => callAPI(status, isLocked || false, message),
          disable: submitting,
          type: BUTTON_TYPES.NEGATIVE_STATE,
          loading: submitting,
          preventAutoClose: true,
        }}
        secondaryButton={{
          type: 'secondary_default',
          label: {key: 'NoThanks.Button'},
          action: closeModal,
          disable: submitting,
        }}
        snapPoint={600}
        isOpen={false}
      />
    </>
  );
};
