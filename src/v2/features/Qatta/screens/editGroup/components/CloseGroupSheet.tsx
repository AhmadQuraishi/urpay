import React from 'react';
import { AppStylesV2 } from 'src/AppV2.style';
import InfoModal, { InfoModelRef } from 'src/v2/components/templates/sheets/infoModal';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';

interface Props {
    sheetRef: React.RefObject<InfoModelRef>;
    onConfirm: () => void;
    onCancel: () => void;
    canCloseImmediately: boolean | null;
}

const CloseGroupSheet = ({ sheetRef, onConfirm, onCancel, canCloseImmediately }: Props) => {
    const descKey = canCloseImmediately
        ? 'neopQatta.Close.Description'
        : 'neopQatta.Close.Description2';

    return (
        <InfoModal
            ref={sheetRef}
            isOpen={false}
            onClose={onCancel}
            titleLabel={{ key: 'neopQatta.Close.Title' }}
            messageLabel={{ key: descKey }}
            icon={{
                name: 'Close',
                color: AppStylesV2.content_negative,
                backgroundColor: AppStylesV2.background_light_negative,
            }}
            primaryButton={{
                label: { key: 'CloseGroup.Button' },
                action: onConfirm,
                type: BUTTON_TYPES.NEGATIVE_DARK_STATE,
            }}
            secondaryButton={{
                label: { key: 'Cancel.Button' },
                action: onCancel,
                type: BUTTON_TYPES.SECONDARY_DEFAULT,
            }}
            sheetSize='M'
        />
    );
};

export default CloseGroupSheet;
