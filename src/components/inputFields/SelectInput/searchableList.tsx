import React from 'react';
import {
  FlatList,
  Image,
  Modal,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import _ from 'lodash';
import {useSelector} from 'react-redux';
import CountriesISO from 'country-iso-3-to-2';
import {SafeAreaView} from 'react-native-safe-area-context';
import styles from './searchableList.style';
import Icon from '../../Icons';
import Text from '../../Text';
import ModalHeader from '../../modalHeader';
import i18n from '../../../i18next/i18n';

import API from 'urpay/api';
import {getStrapiToken} from 'urpay/redux/redux.selectors';
import getTestId from 'urpay/utils/getTestId';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import Flag from 'src/components/Flag';

type Props = {
  title: string;
  visible: boolean;
  description: string;
  placeholder: string;
  isSadadMOI: boolean;
  isCountryList: boolean;
  isSadadBills: boolean;
  isSadadServiceType: boolean;
  onClose(): void;
  onSelect(listValue: string): void;
  list: {label: string; value: string}[];
  isLoading?: boolean;
};
export const SelectInput_Searchable = ({placeholder = i18n.t('general.messages.1'), header = i18n.t('general.selectCountry'), ...props}: Props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();
  const modalRef = React.useRef();
  const searchRef = React.useState();
  const [filteredList, setFilteredList] = React.useState(props.list);
  const [withClear, setWithClear] = React.useState(false);
  const strapiToken = useSelector(getStrapiToken);

  React.useEffect(() => {
    return () => {
      setFilteredList(props.list);
    };
  }, []);

  React.useEffect(() => {
    if (props.visible === true) {
      // modalRef.current.open('top');
      setFilteredList(props.list);
      setWithClear(false);
    } else {
      // modalRef.current.close();
      if (searchRef?.current) {
        searchRef.current.clear();
      }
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

  const onSearch = (value) => {
    clearDecider(value);
    if (!value || !props?.list?.length) {
      setFilteredList(props.list);
      return;
    }

    const result = _.filter(props.list, (listItem) => {
      return (
        listItem.label !== undefined &&
        listItem.label.toLowerCase().includes(value.toLowerCase().trim())
      );
    });

    setFilteredList(result);
  };

  const clear = () => {
    searchRef.current.clear();
    onSearch('');
  };
  const close = () => {
    // modalRef.current.close();
  };

  const ItemCell = React.memo(({item, index}) => {
    const backGroundColor = (valueId) => {
      switch (valueId) {
        //"Alient Control"
        case '090':
          return '#C33A6E';
        //"CIVIL Registration"
        case '096':
          return '#0D7375';
        //"Driving License"
        case '091':
          return '#19689E';
        case '094':
        case 'Education':
        case 'Airlines':
          //"Motor Vehicles"
          return '#37AFA9';
        case '092':
        case 'Utilities':
          //"Saudi Passports"
          return '#8433A0';
        case '095':
          //"Labor Importation"
          return '#3344A0';
        case '093':
        case 'Municipalities':
          //"Traffic Violations"
          return '#E8A631';
        case '126':
        case 'Banking and Finance':
          //"National Platform for Violations"
          return '#21A786';
        case '127':
        case 'Other':
          //"Deportation Control"
          return '#195174';
        case '158':
        case 'Government services':
          //"Civil Defence"
          return '#A11E22';
        case 'Telecom and Internet':
          return '#DF6747';
        default:
          return '#A11E22';
      }
    };

    const iconName = (value) => {
      switch (value) {
        //"Alient Control"

        case 'Education':
          return 'EducationSadad';
        case 'Other':
          return 'OtherSadad';
        default:
          return value;
      }
    };

    return (
      <TouchableOpacity
        {...getTestId(`search-item-${index}`)}
        style={style.itemContainer}
        onPress={props.onSelect.bind(this, item.value)}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            margin: 10,
          }}>
          {props.isCountryList ? (
            <Flag
              size={24}
              countryIsoCode={item.value}
              type={'flat'}
              style={{marginRight: 5}}
            />
          ) : null}
          {props.isSadadMOI ? (
            <View
              style={{
                backgroundColor: backGroundColor(item.value),
                padding: 6,
                justifyContent: 'center',
                alignContent: 'center',
                borderRadius: 100,
                marginHorizontal: 10,
                marginVertical: -8,
              }}>
              <Icon
                name={`SADAD_MOI_${item.value}`}
                width={24}
                height={24}
                fill="transparent"
              />
            </View>
          ) : null}
          {props.isSadadBills ? (
            <Image
              source={{
                uri: `${API.CONSTANTS.API_URLS.STRAPI_API}/uploads/${item.value}.png`,
                headers: {
                  strapi_token: JSON.stringify(strapiToken),
                },
              }}
              style={{
                width: 10,
                height: 10,
                padding: 20,
                borderRadius: 50,
                marginRight: 10,
                alignSelf: 'center',
                borderColor: AppStylesV2.border_default,
                borderWidth: 1,
              }}
              resizeMode={'cover'}
            />
          ) : null}
          {props.isSadadServiceType ? (
            <View
              style={{
                backgroundColor: backGroundColor(item.value),
                padding: 10,
                justifyContent: 'center',
                alignContent: 'center',
                borderRadius: 100,
                marginHorizontal: 10,
                marginVertical: -8,
              }}>
              <Icon name={iconName(item.value)} width={20} height={20} />
            </View>
          ) : null}
          <Text size={4} weight={'light'} color={AppStylesV2.content_heading}>
            {item.label}
          </Text>
        </View>
      </TouchableOpacity>
    );
  });

  const renderItem = React.useCallback(
    ({item, index}) => <ItemCell index={index} item={item} />,
    []
  );

  return (
    <Modal visible={props.visible} animated={true} animationType={'slide'}>
      <SafeAreaView />
      <ModalHeader
        onClose={props.onClose}
        forceCloseIcon={true}
        title={header}
        subTitle={props?.subTitle}
      />

      <View style={[style.searchContainer]}>
        <Icon
          name={'Search'}
          width={25}
          height={25}
          fill={AppStylesV2.content_paragraph}
        />
        <TextInput
          {...getTestId('text-search')}
          ref={searchRef}
          onChangeText={onSearch}
          style={[
            style.searchInput,
            props.isCountryList
              ? {
                  textAlign: 'left',
                  paddingRight: withClear ? 16 : 0,
                }
              : {},
          ]}
          placeholder={placeholder}
          placeholderTextColor={AppStylesV2.content_paragraph}
        />
        {withClear && (
          <TouchableOpacity
            {...getTestId('clear-icon')}
            hitSlop={{top: 5, bottom: 5, left: 5, right: 5}}
            onPress={clear}
            style={style.searchCancelIcon}>
            <Icon
              name={'Cancel'}
              width={12}
              height={12}
              fill={AppStylesV2.content_paragraph}
              style={{}}
            />
          </TouchableOpacity>
        )}
      </View>
      {props?.listTitle && (
        <View style={{marginTop: 40, marginBottom: 18, paddingHorizontal: 28}}>
          <Text size={4} color={AppStylesV2.content_paragraph}>
            {props?.listTitle}
          </Text>
        </View>
      )}
      <FlatList
        // scrollEnabled={false}
        data={filteredList}
        contentContainerStyle={{paddingBottom: 100}}
        renderItem={renderItem}
        keyExtractor={(item) => item.value}
        keyboardShouldPersistTaps={'handled'}
        initialNumToRender={20}
        maxToRenderPerBatch={20}
      />
    </Modal>
  );
};
