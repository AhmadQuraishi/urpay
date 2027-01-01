// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, ScrollView, StyleSheet} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import PageContainer from '../../../components/PageContainer';
import {AppHeader} from '../../../components/AppHeaderV2';
import {FamilyWalletHeader} from './components/FamilyWalletHeader';
import {useNavigation} from '@react-navigation/core';

import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {FamilyMemberItem} from './components/FamilyMemberItem';
import {DependentProspectItem} from './components/DependentProspectItem';
import {
  getFamilyDependentProspects,
  getFamilyMembers,
} from 'urpay/redux/redux.selectors';
import {useAutoTopupMonthlyData} from '../Hooks/useAutoTopupMonthlyData';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const ViewFamilyWallet = (): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const navigation = useNavigation();

  const familyMembers = useSelector(getFamilyMembers);
  const dependentProspects = useSelector(getFamilyDependentProspects);

  const data = familyMembers;
  const autoTopupMonthDays = useAutoTopupMonthlyData();

  const leftIcon = {icon: 'ArrowLeft', action: navigation.goBack, size: 16};
  const dispatch = useDispatch();

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
  }, []);

  return (
    <PageContainer
      {...getTestId('PageContainer.43011832-db8b-4e9f-8f15-07ed59c80cfd')}
      bgColor={AppStylesV2.background_default}
      withPadding={false}
      withScroll={false}
      style={styles.container}>
      <AppHeader
        leftIcon={leftIcon}
        headerText={t('FamilyWallets.Members.Header')}
        headerTextStyle={styles.headerTextStyle}
        style={styles.headerStyle}>
        <FamilyWalletHeader
          {...getTestId(
            'FamilyWalletHeader.c0f6ad5e-7b32-4088-94b3-051b790adcd2'
          )}
        />
      </AppHeader>

      <ScrollView
        {...getTestId('ScrollView.e5f67d9b-6296-4055-b1a6-370bd3a90bd4')}
        style={{padding: 10}}>
        {familyMembers?.length > 0 &&
          familyMembers?.map((item, index) => (
            <FamilyMemberItem
              {...getTestId(
                'FamilyMemberItem.51135688-37c2-473e-84a5-04a26b039b35'
              )}
              key={item.consumerId}
              item={item}
              index={index}
              autoTopupMonthDays={autoTopupMonthDays}
            />
          ))}
        {dependentProspects.map((item) => (
          <DependentProspectItem
            {...getTestId(
              'DependentProspectItem.6e571106-0b59-4501-807e-732fe3738376'
            )}
            item={item}
            key={item.prospectId}
          />
        ))}
      </ScrollView>
    </PageContainer>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    listStyle: {backgroundColor: AppStylesV2.background_default},
    circle: {
      borderRadius: 42,
      width: 42,
      height: 42,
      backgroundColor: AppStylesV2.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    stepperText: {marginHorizontal: 10},
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: AppStylesV2.tabs_height,
    },
    mainContainer: {
      flex: 1,
      marginTop: 32,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    headerStyle: {paddingTop: 0},
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    stepperContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    cContainer: {
      marginVertical: 10,
      borderRadius: 20,
      backgroundColor: AppStylesV2.background_light,
    },
  });
