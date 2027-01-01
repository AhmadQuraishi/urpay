
import React from 'react';

import useController from './controller';
import ScreenWithScanCard from 'src/v2/components/templates/screens/screenWithScanCard';

export const ScanNewCard : React.FC = () => {
    const {navigationAction, onSuccess} = useController();
    return (
        <ScreenWithScanCard  action={navigationAction}  onSuccess={onSuccess} />
    );
};

export default React.memo(ScanNewCard);