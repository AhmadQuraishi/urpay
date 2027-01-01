import React, {useMemo} from 'react';
import ScreenWithSectionList from 'src/v2/components/templates/screens/screenWithSectionList';
import {Section} from 'src/v2/components/organisms/screenSectionList';
import CellView from 'src/v2/components/molecules/cellView';
import Text from 'src/v2/components/atoms/text';
import {useStyle} from 'src/Theme/useStyle';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import Button from 'src/v2/components/atoms/button';
import styles from './styles';
import useController from './controller';
import type {ContactType} from '../../types';

// Maximum number of contacts that can be selected (matching old RequestMoneyV2)
const MAX_LIMIT = 20;

const ContactSelectionScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {
    fetchData,
    groupingFunction,
    handleContactToggle,
    handleContinue,
    handleUnsavedNumber,
    selectedContacts,
    version,
    emptyViewProps,
  } = useController();

  const renderSectionHeader = (section: Section<ContactType>) => {
    return (
      <Text
        label={section.title ?? ''}
        color={viewStyle.sectionHeaderColor}
        style={viewStyle.sectionHeader}
      />
    );
  };

  const renderContact = (
    item: ContactType,
    index: number,
    section: Section<ContactType>
  ) => {
    const contactName = item?.fullName || item?.mobile || '';
    const isSelected = !!selectedContacts[item.mobile];

    return (
      <CellView
        id={item.mobile}
        title={contactName}
        subtitle={item.mobile}
        avatar={{
          badgeIconName: item.isURPay ? 'UrpayBadge' : undefined,
          badgeSize: 'small',
          text: contactName,
          imageName: item.img,
        }}
        checkBox={{
          checked: isSelected,
          onChange: () => handleContactToggle(item),
        }}
        withCheckBox
        onPress={() => handleContactToggle(item)}
      />
    );
  };

  const selectedCount = Object.keys(selectedContacts).length;

  const footerProps: IScreenFooterProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'General.Next'},
        onPress: handleContinue,
        disabled: selectedCount === 0,
      },
    }),
    [handleContinue, selectedCount]
  );

  // Header view with "Send to unsaved number" button (disabled when max limit reached)
  const headerView = useMemo(
    () => (
      <Button
        style={viewStyle.headerViewContainer}
        type="text_action"
        label={{key: 'SendToAnUnsavedNumber.Button'}}
        iconName="userAdd"
        onPress={handleUnsavedNumber}
        disabled={selectedCount >= MAX_LIMIT}
      />
    ),
    [viewStyle, handleUnsavedNumber, selectedCount]
  );

  return (
    <ScreenWithSectionList<ContactType>
      headerProps={{
        headerLabel: {key: 'neopMoneyReq.Contacts.Header'},
        closeIndicator: 'POP',
      }}
      searchProps={{
        placeholderKey: 'neopMoneyReq.Contacts.Placeholder',
      }}
      fetchData={fetchData}
      groupingFunction={groupingFunction}
      renderItem={renderContact}
      renderSectionHeader={renderSectionHeader}
      emptyViewProps={emptyViewProps}
      version={version}
      footerProps={footerProps}
      headerView={headerView}
    />
  );
};

export default React.memo(ContactSelectionScreen);
