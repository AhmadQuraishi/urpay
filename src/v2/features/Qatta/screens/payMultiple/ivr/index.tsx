import React from 'react';
import ScreenWithIvr from 'src/v2/components/templates/screens/screenWithIvr';
import { useController } from './controller';

const PayMultipleIVR: React.FC = () => {
    const { requestId, bulkId, onSuccess, popScreen, onFailed } = useController();

    return (
        <ScreenWithIvr
            requestId={requestId || ''}
            bulkId={bulkId}
            onSuccess={onSuccess}
            popScreen={popScreen}
            onFailed={onFailed}
            subTitle={{
                label: { key: 'IVR.Transfer.Description' },
                textSize: 'S',
                align: 'center',
            }}
        />
    );
};

export default React.memo(PayMultipleIVR);
