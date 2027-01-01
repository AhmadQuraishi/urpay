import {useNavigation} from '@react-navigation/core';
import {useCallback} from 'react';
import {useAutoTopupMonthlyData} from 'src/container/family.wallet/Hooks/useAutoTopupMonthlyData';
import {AUTO_TOPUP} from 'src/v2/features/familyWallet/routes/context/familyConstants';
import {useFamilyMember} from 'src/v2/features/familyWallet/routes/context/familyMemberContext';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {Util} from 'urpay/utils/index';


// matches the production family auto-topup implementation
// (src/container/family.wallet/FamilyWalletAutoTopup/mapping.js) — the
// backend's timeSlot enum is MORNING | AFTERNOON | NIGHT. The label for slot 3
// reads "Evening" (FamilyW.Time.Option3) but the value sent to the API is NIGHT.
export const timeSlotMap = {
  1: 'MORNING',
  2: 'AFTERNOON',
  3: 'NIGHT',
};

export const frequencyMap = {
  'DAILY': 1,
  'WEEKLY': 2,
  'MONTHLY': 3,
};

const useController = () => {
  const autoTopupMonthDays = useAutoTopupMonthlyData();
  const navigation = useNavigation<any>();
  const {dispatch} = useFamilyMember();
  const options = {
    time: Util.Constants.AUTO_TOPUP_TIME,
    week: Util.Constants.AUTO_TOPUP_WEEK_DAYS,
    months: autoTopupMonthDays,
  };
  const durationTypes = Util.Constants.AUTO_TOPUP_FREQUENCY

  const onSubmit = useCallback((value) => {
    let durationValue = value.choiceBar === 'WEEKLY' ? value.WEEK : value.MONTH;
    durationValue = value.choiceBar === 'DAILY' ? '' : durationValue;


    dispatch({
      type: AUTO_TOPUP,
      payload: {
        durationType: value.choiceBar,
        timeSlot: timeSlotMap[value.TIME],
        durationValue: durationValue,
      },
    });
    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.AUTO_TOPUP_AMOUNT);
  }, []);

  return {options, durationTypes, onSubmit};
};

export default useController;
