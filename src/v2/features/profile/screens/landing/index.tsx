import { memo, useCallback, useMemo } from 'react';
import View from 'src/v2/components/atoms/view';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import styles from './styles';
import { useStyle } from 'src/Theme/useStyle';
import Avatar from 'src/v2/components/atoms/avatar';
import useController from './controller';
import Text from 'src/v2/components/atoms/text';
import ProfileDataView from '../../components/profileData';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import Button from 'src/v2/components/atoms/button';
import { useTheme } from 'src/Theme/useTheme';
import { getBuildNumber, getVersion } from 'react-native-device-info';
import { useThemeBackground } from 'src/Theme/useThemeBackground';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useNavigation } from '@react-navigation/native';
import HiveComponent from 'src/v2/features/hive/components/HiveComponent';
import ShareCard from 'src/v2/features/discover/components/shareCard';
import { Util } from 'urpay/utils/index';
import ConsumerStatusTag from '../../components/consumerStatusTag';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';
import UnlinkParentButton from './components/UnlinkParentButton';
import AppContext from 'src/util/AppContext.ts';

const LandingScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();

  const {
    avatarProps,
    userPhoneNumber,
    userName,
    profileData,
    profileCardDetails,
    walletCardDetails,
    onLogOut,
    onConfirmLogOut,
    logoutModalRef,
    isLoading,
    hiveTrigger,
    setHiveTrigger,
    navigateToInvite,
    codePushLabel,
  } = useController();
  const themeBackground = useThemeBackground();
  const hiveDispositionCodes = useMemo(
    () => [Util.Constants.HIVE_SURVEY_CODES.HIVE_NPS_SURVEY_MANUAL],
    []
  );
  const navigation = useNavigation<any>();

  const navigateToScan = useCallback(() => {
    navigation.navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.W2W_TRANSFER, {
      screen: PrivateRoutes.TRANSFERS.W2W_TRANSFER.QR_CODE,
      params: { initialTab: 'receive' },
    });
  }, [navigation]);

  const headerProps: IScreenHeaderProps = useMemo(() => {
    return {
      closeIndicator: 'POP',
      type: 'action',
      rightActions: [
        {
          iconName: 'QRIcon',
          onPress: navigateToScan,
          type: 'icon_button',
        },
      ],
    };
  }, [AppStylesV2, navigateToScan]);

  const profileDataView = useMemo(() => {
    if (profileData.length === 1 && profileData[0]?.id === 'invite') {
      return (
        <ShareCard
          imageProps={{
            name: 'invite_reward',
            style: viewStyle.inviteImage,
          }}
        />
      );
    }
    return (
      <View style={viewStyle.profileDataContainer}>
        {profileData.map((item) => (
          <ProfileDataView {...item} key={item.id} skeleton={isLoading} />
        ))}
      </View>
    );
  }, [profileData, isLoading, viewStyle]);

  return (
    <ScreenWithScroll
      headerProps={headerProps}
      disableBottomPadding
      backgroundProps={{
        lottieProps: {
          name: themeBackground,
          withGradient: true,
        },
      }}
      refreshable={false}
    >
      <View style={viewStyle.container}>
        <View style={viewStyle.avatarContainer}>
          <Avatar {...avatarProps} />
          <View style={viewStyle.phoneNumberContainer}>
            <ConsumerStatusTag />
            <Text
              label={userName}
              color={AppStylesV2.content_inverted}
              textSize="XXL"
              align="center"
            />
            <Text
              label={userPhoneNumber}
              align="center"
              textSize="M"
              color={AppStylesV2.content_inverted}
            />
          </View>
        </View>

        {profileDataView}

        <CardDetails
          header={{ label: { key: 'neopProfile.PersonalDtets.Section1' } }}
          data={profileCardDetails}
        />
        <CardDetails
          header={{ label: { key: 'neopProfile.PersonalDtets.Section2' } }}
          data={walletCardDetails}
        />
        {AppContext.isKidMode() && <UnlinkParentButton />}
        <Button
          label={{ key: 'LogOut.IconicButton' }}
          iconName="logout#revamp"
          iconFill={AppStylesV2.content_negative}
          type="negative_text_state"
          onPress={onLogOut}
        />

        <View style={viewStyle.versionContainer}>
          <Text
            label={{ key: 'general.version' }}
            color={AppStylesV2.content_paragraph}
            textSize="S"
          />
          <Text
            label={getVersion()}
            color={AppStylesV2.content_paragraph}
            textSize="S"
          />
          <Text
            label={{ key: 'general.build' }}
            color={AppStylesV2.content_paragraph}
            textSize="S"
          />
          <Text
            label={getBuildNumber()}
            color={AppStylesV2.content_paragraph}
            textSize="S"
          />

          <Text
            label={`${codePushLabel}`}
            color={AppStylesV2.content_paragraph}
            textSize="S"
          />
        </View>
      </View>
      <HiveComponent
        hiveTrigger={hiveTrigger}
        setHiveTrigger={setHiveTrigger}
        dispositionCodes={hiveDispositionCodes}
      />
      <InfoModal
        ref={logoutModalRef}
        isOpen={false}
        titleLabel={{ key: 'Pro&More.Logout.Title1' }}
        messageLabel={{ key: 'Pro&More.Logout.Des1' }}
        icon={{
          name: 'logout#revamp',
          color: AppStylesV2.content_action,
          backgroundColor: AppStylesV2.content_tertiary,
        }}
        primaryButton={{
          label: { key: 'Logout.Button' },
          action: onConfirmLogOut,
          type: BUTTON_TYPES.PRIMARY_DEFAULT,
        }}
        secondaryButton={{
          label: { key: 'Cancel.Button' },
          action: () => {},
          type: BUTTON_TYPES.SECONDARY_DEFAULT,
        }}
      />
    </ScreenWithScroll>
  );
};

export default memo(LandingScreen);
