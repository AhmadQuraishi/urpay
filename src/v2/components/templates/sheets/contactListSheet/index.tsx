import React, {forwardRef, useCallback, useMemo} from 'react';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import SheetWithSectionList from '../sheetWithSectionList';
import CellView from 'src/v2/components/molecules/cellView';
import {IContactListSheetProps, IContactListSheetRef, ContactItem} from './types';
import {useContactListSheetController} from './controller';
import {Section} from 'src/v2/components/organisms/screenSectionList/types';
import {IChoiceChipProps} from 'src/v2/components/organisms/choiceBar';

const ContactListSheet = forwardRef<BottomSheetRef, IContactListSheetProps>(
  (
    {
      onContactSelect,
      onClose,
      providerId,
      transactionRequestType,
      isInternational = false,
    },
    ref,
  ) => {
    const {fetchData, groupingFunction} = useContactListSheetController(
      providerId,
      transactionRequestType,
      isInternational,
    );

    const handleContactSelect = useCallback(
      (id: string, item: any) => {
        onContactSelect?.(item);
      },
      [onContactSelect],
    );

    const renderItem = useCallback(
      (item: ContactItem, _index: number, _section: Section<ContactItem>) => {
        const fullName = item.fullName || item.name?.en || item.mobile;
        return (
          <CellView
            id={item.mobile || item.id || ''}
            item={item}
            onPress={handleContactSelect}
            avatar={{
              text: fullName,
              imageName: item.img || item.profilePic,
              badgeIconName: item.isURPay ? 'UrpayBadge' : undefined,
              badgeSize: 'small',
              size: 'medium',
            }}
            title={fullName}
            subtitle={item.mobile}
          />
        );
      },
      [handleContactSelect],
    );

    const chipsList = useMemo<IChoiceChipProps<string>[]>(
      () => [
        {label: {key: 'Contacts.Tab4'}, payload: 'frequent'},
        {label: {key: 'Contacts.Tab3'}, payload: 'all'},
      ],
      [],
    );

    return (
      <SheetWithSectionList<ContactItem>
        ref={ref}
        onClose={onClose}
        headerProps={{
          headerLabel: {key: 'neoC&P.ContactList.Title1'},
          subTitleLabel: {key: 'neoC&P.ContactList.Des1'},
        }}
        searchProps={{
          placeholderKey: 'neoC&P.ContactList.Placeholder1',
        }}
        filterProps={{
          chipsList,
          initialIndex: 0,
        }}
        fetchData={fetchData}
        groupingFunction={groupingFunction}
        renderItem={renderItem}
        emptyViewProps={{
          iconName: 'People#revamp',
               titleKey: { key: 'neopGifts.Contacts.Title' },
        }}
        skeletonNumber={5}
      />
    );
  },
);

ContactListSheet.displayName = 'ContactListSheet';

export default React.memo(ContactListSheet);
export type {IContactListSheetProps, IContactListSheetRef};

