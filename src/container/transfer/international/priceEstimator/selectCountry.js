import getTestId from 'urpay/utils/getTestId';
import React, {
  memo,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  Platform,
  SectionList,
  StyleSheet,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {AppHeader} from '../../../../components/AppHeaderV2';
import PageContainer from '../../../../components/PageContainer';
import {SearchInputV2} from '../../../../components/SearchInputV2';
import Button from '../../../../components/ButtonV2';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import API from '../../../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {ActivityIndicator} from '../../../../components/ActivityIndicator';
import {useDispatch, useSelector} from 'react-redux';
import useDebounce from '../../../../hooks/useDebounce';
import {TouchableOpacity} from 'react-native-gesture-handler';
import TextV2 from '../../../../components/TextV2';
import {getUserAddress} from 'urpay/redux/redux.selectors';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import { Radio_Button } from 'src/components/InputFieldsV2/RadioButton/radioButton';
import Flag from 'src/components/Flag';

const CountryItem = memo(({
  countrySelectionHandler,
  countryItem,
  index,
  selectedCode,
}) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style)
  return (
    <TouchableOpacity
    key={countryItem.countryCode}
      {...getTestId(
        'TouchableOpacity.1a6635b0-7e0f-4648-a222-eb52c5e830f8.' + index,
      )}
      activeOpacity={0.7}
      onPress={() => countrySelectionHandler(countryItem)}
      style={styles.countryItemStyle}>
      <>
        <View
          {...getTestId('View.7e939745-cfb7-4723-8fc4-f57e9a793d44.' + index)}
          style={styles.wrapperStyle}>
          <View
            {...getTestId('View.bab0f7e5-a462-4b99-b249-c1a2e6024f78.' + index)}
            style={styles.flagsContainer}>
            <Flag
              {...getTestId(
                'Flag.b4213a99-d085-4fac-8018-b9b8add8138d.' + index,
              )}
              size={32}
              countryIsoCode={
                countryItem.countryCode
              }
              type={'flat'}
            />
          </View>
          <TextV2
            {...getTestId('Text.0bcdbb9f-7e6c-45df-80a4-d3be44ddabc9.' + index)}
            size="14"
            align={'left'}
            color={AppStylesV2.content_body}
            style={{marginLeft: 8}}>
            {countryItem.countryName}
          </TextV2>
        </View>

          <Radio_Button
              {...getTestId(
                'RadioButton_Item.450af39b-ab70-43f3-966c-4d13b53c90ca.' +
                  index,
              )}
              index={index}
              key={countryItem.countryCode}
              id={countryItem.countryCode}
              size={20}
              onPress={() => {}}
              label={countryItem.countryCode}
              isSelected={ selectedCode === countryItem.countryCode }
              containerStyle={styles.radioButtonStyle}
            />
      </>
    </TouchableOpacity>
  );
});


const ItemSeparatorComponent = memo(() => {
  const styles = useStyle(style)
  return (
    <View
      {...getTestId('View.97b4c097-358a-43d6-b1f9-cea665c7e063')}
      style={styles.itemSperatorStyle}
    />
  );
});


const SectionHeaderComponent = ({title}) => {
  const styles = useStyle(style)
  const {AppStylesV2} = useTheme()
  return (
    <View
      {...getTestId('View.d8400427-e3fb-40d5-a5d6-a3077ffeaac8')}
      style={styles.sectionHeaderContainer}>
      <TextV2
        {...getTestId('TextV2.d8400427-e3fb-40d5-a5d6-a3077ffeaac8')}
        size="14"
        color={AppStylesV2.content_paragraph}>
        {title}
      </TextV2>
    </View>
  );
};

const MemoizedSectionHeader = memo(SectionHeaderComponent);

const Country = () => {

  const {AppStylesV2} = useTheme()
  const styles = useStyle(style)

  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const multiStepContext = useContext(MultiStepFlowContext);
  const [loading, setLoading] = React.useState(true);
  const [countriesList, setCountriesList] = React.useState(null);
  const [searchKeyword, setSearchKeyword] = useState('');
  const userAddress = useSelector(getUserAddress);

  const debouncedSearchKeyword = useDebounce(searchKeyword, 500);

  const getCountriesList = async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.ManageMTO.getCountryList();
      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setLoading(false);
        return;
      }
      //setup dropdown options
      setCountriesList(
        response.body.countriesList.filter((c) => c.countryCode !== 'ISR'),
      );
      setLoading(false);
    } catch (e) {
      console.error(e);
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const nextStep = () => {
    multiStepContext.setValues({
      activeStep: 1,
      countriesList: countriesList.map((v) => ({
        value: v.countryCode,
        label: v.countryName,
      })),
    });
    setLoading(false);
  };
  const onSearch = (search: string) => {
    setSearchKeyword(search);
  };

  const countrySelectionHandler = useCallback((countryItem)=>{
    if (
      multiStepContext.state.country?.countryCode !== countryItem.countryCode
    ) {
      multiStepContext.setValues({
        country: countryItem,
        deliveryOption: undefined,
        currency: undefined,
        nextStep: null,
        skippedCurrencyStep: undefined,
      });
    }
  },[multiStepContext])

  const renderCountryListItem = useCallback(
    ({item: countryItem, index}) => {
      const selectedCode = multiStepContext.state.country?.countryCode;

      return (
        <CountryItem
          {...{countryItem, countrySelectionHandler, index, selectedCode,  AppStylesV2,
            styles}}
        />
      );
    },
    [multiStepContext.state?.country?.countryCode],
  );

  const filteredCountries = useMemo(() => {
    if (!debouncedSearchKeyword || debouncedSearchKeyword?.trim?.() === '') {
      return countriesList;
    }
    return countriesList?.filter?.((c) =>
      c.countryName
        ?.toLowerCase?.()
        ?.includes(debouncedSearchKeyword?.toLowerCase?.()?.trim?.()),
    );
  }, [countriesList, debouncedSearchKeyword]);

  const isCurrentCountryKSA =
    userAddress?.country?.toLowerCase() === 'saudi arabia' || userAddress?.country?.toLowerCase() === 'ksa' || userAddress?.country?.toLowerCase() === 'sa';

    const currentCountry = useMemo(() => {
      return filteredCountries?.find(
        country =>
          userAddress?.country?.toLowerCase() === country?.countryName?.toLowerCase() ||
          userAddress?.country?.toLowerCase() === country?.countryCode ||
          userAddress?.country?.toLowerCase() === country?.countryNameEng?.toLowerCase()
      );
    }, [userAddress, filteredCountries]);

  const countrySections = useMemo(() => {
    const mostUsed = filteredCountries?.filter?.((country) => {
      if (isCurrentCountryKSA) {
        return country?.isMostUsed;
      } else {
        return (
          country?.isMostUsed &&
          country?.countryName?.toLowerCase() !==
            userAddress?.country?.toLowerCase()
        );
      }
    }) || [];
    const otherCountries = filteredCountries?.filter?.((country) => {
      if (isCurrentCountryKSA) {
        return !country?.isMostUsed;
      } else {
        return (
          !country?.isMostUsed &&
          country?.countryName?.toLowerCase() !==
            userAddress?.country?.toLowerCase()
        );
      }
    }) || [];

    return [...mostUsed.length > 0 || otherCountries.length > 0 ? [
      {
        title: t('Intransfer.SaudiUsers.Title1'),
        data: mostUsed || [],
      },
      {
        title: t('Intransfer.SaudiUsers.Title2'),
        data: otherCountries || [],
      },
    ] : []];
  }, [filteredCountries, isCurrentCountryKSA, userAddress?.country]);

  useEffect(() => {
    setLoading(false);
  }, [countrySections]);

  React.useEffect(() => {
    getCountriesList().then();
  }, []);

  return (
    <>
      <SafeAreaView
        {...getTestId('SafeAreaView.31841884-2f72-43c3-bbf6-85d7a0526b88')}
        style={{height: '100%', backgroundColor: AppStylesV2.background_default}}>
        <AppHeader disableSafeArea 
          bgColor={AppStylesV2.background_default}
          statusBarStyle={'dark-content'}
          headerText={t('IntTransfer.Estimator.Header')}
          rightIcon={[
            {
              icon: 'Cancel',
              fill: AppStylesV2.primary,
              action: navigation.goBack,
            },
          ]}
        />
        <PageContainer
          {...getTestId('PageContainer.ae45db82-38cb-494d-9406-035698549a25')}
          style={{
            paddingBottom: Platform.select({
              ios: 48,
              android: 60,
            }),
          }}
          bgColor={AppStylesV2.background_default}
          withBottomPadding={false}>
          <TextV2
            {...getTestId('TextV2.798f264f-85c6-4f4e-b572-076996130e89')}
            size={24}
            weight={500}
            align={'left'}
            style={styles.textStyle}>
            {t('IntTransfer.NewBenef.Section')}
          </TextV2>
          <SearchInputV2
            {...getTestId('SearchInputV2.3b493d39-1172-4cb2-ae61-c1558d3d6268')}
            onChange={onSearch}
            placeholder={t('IntTransfer.NewBenef.Placeholder')}
            style={styles.searchBox}
            editable={countriesList !== null}
          />
          <View
            {...getTestId('View.a039ea1a-ab4b-49b3-91c9-93dd978b1e2e')}
            style={{
              flex: 1,
              borderRadius: 10,
              marginBottom: 16,
              marginTop: 16,
            }}>
            {loading ? (
              <View
                {...getTestId('View.d64b1322-3957-4ae9-aae2-2ab6c4c16c69')}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <ActivityIndicator
                  {...getTestId(
                    'ActivityIndicator.78dbc793-2754-43b5-99f5-0ff2b9bd138f',
                  )}
                  size={'small'}
                />
              </View>
            ) : (
              <>
                {!isCurrentCountryKSA && currentCountry && (
                  <CountryItem
                    {...getTestId(
                      'CountryItem.d8400427-e3fb-40d5-a5d6-a3077ffeaac8',
                    )}
                    countryItem={currentCountry}
                    countrySelectionHandler={countrySelectionHandler}
                    index={0}
                    multiStepContext={multiStepContext}
                  />
                )}

                <SectionList
                  {...getTestId(
                    'SectionList.d8400427-e3fb-40d5-a5d6-a3077ffeaac8',
                  )}
                  sections={countrySections}
                  keyExtractor={(item, index) => item.countryCode}
                  renderItem={renderCountryListItem}
                  ItemSeparatorComponent={ItemSeparatorComponent}
                  renderSectionHeader={({section: {title}}) => (
                    <MemoizedSectionHeader title={title}/>
                  )}
                  style={{marginTop: 7}}
                  stickySectionHeadersEnabled
                  estimatedItemSize={50}
                  scrollEnabled
                  initialNumToRender={10}
                  maxToRenderPerBatch={15}
                  windowSize={10}
                  updateCellsBatchingPeriod={50}
                />
              </>
            )}
          </View>
        </PageContainer>
        <View
          {...getTestId('View.d678b61d-cc88-4358-93a2-cbdd72128514')}
          style={[styles.buttonContainer, { bottom: Platform.select({
            ios: 24,
            android: 0,
          })}]}>
          <Button
            label={t('General.Next')}
            disabled={!multiStepContext.state.country?.countryCode}
            action={nextStep}
            containerStyle={{width: '100%'}}
          />
        </View>
      </SafeAreaView>
    </>
  );
};

const style = AppStylesV2 => StyleSheet.create({
  searchBox: {
    marginTop: 24,
    shadowColor: AppStylesV2.background_dark_5,
    shadowOffset: {width: -2, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  buttonContainer :{
    width: '100%',
    alignItems: 'center',
    flex: 0,
    backgroundColor: 'transparent',
    position: 'absolute',
   
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  itemSpearator :{
    height: 8,
    marginStart: 16,
    borderTopWidth: 1,
    borderTopColor: AppStylesV2.background_gray_10,
  },
  viewContainer:{
    backgroundColor: AppStylesV2.background_default,
    marginBottom: 5, 
    paddingVertical: 5,
  },
  countryItemStyle :{
    flexDirection: 'row',
    padding: 8,
    paddingBottom: 16,
    paddingStart: 0,
    alignItems: 'center',
  },
  wrapperStyle :{
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  flagsContainer:{
    width: 20,
    height: 20,
    borderRadius: 12,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 5,
  },
  radioButtonStyle:{marginBottom: 8, paddingVertical: 22},
  textStyle:{
              marginTop: 32
            },
            itemSperatorStyle:{
              height: 8,
              marginStart: 16,
              borderTopWidth: 1,
              borderTopColor: AppStylesV2.background_gray_10,
            },
            sectionHeaderContainer:{
              backgroundColor: AppStylesV2.background_default,
              marginBottom: 5,
              paddingVertical: 5,
            },
});

export default React.memo(Country);
