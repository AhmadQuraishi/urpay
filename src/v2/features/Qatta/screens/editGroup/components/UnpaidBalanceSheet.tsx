import React from 'react';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import ConfirmSheet, { ConfirmSheetRef } from 'src/v2/components/templates/sheets/confirmSheet';
import { AppStylesV2 } from 'src/AppV2.style';

interface Props {
    sheetRef: React.RefObject<BottomSheetRef>;
    onPay: () => void;
    onCancel: () => void;
}

const UnpaidBalanceSheet = ({ sheetRef, onPay, onCancel }: Props) => {

    return (
        <ConfirmSheet
            ref={sheetRef as React.RefObject<ConfirmSheetRef>}
            onConfirm={onPay}
            onCancel={onCancel}
            titleLabel={{ key: 'QattaN.NoExist.Title' }}
            descriptionLabel={{ key: 'QattaN.NoExist.Description' }}
            confirmButtonLabel={{ key: 'Close.Button' }}
            cancelButtonLabel={{ key: 'Cancel.Button' }}
            iconName='Close'
            iconFill={AppStylesV2.content_negative}
            iconBackgroundColor={AppStylesV2.background_light_negative}
            sheetSize="M"
        />
    );
};

export default UnpaidBalanceSheet;
