// @flow
import {
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {AppHeader} from '../../AppHeaderV2';
import {CardWithIcon} from '../../CardWithIcon';
import Modal from 'react-native-modal';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Text from '../../TextV2';
import {Avatar} from '../../Avatar';
import {useNavigation} from '@react-navigation/core';
import {Util} from 'urpay/utils';
import {useSelector} from 'react-redux';
import {
  getUserTierCode,
  getUserTierDetails,
  getUserUpgradeConsumerRules,
  getUserWallets,
} from 'urpay/redux/redux.selectors';

import {PrivateRoutes} from '../../../routes/RoutesList';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type IProps = {
  onOptionPress: (pageKey: any, name: string) => void,
  headerBgColor?: string,
};

const MoreHeader = ({onOptionPress, headerBgColor}: IProps): any => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const {bottom} = useSafeAreaInsets();
  const {width, height} = useWindowDimensions();
  const [isRequestListVisible, setRequestListVisible] = useState(false);
  const userWallets = useSelector(getUserWallets);
  const upgradeConsumerRules = useSelector(getUserUpgradeConsumerRules);
  const tierDetails = useSelector(getUserTierDetails);
  const tierCode = useSelector(getUserTierCode);
  const isKidAccount = React.useMemo(
    () => ['EXTERNAL_FAMILY', 'FAMILY'].includes(tierCode),
    [tierCode]
  );

  const navigation = useNavigation();
  const onRewardsPress = () => {
    onOptionPress(undefined, 'rewards');
  };

  const onRequestListOpenPress = () => {
    setRequestListVisible(true);
  };

  const onRequestListClosePress = () => {
    setRequestListVisible(false);
  };

  const onMoneyRequestPress = () => {
    onRequestListClosePress();
    onOptionPress(undefined, 'mainRequestsList');
  };

  const onWalletLinkPress = () => {
    onRequestListClosePress();
    onOptionPress(undefined, PrivateRoutes.FAMILY_REQUEST.FAMILY_LANDING);
  };

  const isARBPendingAccount = React.useMemo(
    () =>
      upgradeConsumerRules?.familyLinkPendingRequestCategory ===
        'EXTERNAL_LINK_TO_FAMILY' || tierDetails.code === 'EXTERNAL_FAMILY',
    [upgradeConsumerRules?.familyLinkPendingRequestCategory, tierDetails.code]
  );

  let servicesList = [
    {
      name: 'RequestList',
      iconName: 'RequestList',
      iconType: 'icon',
      label: t('general.requestList'),
      iconBgColor: AppStylesV2.new_color_25,
      iconFill: AppStylesV2.content_inverted,
      labelSize: 14,
      contentColor: AppStylesV2.content_inverted,
      opacityType: 'whiteOpacity',
      style: {width: '100%'},
      onPress: onRequestListOpenPress,
    },
    {
      name: 'Rewards',
      iconName: 'RewardStar',
      iconType: 'icon',
      label: t('Rewards.IconicButton'),
      iconBgColor: AppStylesV2.new_color_22,
      iconFill: AppStylesV2.content_inverted,
      labelSize: 14,
      contentColor: AppStylesV2.content_inverted,
      opacityType: 'whiteOpacity',
      style: {width: '100%'},
      onPress: onRewardsPress,
    },
    {
      name: 'Rewards',
      iconName: 'HelpCenter',
      iconType: 'icon',
      label: t('Help&Sup.Center.Header'),
      iconBgColor: AppStylesV2.background_positive,
      iconFill: AppStylesV2.content_inverted,
      labelSize: 14,
      contentColor: AppStylesV2.content_inverted,
      opacityType: 'whiteOpacity',
      style: {width: '100%'},
      onPress: () => navigation.navigate(PrivateRoutes.HELP_CENTER),
    },
    /*
    {
      name: 'Beneficiaries',
      iconName: 'GroupOfPeople',
      iconType: 'icon',
      label: t('Beneficiaries.IconicButton'),
      iconBgColor: AppStylesV2.new_color_26,
      iconFill: AppStylesV2.content_inverted,
      labelSize: 14,
      contentColor: AppStylesV2.content_inverted,
      opacityType: 'whiteOpacity',
      style: {width: '100%'},
      onPress: onBeneficiariesPress,
    },*/
  ].filter((value) => (value.name === 'Beneficiaries' ? !isKidAccount : true));

  // const visitorOption = _.filter(servicesList, (item) => {
  //   return (
  //     item.label !== t('general.requestList') &&
  //     item.label !== t('Rewards.IconicButton')
  //   );
  // });
  // servicesList =
  //   userWallets?.[0].tier === Util.Constants.TIERS_LIST.VISITOR
  //     ? visitorOption
  //     : servicesList;
  return (
    <React.Fragment>
      {/*<GradientContainer*/}
      {/*  colors={AppStylesV2.gradiant_color_1}*/}
      {/*  style={{*/}
      {/*    borderBottomLeftRadius: 20,*/}
      {/*    borderBottomRightRadius: 20,*/}
      {/*  }}>*/}
      {/*  <SquircleView*/}
      {/*    style={[*/}
      {/*      styles.headerContainer,*/}
      {/*      {*/}
      {/*        backgroundColor:*/}
      {/*          headerBgColor || styles.headerContainer.backgroundColor,*/}
      {/*      },*/}
      {/*    ]}*/}
      {/*    squircleParams={{*/}
      {/*      cornerSmoothing: 1,*/}
      {/*      cornerRadius: 20,*/}
      {/*      fillColor: 'transparent',*/}
      {/*    }}>*/}
      {/*    <View>*/}
      <AppHeader
        headerText={`${t('Home.More.Header')}`}
        type="ACTION"
      />
      {userWallets[0].tier === Util.Constants.TIERS_LIST.VISITOR ||
      (userWallets[0].tier === Util.Constants.TIERS_LIST.A &&
        !(
          upgradeConsumerRules.hasPendingLinkToFamilyRequest ||
          upgradeConsumerRules.requiresParentVerification
        )) ? null : (
        <View style={styles.subHeaderContainer}>
          {servicesList.map((service, index) => {
            return (
              <View
                key={`More-Header-${index}`}
                style={{
                  flex: 1,
                  marginEnd: 4,
                }}>
                <CardWithIcon
                  icon={service.iconName}
                  iconType={service.iconType}
                  label={service.label}
                  iconBgColor={service.iconBgColor}
                  iconFill={service.iconFill}
                  labelSize={service.labelSize}
                  contentColor={service.contentColor}
                  type={service.opacityType}
                  style={service.style}
                  onPress={service.onPress}
                />
              </View>
            );
          })}
        </View>
      )}
      {/*    </View>*/}
      {/*  </SquircleView>*/}
      {/*</GradientContainer>*/}
      <Modal
        isVisible={isRequestListVisible}
        style={styles.modal}
        backdropColor={AppStylesV2.new_color_1}
        onBackdropPress={onRequestListClosePress}>
        <View
          style={[
            {
              width: width,
            },
            styles.requestModalParentContainer,
          ]}>
          <View style={styles.modalHeader}>
            <View style={styles.bar} />
            <View>
              <Text size="24" color={AppStylesV2.content_heading}>
                {t('Request.PopUpTitle')}
              </Text>
            </View>
          </View>
          <View
            style={[
              styles.requestModalChildContainer,
              {paddingBottom: 32 + bottom},
            ]}>
            <View>
              <View
                style={[
                  styles.subHeaderContainer,
                  isARBPendingAccount ? {justifyContent: 'center'} : undefined,
                ]}>
                <View
                  style={{
                    flex: isARBPendingAccount ? undefined : 1,
                    flexGrow: isARBPendingAccount ? 0.25 : undefined,
                    marginEnd: 4,
                  }}>
                  <RequestListCard
                    icon={'dashboard#MoneyRequest'}
                    label={t('MoneyReq.IcnoicButton')}
                    iconBgColor={AppStylesV2.primary_turquoise}
                    labelSize={14}
                    contentColor={AppStylesV2.content_heading}
                    onPress={onMoneyRequestPress}
                  />
                </View>

                {isARBPendingAccount ? null : (
                  <View
                    style={{
                      flex: 1,
                      marginStart: 4,
                    }}>
                    <RequestListCard
                      icon="Family"
                      label={t('LinkingReq.IcnoicButton')}
                      iconBgColor={AppStylesV2.background_action}
                      labelSize={14}
                      contentColor={AppStylesV2.content_heading}
                      onPress={onWalletLinkPress}
                    />
                  </View>
                )}
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </React.Fragment>
  );
};

type RequestListProps = {
  icon: string,
  iconBgColor: string,
  onPress: () => void,
  contentColor: string,
  labelSize?: number,
  label?: string,
};
const RequestListCard = ({
  icon,
  iconBgColor,
  onPress,
  ...props
}: RequestListProps) => {
  const {AppStylesV2} = useTheme();
  return (
    <View
      {...getTestId('View.' + icon)}
      style={{
        borderRadius: 16,
        width: '100%',
      }}>
      <TouchableOpacity
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          height: 114,
          width: '100%',
          backgroundColor: AppStylesV2.background_default,
          borderRadius: 16,
        }}
        onPress={onPress}>
        <Avatar
          type={'icon'}
          withSecure={true}
          name={icon}
          size={42}
          onPress={onPress}
          bgColor={iconBgColor}
          color={AppStylesV2.content_inverted}
        />
        <View style={{marginTop: 5}} />
        <Text
          color={props.contentColor}
          numberOfLines={2}
          size={props.labelSize}
          align={'center'}>
          {props.label}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default MoreHeader;

const style = (AppStylesV2) =>
  StyleSheet.create({
    requestModalParentContainer: {
      borderTopStartRadius: 24,
      backgroundColor: AppStylesV2.background_light,
      borderTopEndRadius: 24,
    },
    requestModalChildContainer: {
      paddingHorizontal: 10,
      paddingBottom: 16,
    },
    modalHeader: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 8,
    },
    bar: {
      backgroundColor: AppStylesV2.primary,
      height: 4,
      width: 80,
      opacity: 0.3,
      borderRadius: 100,
      marginBottom: 32,
    },
    modal: {
      justifyContent: 'flex-end',
      margin: 0,
    },
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
      paddingTop: StatusBar.currentHeight,
    },
    headerContainer: {
      backgroundColor: AppStylesV2.primary,
      borderBottomLeftRadius: 20,
      borderBottomRightRadius: 20,
    },
    subHeaderContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingTop: 32,
    },
  });
