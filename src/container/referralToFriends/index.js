// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import Text from '../../components/Text';
import {Util} from 'urpay/utils';
import Card from '../../components/Card';
import {AppHeader} from '../../components/AppHeader';
import {useTranslation} from 'react-i18next';
import PageContainer from '../../components/PageContainer';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch, useSelector} from 'react-redux';
import {TouchableOpacity} from 'react-native-gesture-handler';
import Icon from '../../components/Icons';
import styles from './style';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import Clipboard from '@react-native-clipboard/clipboard';
import API from '../../api';
import {Loader} from '../../components/Loader';

import {getUserConsumerId} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {getInviteFriendLink} from '../rewards/hooks/useLink';

export const ReferralToFriends = (props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {height, width} = Util.Functions.GetDeviceDimensions();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [link, setLink] = React.useState();
  const [users, setUsers] = React.useState({count: 0, amount: 0});
  const [submitting, setSubmitting] = React.useState(false);

  const userConsumerId = useSelector(getUserConsumerId);

  React.useEffect(() => {
    getLink();
    getReffearalDetails();
  }, []);

  const getLink = async () => {
    getInviteFriendLink(userConsumerId)
      .then((inviteUrl) => {
        setLink(inviteUrl);
      })
      .catch((error) =>
        dispatch(SetToast(API.getErrorMessage(error.errorCode), 'warning'))
      );
  };

  const getReffearalDetails = async () => {
    setSubmitting(true);
    try {
      let details = await API.API_Calls.Transfers.referralGiftsHistory({
        latestOnly: true,
      });

      if (details.withError === true) {
        dispatch(SetToast(API.getErrorMessage(details.errorCode), 'danger'));
        setSubmitting(false);
        return;
      } else {
        let userDetails = {
          count: details.body?.totalParentOnlyGiftsCount,
          amount: details.body?.totalRefererGiftsAmount,
        };
        setUsers(userDetails);
        setSubmitting(false);
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      setSubmitting(false);
      return;
    }
  };

  const copyItem = () => {
    Clipboard.setString(link);
    dispatch(SetToast(t('InviteFriend.linkCopied'), 'success'));
  };
  const shareApp = async () => {
    Util.Functions.Share(t('InviteFriend.shareMessage', {link: link}));
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.d0d29cfb-8f89-40ab-85f8-9db213de5617')}
      withPadding={false}
      withScroll={false}>
      <AppHeader
        headerText={t('InviteFriend.InviteFriend')}
        leftIcon={{icon: 'Back', action: () => props.navigation.goBack()}}
      />
      <PageContainer
        {...getTestId('PageContainer.0ca837a8-6913-412b-86c9-943b57d9ff13')}
        withBottomPadding={false}
        withScroll={true}>
        <Card
          style={{
            alignItems: 'center',
            marginTop: 15,
            padding: AppStylesV2.page_padding,
          }}>
          <Icon
            {...getTestId('Icon.d5a72c95-1304-43cd-bd5e-1e1240855513')}
            name={'MegaPhone'}
            height={100}
            width={100}
            style={{marginTop: 20}}
          />
          <View
            {...getTestId('View.fbb91d96-c979-4297-b762-4e6be9c07659')}
            style={{
              width: '100%',
              alignItems: 'center',
              //padding: 15,
            }}>
            <Text
              {...getTestId('Text.a3393c52-2f8c-411b-9633-080c711ae563')}
              size={20}
              weight={'bold'}
              style={{marginTop: 35, marginBottom: 10}}>
              {t('InviteFriend.InviteYourFriend')}
            </Text>
            <Text
              {...getTestId('Text.8062b7df-a9c0-4acf-bbf5-dec571f3b41f')}
              size={6}
              weight={'regular'}
              style={{marginVertical: 10, textAlign: 'center'}}
              color={AppStylesV2.content_paragraph}>
              {t('InviteFriend.InviteFriendMessage1')}{' '}
              <Text
                {...getTestId('Text.f4cb8bd3-4b57-4577-b943-ea4f5a5ddc46')}
                size={6}
                weight={'bold'}
                color={AppStylesV2.content_paragraph}>
                {t('InviteFriend.giftAmount')}
              </Text>{' '}
              {t('InviteFriend.InviteFriendMessage2')}
            </Text>
            <View
              {...getTestId('View.8e730e3a-eba1-4871-b52a-7babb75111c9')}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: 20,
              }}>
              <View
                {...getTestId('View.6fa6c0ea-4e59-4168-ac1e-9f2e2b6ca129')}
                style={style.linkContainer}>
                {link === undefined ? (
                  <ActivityIndicator
                    {...getTestId(
                      'ActivityIndicator.6a834239-e05f-4733-8642-fdd99aa85deb'
                    )}
                  />
                ) : (
                  <TouchableOpacity
                    {...getTestId(
                      'TouchableOpacity.d879c8a6-fe8b-40e3-952c-d48083dea926'
                    )}
                    style={{
                      alignItems: 'center',
                      justifyContent: 'space-around',
                      flexDirection: 'row',
                    }}
                    onPress={copyItem}>
                    <Text
                      {...getTestId(
                        'Text.65a2f734-5ea0-4171-a97b-dbc63f986924'
                      )}
                      color={AppStylesV2.content_paragraph}
                      size={4}
                      style={{width: '80%'}}>
                      {link}
                    </Text>
                    <Icon
                      {...getTestId(
                        'Icon.db386217-a9b7-429e-95e0-6eae51ad3370'
                      )}
                      name={'Copy'}
                      width={20}
                      height={20}
                      fill={AppStylesV2.content_inverted}
                    />
                  </TouchableOpacity>
                )}
              </View>
              <TouchableOpacity
                {...getTestId(
                  'TouchableOpacity.e9c16e7c-f096-4923-a1fa-22e022e0ab3c'
                )}
                onPress={shareApp}
                style={{
                  backgroundColor: AppStylesV2.secondary_yellow,
                  width: 60,
                  height: 45,
                  borderRadius: AppStylesV2.border_radius,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Icon
                  {...getTestId('Icon.2e91bce6-15b6-46d4-901c-db7e645d49a6')}
                  name={'ShareLink'}
                  width={25}
                  height={25}
                />
              </TouchableOpacity>
            </View>
            <View
              {...getTestId('View.d4057856-c753-4851-bea3-61653abdef0a')}
              style={style.amountContainer}>
              <Text
                {...getTestId('Text.34c1b0d6-fe08-40c0-bc28-3c90f0b5e754')}
                color={AppStylesV2.content_paragraph}
                size={4}
                weight={'bold'}
                style={{marginBottom: 10}}>
                {t('InviteFriend.youEarn')}
              </Text>
              <View
                {...getTestId('View.e0591824-23ca-4fe4-83c4-d814df98d531')}
                style={style.amount}>
                <Text
                  {...getTestId('Text.8b1c1542-eef0-4775-870f-0dbd04324ae7')}
                  size={35}
                  style={{marginBottom: -10, marginRight: 5}}
                  weight={'light'}>
                  {users?.amount}
                </Text>
                <Text
                  {...getTestId('Text.9d84e7ee-52a7-4510-a6f4-bb81ef2f65fd')}
                  size={8}
                  weight={'bold'}>
                  {t('general.sar')}
                </Text>
              </View>
              <Text
                {...getTestId('Text.8ad1ad1f-49b0-4950-9792-366697fe5b48')}
                color={AppStylesV2.content_paragraph}
                size={4}
                style={{marginTop: 20}}
                weight={'regular'}>
                {t('InviteFriend.registeredUsers', {users: users?.count})}
              </Text>
            </View>
          </View>
        </Card>
      </PageContainer>
      <Loader
        {...getTestId('Loader.24d74107-ceb9-4284-8b59-88e3344134fe')}
        visible={submitting}
      />
    </PageContainer>
  );
};
