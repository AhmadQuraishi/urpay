import React from 'react';
import { AppStylesV2 } from 'src/AppV2.style';
import InfoModal, { InfoModelRef } from 'src/v2/components/templates/sheets/infoModal';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';

interface Props {
    sheetRef: React.RefObject<InfoModelRef>;
    onConfirm: () => void;
    onCancel: () => void;
}

const LeaveGroupSheet = ({ sheetRef, onConfirm, onCancel }: Props) => {
    return (
        <InfoModal
            ref={sheetRef}
            isOpen={false}
            onClose={onCancel}
            titleLabel={{ key: 'QattaN.Leave.Header' }}
            messageLabel={{ key: 'QattaN.Leave.Description' }}
            icon={{
                name: 'dashboard#LogOut',
                color: AppStylesV2.content_negative,
                backgroundColor: AppStylesV2.background_light_negative,
            }}
            primaryButton={{
                label: { key: 'QattaN.Details.LeaveGroup' },
                action: onConfirm,
                type: BUTTON_TYPES.NEGATIVE_DARK_STATE,
            }}
            secondaryButton={{
                label: { key: 'General.Cancel' },
                action: onCancel,
                type: BUTTON_TYPES.SECONDARY_DEFAULT,
            }}
            sheetSize='M'
        />
    );
};

export default LeaveGroupSheet;
