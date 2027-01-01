import getTestId from 'urpay/utils/getTestId';
import React, {useEffect, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Dimensions,
  ViewStyle,
} from 'react-native';
import Bar from './Bar';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

type BarChartProps = {
  data?: BarData,
  stepperVal?: number,
  stackBarData?: StackBarData,
  barChartContainerStyle?: *,
  barStyle?: *,
  barStackWidth?: number,
  stackStyle?: ViewStyle,
  labelBoxStyle?: ViewStyle,
  colorArray?: Array<string>,
};

type StackBarData = {
  label: string,
  value: number[],
};

type BarData = {
  label: string,
  value: number, // this will be the value shown on the coloured bar
};

const {width} = Dimensions.get('window');

const BarChart = (props: BarChartProps) => { 
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {
    data,
    stepperVal = 20,
    stackBarData,
    barChartContainerStyle,
    barStyle,
    barStackWidth,
    colorArray,
  } = props;
  const [yAxisArray, setYAxisArray] = useState([]);
  const isStackBar = stackBarData && stackBarData?.length > 0;
  const margin = 15;

  const getStepperValue = () => {
    return getRoundedValue() / 4 || stepperVal;
  };

  useEffect(() => {
    if (isDataPresent()) {
      setYAxisArray(getYAxisArr());
    }
  }, [data, stackBarData]);

  const calculateBarHeight = (barValue: BarData) => {
    const barVal = barValue?.value || barValue;
    if (!barVal || barVal === 0) {
      return 0;
    }
    const stepValue = barVal / getStepperValue();
    return getHeightValue(stepValue);
  };

  const getHeightValue = (stepValue) => {
    if (stepValue > 0 && stepValue < 1) {
      return stepValue * 45 + 5;
    } else if (stepValue > 1 && stepValue < 2) {
      return stepValue * 45;
    } else {
      return stepValue * 45 - 25;
    }
  };

  const getValueArray = () => {
    if (isStackBar) {
      return stackBarData?.map((barVal) => barVal?.value)?.flat(Infinity);
    } else {
      return data?.map((barVal) => barVal.value);
    }
  };

  const getRoundedValue = () => {
    const valuesArray = getValueArray();
    const maxValue = Math.max(...valuesArray);
    const roundedNumber = Math.round(maxValue / 10) * 10;
    return roundedNumber || 5000;
  };

  const getYAxisArr = () => {
    const roundedNumber = getRoundedValue();
    const yArrSample = [];
    const stepValue = getStepperValue();
    for (let index = 0; index < stepValue; index++) {
      if (index * stepValue <= roundedNumber + stepValue) {
        yArrSample.push(index * stepValue);
      }
    }
    return yArrSample;
  };

  const calculateChartHeight = () => {
    const roundedNumber = getRoundedValue();
    const stepValue = getStepperValue();
    return 40 * ((roundedNumber + stepValue) / stepValue);
  };

  const calculateBarWidth = () => {
    return barStackWidth || 40;
  };

  const isDataPresent = () => {
    return data?.length > 0 || stackBarData?.length > 0;
  };

  if (data?.length <= 0 || stackBarData?.length <= 0) {
    return <View
{...getTestId('View.70fd699f-3d96-450f-9154-fe6e536514db')}
 style={barChartContainerStyle} />;
  }

  const getYVal = (val, digits = 1) => {
    const lookup = [
      {value: 1, symbol: ''},
      {value: 1e3, symbol: 'k'},
      {value: 1e6, symbol: 'M'},
      {value: 1e9, symbol: 'G'},
      {value: 1e12, symbol: 'T'},
      {value: 1e15, symbol: 'P'},
      {value: 1e18, symbol: 'E'},
    ];
    const rx = /\.0+$|(\.[0-9]*[1-9])0+$/;
    let item = lookup
      .slice()
      .reverse()
      .find(function (dataItem) {
        return val >= dataItem.value;
      });
    return item
      ? (val / item.value).toFixed(digits).replace(rx, '$1') + item.symbol
      : '0';
    // return val <= 999
    //   ? val
    //   : parseInt(0.1 * Math.floor(val / 100))
    //       .toFixed(1)
    //       .replace('.00', '') + 'k';
  };

  const getXVal = (val) => {
    return val;
  };

  return (
    <>
      <View
        {...getTestId('View.ec3fb44b-6c5b-4733-89f2-c1f6b39bbe7b')}
        style={[
          styles.container,
          {
            height: calculateChartHeight() + 45,
          },
          barChartContainerStyle,
        ]}>
        <View
        {...getTestId('View.7ac8e5d8-91b6-40e9-b930-8cbe7397c42b')}
        style={styles.axisContainer}>
          {yAxisArray &&
            yAxisArray?.length > 0 &&
            yAxisArray.map((val, index) => {
              return (
                <View
                  {...getTestId('View.629a4dff-494b-42e7-a447-83d21bfa1f13')}
                  key={`bar-${index}-${val}`}
                  style={[
                    styles.axisSubContainer,
                    {
                      marginBottom: index === 0 ? 0 : 30,
                    },
                  ]}>
                  <View
                    {...getTestId('View.81d2590b-6c38-4e39-96ab-a1f0c88d0c19')}
                    style={styles.yAxisLabelBox}>
                    <Text
                      {...getTestId('Text.0972edab-4cf2-4e39-ab94-0333e2d2f04c')}
                      style={styles.yAxisLabel}>{getYVal(val)}</Text>
                  </View>
                  <View
                  {...getTestId('View.f75b1054-df53-4e67-96c7-58e3eef32a5c')}
                  style={styles.axisLine} />
                </View>
              );
            })}
        </View>
        <View
          {...getTestId('View.c2f5254f-e3a7-43fb-bf07-7dd5f7d3670f')}
          style={styles.chartOverlay}>
          <ScrollView
            {...getTestId('ScrollView.c5a2a476-c92c-4571-80c8-bbb58c61f82c')}
            horizontal={true}
            bounces={false}
            showsHorizontalScrollIndicator={false}>
            {isStackBar &&
              stackBarData &&
              stackBarData?.length > 0 &&
              stackBarData?.map((stackBar, index) => {
                const mainBarWidth = calculateBarWidth();
                return (
                  <View
                    {...getTestId('View.662ca41f-ebc5-4699-b0e6-e1d4f21e801c')}
                    key={index.toString()}>
                    <View
                      {...getTestId('View.931ba109-88cc-492e-924a-a6bbb6fc9e36')}
                      style={[
                        styles.stackBarStyle,
                        {
                          width: mainBarWidth,
                          height: calculateChartHeight(),
                        },
                        props?.stackStyle,
                      ]}>
                      {stackBar?.value?.map((val, index) => {
                        const barHeight = calculateBarHeight(val);
                        const barWidth = barStackWidth
                          ? barStackWidth / 2 - 2
                          : 15;
                        const primaryColor = colorArray?.length > 0 ? colorArray?.[0] : AppStylesV2.primary;
                        const secondaryColor = colorArray?.length > 0 ? colorArray?.[1] : AppStylesV2.solid_color_21;
                        return (
                          <Bar {...getTestId('Bar.be6720d0-3b79-4b63-9778-4151245c8af3')}
                            key={index.toString()}
                            barMargin={0}
                            barHeight={barHeight}
                            barWidth={barWidth}
                            barColor={index % 2 === 0 ? primaryColor : secondaryColor}
                            totalHeight={calculateChartHeight()}
                            style={[styles.stackbarSubBarStyle, barStyle]}
                          />
                        );
                      })}
                    </View>
                    <View
                      {...getTestId('View.f414c1ab-4dbc-4594-97f0-613614eb2ffe')}
                      style={[styles.xAxisLabelBox, props?.labelBoxStyle]}>
                      <Text
                      {...getTestId('Text.ddbf1cc4-58ea-4309-8663-00373fe8c44a')}
                      style={styles.xAxisLabel}>
                        {getXVal(stackBar.label)}
                      </Text>
                    </View>
                  </View>
                );
              })}
            {!isStackBar &&
              data?.map((bar, index) => {
                const barHeight = calculateBarHeight(bar);
                const barWidth = calculateBarWidth();
                return (
                  <View
                    {...getTestId('View.15a21e44-b14a-4376-961f-5b9390a062e2')}
                    key={index.toString()}>
                    <View
                      {...getTestId('View.ca3f0e86-637c-435b-88bb-bf7a9415adaa')}
                    >
                      <Bar
                        {...getTestId('Bar.7d2b65e7-8ae0-4a2b-bfc0-16edb6308785')}
                        barMargin={margin}
                        barHeight={barHeight}
                        barWidth={barWidth}
                        totalHeight={calculateChartHeight() - 8}
                        barStyle={barStyle}
                      />
                    </View>
                    <View
                      {...getTestId('View.47181e2d-21b2-47fa-a487-7293ace7bf03')}
                      style={styles.xAxisLabelBox}>
                      <Text
                      {...getTestId('Text.ad1836c7-4d40-41c1-bd8f-6cf8d0ac2d68')}
                      style={styles.xAxisLabel}>{bar.label}</Text>
                    </View>
                  </View>
                );
              })}
          </ScrollView>
        </View>
      </View>
      <View
      {...getTestId('View.e8d7db9b-ab64-4ea7-ade9-0e309bd41c37')}
      style={{flexDirection: 'row'}} />
    </>
  );
};

export default BarChart;

const style = AppStylesV2 => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignSelf: 'stretch',
    marginVertical: 20,
    paddingBottom: 45,
  },
  axisContainer: {
    alignSelf: 'center',
    flexDirection: 'column-reverse',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingBottom: 0,
  },
  axisSubContainer: {
    flexDirection: 'row',
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
    maxHeight: 16,
    width: width - 32,
  },
  yAxisLabelBox: {
    flex: 1,
    alignSelf: 'stretch',
    height: 16,
  },
  yAxisLabel: {
    textAlign: 'center',
    color: AppStylesV2.content_paragraph,
    fontSize: 10,
    lineHeight: 12,
  },
  axisLine: {
    backgroundColor: AppStylesV2.bar_axis_color, // need to double check 
    height: 1,
    alignSelf: 'center',
    flex: 11,
  },
  chartOverlay: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 0,
    right: 0,
    top: 0,
    left: 30,
    flex: 1,
    alignSelf: 'stretch',
    backgroundColor: 'transparent',
    paddingHorizontal: 10,
  },
  xAxisLabelBox: {
    alignSelf: 'stretch',
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  xAxisLabel: {
    textAlign: 'center',
    color: AppStylesV2.content_paragraph,
    fontSize: 10,
  },
  stackBarStyle: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginRight: 10,
    bottom: 5,
  },
  stackbarSubBarStyle: {
    borderTopRightRadius: 6,
    borderTopLeftRadius: 6,
  },
});
