// @flow

import getTestId from 'urpay/utils/getTestId';
import {StackActions, useNavigation, useRoute} from '@react-navigation/core';
import type {FamilyMemberType} from '../../../../api/family.types';

import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';

import {Util} from 'urpay/utils';
import {Dimensions, StyleSheet, TouchableOpacity, View} from 'react-native';
import PageContainer from '../../../../components/PageContainer';
import {AppHeader} from '../../../../components/AppHeaderV2';
import Text from '../../../../components/TextV2';
import Button from '../../../../components/ButtonV2';
import _ from 'lodash';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {SummeryPageWrapper} from '../../../../components/summaryWrapper';
import {Avatar} from '../../../../components/Avatar';
import Icon from '../../../../components/IconsV2';
import {AmountCurrency} from '../../../../components/AmountCurrency';
import {getKidName} from '../../utils';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Item = {
  item: FamilyMemberType,
};

type ModalProps = {
  open: () => void,
} | null;

const amounts = ['50', '100', '200', '300'];

type Props = {
  onSubmit: () => void | Promise<void>,
};

export const Confirmation = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const route = useRoute();
  const dispatch = useDispatch();
  const state =
    React.useContext<FamilyWalletAddMoneyContext>(MultiStepFlowContext);

  const {
    submitting,
    setSubmitting,
    setMoney,
    money,
    currentKid,
    setActiveStep,
    activeStep,
    total,
  } = state;

  const leftIcon = {
    icon: 'Back',
    action: () => {
      setMoney('');
      setActiveStep(activeStep - 1);
    },
    size: 34,
    fill: AppStylesV2.primary,
    padding: 2,
    style:
      i18n.language === 'ar' ? {transform: [{rotateY: '180deg'}]} : undefined,
  };

  const rightIcon = {
    icon: 'cancel',
    action: () => navigation.dispatch(StackActions.pop(1)),
  };

  const onChangeText = (val: string) => {
    const text = Util.Functions.ConvertDigitsToArabic(val.replace(/٫/g, '.'));
    if (
      text.split('.').length > 2 ||
      text.split('-').length > 1 ||
      text.split(',').length > 1
    ) {
      return; // Ignore the input
    }
    if (text?.split('.')?.[1]?.length > 2) {
      return;
    }
    setMoney(text);
  };

  const isValidAmount = React.useMemo(() => {
    if (
      money?.split('.')?.[1]?.length === 0 ||
      money?.split('-')?.[1]?.length === 0 ||
      money?.split(',')?.[1]?.length === 0
    ) {
      return false;
    }
    return true;
  }, [money]);

  const fullName = !currentKid ? '' : getKidName(currentKid);
  const kidFullName = !currentKid ? '' : getKidName(currentKid);

  if (!currentKid) {
    return null;
  }

  return (
    <PageContainer
      {...getTestId('PageContainer.b53f2966-1528-48f7-ac58-a4fcd9b437c9')}
      withPadding={false}
      withScroll={true}
      withBottomPadding={false}
      style={styles.container}>
      <SummeryPageWrapper
        {...getTestId(
          'SummeryPageWrapper.36b9b6dd-26d1-49ff-b5a4-885db1cf84f0'
        )}>
        <View {...getTestId('View.636bb4da-2ef9-4577-accc-c5915d325f34')}>
          <AppHeader
            leftIcon={leftIcon}
            rightIcon={[rightIcon]}
            headerText={t('Confirmation.Header')}
            type="ACTION"
          />
          <View
            {...getTestId('View.51fbc013-dab1-46e3-8d64-0a04093ad6b0')}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Avatar
              type={currentKid.profilePicture ? 'img' : 'text'}
              name={
                currentKid.profilePicture
                  ? Util.Functions.GetProfileImageURI(currentKid.profilePicture)
                  : fullName
              }
              size={42}
              bgColor={Util.Functions.GetNameLightBgColor(fullName)}
              color={AppStylesV2.content_inverted}
              style={styles.nameContainer}
              disabled={true}
            />
            <Text
              {...getTestId('Text.3c85beba-c1cd-4dde-ae66-345ac9846785')}
              size="20"
              color={AppStylesV2.content_inverted}
              align="center"
              numberOfLines={1}
              style={{marginHorizontal: 20, maxWidth: '60%'}}>
              {kidFullName}
            </Text>
          </View>
          <View
            {...getTestId('View.04ab5473-d09f-402b-a759-0f338b859d5d')}
            style={styles.line}
          />

          <Text
            {...getTestId('Text.6c2dcd31-edb9-427b-9978-a472ed9e19d0')}
            size="10"
            color={AppStylesV2.content_inverted}
            align="center"
            style={{opacity: 0.6}}>
            {t('Confirmation.Title')}
          </Text>

          <View
            {...getTestId('View.87c0592f-161d-4655-a074-d7d3b81c84bf')}
            style={[styles.contentRow, {alignItems: 'center'}]}>
            <AmountCurrency
              {...getTestId(
                'AmountCurrency.8c038316-d4b9-46c9-ba65-65f9ce7b7674'
              )}
              currency={t('general.sar')}
              amount={Util.Functions.MoneyFormat(total)}
              amountColor={AppStylesV2.content_inverted}
              currencyColor={AppStylesV2.content_inverted}
              amountSize={'42'}
              currencySize={'24'}
            />

            <TouchableOpacity
              {...getTestId(
                'TouchableOpacity.489dbab8-7266-48ef-8c93-1cf16a3e4530'
              )}
              style={styles.circle}
              onPress={() => setActiveStep(0)}>
              <Icon
                {...getTestId('Icon.e997e5dd-8726-404d-a121-08c7ff8ac196')}
                name="Edit"
                width={18}
                height={18}
                fill={AppStylesV2.content_inverted}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View
          {...getTestId('View.cd0cbfb9-e814-4123-ab12-aba316f49b81')}
          style={styles.bottomContainer}>
          <Button
            label={t('Confirmation.Button')}
            action={props.onSubmit}
            disabled={submitting}
            loading={submitting}
          />
        </View>
      </SummeryPageWrapper>

      {/*<Loader visible={isLoaderShowing} />*/}
    </PageContainer>
  );
};
const style = (AppStylesV2) =>
  StyleSheet.create({
    contentRow: {
      alignItems: 'baseline',
      justifyContent: 'center',
      flexDirection: 'row',
      marginTop: 16,
    },
    line: {
      height: 1,
      width: '100%',
      backgroundColor: AppStylesV2.background_light,
      opacity: 0.2,
      marginVertical: 16,
    },
    circle: {
      marginTop: 10,
      width: 34,
      height: 34,
      borderRadius: 34,
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 10,
      backgroundColor: AppStylesV2.background_light_10,
    },
    nameContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      width: 40,
      height: 40,
      marginRight: -11,
      backgroundColor: AppStylesV2.new_color_40,
      borderRadius: 48,
    },
    centerRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    rowView: {flexDirection: 'row', marginTop: 32},
    listItem: {
      backgroundColor: AppStylesV2.background_light,
      padding: 10,
      flex: 1,
      marginHorizontal: 4,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 16,
    },
    bottomContainer: {
      flex: 1,
      justifyContent: 'flex-end',
      paddingHorizontal: AppStylesV2.page_padding,
    },
    statusContainer: {
      marginTop: 10,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 8,
      borderRadius: 14,
    },
    subContainer: {
      marginTop: 32,
      flex: 1,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    center: {alignItems: 'center'},
    name: {marginTop: 10},
    listStyle: {backgroundColor: AppStylesV2.background_default},
    stepperText: {marginHorizontal: 10},
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: AppStylesV2.tabs_height * 1.5,
    },
    mainContainer: {
      flex: 1,
      marginTop: 32,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    headerStyle: {paddingTop: 0},
    headerTextStyle: {
      color: AppStylesV2.content_inverted,
      fontWeight: 'normal',
      fontSize: 16,
    },
  });
