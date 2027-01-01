import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import InfoModal from '../infoModal';
import { forwardRef, useMemo, useCallback } from 'react';
import React from 'react';
import { useStyle } from 'src/Theme/useStyle';
import styles from './style';
import { t } from 'i18next';
import { useTheme } from 'src/Theme/useTheme';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';
import useInsufficientBalanceModalController from './controller';
import { RequestMoney } from 'src/components/kidRequestMoney/requestMoney';

interface IInsufficientBalanceModalProps {
  isKid?: boolean;
  kidAction?: () => void;
  onPressAddMoney?: () => void;
}
const InsufficientBalanceModal = forwardRef<
  BottomSheetRef,
  IInsufficientBalanceModalProps
>(({ isKid, kidAction }, ref) => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();

  const {
    handlePrimaryAction,
    handleSecondaryAction,
    requestMoneyRef,
  } = useInsufficientBalanceModalController({ isKid, kidAction });

  const handleClose = useCallback(() => { }, []);


  const icon = useMemo(
    () => ({
      name: 'insufficientBalance#revamp',
      backgroundColor: AppStylesV2.primary_50,
    }),
    [AppStylesV2.primary_50]
  );

  const primaryButton = useMemo(
    () => ({
      label: { key: 'Close.Button' },
      action: handleSecondaryAction,
      type: BUTTON_TYPES.SECONDARY_DEFAULT,
      disable: false,
    }),
    [handlePrimaryAction]
  );

  const secondaryButton = useMemo(
    () => ({
      label: { key: 'TopUp.Button' },
      action: handlePrimaryAction,
      type: BUTTON_TYPES.PRIMARY_DEFAULT,
      disable: false,
    }),
    [handleSecondaryAction]
  );

  return (
    <>
      <InfoModal
        ref={ref}
        onClose={handleClose}
        titleLabel={{ key: "neoMusaned.NoBalance.Title" }}
        messageLabel={{ key: 'neoMusaned.NoBalance.Description1' }}
        icon={icon}
        primaryButton={primaryButton}
        secondaryButton={secondaryButton}
        snapPoint={600}
        style={viewStyle.container}
        isOpen={false}
        sheetSize='S'
      />
      {isKid && <RequestMoney ref={requestMoneyRef} />}
    </>
  );
});

export default React.memo(InsufficientBalanceModal);
