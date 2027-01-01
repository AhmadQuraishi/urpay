import {nafathPurpose as PURPOSE} from 'src/v2/features/verification';

export const handleNafathPurpose = (
  userDetails: any,
  upgradeConsumerRules: any,
  props: any
) => {
  if (userDetails?.isNafathNeeded) {
    return PURPOSE.NAFATH_NEEDED;
  } else if (upgradeConsumerRules.requiresNafath) {
    return PURPOSE.UPGRADE_TIER;
  } else if (props?.purpose === PURPOSE.UPDATE_PHONE_NUMBER) {
    return PURPOSE.UPDATE_PHONE_NUMBER;
  }
  return PURPOSE.NAFATH_NEEDED;
};
