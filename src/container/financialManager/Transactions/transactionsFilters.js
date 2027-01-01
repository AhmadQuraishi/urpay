import getTestId from 'urpay/utils/getTestId';
import React, {useState, useEffect} from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import moment from 'moment';
import {transactionFilterStyles as style} from './style';
import PageContainer from '../../../components/PageContainer';
import {Util} from '../../../util';
import {AppHeader} from '../../../components/AppHeaderV2';
import SectionHeader from '../components/SectionHeader';
import Button from '../../../components/ButtonV2';
import {PrivateRoutes} from '../../../routes/RoutesList';
import {DatePicker} from '../../../components/InputFieldsV2/datePicker';
import RadioButton from '../../../components/InputFieldsV2/RadioButton';
import {Tabs} from '../../../components/TabsV2/tabs';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const TransactionsFilters = (props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [isFiltersAdded, setIsFiltersAdded] = useState(false);
  const [sortType, setSortType] = useState(null);
  const [dateFrom, setDateFrom] = useState(null);
  const [dateTo, setDateTo] = useState(null);
  const [bankName, setBankName] = useState(null);
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);

  useEffect(() => {
    if (props?.route?.params?.filterValues) {
      const {sort, dateFrom, dateTo, paspName} =
        props?.route?.params?.filterValues;
      if (sort) {
        setSortType(sort);
      }
      if (dateFrom) {
        setDateFrom(dateFrom);
      }
      if (dateTo) {
        setDateTo(dateTo);
      }
      if (paspName) {
        setBankName(paspName);
      }
    }
  }, [props?.route?.params?.filterValues]);

  const exitFilters = () => {
    navigation.goBack();
  };

  useEffect(() => {
    if (sortType || dateFrom || dateTo || bankName) {
      setIsFiltersAdded(true);
    } else {
      setIsFiltersAdded(false);
    }
  }, [sortType, dateFrom, dateTo, bankName]);

  const handleDateSelection = (id) => {
    const date = new Date();
    switch (id) {
      case 1:
        const last = new Date(date.getTime() - 7 * 24 * 60 * 60 * 1000);
        setDateFrom(new Date(moment(last).locale('en')));
        setDateTo(date);
        break;
      case 2:
        const lastmonth = new Date(date.getTime() - 30 * 24 * 60 * 60 * 1000);
        setDateFrom(new Date(moment(lastmonth).locale('en')));
        setDateTo(date);
        break;
      case 3:
        const lastYear = new Date(date.getTime() - 365 * 24 * 60 * 60 * 1000);
        setDateFrom(new Date(moment(lastYear).locale('en')));
        setDateTo(date);
        break;
      case 0:
      default:
        setDateFrom(null);
        setDateTo(null);
        break;
    }
  };

  const handleTimeSelection = (id) => {
    setSelectedDateIndex(id);
    handleDateSelection(id);
  };

  const get2yearsBackdate = () => {
    const date = new Date();
    date.setFullYear(date.getFullYear() - 2);
    return new Date(moment(date)?.locale('en'));
  };

  const handleSortSelection = (value) => {
    if (sortType !== value) {
      setSortType(value);
    } else {
      setSortType(null);
    }
  };

  const handleApply = () => {
    navigation.navigate(
      PrivateRoutes.FINANCIAL_MANAGER.TRANSACTIONS.TRANSACTIONS_LISTING,
      {
        filterParams: {
          sort: sortType,
          dateFrom: dateFrom ? new Date(moment(dateFrom).locale('en')) : '',
          dateTo: dateTo ? new Date(moment(dateTo).locale('en')) : '',
          paspName: bankName,
          isTransactionsFiltersApplied: true,
        },
      }
    );
  };

  const handleFilterReset = () => {
    const {params} = props?.route;
    setSortType(null);
    setDateFrom(null);
    setDateTo(null);
    setBankName(null);
    setSelectedDateIndex(0);
    if (params && params.onGoBack) {
      params.onGoBack({
        dateTo: null,
        dateFrom: null,
        sort: null,
        refetchData: true,
        transactionAccountsSelected: null,
      });
    }
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.29ead27a-9e3b-4f03-9601-39935e3dc042')}
      withScroll={false}
      withPadding={false}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_default}
      style={{
        height: Util.Functions.GetDeviceDimensions().height,
        paddingBottom: isFiltersAdded ? 150 : 100,
        position: 'relative',
      }}>
      <AppHeader
        headerText={t('Sort.Header')}
        headercolor={AppStylesV2.content_heading}
        bgColor={'transparent'}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: exitFilters,
          },
        ]}
        style={styles.stylestyle}
        statusBarStyle={'dark-content'}
      />
      <PageContainer
        {...getTestId('PageContainer.d9433633-f17f-419c-96be-597ad5b7b56b')}
        withScroll={true}
        withPadding={true}
        withBottomPadding={true}
        bgColor={AppStylesV2.background_default}>
        <View {...getTestId('View.6ef926f9-119c-418e-b016-6c865d92ccfa')}>
          <SectionHeader
            {...getTestId('SectionHeader.a5fe7681-5252-4406-8567-a6c2680fc248')}
            titleProps={{
              label: t('Sort.Section1'),
              color: AppStylesV2.content_heading,
              size: '20',
              style: {},
            }}
            containerStyle={styles.sectionHeaderContainer}
          />
          <RadioButton
            {...getTestId('RadioButton.7a61f607-ccb4-4e49-b850-7fef519c0afa')}
            value={sortType}
            onChange={handleSortSelection}
            color={AppStylesV2.secondary_yellow}
            options={[
              {label: t('Sort.Label1'), value: 'DESC'},
              {label: t('Sort.Label2'), value: 'ASC'},
            ]}
          />
        </View>
        <View {...getTestId('View.4779b81b-b526-4541-a2d1-9b2d356b6ed4')}>
          <SectionHeader
            {...getTestId('SectionHeader.bbb27f5d-b59c-4b01-9475-35d8db564438')}
            titleProps={{
              label: t('Sort.Section2'),
              color: AppStylesV2.content_heading,
              size: '20',
              style: {},
            }}
            containerStyle={styles.sectionHeaderContainer}
          />
          <Tabs
            {...getTestId('Tabs.8b1053c6-e210-41a4-9cb6-2017092ff2e3')}
            items={[
              {
                id: 0,
                text: t('Sort.Date.Tab1'),
                value: 'custom',
              },
              {
                id: 1,
                text: t('Sort.Date.Tab2'),
                value: 'lastweek',
              },
              {
                id: 2,
                text: t('Sort.Date.Tab3'),
                value: 'lastmonth',
              },
              {
                id: 3,
                text: t('Sort.Date.Tab4'),
                value: 'lastyear',
              },
            ]}
            activeTab={selectedDateIndex}
            type={'scroll'}
            height={40}
            onPress={handleTimeSelection}
          />
          <DatePicker
            {...getTestId('DatePicker.7ce3ca17-c49f-4604-a33a-d06adeefc190')}
            placeholder=""
            label={t('Sort.Label3')}
            field={{value: dateFrom}}
            style={{marginBottom: 8, marginTop: 16}}
            onChange={setDateFrom}
            minAllowed={get2yearsBackdate()}
            maxAllowed={
              dateTo ? new Date(moment(dateTo)?.locale('en')) : new Date()
            }
          />
          <DatePicker
            {...getTestId('DatePicker.a8607fb1-34b8-4164-8634-164085f54cce')}
            placeholder=""
            label={t('Sort.Label4')}
            onChange={setDateTo}
            style={{marginBottom: 24}}
            field={{value: dateTo}}
            minAllowed={
              dateFrom
                ? new Date(moment(dateFrom)?.locale('en'))
                : get2yearsBackdate()
            }
            maxAllowed={new Date()}
          />
        </View>
      </PageContainer>
      <View
        {...getTestId('View.658237f3-8394-45b9-88fc-4a365eb293a4')}
        style={styles.buttonContainer}>
        {isFiltersAdded && (
          <Button
            label={t('Reset.Button')}
            // disabled={true}
            type={'secondary'}
            style={{marginBottom: 16}}
            action={handleFilterReset}
          />
        )}
        <Button
          label={t('Apply.Button')}
          type={'primary'}
          disabled={!isFiltersAdded}
          action={handleApply}
        />
      </View>
    </PageContainer>
  );
};

export default TransactionsFilters;
