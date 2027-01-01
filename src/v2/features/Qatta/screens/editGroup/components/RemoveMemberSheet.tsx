import React from 'react';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import ConfirmSheet, { ConfirmSheetRef } from 'src/v2/components/templates/sheets/confirmSheet';

interface Props {
    sheetRef: React.RefObject<BottomSheetRef>;
    onConfirm: () => void;
    onCancel: () => void;
}

const RemoveMemberSheet = ({ sheetRef, onConfirm, onCancel }: Props) => {
    return (
        <ConfirmSheet
            ref={sheetRef}
            onConfirm={onConfirm}
            onCancel={onCancel}
            titleLabel={{ key: 'neopQatta.Remove.Title' }}
            descriptionLabel={{ key: 'neopQatta.Remove.Description' }}
            confirmButtonLabel={{ key: 'RemoveMember.Button' }}
            cancelButtonLabel={{ key: 'NoThanks.Button' }}
            iconName="UserMinus"
            iconWidth={48}
            iconHeight={48}
        />
    );
};

export default RemoveMemberSheet;
