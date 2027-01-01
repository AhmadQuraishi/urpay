import { Util } from 'urpay/utils';

// Countries that require extra AML due-diligence fields come from remote config (INTERNATIONAL_TRANSFER_CONFIG.highRiskCountries), not a static list.
export const isHighRiskCountry = (countryCode?: string): boolean => {
    if (!countryCode) return false;
    const highRiskCountries =
        Util.RemoteConfig.getInternationalTransferConfig()?.highRiskCountries || [];
    return highRiskCountries.includes(countryCode);
};
