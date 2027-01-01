import React, {useCallback} from 'react';
import {Modal} from 'react-native';
import CustomToast from 'src/components/customToast';
import ScreenWithSectionList from '../screenWithSectionList';
import AddNewNumber from './components/addNewNumber';
import {IContact, IScreenWithContactListProps} from './types';
import CellView from 'src/v2/components/molecules/cellView';
import useController from './useController';

const ScreenWithContactList: React.FC<IScreenWithContactListProps> = (
  props
) => {
  const {
    fetchData,
    groupingFunction,
    chipsList,
    footerProps,
    version,
    emptyViewProps,
    headerProps,
    showAddNewModal,
    toggleAddNewModal,
    handleNewContact,
    handleFilterChange,
    isMultipleSelection,
    selectedContacts,
    handleItemPress,
    toggleContact,
  } = useController(props);

  const renderItem = useCallback(
    (item: IContact) => {
      const fullName = item.fullName || item.name?.en || item.mobile;
      const isItemSelected = !!selectedContacts[item.mobile];
      return (
        <CellView
          id={item.mobile || item.id || ''}
          item={item}
          onPress={handleItemPress}
          avatar={{
            text: fullName,
            imageName: item.img || item.profilePic,
            badgeIconName: item.isURPay ? 'UrpayBadge' : undefined,
            badgeSize: 'small',
            size: 'medium',
          }}
          title={fullName}
          subtitle={item.mobile}
          withCheckBox={isMultipleSelection}
          {...(isMultipleSelection
            ? {
                checkBox: {
                  checked: isItemSelected,
                  onChange: () => toggleContact(item),
                },
              }
            : {})}
        />
      );
    },
    [isMultipleSelection, selectedContacts, handleItemPress, toggleContact],
  );

  return (
    <>
      <ScreenWithSectionList
        headerProps={headerProps}
        searchProps={{placeholderKey: 'neoC&P.ContactList.Placeholder1'}}
        {...(chipsList.length > 0
          ? {
              filterProps: {
                chipsList,
                initialIndex: 0,
                onPress: handleFilterChange,
              },
            }
          : {})}
        fetchData={fetchData}
        groupingFunction={groupingFunction}
        renderItem={renderItem}
        footerProps={footerProps}
        version={version}
        emptyViewProps={emptyViewProps}
        skeletonNumber={5}
      />
      <Modal visible={showAddNewModal} animationType="slide">
        <AddNewNumber
          onConfirm={handleNewContact}
          onClose={toggleAddNewModal}
        />
      </Modal>
    </>
  );
};

export default ScreenWithContactList;
export type {IScreenWithContactListProps} from './types';
