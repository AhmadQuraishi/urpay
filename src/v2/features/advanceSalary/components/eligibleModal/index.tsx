import React, { useImperativeHandle, useState } from 'react';

import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';
import type { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import { INELIGIBILITY_BY_ERROR_CODE } from 'src/v2/features/advanceSalary/utils/constants';

export type EligibleModalRef = Pick<BottomSheetRef, 'open' | 'close'>;

export type EligibleModalProps = {
  modalRef: React.RefObject<EligibleModalRef | null>;
  errorCode?: string;
};

const EligibleModal = (props: EligibleModalProps) => {
  const { modalRef, errorCode } = props || {};
  const [isOpen, setIsOpen] = useState(false);
  const modalData =
    INELIGIBILITY_BY_ERROR_CODE[errorCode ?? ''] ??
    INELIGIBILITY_BY_ERROR_CODE.E742039;

  useImperativeHandle(
    modalRef,
    () => ({
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
    }),
    []
  );

  return (
    <InfoModal
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      titleLabel={modalData.title}
      messageLabel={modalData.description}
      icon={modalData.icon}
      primaryButton={{
        label: { key: 'Back.Button' },
        action: () => setIsOpen(false),
        type: BUTTON_TYPES.PRIMARY_DEFAULT,
      }}
      sheetSize="S"
    />
  );
};

export default React.memo(EligibleModal);
