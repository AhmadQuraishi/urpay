// Declaration Modal
export {
  default as WUDeclarationPopUp,
  type WUDeclarationPopUpRef,
  type WUDeclarationPopUpProps,
} from './declarationModal';

// Fee Change Modal
export {
  default as FeeChangeModal,
  type IFeeChangeModalProps,
  type IFeeChangeModalRef,
} from './feeChangeModal';

// MTOs (formerly Transfer Options)
export {
  default as MTOs,
  type IMTOsProps,
  useMTOsController,
  type IMTOsController,
} from './mtos';

// Purpose of Transfer
export {
  default as PurposeOfTransfer,
  type IPurposeOfTransferProps,
  usePurposeOfTransferController,
  type IPurposeOfTransferController,
} from './purposeOfTransfer';

// MTO Card (formerly Service Provider option card)
export {
  default as MTOCard,
  type IMTOCardProps,
  useController as useMTOCardController,
  type IMTOCardController,
} from './mtoCard';

// Promo Code
export {default as PromoCode, type IPromoCodeProps} from './promoCode';
export {
  useController as usePromoCodeController,
  type IPromoCodeController,
  type IPromoCodeControllerProps,
} from './promoCode/useController';

// Promo Code Modal
export {
  default as PromoCodeModal,
  type IPromoCodeModalProps,
  type IPromoCodeModalRef,
} from './promoCodeModal';

// Terms and Conditions
export {
  default as TermsAndConditions,
  type ITermsAndConditionsProps,
} from './termsAndConditions';

// Cashback Tag
export {default as CashbackTag, type ICashbackTagProps} from './cashbackTag';

// Cashback
export {default as Cashback, type ICashbackProps} from './cashback';
export {
  useController as useCashbackController,
  type ICashbackController,
  type ICashbackSlab,
} from './cashback/useController';

// Apply Fees Info Modal
export {
  default as ApplyFeesInfoModal,
  type IApplyFeesInfoModalProps,
  type IApplyFeesInfoModalRef,
} from './applyFeesInfoModal';

// TF PRI Modal
export {
  default as TFPRIModal,
  type ITFPRIModalProps,
  type ITFPRIModalRef,
} from './tfpriModal';

// MTO Details Modal
export {
  default as MTODetailsModal,
  type IMTODetailsModalProps,
  type IMTODetailsModalRef,
} from './mtoDetailsModal';

// Share Transaction
export {
  default as ShareTransaction,
  type IShareTransactionProps,
  type IShareTransactionRef,
} from './shareTransaction';

// Sanction Check Modal
export {
  default as SanctionCheckModal,
  type ISanctionCheckModalRef,
} from './sanctionCheckModal';
