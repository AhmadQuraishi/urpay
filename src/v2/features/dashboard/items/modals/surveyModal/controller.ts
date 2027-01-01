// @flow

import _, { stubFalse } from "lodash";
import { useCallback, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { IModalController } from "src/features/dashboard/interface/modal.interface";
import { checkIsUserHasNPSSurvey } from "src/v2/features/hive/utils";
import useSurveyFrequencyCapping from "src/hooks/useSurveyFrequencyCapping";
import i18n from "src/i18next/i18n";
import { getUserConsumerId, getUserConsumerStatus, getUserDetails, getUserPendingLinkToFamilyRequestsCount } from "urpay/redux/redux.selectors";
import AppContext, { HIVE_FEATURE } from "urpay/utils/AppContext";
import { Util } from "urpay/utils/index";


interface ISurveyModal {
    userID: any;
    isSurveyVisible: boolean;
    loadData: (ignoreFrequencyCap?: boolean) => Promise<boolean>;
    canShow: () => boolean;
    show: () => void;
    hide: () => void;
}

const useController = (): ISurveyModal => {

    // useStates
    const [isSurveyVisible, setIsSurveyVisible] = useState(false);
    const [isCanShow, setCanShow] = useState(false)


    // Selectors 

    const userID = useSelector(getUserConsumerId);
    const consumerStatus = useSelector(getUserConsumerStatus);
    const userDetails = useSelector(getUserDetails);
    const pendingLinkToFamilyRequestsCount = useSelector(getUserPendingLinkToFamilyRequestsCount);

    // Business Logic
    const hasAbnormalDeviceLogin = _.some(userDetails?.blocks, {
        blockReason: 'ABNORMAL_DEVICE_LOGIN',
    });

    const familyRequestAlertVisible = pendingLinkToFamilyRequestsCount?.count > 0 &&
        pendingLinkToFamilyRequestsCount?.source === 'API'

    const isFamilyRequestAlertVisible = useMemo(() => {
        const lastSeen = AppContext.get('familyRequestsPendingLastSeen');
        return (
            familyRequestAlertVisible &&
            (!lastSeen || Date.now() - lastSeen > 60000 * 5)
        );
    }, [familyRequestAlertVisible]);

    const isUserActive =
        consumerStatus === Util.Constants.USER_STATUS.ACTIVE &&
        !hasAbnormalDeviceLogin;

    const { isHiveEnabled } = useSurveyFrequencyCapping(HIVE_FEATURE, isUserActive);

    const checkSurveyStatus = useCallback(async (ignoreFrequencyCap = false): Promise<boolean> => {
        try {
            const doesUserHasNPSSurvey = await checkIsUserHasNPSSurvey(
                userID,
                i18n?.language,
                [Util.Constants.HIVE_SURVEY_CODES.HIVE_NPS_SURVEY]
            );
            // Manual requests bypass the frequency cap and the dashboard's day-of-month gate
            const enabled = ignoreFrequencyCap
                ? Util.Functions.IsItemEntitled(Util.Constants.ITEM_ENTITLEMENTS.HIVE_SURVEY).entitled && isUserActive
                : isHiveEnabled;
            const result = !!(!isFamilyRequestAlertVisible && enabled && doesUserHasNPSSurvey);
            setCanShow(result);
            return result;
        } catch (e) {
            console.log(e, "HIVE MODAL ISSUE ");
            return false;
        }
    }, [userID, isFamilyRequestAlertVisible, isHiveEnabled, isUserActive]);


    const loadData = async (ignoreFrequencyCap = false) => {

        return checkSurveyStatus(ignoreFrequencyCap);
    };

    const canShow = () => {
        return isCanShow;
    };

    const show = () => setIsSurveyVisible(true);

    const hide = () => setIsSurveyVisible(false);

    return {
        userID,
        isSurveyVisible,
        loadData,
        canShow,
        show,
        hide,
    }
}

export default useController;