import type {ConsentData} from '../consentDetailsBody/types';

export const useController = (data: ConsentData) => {
  const sponsorTppName = data?.sponsorTppName;
  const fourthPartyName = data?.fourthPartyName;

  return {
    isVisible: !!sponsorTppName || !!fourthPartyName,
    sponsorTppName,
    fourthPartyName,
  };
};
