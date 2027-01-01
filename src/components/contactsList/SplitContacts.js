import getTestId from 'urpay/utils/getTestId';
import React, {useMemo, useCallback} from 'react';
import {View, SectionList, StyleSheet} from 'react-native';
import Text from '../TextV2';
import {ActivityIndicator} from '../ActivityIndicator';
import {ContactItem} from './components/contactItem';
import {Util} from 'urpay/utils';
import {useTranslation} from 'react-i18next';
import type {ContactsListType} from 'urpay/redux/types';
import {FilterDataWithSearchKey} from './Util';
import { splitContactsIntoSections } from 'urpay/utils/FUNC/contactUtils';
import ContactListEmptyComponent from './components/ContactListEmptyComponent';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  data: ContactsListType,
  loading: boolean,
  listHeader?: React.Node,
  itemContainerStyle?: {},
  search?: string
};
export const SplitContacts = (props: Props) => {
  const styles = useStyle(style)
  const {AppStylesV2} = useTheme()

  const {search = '', data = [], loading} = props || {};
  const {t} = useTranslation();

  const results = useMemo(
    () => FilterDataWithSearchKey(
      data,
      ['fullName', 'mobile'],
      search.toLowerCase(),
    )?.map((item, index) => {
      return {
          value: item.fullName,
          key: index,
          name: {
            ar: item?.fullName,
            en: item?.fullName,
          },
          mobile: item?.mobile,
          profilePicture: item?.img,
          isUrpay: item?.isURPay,
        };
    }),

    [data, search],
  );


  const sections = useMemo(
    () => splitContactsIntoSections(results, 'isUrpay', t),
    [results, t]
  );

  const onPress = useCallback(async (value) => {
    if (typeof props.onPress === 'function') {
      props.onPress(value);
    }
  }, []);

  const renderSectionHeader = useCallback(
    ({ section: { title } }) => (
      <View
        {...getTestId('View.9d8ce4af-7f67-4ea4-a844-7f4c2c4c1520')}
        style={styles.sectionHeader}>
        <Text
          {...getTestId('Text.e93221d6-0917-45dc-ab48-fec9b3a40ec0')}
          size="14"
          weight="regular"
          color={AppStylesV2.content_paragraph}>
          {title}
        </Text>
      </View>
    ),
    [] 
  );

  const renderSectionFooter = useCallback(
    ({ section }) => {
      if (!sections?.length) {
        return null;
      }
      const isLastSection = section.title === sections[sections.length - 1].title;
      if (isLastSection) {
        return null;
      }
      return <View style={styles.sectionSeparator} />;
    },
    [sections] 
  );

  const renderContactItem = useCallback(
    ({ item, index }) => (
      <ContactItem
        {...getTestId('ContactItem.f0209122-5cc7-48ef-986d-8c423cd7c089')}
        index={index}
        item={item}
        onPress={onPress}
        key={index}
        containerStyle={props.itemContainerStyle}
        rightPadding={24}
      />
    ),
    [onPress, props.itemContainerStyle]
  );

  const getContactItemLayout = useCallback(
    (data, index) => {
      const itemHeight = Util.Functions.IsIOS() ? 65 : 68.9;
      return {
        length: itemHeight,
        offset: itemHeight * index,
        index,
      };
    },
    [] 
  );

  const keyExtractor = useCallback(
    (item, index) => item.id || index.toString(),
    []
  );

  return (
    <View
      {...getTestId('View.33a32b5d-d6b3-4a2a-bc80-a23ee9963c56')}
      style={[props.containerStyle]}>
      {loading ? (
        <ActivityIndicator
          {...getTestId(
            'ActivityIndicator.ba27e2c2-f6b4-46df-aac3-f0ee2c3aca3d',
          )}
        />
      ) : results?.length > 0 ? (
        <SectionList
          {...getTestId('SectionList.c3c33bd4-194f-437c-bd1d-bbc75d4d3fe7')}
          keyboardDismissMode={'on-drag'}
          sections={sections}
          keyExtractor={keyExtractor}
          renderItem={renderContactItem}
          getItemLayout={getContactItemLayout}
          renderSectionHeader={renderSectionHeader}
          renderSectionFooter={renderSectionFooter}
          initialNumToRender={100}
          maxToRenderPerBatch={500}
          updateCellsBatchingPeriod={10}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <ContactListEmptyComponent search={props.search}/>

      )}
    </View>
  );
};

const style =  AppStylesV2 => StyleSheet.create({
  sectionHeader: {
    paddingLeft: 4,
    justifyContent: 'center',
    paddingTop: 8,
    paddingBottom: 8,
    backgroundColor: AppStylesV2.background_default,
  },
  sectionSeparator: {
    height: 1,
    width: '100%',
    backgroundColor: AppStylesV2.background_dark,
  },
});
