// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {TouchableOpacity, View, ScrollView} from 'react-native';
import {AppHeader} from '../../components/AppHeader';
import styles from './style';
import {ProfilePicture} from '../../components/ProfilePicture';
import Text from '../../components/Text';
import Icon from '../../components/Icons';
import {GradientContainer} from '../../components/GradientContainer';
import {useTranslation} from 'react-i18next';
import {ProgressBar} from '../../components/ProgressBar';
import PageContainer from '../../components/PageContainer';

import {useSelector} from 'react-redux';
import {Util} from 'urpay/utils';
import Card from '../../components/Card';
import {getUserTierDetails, getUserWallets} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {AmountCurrency} from '../../components/AmountCurrency';
import languageUtil from 'urpay/utils/languageUtil';

type Props = {};
export const Profile_Limits = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();

  const userWallets = useSelector(getUserWallets);
  const tierDetails = useSelector(getUserTierDetails);

  const goBack = () => {
    props.navigation.goBack();
  };

  const getTierLevel = () => {
    const tierLevel = userWallets[0].tier;
    switch (tierLevel) {
      case Util.Constants.TIERS_LIST.A:
        return 20;
      case Util.Constants.TIERS_LIST.B:
        return 60;
      case Util.Constants.TIERS_LIST.C:
      case Util.Constants.TIERS_LIST.PAYROLL_ID:
      case Util.Constants.TIERS_LIST.D:
      case Util.Constants.TIERS_LIST.VISITOR:
        return 100;
      default:
        return 20;
    }
  };
  return (
    <PageContainer
      {...getTestId('PageContainer.ad9beba3-629a-4954-8781-43f82ac09826')}
      withPadding={false}>
      <AppHeader
        icon={'Limits'}
        headerText={t('profile.walletBenefits')}
        leftIcon={{icon: 'Back', action: goBack}}
      />
      <PageContainer
        {...getTestId('PageContainer.b5bedd23-87d6-4644-bffa-93a0b86991ea')}
        withScroll={true}
        withPadding={true}
        bgColor={'transparent'}>
        <Card index={0} style={{marginTop: 30}}>
          {tierDetails.allowedTransactionRequestTypes.map(
            (txn, index, list) => {
              const txnCode = txn.transactionRequestTypeCode;
              const maxLimit = txn.maxTransactionAmountLimit;
              return (
                <View
                  {...getTestId(
                    'View.aae7a0f1-1481-48b5-8add-3ee434a52ed0.' + index
                  )}
                  style={{
                    flexDirection: 'row',
                    padding: 14,
                    borderBottomColor: AppStylesV2.border_default,
                    borderBottomWidth: 1,
                  }}>
                  <Text
                    {...getTestId(
                      'Text.7e4c9e80-3dd1-43d8-a546-a85423d3c9fd.' + index
                    )}
                    size={4}
                    style={style.column1}>
                    {t(`general.transactionRequestType.${txnCode}`)}
                  </Text>

                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'flex-start',
                      gap: 4,
                      flex: 1,
                      justifyContent: 'flex-end',
                    }}>
                    <AmountCurrency
                      {...getTestId(
                        'AmountCurrency.99bbb180-7bef-42cd-839a-82582f7a7433'
                      )}
                      currency={t('general.sar')}
                      amount={Util.Functions.MoneyFormat(maxLimit, 0)}
                      amountColor={AppStylesV2.content_paragraph}
                      currencyColor={AppStylesV2.content_paragraph}
                      amountSize={16}
                      currencySize={12}
                      style={{marginTop: languageUtil.isRTL() ? 12 : 0}}
                    />
                    <Text
                      {...getTestId(
                        'Text.15c066fa-241b-4902-bd8e-b0a4cbedaa88.' + index
                      )}
                      size={4}
                      style={{marginTop: languageUtil.isRTL() ? 12 : 0}}
                      color={AppStylesV2.content_paragraph}>
                      /
                    </Text>
                    <Text
                      {...getTestId(
                        'Text.15c066fa-241b-4902-bd8e-b0a4cbedaa88.' + index
                      )}
                      size={4}
                      style={{marginTop: languageUtil.isRTL() ? 0 : 2}}
                      color={AppStylesV2.content_paragraph}>
                      {t('general.perMonth')}
                    </Text>
                  </View>
                </View>
              );
            }
          )}
        </Card>
      </PageContainer>
    </PageContainer>
  );
};
