import { useCallback, useEffect, useState } from "react";
import { Util } from "urpay/utils/index";
import { useFamilyMember } from "../../../routes/context/familyMemberContext";
import { ADD_MISION } from "../../../routes/context/familyConstants";
import { useNavigation } from "@react-navigation/core";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import API from "urpay/api";
import { useMissionRewardAmountValidate } from "src/container/family.wallet/Hooks/useMissionRewardAmountValidate";

const useController = () => {
  const amountSuggestions = Util.RemoteConfig.getGeneralConfig();
  const {
    data: {selectedAccount, addMission},
    dispatch
  } = useFamilyMember()
  const navigation = useNavigation<any>();

  // the kid's tier max balance — a mission reward can't push their wallet past it
  const [maxBalanceLimit, setMaxBalanceLimit] = useState(0);
  const {validateAmount} = useMissionRewardAmountValidate(maxBalanceLimit);

  useEffect(() => {
    (async () => {
      const tierId = selectedAccount?.wallets?.[0]?.tierId;
      if (!tierId) {
        return;
      }
      const response = await API.API_Calls.WalletManage.getTierDetails({
        tierId,
      } as any);
      if (response.withError) {
        setMaxBalanceLimit(0);
      } else {
        setMaxBalanceLimit(response.body.maxBalance);
      }
    })();
  }, [selectedAccount?.wallets]);

  const onSubmit = useCallback((amount: number) => {
    const missionType = addMission?.selectedMissionType?.key || 'GENERIC';
    // for SAVING missions the reward is on top of the savings goal already
    // entered — both draw from the same balance limit, so validate combined
    const isSaving = missionType.toUpperCase() === 'SAVING';
    const amountToValidate = isSaving
      ? amount + (addMission?.savingAmount ?? 0)
      : amount;
    if (!validateAmount(amountToValidate.toString(), missionType as any)) {
      return;
    }
    dispatch(
      {
        type: ADD_MISION,
        payload:{
          rewardAmount: amount
        }
      }
    )
    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.MISSION_DEADLINE)
  }, [addMission?.selectedMissionType, addMission?.savingAmount, validateAmount]);

  return {
    amountSuggestions,
    onSubmit
  }
}

export default useController
