import React, { useRef } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import CellView from 'src/v2/components/molecules/cellView';
import { useController, DisplayParticipant } from './controller';
import styles from './styles.js';
import ConfirmSheet, { ConfirmSheetRef } from 'src/v2/components/templates/sheets/confirmSheet';
import { getAvatarProps } from '../../hooks/useQattaAvatar';

const ParticipantSelection = () => {
    const {
        action,
        displayParticipants,
        selectedIds,
        allSelected,
        submitting,
        canSubmit,
        toggleSelection,
        toggleSelectAll,

        handleSubmit,
        handleMainButtonPress,
        confirmationName,
    } = useController();

    const confirmSheetRef = useRef<ConfirmSheetRef>(null);

    const handlePrimaryPress = () => {
        const actionResult = handleMainButtonPress();
        if (actionResult === 'openSheet') {
            confirmSheetRef.current?.open();
        }
    };

    const style = useStyle(styles);

    // Dynamic labels based on action
    const labels = {
        sendReminder: {
            header: 'neopQatta.Remind.Header',
            section: 'neopQatta.Remind.Section',
            button: 'General.Next',
            closeIndicator: 'POP' as const,
        },
        markAsSettled: {
            header: 'QattaN.MarkAsPaid.Header',
            section: 'QattaN.MarkAsPaid.Section',
            button: 'MarkAsPaid.Button',
            closeIndicator: 'BOTH' as const,
        },
    };

    const currentLabels = labels[action];

    // Footer button
    const footerProps = {
        primaryButton: {
            label: { key: currentLabels.button },
            onPress: handlePrimaryPress,
            disabled: !canSubmit || submitting,
            loading: submitting,
        },
    };

    return (
        <>
            <ScreenWithScroll
                headerProps={{
                    headerLabel: { key: currentLabels.header },
                    closeIndicator: currentLabels.closeIndicator,
                }}
                footerProps={footerProps}
            >
                <View>
                    {/* Section Header with Title and Select All Button */}
                    <View style={style.headerRow}>
                        <Text
                            label={{ key: currentLabels.section }}
                            textSize="L"
                        />
                        <Button
                            label={{ key: allSelected ? 'UnselectAll.Button' : 'SelectAll.Button' }}
                            type="tertiary_default"
                            appearance="button_small"
                            onPress={toggleSelectAll}
                        />
                    </View>

                    {/* Participants List using CellView with checkboxes */}
                    {displayParticipants.map((item: DisplayParticipant) => (
                        <CellView
                            key={item.shareId}
                            id={item.shareId}
                            title={item.name}
                            subtitle={item.mobile || (item.isDisabled && item.disabledReason ? item.disabledReason : undefined)}
                            amount={item.amount}
                            currency={item.amount ? "SAR" : undefined}
                            avatar={getAvatarProps({ type: 'person', name: item.name, profilePicture: item.profilePicture })}
                            withCheckBox
                            checkBox={{
                                checked: selectedIds.includes(item.shareId),
                                onChange: () => !item.isDisabled && toggleSelection(item.shareId),
                            }}
                            cellViewStyle={[style.transparentCell, item.isDisabled ? style.disabledCell : undefined]}
                        />
                    ))}
                </View>
            </ScreenWithScroll>

            <ConfirmSheet
                ref={confirmSheetRef}
                sheetSize="S"
                titleLabel={{ key: 'neopQatta.Marked.Title' }}
                descriptionLabel={{ key: 'neopQatta.Marked.Description', interpolationMap: { name: confirmationName } }}
                confirmButtonLabel={{ key: 'MarkAsPaid.Button' }}
                cancelButtonLabel={{ key: 'Cancel.Button' }}
                onConfirm={handleSubmit}
                closeClickOutSide={true}
            />
        </>
    );
};

export default ParticipantSelection;
