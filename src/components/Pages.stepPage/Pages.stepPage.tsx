// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {ScrollView, View} from 'react-native';
import {AppHeader} from '../AppHeader';
import Text from '../Text';
import Button from '../ButtonV2';
import {ActivityIndicator} from '../ActivityIndicator';
import LottieView from '../LottieView';

import type {ButtonProps} from '../ButtonV2';
import styles from './Pages.stepPage.style';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  headerIcon?: string;
  isLoadingContent: boolean;
  icon: string;
  withSkip: boolean;
  skipText?: string;
  close?: () => void;
  title: string;
  description: string;
  actions: Array<ButtonProps>;
  children: any;
};

export const Pages_StepPage = ({isLoadingContent = false, ...props}: Props) => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();
  return (
    <View
      {...getTestId('View.6cfc99e4-1849-4672-a5e2-0da5612a6d0e')}
      style={{flex: 1}}>
      <AppHeader
        rightIcon={[
          props?.withSkip
            ? {
                icon: props?.skipText || '',
                action: props?.close,
                type: 'text',
              }
            : {},
        ]}
        icon={props.headerIcon}
        headerText={''}
      />
      <View
        {...getTestId('View.57090045-b6d6-4614-bdce-a6ca35d8dc4a')}
        style={style.mainContainer}>
        <ScrollView
          {...getTestId('ScrollView.85e3cd16-9cd8-430c-9cda-7bbf914618d6')}
          alwaysBounceVertical={false}
          contentContainerStyle={{alignItems: 'center'}}>
          <View
            {...getTestId('View.c05b87b9-77e1-4851-8692-26ece691652f')}
            style={style.animationContainer}>
            <LottieView
              {...getTestId('LottieView.bbb95d2c-a253-4a0a-bf1f-7581748aef18')}
              name={props.icon}
              fill={AppStylesV2.background_action}
            />
          </View>
          {isLoadingContent === true ? (
            <ActivityIndicator
              {...getTestId(
                'ActivityIndicator.26f57fc6-5edf-4bc4-93c4-ef60e769c35e'
              )}
              size={'large'}
            />
          ) : (
            <View
              {...getTestId('View.2373d8f4-54b4-4b0b-8b84-d86d0dc4b6b3')}
              style={{width: '80%', alignItems: 'center'}}>
              <Text
                {...getTestId('Text.f64afc01-8b43-4054-a614-de001bc81d3f')}
                size={12}
                weight={'bold'}
                style={style.bigText}>
                {props.children && props.children[0]
                  ? props.children[0]
                  : props.title}
              </Text>
              <Text
                {...getTestId('Text.4fb1aa64-31b6-4a52-8b92-e948e8cf3c00')}
                size={7}
                weight={'light'}
                style={style.smallText}>
                {props.children && props.children[1]
                  ? props.children[1]
                  : props.description}
              </Text>

              {props.actions.map((butt, index) => {
                const {
                  style: {buttStyle},
                  ...buttProps
                } = butt;
                return (
                  <Button
                    key={index}
                    {...buttProps}
                    style={[
                      style.enableButt,
                      {marginTop: index === 0 ? 50 : 0},
                      buttStyle,
                    ]}
                  />
                );
              })}
            </View>
          )}
        </ScrollView>
      </View>
    </View>
  );
};
