// @flow

import getTestId from 'urpay/utils/getTestId';
import {
  Dimensions,
  FlatList,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import Text from '../../components/Text';
import * as React from 'react';
import {Fragment} from 'react';
import {useTranslation} from 'react-i18next';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {Loader} from '../../components/Loader';
import {usePermission} from './usePermission';
import type {
  FamilyMemberType,
  TransactionGroupCodeType,
} from '../../api/family.types';
import PageContainer from '../../components/PageContainer';
import {StackActions, useNavigation, useRoute} from '@react-navigation/core';
import {AppHeader} from '../../components/AppHeaderV2';
import {Util} from 'urpay/utils';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import Button from '../../components/ButtonV2';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {ParentKidPermission} from './parentKidPremissionItem';

type Props = {
  member?: FamilyMemberType,
};

const ParentKidPermissions = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {goBack, dispatch} = useNavigation();
  const {t, i18n} = useTranslation();
  const route = useRoute();
  const {member} = (route.params: {member: FamilyMemberType}) || {};
  const [currentPermission, setCurrentPermission] = React.useState<{
    type: TransactionGroupCodeType,
    value: boolean,
  } | null>(null);

  const {
    permissions,
    loading,
    updatePermissionAPI,
    updateLimit,
    configPermissions,
  } = usePermission({
    member: props.member || member,
  });
  const disablePermissionConfirmModalRef = React.useRef(null);

  const setPermission = (type: TransactionGroupCodeType, value: boolean) => {
    setCurrentPermission({type, value});
    /* WARNING MODAL TO BE DISABLED */
    // if (!value) {
    //   openModal();
    //   return;
    // }
    updatePermissionAPI(type, value);
  };

  /* WARNING MODAL TO BE DISABLED */
  // const closeModal = () => {
  //   disablePermissionConfirmModalRef.current?.close();
  //   setCurrentPermission(null);
  // };

  /* WARNING MODAL TO BE DISABLED */
  // const openModal = () => disablePermissionConfirmModalRef.current?.open();

  const leftIcon = {icon: 'ArrowLeft', action: goBack};

  const rightIcon = {
    icon: 'Cancel',
    action: () => dispatch(StackActions.pop(2)),
    fill: AppStylesV2.primary,
  };

  /* WARNING MODAL TO BE DISABLED */
  // const onDisable = async () => {
  //   if (currentPermission) {
  //     await updatePermissionAPI(
  //       currentPermission.type,
  //       currentPermission.value,
  //     );
  //     closeModal();
  //   }
  // };

  return (
    <PageContainer
      {...getTestId('PageContainer.c32d49b2-ccd7-4c7c-b7d4-91bdd7f188d7')}
      bgColor={AppStylesV2.background_default}
      withPadding={false}
      withScroll={false}
      withBottomPadding={false}
      style={styles.container}>
      <AppHeader
        leftIcon={leftIcon}
        rightIcon={[rightIcon]}
        headerText={t('FWNew.Spending.Header')}
        headerTextStyle={styles.headerTextStyle}
        style={styles.headerStyle}
      />

      <KeyboardAwareScrollView
        {...getTestId(
          'KeyboardAwareScrollView.3cc22c1e-a47f-4fd2-98f8-5091359a60d1'
        )}
        contentContainerStyle={styles.contentContainerStyle}
        enableAutomaticScroll
        enableResetScrollToCoords
        keyboardOpeningTime={0}
        extraScrollHeight={60}
        enableOnAndroid>
        {configPermissions.map((item, index, arr) => (
          <Fragment key={index}>
            <ParentKidPermission
              {...getTestId(
                'ParentKidPermission.7aaf8c54-c49d-4680-a944-190d3adaf2a2'
              )}
              index={index}
              type={item.type}
              savaAction={updateLimit}
              switchAction={setPermission}
              subText={item.subText || ''}
              label={item.label}
              dailyLimit={
                permissions[item.type]?.outgoingDailyLimit === null
                  ? null
                  : {
                      dailyMax: permissions[item.type]?.maxOutgoingDailyLimit,
                      dailySet: permissions[item.type]?.outgoingDailyLimit,
                    }
              }
              monthlyLimit={
                permissions[item.type]?.outgoingMonthlyLimit === null
                  ? null
                  : {
                      monthlyMax:
                        permissions[item.type]?.maxOutgoingMonthlyLimit,
                      monthlySet: permissions[item.type]?.outgoingMonthlyLimit,
                    }
              }
              isEnabled={
                currentPermission && currentPermission.type === item.type
                  ? currentPermission.value
                  : item.isEnabled
              }
              loading={loading}
            />
            {index === arr[arr.length - 1] ? null : (
              <View
                {...getTestId('View.3ee02dec-975c-4386-8be6-507af00fd6c9')}
                style={styles.line}
              />
            )}
          </Fragment>
        ))}
      </KeyboardAwareScrollView>

      {/* WARNING MODAL TO BE DISABLED */}
      {/* <SliderModalV2
        {...getTestId('SliderModalV2.dcd51eac-4ccc-4c45-b6ba-89d8d899252a')}
        ref={disablePermissionConfirmModalRef}
        onClose={() => {
          setCurrentPermission((state) =>
            state ? {...state, value: !state.value} : state,
          );
        }}
        scrollEnabled={false}
        withPaddingBottom={false}
        maxHeight={400}
        bgColor={AppStylesV2.background_default}>
        <View
          {...getTestId('View.cd219f0b-2bfd-4098-b7a2-f503d864b81b')}
          style={{
            paddingHorizontal: 30,
            justifyContent: 'flex-start',
            height: Util.Functions.GetDeviceDimensions().height / 1.68,
            width: '100%',
          }}>
          {currentPermission ? (
            <SuccessNewContainer
              {...getTestId(
                'SuccessNewContainer.c118171c-c54f-4892-b43b-ca8863c951d8',
              )}
              title={t(
                `FWNew.Permissions.Warning.Title.${currentPermission.type}`,
              )}
              message={t(
                `FWNew.Permissions.Warning.Description.${currentPermission.type}`,
              )}
              hideIcon
            />
          ) : null}
          <View
            {...getTestId('View.6b16277b-3fc8-4812-b71e-ceb32a866630')}
            style={{marginTop: 10}}>
            <Button
              label={t('Back.Button')}
              style={{marginTop: 10}}
              type="secondary"
              action={closeModal}
            />
            <PageSpace
              {...getTestId('PageSpace.1c5074a9-8d27-4a9a-b71e-ce2a1a46003e')}
            />
            <Button
              label={t('Disable.Button')}
              style={{marginTop: 10}}
              type="primary"
              action={onDisable}
            />
          </View>
        </View>
      </SliderModalV2> */}

      <Loader
        {...getTestId('Loader.91437994-58ec-4f16-b999-b23496e63dc2')}
        visible={loading}
      />
    </PageContainer>
  );
};

export default ParentKidPermissions;

const style = (AppStylesV2) =>
  StyleSheet.create({
    contentContainerStyle: {
      padding: 22,
      paddingBottom: AppStylesV2.tabs_height,
    },
    line: {
      borderBottomColor: AppStylesV2.border_default,
      borderBottomWidth: 1,
    },
    container: {
      height: Dimensions.get('window').height,
    },
    headerStyle: {paddingTop: 0},
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },
  });
