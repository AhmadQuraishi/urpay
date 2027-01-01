import React, { memo, useMemo } from 'react';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import useController from './controller';
import ScreenWithRadioGroup from 'src/v2/components/templates/screens/screenWithRadioGroup';

const ReopenTicketScreen: React.FC = () => {

    const {
        reasonOptions,
        selectedReason,
        loading,
        isReopenDisabled,
        onSelectReason,
        handleClose,
        handleReopen,
    } = useController();

    // Header configuration
    const headerProps: IScreenHeaderProps = useMemo(
        () => ({
            headerLabel: { key: 'Why reopen this ticket?' },
            closeIndicator: 'BOTH',
        }),
        []
    );

    // Footer configuration
    const footerProps = useMemo(
        () => ({
            primaryButton: {
                label: { key: 'ReopenTicket.Button' },
                onPress: handleReopen,
                disabled: isReopenDisabled,
                loading: loading,
            },
        }),
        [handleReopen, isReopenDisabled, loading]
    );


    return (
        <ScreenWithRadioGroup
            headerProps={headerProps}
            footerProps={footerProps}
            radioGroupProps={{
                options: reasonOptions,
                value: selectedReason || undefined,
                onValueChange: (value) => onSelectReason(value),
                showSelectionBackground: true,
                withBorder: true,
                withRadius: true,
            }} />
    );
};

export default memo(ReopenTicketScreen);
