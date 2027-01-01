// @flow

import getTestId from 'urpay/utils/getTestId';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {debounce} from 'lodash';
import React, {useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {ScrollView, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {PrivateRoutes} from 'urpay/routes/RoutesList';
import {AppHeader} from '../../components/AppHeaderV2';
import {ListItem} from '../../components/MenuListItem';
import PageContainer from '../../components/PageContainer';
import {SearchInputV2} from '../../components/SearchInputV2';
import TextV2 from '../../components/TextV2';
import {EmptyView} from '../../components/emptyView';
import useServicesList from '../../hooks/useServiceList';
import {soundex, soundexArabic} from '../../util/soundex';
import {
  getRecentServices,
  redirectUserToNafath,
  storeRecentServiceData,
} from './funcations';
import NationalAddressModal from 'src/container/transfer/international/nationalAddress/NationalAddressModal';
import {useTheme} from 'src/Theme/useTheme';
import {CheckValidation} from 'src/components/CheckValidation';
import TopupModel from '../addMoney/components/topupModel';

function SearchByService(props) {
  const {AppStylesV2} = useTheme();
  const navigate = useNavigation();
  const userWallets = useSelector(getUserWallets);
  const {i18n, t} = useTranslation();
  const dispatch = useDispatch();
  const nationalAddressAlertModalRef = useRef();
  const topupModelRef = useRef();

  const {servicesListV2} = useServicesList({
    isSearch: true,
  });
  const [searchTerm, setSearchTerm] = React.useState('');
  const [filteredData, setFilteredData] = React.useState([]);
  const [reactServices, setReactServices] = React.useState([]);

  useFocusEffect(
    React.useCallback(() => {
      dispatch(SetIsTabsShowing(false));
      getRecentServices(setReactServices, servicesListV2).then();

      return () => {
        // Optional: Any cleanup code goes here, runs when component loses focus
      };
    }, [dispatch, getRecentServices]) // Dependencies for the effect
  );
  React.useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  const handleSearch = React.useCallback(
    (text) => {
      setSearchTerm(text);
      if (!text) {
        setFilteredData([]);
        return;
      }
      if (text.length < 2) {
        return;
      }
      const currentLanguage = i18n.language;

      let filtered = [];

      if (currentLanguage === 'en') {
        const soundexCode = soundex(text.toLowerCase());
        filtered = servicesListV2.filter((item) => {
          if (item.enabled === true) {
            const itemSoundexEn = soundex(item.label);
            return (
              item.label
                .toLowerCase()
                .trim()
                .includes(text.toLowerCase().trim()) ||
              itemSoundexEn === soundexCode
            );
          }
        });
      } else {
        // Search logic for Arabic
        const simplifiedSearchTerm = soundexArabic(text);
        filtered = servicesListV2.filter((item) => {
          if (item.enabled === true) {
            const simplifiedNameAr = soundexArabic(item.label);
            return (
              simplifiedNameAr.includes(simplifiedSearchTerm) ||
              item.label.includes(text)
            );
          }
        });
      }

      setFilteredData(filtered);
    },
    [filteredData]
  );

  const debouncedSearch = React.useMemo(() => {
    return debounce(handleSearch, 300);
  }, [handleSearch]);
  //
  const storeData = React.useCallback(async (newItem) => {
    await storeRecentServiceData(newItem);
  }, []);
  const onSelectServiceHandler = async (item) => {
    await storeData(item);
    if (redirectUserToNafath({userTier: userWallets[0]?.tier}))
      return navigate.navigate(PrivateRoutes.DASHBOARD.MultiStepVerifications);
    item.action();
  };

  return (
    <>
      <PageContainer
        {...getTestId('PageContainer.009cbbc3-8fea-4756-b6ab-2cf0d32f2a66')}
        withBottomPadding={false}
        style={{flex: 1, backgroundColor: AppStylesV2.background_default}}>
        <AppHeader
          headerText={t('Search.Header')}
          bgColor={AppStylesV2.background_default}
          rightIcon={[
            {
              icon: 'Cancel',
              action: () => navigate.goBack(),
              type: 'icon',
            },
          ]}
        />
        <View
          {...getTestId('View.64b5c568-8205-4576-b2a2-2b5554ea5f3d')}
          style={{
            flex: 0.15,
            justifyContent: 'center',
          }}>
          <SearchInputV2
            {...getTestId('SearchInputV2.bf9f1151-2409-4446-99fb-dcbd67bc2e86')}
            onChange={(value) => debouncedSearch(value)}
            placeholder={t('Search.Placeholder')}
          />
        </View>

        <View
          {...getTestId('View.3d47caa0-6381-408f-bf8c-1efe2e19f23c')}
          style={{flex: 1}}>
          {filteredData?.length === 0 &&
            (reactServices?.length > 0 && searchTerm.length === 0 ? (
              <>
                <TextV2
                  {...getTestId('TextV2.f1c7484e-42e6-4b78-8eac-2a74584175a8')}
                  style={{}}>
                  {t('Adult.Search.Hint')}
                </TextV2>

                <ScrollView showsVerticalScrollIndicator={false}>
                  {reactServices?.map((item, index) => (
                    <CheckValidation
                      key={`CheckValidation-${index}`}
                      {...getTestId(
                        'CheckValidation.4b255e42-3299-48df-bac9-fe20d01c3444'
                      )}>
                      <ListItem
                        index={index}
                        {...getTestId(
                          'ListItem.7569e57b-2a35-45eb-8cc2-b1a31cb66318'
                        )}
                        type={'arrow'}
                        text={item?.label}
                        icon={{
                          type: 'icon',
                          name: item?.iconName,
                          bgColor: item?.iconBG,
                          color: item?.iconFill,
                        }}
                        onPress={() => item?.action()}
                      />
                    </CheckValidation>
                  ))}
                  <View
                    style={{
                      paddingBottom: '50%',
                    }}></View>
                </ScrollView>
              </>
            ) : (
              <EmptyView
                {...getTestId('EmptyView.1a5c321d-4c8a-4350-a44c-d890bca711d7')}
                title={
                  searchTerm.length
                    ? t('Adult.NoResult.Title')
                    : t('Adult.Search.Title')
                }
                description={
                  searchTerm.length
                    ? t('ِAdult.NoResult.Description')
                    : t('Adult.Search.Description')
                }
                icon={{
                  name: 'Search',
                  withBackground: true,
                  iconSize: 70,
                }}
              />
            ))}
          <ScrollView
            {...getTestId('ScrollView.4d67ac34-ef88-47b3-bd5e-c9bbbda262af')}
            bounces={false}
            showsVerticalScrollIndicator={false}>
            {filteredData?.slice(0, 3)?.map((item, index) => (
              <ListItem
                index={index}
                key={index}
                {...getTestId('ListItem.264ccf73-4468-4dd9-91d1-2882871a3583')}
                type={'arrow'}
                text={item?.label}
                icon={{
                  type: 'icon',
                  name: item.iconName,
                  bgColor: item.iconBG,
                  color: item.iconFill,
                }}
                onPress={() => onSelectServiceHandler(item)}
              />
            ))}
          </ScrollView>
        </View>
      </PageContainer>
      <NationalAddressModal ref={nationalAddressAlertModalRef} />
      <TopupModel ref={topupModelRef} />
    </>
  );
}

export default SearchByService;
