// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Dimensions, StyleSheet, View} from 'react-native';
import {AppHeader} from '../../../components/AppHeaderV2';
import {useNavigation, useRoute, StackActions} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {PrivateRoutes} from '../../../routes/RoutesList';
import PageContainer from '../../../components/PageContainer';
import {Avatar} from '../../../components/Avatar';
import Text from '../../../components/TextV2';
import _ from 'lodash';
import type {FamilyMemberType} from '../../../api/family.types';
import {Util} from 'urpay/utils';
import Button from '../../../components/ButtonV2';
import {ListItem} from '../../../components/MenuListItem';
import {useDispatch, useSelector} from 'react-redux';
import {AutoTopupModal} from '../../parentControlDashboard/autoTopup/autoTopupModal';
import UnFreezeAccount from '../../parentControlDashboard/UnfreezeAccount';
import API from '../../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useCheckFamily} from 'src/hooks/useCheckFamily';
import style from '../../parentKidProfile/style';
import FreezeAccount from '../../parentControlDashboard/FreezeAccount';
import {getFamilyMembers} from 'urpay/redux/redux.selectors';
import {getKidName} from '../utils';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Item = {
  item: FamilyMemberType,
};

type ModalProps = {
  open: () => void,
} | null;

export const FamilyWalletSettings = (): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(screenStyle);
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const route = useRoute();
  const familyMembers = useSelector(getFamilyMembers);
  const modalRef = React.useRef<ModalProps>(null);
  const unFreezeRef = React.useRef<ModalProps>(null);
  const freezeRef = React.useRef<ModalProps>(null);

  const [switchDisabled, setSwitchDisabled] = React.useState(false);
  const dispatch = useDispatch();
  const {checkFamily} = useCheckFamily();

  const {id} = (route.params: {id: string});

  const [currentKid, setCurrentKid] = React.useState<FamilyMemberType>(
    _.find(familyMembers, ['consumerId', id])
  );

  const topupsData = React.useMemo(
    () => currentKid?.wallets[0]?.autoTopupDetails,
    [currentKid?.wallets[0]?.autoTopupDetails]
  );

  React.useEffect(() => {
    setCurrentKid(_.find(familyMembers, ['consumerId', id]));
  }, [familyMembers, id]);

  const leftIcon = {
    icon: 'ArrowLeft',
    action: () => onGoBack(),
    size: 16,
  };
  const rightIcon = {
    icon: 'Cancel',
    action: () => navigation.dispatch(StackActions.pop(2)),
  };

  const fullName = React.useMemo(() => {
    return getKidName(currentKid);
  }, [currentKid, i18n.language]);

  const updateFamilyStatusMember = async (value: boolean) => {
    try {
      setSwitchDisabled(true);
      const response = await API.API_Calls.Family.updateFamilyStatusMember({
        familyMemberConsumerId: currentKid.consumerId,
        action: value ? 'FREEZE' : 'UNFREEZE',
      });

      if (response.withError === true) {
        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      }
      dispatch(SetToast(t('FamilyW.Unfreeze.SuccessMsg'), 'success'));
      await checkFamily();
    } catch (e) {
      console.error('updateFamilyStatusMember ', e);
      return dispatch(SetToast(API.getErrorMessage(e), 'danger'));
    } finally {
      setSwitchDisabled(false);
    }
  };

  const updateNotifyMe = async (status: boolean) => {
    try {
      setSwitchDisabled(true);
      const response = await API.API_Calls.Family.familyProfileManage({
        familyMemberId: currentKid.consumerId,
        notifyFamilyHead: status,
      });
      if (response.withError === true) {
        dispatch(SetToast(t('family.isRealError'), 'danger'));
      }
      await checkFamily();
    } catch (e) {
      dispatch(SetToast(t('family.isRealError'), 'danger'));
    } finally {
      setSwitchDisabled(false);
    }
  };

  const onAutoTopup = () => {
    if (currentKid.freezed) {
      unFreezeRef.current?.open();
      return;
    }
    navigation.navigate(PrivateRoutes.DASHBOARD.FAMILY_WALLET_AUTO_TOPUP, {
      id: currentKid.consumerId,
    });
    // modalRef.current?.open();
  };
  const onGoBack = () => {
    if (route.params?.refresh) {
      route.params.refresh();
    }
    navigation.goBack();
  };

  const profilePicture = React.useMemo(
    () =>
      currentKid?.profilePicture
        ? Util.Functions.GetProfileImageURI(currentKid?.profilePicture)
        : '',
    [currentKid?.profilePicture]
  );

  const onFreezeToggle = async (value: boolean) => {
    if (!value) {
      freezeRef.current?.open();
      return;
    }
    await updateFamilyStatusMember(value);
  };

  const onUnfreezeAccount = async () => {
    await checkFamily();
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.2c56f0fe-37fb-402c-aad5-4b6b675359f8')}
      bgColor={AppStylesV2.background_default}
      withPadding={false}
      withScroll={false}
      style={styles.container}>
      <AppHeader
        leftIcon={leftIcon}
        rightIcon={[rightIcon]}
        headerText={t('FamilyW.Setting1.Header')}
        headerTextStyle={styles.headerTextStyle}
        style={styles.headerStyle}
      />
      <View
        {...getTestId('View.fce43b2f-5002-4c9e-bebf-5ca349e09bfa')}
        style={styles.subContainer}>
        <View
          {...getTestId('View.eaee233b-0c98-48cb-8deb-403361974b63')}
          style={styles.center}>
          <Avatar
            type={profilePicture ? 'img' : 'text'}
            name={
              profilePicture
                ? profilePicture
                : i18n.language === 'ar'
                  ? currentKid?.nameAr?.fullName
                  : currentKid?.nameEn?.fullName
            }
            size={56}
            bgColor={Util.Functions.GetNameLightBgColor(fullName)}
            color={AppStylesV2.content_inverted}
            disabled
          />
          <Text
            {...getTestId('Text.f5c8c326-a83e-412c-aee9-0501ff060d98')}
            weight="regular"
            size="22"
            numberOfLines={2}
            style={styles.name}>
            {fullName}
          </Text>
          <View
            {...getTestId('View.d0ed8076-0464-4082-8167-97453713d09b')}
            style={[
              styles.statusContainer,
              {
                backgroundColor: currentKid.isIdValidated
                  ? AppStylesV2.content_positive
                  : AppStylesV2.content_negative,
              },
            ]}>
            <Text
              {...getTestId('Text.b7c21655-b16a-472f-a456-b87117c20aa9')}
              color={AppStylesV2.content_inverted}
              size={12}
              style={style.mainUserName}>
              {currentKid.isIdValidated
                ? t('profile.verified')
                : t('profile.pendingVerification')}
            </Text>
          </View>
        </View>
        <View
          {...getTestId('View.f0cfc514-4065-4823-981d-d14e005c4b14')}
          style={{padding: AppStylesV2.page_padding}}>
          <Button
            label={t('AutoTopup.Button')}
            type="secondary"
            icon="Clock"
            action={onAutoTopup}
            disabled={currentKid?.status === 'INACTIVE'}
            iconFill="transparent"
          />

          <ListItem
            index={0}
            {...getTestId('ListItem.70e2eff5-6f40-4a8c-9925-a4b7e1b3f368')}
            rightComponentProps={{
              initialValue: !!currentKid.notifyFamilyHead,
              value: !!currentKid.notifyFamilyHead,
              disabled: switchDisabled,
              upperFunction: updateNotifyMe,
            }}
            type="switch"
            text={t('FWProspect.Settings.Toggle1')}
            subText={{
              text: t('FWProspect.Toggle1.Description'),
              color: AppStylesV2.content_paragraph,
            }}
            subTextProps={{weight: 'light'}}
            icon={{name: 'Bell', bgColor: AppStylesV2.new_color_12}}
            withBorderBottom={true}
            containerStyle={{marginTop: 20}}
          />

          <ListItem
            index={1}
            {...getTestId('ListItem.c1a93e90-d806-4475-80d1-29d1573ca088')}
            rightComponentProps={{
              value: currentKid.freezed,
              disabled: switchDisabled,
              upperFunction: onFreezeToggle,
              enableValue: true,
              onChange: async () => {
                if (currentKid.freezed) {
                  setCurrentKid((state) => ({...state, freezed: false}));
                  await updateFamilyStatusMember(false);
                } else {
                  freezeRef.current?.open();
                }
              },
            }}
            type="switch"
            text={t('FWProspect.Settings.Toggle2')}
            subText={{
              text: t('FWProspect.Toggle2.Description'),
              color: AppStylesV2.content_paragraph,
            }}
            subTextProps={{weight: 'light'}}
            icon={{name: 'Freeze', bgColor: AppStylesV2.primary_turquoise}}
            withBorderBottom={true}
            containerStyle={{marginTop: 20}}
          />

          <ListItem
            index={2}
            {...getTestId('ListItem.4a0f43a0-3071-4770-bc18-b4581e9b3cd9')}
            type="arrow"
            text={t('FWProspect.Settings.Toggle3')}
            subText={{
              text: t('FWProspect.Toggle3.Description'),
              color: AppStylesV2.content_paragraph,
            }}
            subTextProps={{weight: 'light'}}
            onPress={() => {
              if (currentKid.freezed) {
                unFreezeRef.current?.open();
              } else {
                navigation.navigate(PrivateRoutes.DASHBOARD.PARENT_KID_LIMIT, {
                  member: currentKid,
                });
              }
            }}
            icon={{
              name: 'LockV2',
              bgColor: AppStylesV2.sky_blue,
              color: AppStylesV2.content_inverted,
            }}
            withBorderBottom={false}
            containerStyle={{marginTop: 20}}
          />
        </View>
      </View>
      <AutoTopupModal
        {...getTestId('AutoTopupModal.98635d41-5c19-415a-9d9e-09ad9d6fe4ac')}
        ref={modalRef}
        onAutoTopupDeleted={checkFamily}
        onAutoTopupCreated={checkFamily}
        onAutoTopupUpdated={checkFamily}
        member={{...currentKid, topupsData}}
      />

      <UnFreezeAccount
        {...getTestId('UnFreezeAccount.9a3ac557-6523-41fe-81b5-ba10acf8da13')}
        ref={unFreezeRef}
        member={currentKid}
        refreshAction={onUnfreezeAccount}
      />

      <FreezeAccount
        {...getTestId('FreezeAccount.a9219178-5448-4383-b5ef-81efb9cbd885')}
        ref={freezeRef}
        member={currentKid}
        refreshAction={checkFamily}
      />
    </PageContainer>
  );
};
const screenStyle = (AppStylesV2) =>
  StyleSheet.create({
    statusContainer: {
      marginTop: 10,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 8,
      borderRadius: 14,
    },
    subContainer: {marginTop: 32},
    center: {alignItems: 'center'},
    name: {marginTop: 10},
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
      paddingBottom: AppStylesV2.tabs_height * 1.5,
    },
    headerStyle: {paddingTop: 0},
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },
  });
