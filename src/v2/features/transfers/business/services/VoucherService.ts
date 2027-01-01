/**
 * Voucher Service
 *
 * Handles voucher and rewards operations.
 */
import {Util} from 'urpay/utils';
import {IBeneficiaryDetails} from '../types';
import api from 'urpay/api';
export interface IRewardsEligibilityResult {
  isEligible: boolean;
  gameType?: string;
  campaignId?: string;
}

export interface IVoucherDetails {
  voucherValue?: number;
  voucherName?: string;
  gameType?: string;
  campaignId?: string;
}

export class VoucherService {
  /**
   * Check rewards eligibility for a transfer
   * Business logic: errors (like E126025 - campaign not found) are treated as "not eligible", not errors
   */
  private async checkRewardsEligibilityInternal(params: {
    beneficiaryDetails: IBeneficiaryDetails;
    transferOption: string;
    transactionAmount: number;
  }): Promise<IRewardsEligibilityResult> {
    // Validate transaction amount - must be > 0 to avoid API errors
    if (!params.transactionAmount || params.transactionAmount <= 0) {
      return {isEligible: false};
    }

    try {
      if (!api?.API_Calls?.Games?.rewardsEligibility) {
        return {isEligible: false};
      }
      const response = await api.API_Calls.Games.rewardsEligibility({
        deliveryOption: (params.beneficiaryDetails.deliveryOption || '') as any,
        countryIsoCode: params.beneficiaryDetails.countryCode || '',
        mto: params.transferOption || '',
        transactionAmount: params.transactionAmount,
      } as any);

      // Match old implementation: if withError is true OR gameType doesn't match, return not eligible (silent)
      // Errors like E126025 (campaign not found) are expected and should be treated as "no rewards available"
      if (response?.withError) {
        return {isEligible: false};
      }

      const isEligible =
        !response.withError &&
        response.body?.gameType ===
          Util.Constants.TRANSFER_GAME_TYPE.SCRATCH_GAME;

      return {
        isEligible,
        gameType: response.body?.gameType,
        campaignId: response.body?.campaignId,
      };
    } catch (error: any) {
      // Match old implementation: silently fail - voucher eligibility is not critical
      // Errors are logged by the API layer, but we don't propagate them
      return {isEligible: false};
    }
  }

  /**
   * Generate voucher for eligible transfer
   * Business logic: silently fails if generation fails (not critical for transfer success)
   */
  private async generateVoucherInternal(params: {
    walletNumber: string;
    campaignId: string;
    transactionId: string;
    beneficiaryDetails: IBeneficiaryDetails;
    transferOption: string;
    transactionAmount: number;
  }): Promise<IVoucherDetails | null> {
    try {
      if (!api?.API_Calls?.Games?.generateVouchers) {
        return null;
      }
      const voucherResponse = await api.API_Calls.Games.generateVouchers({
        walletNumber: params.walletNumber,
        campaignId: params.campaignId,
        transactionId: params.transactionId,
        deliveryOption: (params.beneficiaryDetails.deliveryOption || '') as any,
        countryIsoCode: params.beneficiaryDetails.countryCode || '',
        mto: params.transferOption || '',
        transactionAmount: params.transactionAmount,
        beneficiaryId: params.beneficiaryDetails.beneficiaryId || '',
        transactionDate: new Date().toString(),
      } as any);

      if (voucherResponse?.withError) {
        // Silently fail - voucher generation is not critical
        return null;
      }

      return {
        voucherValue: voucherResponse.body?.voucherValue,
        voucherName: voucherResponse.body?.voucherName,
        gameType: undefined, // Will be set by caller from eligibility result
        campaignId: params.campaignId,
      };
    } catch (error: any) {
      // Silently fail - voucher generation is not critical
      return null;
    }
  }

  /**
   * Check rewards eligibility
   */
  async checkRewardsEligibility(params: {
    beneficiaryDetails: IBeneficiaryDetails;
    transferOption: string;
    transactionAmount: number;
  }): Promise<IRewardsEligibilityResult> {
    return this.checkRewardsEligibilityInternal(params);
  }

  /**
   * Generate voucher
   */
  async generateVoucher(params: {
    walletNumber: string;
    campaignId: string;
    transactionId: string;
    beneficiaryDetails: IBeneficiaryDetails;
    transferOption: string;
    transactionAmount: number;
  }): Promise<IVoucherDetails | null> {
    return this.generateVoucherInternal(params);
  }

  /**
   * Check eligibility and generate voucher if eligible
   * Combined business logic for voucher workflow
   */
  async checkAndGenerateVoucher(params: {
    beneficiaryDetails: IBeneficiaryDetails;
    transferOption: string;
    transactionAmount: number;
    walletNumber: string;
    transactionId: string;
  }): Promise<IVoucherDetails | null> {
    // Check eligibility
    const eligibilityResult = await this.checkRewardsEligibilityInternal({
      beneficiaryDetails: params.beneficiaryDetails,
      transferOption: params.transferOption,
      transactionAmount: params.transactionAmount,
    });

    if (!eligibilityResult.isEligible || !eligibilityResult.campaignId) {
      return null;
    }

    // Generate voucher
    const voucherDetails = await this.generateVoucherInternal({
      walletNumber: params.walletNumber,
      campaignId: eligibilityResult.campaignId,
      transactionId: params.transactionId,
      beneficiaryDetails: params.beneficiaryDetails,
      transferOption: params.transferOption,
      transactionAmount: params.transactionAmount,
    });

    if (!voucherDetails) {
      return null;
    }

    // Add gameType from eligibility result
    return {
      ...voucherDetails,
      gameType: eligibilityResult.gameType,
    };
  }
}
