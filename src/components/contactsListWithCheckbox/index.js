// @flow
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {TouchableOpacity, View} from 'react-native';
import UseContactsWithFrequentLogicHock from '../ContactsWithFrequentLogic';
import {ListView} from '../ListView';
import {CheckBoxV2} from '../CheckboxV2';
import {CircleIconView} from '../CircleIconView';
import {Util} from 'src/util';
import TextV2 from '../TextV2';
import {useSelector} from 'react-redux';
import {getUserMobile} from 'src/redux/redux.selectors';
import getTestId from 'src/util/getTestId';
import {useTranslation} from 'react-i18next';
import {splitContactsIntoSections} from 'urpay/utils/FUNC/contactUtils';
import ContactListEmptyComponent from '../contactsList/components/ContactListEmptyComponent';

import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
import type {ContactType} from 'src/redux/types';
import {useTheme} from 'src/Theme/useTheme';

type SingleContactProps = {
  hideCheck?: boolean,
  updateItem?: (item: ContactType) => void,
  isSelected?: boolean,
  item: ContactType & {avatarName?: string},
  singleSelect?: boolean,
  selectedNumbers?: string[],
  roundedCheck?: boolean,
  isBase64Image?: boolean,
  itemDisable?: boolean,
  disableOwnNumber?: boolean,
  index?: number,
  nameContainerStyle?: ViewStyle,
  hideLine?: boolean,
  checkBoxColor?: string,
};

type Props = {
  updateItem: (item: ContactType) => void,
  isSelected: (item: ContactType) => boolean,
  onlyUrpayContacts: boolean,
  search?: string,
  singleSelect?: boolean,
  selectedNumbers?: string[],
  roundedCheck?: boolean,
  data?: ContactType[],
  nameContainerStyle?: ViewStyle,
  removeContacts?: string[],
  disableOwnNumber?: boolean,
  isNoLineSeperater?: boolean,
};
function ContactsListWithCheckBox(props: Props) {
  const [contactsList, searchList, setSearch, setCustomHeader] =
    UseContactsWithFrequentLogicHock({
      withoutHeader: true,
      onlyUrpay: props?.onlyUrpayContacts || false,
      data: props.data,
      removeContacts: props.removeContacts,
    });

  const {t} = useTranslation();
  const listRef = useRef(null);
  const userMobile = useSelector(getUserMobile);

  React.useEffect(() => {
    if (props.search) {
      setSearch(props.search);
    } else {
      setSearch('');
    }
  }, [props.search]);
  const onLoading = () => {
    return Promise.resolve(true);
  };

  const NewComponent = ({item, index}: {item: ContactType, index: number}) => {
    return (
      <SingleContact
        {...getTestId(
          'SingleContact.c17aa7b3-ab1a-4d46-a538-f7a21d9382a7.' + index
        )}
        index={index}
        disableOwnNumber={props.disableOwnNumber}
        item={item}
        updateItem={() => props.updateItem(item)}
        isSelected={props.isSelected(item)}
        selectedNumbers={props.selectedNumbers}
        singleSelect={props.singleSelect}
        roundedCheck={props.roundedCheck}
        checkBoxColor={props?.checkBoxColor}
      />
    );
  };

  const sections = React.useMemo(() => {
    try {
      if (!searchList) {
        // search the array for "contacts" sections and
        // Split the contacts into sections (Urpay, Non-Urpay)
        // then spread the sections back into the main array
        let isDataInSections = true;
        let contactsSection =
          contactsList?.find(
            (section) => section.title?.toLowerCase() === 'contacts'
          )?.data ?? [];

        // sometime the data structure is different
        if (!contactsSection.length) {
          contactsSection = contactsList?.[0]?.data ?? [];
          isDataInSections = false;
        }

        // Split the contacts into sections (Urpay, Non-Urpay)
        const processedContacts = splitContactsIntoSections(
          contactsSection,
          'isURPay',
          t
        );

        const finalContacts = isDataInSections
          ? [
              ...contactsList.filter(
                (section) =>
                  section.data.length > 0 &&
                  section.title?.toLowerCase() !== 'contacts'
              ),
              ...processedContacts,
            ]
          : [...processedContacts];

        return finalContacts;
      }

      // If searchList has data, use it directly
      return searchList.filter((section) => section.data.length > 0);
    } catch (error) {
      console.log(error);
    }
  }, [searchList, contactsList, userMobile]);

  return (
    <>
      <ListView
        ref={listRef}
        data={sections}
        onLoadMore={onLoading}
        onRefresh={onLoading}
        isScrollEnabled={true}
        renderComponent={NewComponent}
        listStyle={{height: '100%'}}
        listContainerStyle={{
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
        }}
        isNoLineSeperater={props.isNoLineSeperater}
        isSectionList={true}
        keyExtractor={(item, index) => {
          return item.mobile;
        }}
        ListEmptyComponent={<ContactListEmptyComponent search={props.search} />}
      />
    </>
  );
}

export const SingleContact: React$AbstractComponent<SingleContactProps, void> =
  React.memo(({onlyUrpayContacts = false, ...props}) => {
    const {AppStylesV2} = useTheme();
    const {item, singleSelect, isBase64Image} = props;
    const [active, setActive] = useState(props.isSelected || false);

    const {t} = useTranslation();

    const userMobile = useSelector(getUserMobile);

    const readProfileImg = (img: string | null) => {
      if (img) {
        return Util.Functions.GetProfileImageURI(
          img,
          'small',
          isBase64Image === false ? false : true
        );
      } else {
        return null;
      }
    };

    useEffect(() => {
      if (props.selectedNumbers) {
        setActive(props.selectedNumbers.includes(item.mobile));
      }
    }, [item.mobile, props.selectedNumbers]);

    const selectItem = () => {
      if (props.singleSelect) {
        setActive(false);
      }
      props.updateItem?.(item);
    };

    const isMyNumber = useMemo(
      () => item.mobile === userMobile,
      [userMobile, item.mobile]
    );

    const icon = useMemo(
      () =>
        item.img
          ? {name: readProfileImg(item.img)}
          : {color: AppStylesV2.content_inverted},
      [item.img]
    );

    return (
      <>
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.c17aa7b3-ab1a-4d46-a538-f7a21d9382a7.' +
              (props.index || 0)
          )}
          style={{
            flexDirection: 'row',
            marginVertical: 5,
            height: 65,
            alignItems: 'center',
            opacity:
              props?.itemDisable || (props?.disableOwnNumber && isMyNumber)
                ? 0.5
                : 1,
          }}
          disabled={
            props?.itemDisable || (props?.disableOwnNumber && isMyNumber)
          }
          activeOpacity={1}
          onPress={props.hideCheck ? undefined : selectItem}>
          {props.hideCheck ? null : (
            <View
              {...getTestId(
                'View.c17aa7b3-ab1a-4d46-a538-f7a21d9382a7.' +
                  (props.index || 0)
              )}
              style={{width: '8%'}}>
              <CheckBoxV2
                index={props.index}
                color={props?.checkBoxColor || AppStylesV2.new_text_color_1}
                isActive={active}
                size={20}
                onClick={selectItem}
                rounded={props.roundedCheck}
                isDisabled={
                  props?.itemDisable || (props?.disableOwnNumber && isMyNumber)
                }
              />
            </View>
          )}
          <View
            {...getTestId(
              'View.c17aa7b3-4d46-a538-f7a21d9382a7-ab1a.' + (props.index || 0)
            )}
            style={{width: '15%'}}>
            <CircleIconView
              index={props.index}
              type={item.img ? 'img' : 'text'}
              icon={icon}
              size={45}
              ratio={1}
              bg={Util.Functions.GetNameBgColor(item.fullName)}
              label={item?.avatarName ? item?.avatarName : item.fullName}
              withUrPayLogo={item.isURPay}
              icon2={{
                borderWidth: item.isURPay === true ? 2 : 0,
                borderColor: AppStylesV2.background_default,
              }}
            />
          </View>
          <View
            {...getTestId(
              'View.c17aa7b3-4d46-f7a21d9382a7-ab1a-a538.' + (props.index || 0)
            )}
            style={[
              {
                alignItems: 'flex-start',
                width: '75%',
                borderBottomWidth: props.hideLine ? 0 : 0.2,
                borderColor: 'lightgray',
                height: '100%',
                justifyContent: 'center',
              },
              props.nameContainerStyle,
            ]}>
            <TextV2
              {...getTestId(
                'TextV2.c17aa7b3-4d46-f7a21d9382a7-ab1a-a538.' +
                  (props.index || 0)
              )}
              numberOfLines={1}
              size={16}>
              {props?.disableOwnNumber && isMyNumber
                ? `${item.fullName} (${t('QattaSplit.Me')})`
                : item.fullName}
            </TextV2>
            {item.mobile ? (
              <TextV2
                {...getTestId(
                  'TextV2.c17aa7b3-f7a21d9382a7-ab1a-a538-4d46.' +
                    (props.index || 0)
                )}
                size={12}
                style={{marginTop: 2}}
                color="gray">
                {item.mobile}
              </TextV2>
            ) : null}
          </View>
        </TouchableOpacity>
      </>
    );
  });
export default ContactsListWithCheckBox;
