import React from 'react';
import useController from './useController';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';

const Success = () => {
    const {
        ctx,
        paySalaryDetails,
        handlePrimaryButtonPress,
    } = useController();

    return (
        <ScreenWithSuccess
            titleLabel={{ key: 'SuccessMsg.Title' }}
            messageLabel={{
                key: 'neoC&P.AdBill.SuccessMsg4',
                interpolationMap: {
                    value1: ctx?.item?.laborName,
                    value2: paySalaryDetails?.startDate,
                    value3: paySalaryDetails?.endDate
                }
            }}
            primaryButton={{
                label: { key: 'General.Done' },
                onPress: handlePrimaryButtonPress,
                loading: undefined
            }}
        />
    );
};

export default Success;


