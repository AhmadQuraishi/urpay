
import getTestId from 'urpay/utils/getTestId';
import type {FamilyMemberType} from '../../api/family.types';
import {AppHeader} from '../../components/AppHeader';
import PageContainer from '../../components/PageContainer';
import {View} from 'react-native';
import styles from './style';
import Text from '../../components/Text';
import React, {useEffect, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import ParentKidPermissions from './parentKidPermissions';
import {CircleIconView} from '../../components/CircleIconView';
import {Util} from 'urpay/utils';
import {useDispatch} from 'react-redux';
import ParentFreezeKid from './parentFreezeKid';
import {ServicesList_Item} from '../dashboard/serviceList_Item';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from '../../routes/RoutesList';
import Card from '../../components/Card';
import {SetToast} from 'urpay/redux/redux.actions';
import API from '../../api';
import {Loader} from '../../components/Loader';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';

type ParentKidProfileProps = {
  kid: FamilyMemberType,
  navigation: any,
  updateMember: () => void,
};

const ParentKidProfile = (props: ParentKidProfileProps) => {

  const {AppStylesV2} = useTheme();
  const style = useStyle(styles)
  const member = props.kid;
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [loading, setLoading] = React.useState(false);

  const getNameByLocale = () => {
    return i18n.language == 'ar'
      ? member?.nameAr?.fullName
      : member?.nameEn?.fullName;
  };

  const goBack = React.useCallback(() => {
    props.navigation.goBack();
  }, []);

  const readProfileImg = (img) => {
    if (img) {
      return Util.Functions.GetProfileImageURI(img, 'small', true);
    } else {
      return null;
    }
  };

  const updateNotifyMe = async (status: boolean) => {
    try {
      setLoading(true);
      const response = await API.API_Calls.Family.familyProfileManage({
        familyMemberId: props?.kid?.consumerId,
        notifyFamilyHead: status,
      });
      if (response.withError === true) {
        dispatch(SetToast(t('family.isRealError'), 'danger'));
      } else {
        member.notifyFamilyHead = status;
        dispatch(SetToast(t('family.isSuccess'), 'success'));
      }
    } catch (e) {
      console.error('familyProfileManage', e);
      dispatch(SetToast(t('family.isRealError'), 'danger'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer
{...getTestId('PageContainer.269867d4-6b7a-4664-8fd5-bef95b2596e6')}
 withPadding={false} withScroll={false}>
      <AppHeader
        style={{alignItems: 'center'}}
        leftIcon={{icon: 'Back', action: goBack}}
        headerText={t('profile.personalProfile')}
      />

      <PageContainer

{...getTestId('PageContainer.9659a8ed-c068-422e-ac24-0964cb88b5e6')}
        withScroll={true}
        withPadding={true}
        withBottomPadding={false}>
        <View
{...getTestId('View.adfa8ae2-3310-4919-a804-b13f0763f1bb')}
 style={style.profileImgContainer}>
          <CircleIconView

{...getTestId('CircleIconView.0aaf4126-fd24-4536-a596-6d92a774b6cd')}
            withSecure={true}
            forceRefresh={true}
            type={member?.profilePicture ? 'img' : 'text'}
            icon={
              member?.profilePicture
                ? {name: readProfileImg(member?.profilePicture)}
                : {color: AppStylesV2.content_inverted}
            }
            style={{marginBottom: 10, marginTop: 10}}
            size={60}
            bg={Util.Functions.GetNameBgColor(getNameByLocale())}
            label={getNameByLocale()}
          />
        </View>

        <View
{...getTestId('View.c89f5d9b-4e51-4c42-aabb-4af5a1e8a5d8')}
 style={{marginBottom: 40}}>
          <Text

{...getTestId('Text.682b8168-49bf-4b84-8b09-ebaa92b758b4')}
            weight={'bold'}
            color={ AppStylesV2.new_color_52}
            size={10}
            style={style.mainUserName}>
            {getNameByLocale()}
          </Text>
          <Text

{...getTestId('Text.1ed783db-fc35-4521-be75-f2171cf32aff')}
            color={member.isIdValidated ? AppStylesV2.content_positive : AppStylesV2.content_negative}
            size={6}
            style={style.mainUserName}>
            {member.isIdValidated
              ? t('profile.verified')
              : t('profile.pendingVerification')}
          </Text>
        </View>

        <ParentFreezeKid

{...getTestId('ParentFreezeKid.109f206d-68b6-4d6b-9396-c59f46c38fce')}
          kid={member}
          updateNotifyMe={updateNotifyMe}
          updateMember={props.updateMember}
        />
        <Card onPress={() => {}}>
          <ServicesList_Item
            iconName={undefined}
            label={t('parentKidProfile.permissions')}
            action={() =>
              navigation.navigate(PrivateRoutes.DASHBOARD.PARENT_KID_LIMIT, {
                member,
              })
            }
          />
        </Card>
      </PageContainer>
      <Loader
{...getTestId('Loader.1986c2e2-b652-486b-a970-3baccc5edaa8')}
 visible={loading} />
    </PageContainer>
  );
};

export default ParentKidProfile;
