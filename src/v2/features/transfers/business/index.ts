// MTO Factory (Primary entry point - returns adapters)
export {mtoFactory, MTOFactory} from './factories';

// MTO Adapters (Business logic layer)
export type {IMTOAdapter} from './adapters';
export {
  WUAdapter,
  H2HAdapter,
  TransFastAdapter,
  MoneyGramAdapter,
} from './adapters';

// Required Fields Types
export type {
  GetRequiredFieldsContext,
  RequiredField,
  RequiredFieldsResponse,
} from './types/RequiredFieldTypes';

// Services (Singleton instances for direct use)
import {BeneficiaryService} from './services/BeneficiaryService';
import {TransferService} from './services/TransferService';
import {VoucherService} from './services/VoucherService';

// Create singleton instances
export const beneficiaryService = new BeneficiaryService();
export const transferService = new TransferService();
export const voucherService = new VoucherService();

// Export service classes (for testing or advanced use cases)
export {
  BeneficiaryService,
  VoucherService,
  TransferService,
} from './services';
