import React from 'react';
import Card from 'src/v2/components/atoms/card';
import SwitchButton from 'src/v2/components/atoms/switchButton';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import View from 'src/v2/components/atoms/view';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import useController from './controller';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';
import { useTheme } from 'src/Theme/useTheme';
import Button from 'src/v2/components/atoms/button';

const ProfileSecurity: React.FC = () => {
  const {
    isFaceIdEnabled,
    isShowMyNameEnabled,
    isShowMyProfilePicEnabled,
    isLoading,
    toggleFaceId,
    toggleShowName,
    toggleShowProfilePic,
    ref,
    data,
    handlePrimaryButtonPress,
    unlinkDeviceModalRef,
    unlinkDevice,
    isUnlinking,
  } = useController();

  const viewStyles = useStyle(styles);
  const { AppStylesV2 } = useTheme();

  return (
    <>
      <ScreenWithScroll
        headerProps={{
          headerLabel: { key: 'neopProfile.Security.Title' },
          subTitleLabel: { key: 'neopProfile.Security.Description4' },
          closeIndicator: 'POP',
        }}
      >
        <View style={viewStyles.container}>
          <Card style={viewStyles.card}>
            <SwitchButton
              label={{ key: 'neopProfile.Security.Toggle1' }}
              subLabel={{ key: 'neopProfile.Security.Description1' }}
              value={isFaceIdEnabled}
              onValueChange={toggleFaceId}
            />
            <SwitchButton
              label={{ key: 'neopProfile.Security.Toggle2' }}
              subLabel={{ key: 'neopProfile.Security.Description2' }}
              value={isShowMyNameEnabled}
              onValueChange={toggleShowName}
            />
            <SwitchButton
              label={{ key: 'neopProfile.Security.Toggle3' }}
              subLabel={{ key: 'neopProfile.Security.Description3' }}
              value={isShowMyProfilePicEnabled}
              onValueChange={toggleShowProfilePic}
            />
          </Card>

          <CardDetails data={data} />

          <View style={viewStyles.actionButtonsContainer}>
            <Button
              label={{ key: 'CloseWallet.Button' }}
              onPress={() => ref.current?.open()}
              type={BUTTON_TYPES.NEGATIVE_STATE}
              appearance="button_large"
              iconName="closeWallet#revamp"
              iconFill={AppStylesV2.content_negative}
              style={viewStyles.actionButton}
            />
          </View>
        </View>
      </ScreenWithScroll>
      <InfoModal
        ref={ref}
        icon={{
          name: 'sadFace',
          backgroundColor: AppStylesV2.background_light_negative,
          color: AppStylesV2.content_negative,
        }}
        titleLabel={{ key: 'neopProfile.Close.Title' }}
        messageLabel={{ key: 'neopProfile.Close.Description1' }}
        primaryButton={{
          label: { key: 'CallCustomerCare.Button' },
          action: handlePrimaryButtonPress,
          type: BUTTON_TYPES.NEGATIVE_DARK_STATE,
        }}
        secondaryButton={{
          label: { key: 'Close.Button' },
          action: () => {},
          type: 'secondary_default',
        }}
        isOpen={false}
      />
      <InfoModal
        ref={unlinkDeviceModalRef}
        icon={{
          name: 'exclamationMarkNoFill',
          backgroundColor: AppStylesV2.content_tertiary,
          color: AppStylesV2.content_action,
        }}
        titleLabel={{ key: 'ProfileSet.Unlink.Title' }}
        messageLabel={{ key: 'ProfileSet.Unlink.Description' }}
        primaryButton={{
          label: { key: 'UnlinkDevice.Button' },
          action: unlinkDevice,
          type: BUTTON_TYPES.PRIMARY_DEFAULT,
          loading: isUnlinking,
          preventAutoClose: true,
        }}
        secondaryButton={{
          label: { key: 'Cancel.Button' },
          action: () => {},
          type: BUTTON_TYPES.SECONDARY_DEFAULT,
          disable: isUnlinking,
        }}
        isOpen={false}
      />
    </>
  );
};

export default React.memo(ProfileSecurity);
