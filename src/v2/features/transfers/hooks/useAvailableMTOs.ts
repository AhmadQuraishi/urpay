/**
 * Shared hook to compute the MTOs available to a beneficiary: restricts the
 * list to their registered operators (for BANK_DEPOSIT) and to the operators
 * supported for their country/currency/delivery option.
 */
import {useMemo} from 'react';
import {getBeneficiaryMtoIds} from '../features/internationalTransfer/utils/mtoUtils';
import {isMtoSupported} from '../features/internationalTransfer/utils/mtoEstimation';
import {mtoFactory} from '../business/factories';
import {
  DeliveryOption,
  getDeliveryOptionConstant,
} from '../business/constants';

type MTOListItem = string | {id?: string; mto?: string};

const resolveMtoId = (item: MTOListItem): string =>
  typeof item === 'string' ? item : item.id || item.mto || '';

/**
 * Filters `mtos` down to the beneficiary's registered operators when the
 * delivery option is BANK_DEPOSIT, then further restricts them to the
 * operators supported for the beneficiary's country and currency (read
 * directly off `beneficiaryDetails`). IDs are normalized through
 * `mtoFactory` so differently-cased/spelled variants (e.g. `Transfast` vs
 * `TransFast`) still match. Returns the original list unchanged for other
 * delivery options, when the beneficiary's operators are unknown, or when
 * country/currency are unavailable on `beneficiaryDetails`.
 */
export function useAvailableMTOs<T extends MTOListItem>(
  mtos: T[],
  beneficiaryDetails: Record<string, unknown> | null | undefined,
  deliveryOption?: string
): T[] {
  const allowedMtoIds = useMemo(
    () => getBeneficiaryMtoIds(beneficiaryDetails),
    [beneficiaryDetails]
  );

  const registeredMTOs = useMemo(() => {
    const isBankDeposit =
      deliveryOption?.toLocaleLowerCase() ===
      getDeliveryOptionConstant(DeliveryOption.BANK_DEPOSIT);

    if (!isBankDeposit || !allowedMtoIds) {
      return mtos;
    }

    return mtos.filter((mto) => {
      const normalizedId = mtoFactory.normalizeMtoId(resolveMtoId(mto));
      return normalizedId ? allowedMtoIds.has(normalizedId) : false;
    });
  }, [mtos, allowedMtoIds, deliveryOption]);

  const countryCode = beneficiaryDetails?.countryCode as string | undefined;
  const receiverCurrency = beneficiaryDetails?.receiverCurrency as
    | string
    | undefined;

  return useMemo(() => {
    if (!countryCode || !receiverCurrency) {
      return registeredMTOs;
    }

    return registeredMTOs.filter((mto) =>
      isMtoSupported(
        resolveMtoId(mto),
        countryCode,
        receiverCurrency,
        deliveryOption
      )
    );
  }, [registeredMTOs, countryCode, receiverCurrency, deliveryOption]);
}



