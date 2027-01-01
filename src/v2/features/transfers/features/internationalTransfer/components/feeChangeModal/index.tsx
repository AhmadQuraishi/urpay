import React, {
  useEffect,
  useMemo,
  useRef,
  useImperativeHandle,
  forwardRef,
} from 'react';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'urpay/utils';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';

export interface IFeeChangeModalProps {
  errorCode?: string | null;
}

export interface IFeeChangeModalRef {
  open: () => void;
  close: () => void;
}

interface IInfoModalRef {
  open: () => void;
  close: () => void;
}

interface IErrorCodeInfo {
  descriptionKey: string;
}

const FeeChangeModal = forwardRef<IFeeChangeModalRef, IFeeChangeModalProps>(
  ({errorCode}, ref) => {
    const {t} = useTranslation();
    const {AppStylesV2} = useTheme();
    const modalRef = useRef<IInfoModalRef>(null);

    useImperativeHandle(ref, () => ({
      open: () => modalRef.current?.open(),
      close: () => modalRef.current?.close(),
    }));

    // Open modal when errorCode is set
    useEffect(() => {
      if (errorCode && modalRef.current) {
        modalRef.current.open();
      }
    }, [errorCode]);

    const modalProps = useMemo(() => {
      if (!errorCode) return null;
      const MG_ERROR_CODES = Util.Constants.MG_CHANGE_ERROR_CODE;
      const positiveCodes = [
        MG_ERROR_CODES.FEE_DECREASED,
        MG_ERROR_CODES.EXCHANGE_RATE_INCREASED,
      ];
      const isPositive = positiveCodes.includes(errorCode);

      const errorCodeMap: Record<string, IErrorCodeInfo> = {
        [MG_ERROR_CODES.FEE_DECREASED]: {
          descriptionKey: 'InTrans.Decrease.Des1',
        },
        [MG_ERROR_CODES.FEE_INCREASED]: {
          descriptionKey: 'InTrans.Increased.Des1',
        },
        [MG_ERROR_CODES.EXCHANGE_RATE_DECREASED]: {
          descriptionKey: 'InTrans.Change.Des',
        },
        default: {
          descriptionKey: 'InTrans.Confirm.Des2',
        },
      };

      const info: IErrorCodeInfo =
        errorCodeMap[errorCode] || errorCodeMap.default;
      const iconName = [
        MG_ERROR_CODES.FEE_DECREASED,
        MG_ERROR_CODES.EXCHANGE_RATE_DECREASED,
      ].includes(errorCode)
        ? 'ArrowDownCircle'
        : 'ArrowUpCircle';

      return {
        titleLabel: {key: 'InTrans.Confirm.Title1'},
        messageLabel: {key: info.descriptionKey},
        icon: {
          name: iconName,
          backgroundColor: isPositive
            ? AppStylesV2.background_light_positive
            : AppStylesV2.background_light_accent,
        },
        primaryButton: {
          label: {key: 'Gotit.Button'},
          action: () => {
            modalRef.current?.close();
          },
          disable: false,
          type: BUTTON_TYPES.PRIMARY_DEFAULT,
        },
      };
    }, [errorCode, AppStylesV2]);

    if (!modalProps) {
      return null;
    }

    return (
      <InfoModal
        ref={modalRef}
        isOpen={false}
        onClose={() => {}}
        titleLabel={modalProps.titleLabel}
        messageLabel={modalProps.messageLabel}
        icon={modalProps.icon}
        primaryButton={modalProps.primaryButton}
      />
    );
  }
);

FeeChangeModal.displayName = 'FeeChangeModal';

export default React.memo(FeeChangeModal);
