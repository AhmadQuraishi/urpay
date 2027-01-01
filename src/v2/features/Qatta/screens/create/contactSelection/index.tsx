import React, { useMemo, useCallback } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithSectionList from 'src/v2/components/templates/screens/screenWithSectionList';
import CellView from 'src/v2/components/molecules/cellView';
import { useController, Contact } from './controller';
import styles from './styles';
import Button from 'src/v2/components/atoms/button';
import { getAvatarProps } from '../../../hooks/useQattaAvatar';

const ContactSelection = () => {
    const style = useStyle(styles);
    const {
        qattaType,
        mode,
        isInsideGroup,
        fetchData,
        groupingFunction,
        selectedContacts,
        submitting,
        isNextEnabled,
        isEditMode,
        version,
        emptyViewProps,
        errorViewProps,
        userMobile,
        toggleContact,
        handleNext,
        handleAddUnsavedNumber,
    } = useController();

    const headerLabel = useMemo(() => ({
        key: 'neopQatta.Contact.Header',
    }), []);

    const buttonLabel = useMemo(() => {
        if (mode === 'addMember') {
            return { key: 'AddMembers.Button' };
        }
        return { key: qattaType === 'group' ? 'CreateGroup.Button' : 'General.Next' };
    }, [mode, qattaType]);

    const footerProps = useMemo(() => ({
        primaryButton: {
            label: buttonLabel,
            onPress: handleNext,
            disabled: !isNextEnabled,
            loading: submitting,
        },
    }), [buttonLabel, handleNext,  submitting]);

    // Search props
    const searchProps = useMemo(() => ({
        placeholderKey: 'neopQatta.Contact.Placeholder',
    }), []);

    // Render contact item
    const renderItem = useCallback((item: Contact) => {
        const isOwner = item.mobile === userMobile;
        const avatarProps = {
            ...getAvatarProps({ type: 'person', name: item.fullName, profilePicture: item.img }),
            badgeIconName: item.isURPay ? 'UrpayBadge' : undefined,
            badgeSize: 'small' as const,
        };

        return (
            <CellView
                id={item.mobile}
                title={item.fullName}
                subtitle={item.mobile}
                avatar={avatarProps}
                withCheckBox
                checkBox={{
                    checked: isOwner || !!selectedContacts[item.mobile],
                    onChange: isOwner ? undefined : () => toggleContact(item),
                }}
                cellViewStyle={isOwner ? { opacity: 0.5 } : undefined}
            />
        );
    }, [selectedContacts, toggleContact, userMobile]);

    // Header view with "Send to unsaved number" button
    const headerView = useMemo(() => (
        <Button
            style={style.headerViewContainer}
            type='text_action'
            label={{ key: 'SendToUnsavedNumber.Button' }}
            iconName='userAdd'
            onPress={handleAddUnsavedNumber}
        />
    ), [style, handleAddUnsavedNumber]);

    return (
        <ScreenWithSectionList<Contact>
            headerProps={{
                headerLabel,
                closeIndicator: isEditMode ? 'NONE' : 'POP',
            }}
            searchProps={searchProps}
            footerProps={footerProps}
            fetchData={fetchData}
            groupingFunction={groupingFunction}
            renderItem={renderItem}
            emptyViewProps={emptyViewProps as any}
            errorViewProps={errorViewProps as any}
            version={version}
            refreshable={false}
            headerView={isInsideGroup ? undefined : headerView}
        />
    );
};

export default ContactSelection;
