import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, Platform} from 'react-native';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import moment from 'moment';
import style from './style';
import SectionHeader from '../components/SectionHeader';
import BarChart from '../../../components/Charts/BarChart';
import NoDataCard from '../components/NoDataCard';
import {ActivityIndicator} from '../../../components/ActivityIndicator';
import {Tabs} from '../../../components/TabsV2/tabs';
import ModalPicker from '../../../components/ModalPicker';
import API from '../../../api';
import {SetToast} from '../../../redux/redux.actions/setToast';
import {
  ViewTypes,
  getTabValue,
  getWeekOptions,
  translateDateValue,
  getXAxisValue,
  mergeArrays,
  getSampleData,
  UrpayCurrencies,
  UrpayPaspID,
} from '../Functions';
import {MonthYearPicker} from '../../../components/InputFieldsV2/MonthPicker';
import ExpensesCard from '../components/ExpensesCard';
import {getManufacturer} from 'react-native-device-info';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const Analytics = (props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const weekOptions = getWeekOptions(t);
  const [loading, setLoading] = React.useState(true);
  const [data, setData] = React.useState(null);
  const [selectedTabIndex, setSelectedTabIndex] = React.useState(0);
  const [selectedDropdownVal, setSelectedDropdownVal] = React.useState(null);
  const [alreadyVisited, setAlreadyVisitedStatus] = React.useState(false);
  const [viewType, setViewType] = React.useState(ViewTypes.WEEKLY);
  const [isXiaomi, setIsXiaomi] = React.useState(false);

  React.useEffect(() => {
    callAPI();
  }, [props?.refresh]);

  React.useEffect(() => {
    callAPI();
  }, [viewType, selectedDropdownVal]);

  React.useEffect(() => {
    // Check the manufacturer
    getManufacturer().then((manufacturer) => {
      if (manufacturer.toLowerCase() === 'xiaomi') {
        setIsXiaomi(true);
      } else {
        setIsXiaomi(false);
      }
    });
  }, []);

  const getFormandToDates = () => {
    switch (selectedTabIndex) {
      case 1:
        return getMonthDates();
      case 2:
        return getYearDates();
      default:
        return getWeekDates();
    }
  };

  const getYearDates = () => {
    const dateNow = moment(new Date()).locale('en');
    const year = dateNow.format('YYYY');
    if (selectedDropdownVal && selectedDropdownVal !== year) {
      return {
        fromDate: `${selectedDropdownVal}-01-01`,
        toDate: `${selectedDropdownVal}-12-31`,
      };
    }
    return {
      fromDate: `${year}-01-01`,
      toDate: moment(new Date()).locale('en').format('YYYY-MM-DD'),
    };
  };

  const getMonthDates = () => {
    const dateToday = moment(new Date());
    const inComingDate = moment(new Date(selectedDropdownVal));
    const currentMonth = dateToday.format('MM');
    if (inComingDate && currentMonth !== inComingDate?.format('MM')) {
      const startOfMonth = moment(inComingDate)
        .locale('en')
        .startOf('month')
        .format('YYYY-MM-DD');
      const endOfMonth = moment(inComingDate)
        .locale('en')
        .endOf('month')
        .format('YYYY-MM-DD');
      return {
        fromDate: startOfMonth,
        toDate: endOfMonth,
      };
    }
    const startOfMonth = moment()
      .locale('en')
      .startOf('month')
      .format('YYYY-MM-DD');
    const endOfMonth = moment(new Date()).locale('en').format('YYYY-MM-DD');
    return {
      fromDate: startOfMonth,
      toDate: endOfMonth,
    };
  };

  const getWeekDates = () => {
    if (selectedTabIndex !== 0) {
      return null;
    }
    const currentDate = new Date();
    const dayVal = 24 * 60 * 60 * 1000;
    switch (selectedDropdownVal) {
      case weekOptions?.[0]?.label:
        const fromDate2 = new Date(currentDate.getTime() - 24 * dayVal);
        const toDate2 = new Date(currentDate.getTime() - 18 * dayVal);
        return {
          fromDate: moment(fromDate2).locale('en').format('YYYY-MM-DD'),
          toDate: moment(toDate2).locale('en').format('YYYY-MM-DD'),
        };
      case weekOptions?.[1]?.label:
        const fromDate1 = new Date(currentDate.getTime() - 18 * dayVal);
        const toDate1 = new Date(currentDate.getTime() - 12 * dayVal);
        return {
          fromDate: moment(fromDate1).locale('en').format('YYYY-MM-DD'),
          toDate: moment(toDate1).locale('en').format('YYYY-MM-DD'),
        };
      case weekOptions?.[2]?.label:
        const from = new Date(currentDate.getTime() - 12 * dayVal);
        const to = new Date(currentDate.getTime() - 6 * dayVal);
        return {
          fromDate: moment(from).locale('en').format('YYYY-MM-DD'),
          toDate: moment(to).locale('en').format('YYYY-MM-DD'),
        };
      default:
        const fromDate = new Date(currentDate.getTime() - 6 * dayVal);
        return {
          fromDate: moment(fromDate).locale('en').format('YYYY-MM-DD'),
          toDate: moment(new Date()).locale('en').format('YYYY-MM-DD'),
        };
    }
  };

  const callAPI = async () => {
    setLoading(true);
    try {
      const response = await API.API_Calls.FinancialManager.getAnalyticsData({
        currencies: UrpayCurrencies ?? undefined,
        fillMissingIntervalsGaps: true,
        fromDate: `${getFormandToDates()?.fromDate}T00:00:00.000Z`,
        paspIds: UrpayPaspID,
        toDate: `${getFormandToDates()?.toDate}T00:00:00.000Z`,
        urpayAccountIds: undefined,
        view: viewType,
      });

      if (response.withError === true) {
        setData(null);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        handleData(response?.analyticsDetails?.currencies?.[0]);
      }
    } catch (e) {
      setData(null);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    if (!alreadyVisited) {
      setAlreadyVisitedStatus(true);
    }
    setLoading(false);
  };

  const getYears = () => {
    let date = new Date();
    let currentYear = date.getFullYear();
    const yearArray = [];
    for (let index = 20; index > -1; index--) {
      const yearValue = currentYear - index;
      yearArray.push({
        value: yearValue,
        label: yearValue.toString(),
      });
    }
    return yearArray;
  };

  const handleData = (responseData) => {
    const sampData = [...getSampleData(viewType)];
    if (!responseData) {
      setData({
        chartData: updateLabelsInData(sampData, []),
      });
      return;
    }
    const refinedData = responseData?.incomeExpensesClassification?.map(
      (incomeExpense) => {
        return {
          label: incomeExpense?.xAxisValue,
          value: [
            incomeExpense?.yAxisValues?.income,
            incomeExpense?.yAxisValues?.expenses,
          ],
        };
      }
    );
    const chartData = updateLabelsInData(sampData, refinedData);
    const barData = {
      chartData,
      ...responseData,
    };
    setData(barData);
  };

  const updateLabelsInData = (sampleData, responseData) => {
    return mergeArrays(sampleData, responseData)?.map((dat) => {
      return {
        ...dat,
        label: getXAxisValue(dat?.label, selectedDropdownVal, t),
      };
    });
  };

  const handleTabChange = async (value) => {
    if (loading) {
      return;
    }
    setSelectedTabIndex(value);
    setSelectedDropdownVal(null);
    if (value === 1) {
      setSelectedDropdownVal(new Date());
      getMonthDates();
    }
    if (value === 0) {
      setSelectedDropdownVal(weekOptions?.[3]?.label);
    }
    if (value === 2) {
      const yearsArr = getYears();
      setSelectedDropdownVal(yearsArr[yearsArr?.length - 1].value);
    }
    setData([]);
    setViewType(getTabValue(value));
  };

  const handleDropdownSelection = (val) => {
    setData([]);
    setSelectedDropdownVal(val);
  };

  const renderTimerDropdown = () => {
    switch (selectedTabIndex) {
      case 1:
        return (
          <MonthYearPicker
            {...getTestId(
              'MonthYearPicker.404158fe-58f9-4ee0-8966-c94ce61cc1bc'
            )}
            label={translateDateValue(selectedDropdownVal)}
            style={{
              marginTop: 10,
            }}
            inputFieldStyle={styles.monthPickerFieldStyle}
            hideDateValue={true}
            labelStyle={styles.monthPickerLabelStyle}
            maxAllowed={new Date()}
            iconFill={AppStylesV2.content_heading}
            onChange={(value) => handleDropdownSelection(new Date(value))}
            primaryLabel={t('Select.Button')}
            secondaryLabel={t('Cancel.Button')}
          />
        );
      case 2:
        return (
          <ModalPicker
            {...getTestId('ModalPicker.0d9b9945-5c9f-4d6d-89b5-4be39835d3c5')}
            key={'yearPicker'}
            options={getYears()}
            activeValue={selectedDropdownVal}
            selectedValue={(val) => handleDropdownSelection(val)}
            style={styles.modalPickerStyle}
            primaryLabel={t('Select.Button')}
            secondaryLabel={t('Cancel.Button')}
          />
        );
      default:
        return (
          <ModalPicker
            {...getTestId('ModalPicker.4de4d8f4-9dd7-4d3c-83f6-a5d4aa7f6961')}
            key={'weekPicker'}
            options={weekOptions}
            activeValue={selectedDropdownVal}
            selectedValue={(val) => handleDropdownSelection(val)}
            style={styles.modalPickerStyle}
            primaryLabel={t('Select.Button')}
            secondaryLabel={t('Cancel.Button')}
          />
        );
    }
  };

  const getStackStyle = (type) => {
    let androidBottomStyle = isXiaomi ? 2 : 4;
    const bottomStyle = Platform.select({
      ios: {
        bottom: -5,
      },
      android: {
        bottom: androidBottomStyle,
      },
    });
    switch (type) {
      case ViewTypes.MONTHLY:
        return {
          marginRight: 25,
          ...bottomStyle,
        };
      case ViewTypes.YEARLY:
        return {
          marginRight: 8,
          ...bottomStyle,
        };
      default:
        return {
          marginRight: 8,
          ...bottomStyle,
        };
    }
  };

  const getbarWidth = (type) => {
    switch (type) {
      case ViewTypes.YEARLY:
        return 16;
      case ViewTypes.WEEKLY:
        return 34;
      default:
        return null;
    }
  };

  const getLabelBoxStyle = (type) => {
    switch (type) {
      case ViewTypes.YEARLY:
        return {
          width: 16,
        };
      case ViewTypes.WEEKLY:
        return {
          width: 34,
        };
      case ViewTypes.MONTHLY:
      default:
        return {
          width: 40,
        };
    }
  };

  return (
    <View
      {...getTestId('View.8e0280ef-8a21-4f6b-b6d9-19ca1d7fbd66')}
      style={styles.container}>
      <SectionHeader
        {...getTestId('SectionHeader.52ae19ba-dfa6-47f7-8cf1-8659a9da09ce')}
        titleProps={{
          label: t('FManager.Dashboard.Section4'),
          color: AppStylesV2.content_heading,
          size: '20',
          style: {
            fontWeight: '510',
          },
        }}
        containerStyle={styles.headerContainer}
      />
      {loading && !alreadyVisited ? (
        <View {...getTestId('View.f701f5ad-d7d8-495a-bb7c-066d17fd98bb')}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.c5ff9318-e3bf-494c-83a6-8da136d485b0'
            )}
            size={'large'}
          />
        </View>
      ) : !loading &&
        !alreadyVisited &&
        !selectedDropdownVal &&
        (!data || !data?.chartData || data?.chartData?.length <= 0) ? (
        <NoDataCard
          {...getTestId('NoDataCard.f13857e4-26ea-4bfc-8472-c5fedff04345')}
          onPress={callAPI}
        />
      ) : (
        <View
          {...getTestId('View.b4261c5f-27ba-47b6-b126-f8293f8e31ee')}
          style={styles.balanceContainer}>
          <View
            {...getTestId('View.dbc917ba-615e-4e74-b60d-0899f03e5e55')}
            style={styles.tabsContainer}>
            <Tabs
              {...getTestId('Tabs.8aabbb50-062f-473b-9178-394eb9d82fb1')}
              activeTab={selectedTabIndex}
              type={'wrap'}
              items={[
                {text: t('Week.Tab')},
                {text: t('Month.Tab')},
                {text: t('Year.Tab')},
              ]}
              onPress={handleTabChange}
              height={40}
              style={{
                alignSelf: 'stretch',
              }}
            />
            {renderTimerDropdown()}
          </View>
          {alreadyVisited && loading ? (
            <View
              {...getTestId('View.3207cb32-b7a0-4460-9204-086f1557f942')}
              style={styles.loadingContainer}>
              <ActivityIndicator
                {...getTestId(
                  'ActivityIndicator.2852c168-1dbc-4b4a-8d5d-a223c8db98d3'
                )}
                size={'large'}
              />
            </View>
          ) : (
            <View
              {...getTestId('View.791cbbfb-558f-4c0b-9b26-90515f6a3f67')}
              style={styles.chartContainer}>
              <BarChart
                {...getTestId('BarChart.d70cdd51-829c-4c59-89c3-74174211fac9')}
                type={viewType}
                yMaxValue={200}
                stackBarData={
                  data?.chartData ||
                  updateLabelsInData(getSampleData(viewType), [])
                }
                barStackWidth={getbarWidth(viewType)}
                barChartContainerStyle={styles.barChartMinCSS}
                stackStyle={getStackStyle(viewType)}
                labelBoxStyle={getLabelBoxStyle(viewType)}
              />
            </View>
          )}
          <View
            {...getTestId('View.4bb42d07-458b-4057-bfb2-09177cabd91f')}
            style={styles.analyticsBreakUp}>
            <ExpensesCard
              {...getTestId(
                'ExpensesCard.a170d4c8-ac78-4751-966b-3c7c49920b55'
              )}
              label={t('FManager.Analytics.Label1')}
              icon={'MoneyRecieve'}
              size={32}
              containerStyle={styles.cardContainerStyle}
              amount={data?.totalIncome?.toString()}
              currency={data?.currency}
            />
            <ExpensesCard
              {...getTestId(
                'ExpensesCard.7da0d14a-6e90-4630-81dd-8543034a87ab'
              )}
              label={t('FManager.Analytics.Label2')}
              icon={'MoneySend'}
              size={32}
              containerStyle={{justifyContent: 'flex-end'}}
              amount={data?.totalExpenses?.toString()}
              currency={data?.currency}
              color={AppStylesV2.solid_color_21}
            />
          </View>
        </View>
      )}
    </View>
  );
};

export default Analytics;
