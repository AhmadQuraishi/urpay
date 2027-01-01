import React from 'react';
import ScreenWithIvr from 'src/v2/components/templates/screens/screenWithIvr';
import useActivateCardIVRController from './controller';
import {useSelector} from "react-redux";
import {getUserMobile} from "src/redux/redux.selectors";

const CardsSettingsActivateCardIVR: React.FC = () => {
    const {onSuccess, requestId, popScreen, onFailed} = useActivateCardIVRController();
    const userMobile  = useSelector(getUserMobile);


    return (
        <ScreenWithIvr
            requestId={requestId}
            onSuccess={onSuccess}
            popScreen={popScreen}
            onFailed={onFailed}
            subTitle={{
                label: {
                    key: 'IVR.Registered.Description',
                    interpolationMap: { MobileNumber: userMobile?.substring?.(9) },
                },
                textSize: 'S',
                align: 'center',
            }}
        />
    );
};

export default CardsSettingsActivateCardIVR;
