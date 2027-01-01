// @flow

import getTestId from 'urpay/utils/getTestId';
import React, { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Modal, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SquircleView } from 'react-native-figma-squircle';

import _ from 'lodash';
import i18n from '../../../i18next/i18n';
import { Avatar } from '../../Avatar';
import { SearchInputV2 } from '../../SearchInputV2';
import TextV2 from '../../TextV2';
import { SelectInput_PageItem } from './item';
import styles from './searchableList.style';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import languageUtil from 'src/util/languageUtil';
import { EmptyView } from 'src/components/emptyView';

type Props = {
  title: string,
  searchable: boolean,
  visible: boolean,
  description?: string,
  placeholder: string,
  isCountryList: boolean,
  onClose(): void,
  onSelect(listValue: string): void,
  list: { label: string, value: string }[],
  modalHeight?: number,
};
export const SelectInput_Searchable = ({
  placeholder = i18n.t('general.messages.1'),
  header = i18n.t('general.selectCountry'),
  ...props
}: Props) => {
  const [searchTerm, setSearchTerm] = useState('');

  const { AppStylesV2 } = useTheme();
  const style = useStyle(styles);
  const { t } = useTranslation();

  const [isVisible, setModal] = React.useState(false);
  const searchRef = React.useState();
  const [filteredList, setFilteredList] = React.useState(props.list);
  const [withClear, setWithClear] = React.useState(false);

  React.useEffect(() => {
    return () => {
      setFilteredList(props.list);
    };
  }, []);

  React.useEffect(() => {
    if (props.visible === true) {
      setModal(true);
      setFilteredList(props.list);
      setWithClear(false);
    }
  }, [props.visible]);

  React.useEffect(() => {
    setFilteredList(props.list);
  }, [props.list]);

  const clearDecider = (str) => {
    if (str !== '' && !withClear) {
      setWithClear(true);
    }
    if (str === '' && withClear) {
      setWithClear(false);
    }
  };

  const onSearch = (value: string) => {
    setSearchTerm(value);
    clearDecider(value);
    if (!value || !props?.list?.length) {
      setFilteredList(props?.list);
      return;
    }

    if (props.isCountryList) {
      setFilteredList(languageUtil.SearchCountries(value, props.list));
    } else {
      setFilteredList(
        languageUtil.SearchItems(
          props.list,
          value,
          props.list?.[0]?.nameEn && props.list?.[0]?.nameAr
            ? { en: 'nameEn', ar: 'nameAr' }
            : { en: 'label' }
        )
      );
    }
  };

  const clear = () => {
    searchRef.current.clear();
    onSearch('');
  };
  const close = () => {
    props?.onClose?.();
    setModal(false);
  };

  const onSelectItem = (item) => {
    props.onSelect(item);
    setModal(false);
  };
  const renderItem = ({ item, index }) => {
    return (
      <SelectInput_PageItem
        {...getTestId(
          'SelectInput_PageItem.0f42a472-6181-4272-924b-052529698e3b'
        )}
        index={index}
        isSelected={props.isSelected}
        onSelect={onSelectItem}
        item={item}
        withIcon={props.withIcon}
        iconWithBorder={props.iconWithBorder}
        isCountryList={props.isCountryList}
        withRadio={props.withRadio}
        iconType={props.iconType}
      />
    );
  };

  const listEmptyComponent = useCallback(() => {
    if (searchTerm) {
      return (
        <EmptyView
          title={t('SadadN.Search.Title')}
          description={t('ESim.SingleH.Des')}
          icon={{
            name: 'Search',
            iconSize: 60,
            withBackground: true,
          }}
        />
      );
    }
  }, [searchTerm, t]);

  return (
    <Modal
      {...getTestId('Modal.5bc193af-ce49-4c05-b5e5-2db317c0358b')}
      visible={isVisible}
      animationType={'slide'}
      transparent={true}
    >
      <SafeAreaView
        {...getTestId('SafeAreaView.586b9571-facc-4e83-a44e-149d5adfba33')}
        style={{
          minHeight: AppStylesV2.header_height,
          backgroundColor: AppStylesV2.background_dark_20,
          flex: 1,
        }}
      />
      <View
        {...getTestId('View.c08f03d9-a793-4987-bf58-65a4bca5de33')}
        style={{
          width: '100%',
          backgroundColor: AppStylesV2.background_dark_20,
          height: props.modalHeight,
          bottom: 0,
        }}
      >
        <SquircleView
          {...getTestId('SquircleView.200976ac-7693-4dde-b4c2-23db143a99f4')}
          squircleParams={{
            cornerSmoothing: 1,
            topLeftCornerRadius: AppStylesV2.border_radius,
            topRightCornerRadius: AppStylesV2.border_radius,
            fillColor: AppStylesV2.background_default,
          }}
          style={{ paddingTop: 40, padding: 16, width: '100%', height: '100%' }}
        >
          <View
            {...getTestId('View.8672a667-70a8-4b43-9a9c-a3295ae08961')}
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <View
              {...getTestId('View.6f26486d-1c4e-41a4-8e31-ad66b9efed7c')}
              style={{ width: 34, height: 34 }}
            />
            <TextV2
              {...getTestId('TextV2.317a8d58-5d55-435f-b995-af1e49641fb3')}
              size={'16'}
              color={AppStylesV2.content_heading}
              align={'center'}
            >
              {header}
            </TextV2>
            <Avatar
              color={AppStylesV2.header_icon_fill}
              bgColor={AppStylesV2.header_icon_background}
              size={34}
              name={'CrossV4'}
              withSecure={false}
              type={'icon'}
              onPress={close}
              style={{ alignSelf: 'flex-start' }}
            />
          </View>
          {props.searchable ? (
            <View
              {...getTestId('View.05f45b9f-f5da-45b3-ba24-ed97e5cd5d55')}
              style={[style.searchContainer]}
            >
              <SearchInputV2
                {...getTestId(
                  'SearchInputV2.58c93fa3-8765-4081-8cce-0cf72a3250e9'
                )}
                onChange={onSearch}
                placeholder={props.searchPlaceholder}
              />
            </View>
          ) : null}
          <View
            {...getTestId('View.97f9d7c2-3361-487c-8b24-aad08c6a0f4b')}
            style={{ marginTop: 16, flex: 1, paddingBottom: 50 }}
          >
            <FlatList
              {...getTestId('FlatList.36890822-fb3a-41f3-9362-371bf76db6eb')}
              scrollEnabled={true}
              data={filteredList}
              renderItem={renderItem}
              keyExtractor={(item, index) => `${item.value}-${index}`}
              contentContainerStyle={{ paddingBottom: 36 }}
              keyboardShouldPersistTaps={'handled'}
              keyboardDismissMode={'on-drag'}
              ListEmptyComponent={listEmptyComponent}
            />
          </View>
        </SquircleView>
      </View>
    </Modal>
  );
};
