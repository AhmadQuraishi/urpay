import type {ConsentData} from '../consentDetailsBody/types';

export const useController = (data: ConsentData) => {
  const purposeLabel = (data?.purpose ?? []).join(', ');

  return {purposeLabel};
};
