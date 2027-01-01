import React, {useMemo} from 'react';
import ScreenWithSectionList from 'src/v2/components/templates/screens/screenWithSectionList';
import {Section} from 'src/v2/components/organisms/screenSectionList';
import CellView from 'src/v2/components/molecules/cellView';
import Text from 'src/v2/components/atoms/text';
import {IChoiceChipProps} from 'src/v2/components/organisms/choiceBar';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import useController from './controller';
import type {ContactType} from '../../apis/types';
import NonUrpayBottomSheet from '../../components/nonUrpayBottomSheet';

export type ContactChipType = 'URPAY' | 'NON_URPAY';

const ContactSelectionScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {
    fetchData,
    groupingFunction,
    handleChipPress,
    selectedChip,
    urpayContactsCount,
    nonUrpayContactsCount,
    handleContactSelect,
    version,
    // Non-Urpay bottom sheet
    isNonUrpayBottomSheetVisible,
    handleInvitePress,
    handleCancelBottomSheet,
    selectedNonUrpayContact,
    // Empty view props
    emptyViewProps,
  } = useController();

  const renderSectionHeader = (section: Section<ContactType>) => {
    return (
      <Text
        label={section.title ? {key: section.title} : ''}
        color={viewStyle.sectionHeaderColor}
        style={viewStyle.sectionHeader}
      />
    );
  };

  const renderUrpayContact = (
    item: ContactType,
    index: number,
    section: Section<ContactType>
  ) => {
    const contactName = item?.fullName || item?.mobile || '';

    return (
      <CellView
        id={item.mobile}
        title={contactName}
        subtitle={item.mobile}
        avatar={{
          badgeIconName: 'UrpayBadge',
          badgeSize: 'large',
          text: contactName,
          imageName: item.img,
        }}
        onPress={() => handleContactSelect(item)}
      />
    );
  };

  const renderNonUrpayContact = (
    item: ContactType,
    index: number,
    section: Section<ContactType>
  ) => {
    const contactName = item?.fullName || item?.mobile || '';

    return (
      <CellView
        id={item.mobile}
        title={contactName}
        subtitle={item.mobile}
        avatar={{text: contactName, size: 'small'}}
        onPress={() => handleContactSelect(item)}
      />
    );
  };

  const chipsList: IChoiceChipProps<any>[] = useMemo(
    () => [
      {
        label: {
          key: 'Urpay.Tab',
          interpolationMap: {value: urpayContactsCount},
        },
        payload: 'URPAY',
      },
      {
        label: {
          key: 'NonUrpay.Tab',
          interpolationMap: {value: nonUrpayContactsCount},
        },
        payload: 'NON_URPAY',
      },
    ],
    [urpayContactsCount, nonUrpayContactsCount]
  );

  return (
    <ScreenWithSectionList<ContactType>
      headerProps={{
        headerLabel: {key: 'neopGifts.Send.Title'},
        closeIndicator: 'POP',
      }}
      filterProps={{
        chipsList,
        initialIndex: selectedChip === 'URPAY' ? 0 : 1,
        onPress: handleChipPress,
      }}
      searchProps={{
        placeholderKey: 'neopGifts.Send.Placeholder',
      }}
      fetchData={fetchData}
      groupingFunction={groupingFunction}
      renderItem={
        selectedChip === 'URPAY' ? renderUrpayContact : renderNonUrpayContact
      }
      renderSectionHeader={renderSectionHeader}
      emptyViewProps={emptyViewProps}
      errorViewProps={{}}
      version={version}>
      <NonUrpayBottomSheet
        visible={isNonUrpayBottomSheetVisible}
        contactName={selectedNonUrpayContact?.fullName}
        onInvite={handleInvitePress}
        onCancel={handleCancelBottomSheet}
      />
    </ScreenWithSectionList>
  );
};

export default React.memo(ContactSelectionScreen);
