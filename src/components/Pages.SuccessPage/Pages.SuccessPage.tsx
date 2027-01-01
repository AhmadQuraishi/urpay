// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, ScrollView, TouchableOpacity} from 'react-native';
import Text from '../Text';
import Button from '../ButtonV2';
import {GradientContainer} from '../GradientContainer';
import {Util} from 'urpay/utils';
import {useTranslation} from 'react-i18next';
import {AppHeader} from '../AppHeader';
import {TabsActions} from '../TabsActions';
import LottieView from '../LottieView';

import styles from './Pages.SuccessPage.style';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  date: string;
  amt?: string;
  id?: string;
  closeAction: () => void;
  type:
    | 'topUp'
    | 'transfer'
    | 'beneficiary'
    | 'requestMoney'
    | 'issueNewCard'
    | 'changePin'
    | 'internationalBenef'
    | 'sela'
    | 'betweenCards';
  name: string;
  message: string;
  tabsActions?: {label: string; action: () => void; icon: string}[];
  actionButton?: {label: string; action: () => void}[];
  currency?: string;
};
export const Pages_SuccessPage = (props: Props): any => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const icon = () => {
    switch (props.type) {
      case 'topUp':
        return (
          <LottieView
            {...getTestId('LottieView.60168a01-98c9-42cc-8ca8-fa053885ced3')}
            name={'Animation_Payment_Success'}
          />
        );
      case 'transfer':
      case 'beneficiary':
        return (
          <LottieView
            {...getTestId('LottieView.0ffd1116-9119-402a-9d35-32b5298b8e8a')}
            name={'Animation_TransactionSuccess'}
          />
        );
      default:
        return (
          <LottieView
            {...getTestId('LottieView.96867960-0a7b-45a0-9ed7-0ac9b9d3df3b')}
            name={'Animation_TransactionSuccess'}
          />
        );
    }
  };

  const message = () => {
    switch (props.type) {
      case 'topUp':
        return `${props.message}\n ${props.amt} ${Util.Constants.CURRENCY} ${t(
          'successPage.wasSuccessful'
        )}`;
      case 'transfer':
        return `${props.message}\n ${props.amt} ${Util.Constants.CURRENCY} ${t(
          'successPage.wasSuccessful'
        )}`;
      case 'beneficiary':
        return `${props.message}\n ${props.name} ${t(
          'successPage.wasSuccessful2'
        )}`;
      case 'internationalBenef':
        return `${props.message}\n ${props.id} \n ${t(
          'successPage.wasSuccessful'
        )}`;
      case 'requestMoney':
        return `${props.message}\n ${props.id} ${t(
          'successPage.wasSuccessful2'
        )}`;
      case 'changePin':
        return `${props.message}`;
      case 'betweenCards':
        return `${props.message}\n ${props.amt} ${props.currency}  ${t(
          'successPage.wasSuccessful'
        )}`;
      case 'issueNewCard':
        return `${props.message}`;
      case 'sela':
        return `${props.message}`;
      default:
        return `${props.message}\n ${props.amt} ${Util.Constants.CURRENCY} ${t(
          'successPage.wasSuccessful'
        )}`;
    }
  };

  return (
    <GradientContainer
      {...getTestId('GradientContainer.9b33eb38-287d-43ff-a4a9-095671e73922')}
      colors={AppStylesV2.gradiant_color_1}
      style={style.mainContainer}>
      <ScrollView
        {...getTestId('ScrollView.7923b2a6-7a09-4958-b58f-6b2c3527471b')}
        contentContainerStyle={{
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        {typeof props.closeAction === 'function' && (
          <AppHeader
            leftIcon={{icon: 'Cancel', action: props.closeAction}}
            withCurve={false}
            withHeaderIcon={false}
            isTransparent={true}
            style={{backgroundColor: 'transparent'}}
          />
        )}
        <View
          {...getTestId('View.bb25b619-8c5b-40ef-bf80-242c78e7cce8')}
          style={style.animationIcon}>
          {icon()}
        </View>
        <Text
          {...getTestId('Text.b0a7070f-191a-430f-8c13-9b6f047dec0a')}
          size={9}
          weight={'bold'}
          style={style.bigText}>
          {message()}
        </Text>
        <View
          {...getTestId('View.23345bd1-31c3-48ca-ac39-eedf5aebbf15')}
          style={style.lineSeparator}
        />
        <Text
          {...getTestId('Text.1aa5b8a4-baff-4f90-8a1b-de029ddd7437')}
          size={6}
          weight={'regular'}
          style={[style.bigText, {marginBottom: 10}]}>
          {props.date !== undefined
            ? props.date
            : Util?.Functions?.DateTimeFormat(new Date(), true)}
        </Text>
        {props.tabsActions && props.tabsActions.length > 1 ? (
          <TabsActions
            {...getTestId('TabsActions.6ba91008-e271-45d0-93a9-ea0574f10f2d')}
            actions={props.tabsActions}
          />
        ) : null}
        {props.actionButton &&
          props.actionButton.map((butt, index) => {
            return (
              <Button
                label={butt.label}
                type={'primary'}
                loading={false}
                action={butt.action}
                style={[style.backButt, {marginTop: index === 0 ? 100 : 0}]}
                fontStyle={{color: AppStylesV2.button_primary}}
              />
            );
          })}
      </ScrollView>
    </GradientContainer>
  );
};
