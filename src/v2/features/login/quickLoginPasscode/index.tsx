import React, {useMemo, useRef} from 'react';
import {View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';

// Utils
import {Util} from 'urpay/utils';
import {PublicRoutes} from 'src/v2/routes/RoutesList';
import {useStyle} from 'src/Theme/useStyle';

// Components
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import Button from 'src/v2/components/atoms/button';
import {
  BUTTON_TYPES,
  BUTTON_APPEARANCE,
} from 'src/v2/components/atoms/button/constants';
import {IReSendCodeReviewProps} from 'src/v2/components/molecules/resendCodeReview';
import InfoModal, {
  InfoModelRef,
} from 'src/v2/components/templates/sheets/infoModal';

// Hooks
import {useController} from './useController';
import {styles} from './styles';
import AlertBanner from '../../musand/components/alertBanner';
import {PageSpace} from 'urpay/components';
import MaintenanceToast from '../../dashboard/items/others/maintenanceToast';

const QuickLoginPasscode: React.FC = () => {
  // Hooks
  const {t} = useTranslation();
  const navigation = useNavigation<any>();
  const viewStyle = useStyle(styles);

  // Controller
  const {
    submitting,
    onSubmit,
    onForgotPassword,
    removeLogin,
    confirmUnlink,
    unlinkModalRef,
    unlinking,
    canUseBio,
    isOpen,
    showDisclimar,
    incorrectPasscodeCounterRef,
    resetFields,
  } = useController();

  // Refs
  const warningModalRef = useRef<InfoModelRef>(null);
  const lastAttemptModalRef = useRef<InfoModelRef>(null);

  // Header configuration
  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'CUSTOM',
      leftComponent: (
        <Button
          iconName="unlink#revamp"
          onPress={removeLogin}
          type="icon_action"
          iconStroke={viewStyle.iconBlackColor}
        />
      ),
      rightActions: [
        {
          label: {key: 'Dashboard.Language.Header'},
          iconName: 'World#revamp',
          onPress: () => navigation.navigate('Language'),
          iconPosition: 'END',
        },
      ],
      headerLabel: {key: 'LoginReg.LoginPasscode.Title'},
      subTitleProp: {
        label: {key: 'LoginReg.LoginPasscode.Description'},
      },
    }),
    [removeLogin, navigation]
  );

  const resendCodeProps: IReSendCodeReviewProps = useMemo(
    () => ({
      buttonLabel: {key: 'general.forgotYourPassword'},
      onPress: onForgotPassword,
    }),
    [onForgotPassword]
  );

  return (
    <ScreenWithVerificationCode
      headerProps={headerProps}
      bannerProps={{
        component: <MaintenanceToast/>,
      }}
      numberOfFields={4} // Passcode is typically 4 digits
      onSubmit={onSubmit}
      sms={false} // This is passcode, not SMS
      secureText={true} // Hide passcode input
      resendCodeProps={resendCodeProps}
      loading={submitting}
      resetFields={resetFields}>
      {/* Biometric Authentication Section */}
      {canUseBio && (
        <View style={viewStyle.biometricButtonContainer}>
          <Button
            label={{key: 'QuickLogin.Button'}}
            iconName={
              Util.Functions.IsIOS() ? 'FaceID2' : 'FingerPrintPassCode'
            }
            appearance={BUTTON_APPEARANCE.LARGE}
            type={BUTTON_TYPES.SECONDARY_DEFAULT}
            iconFill="transparent"
            onPress={() =>
              navigation.navigate(
                PublicRoutes.AUTHENTICATION.QUICK_LOGIN_CAMERA
              )
            }
          />
        </View>
      )}

      {showDisclimar && (
        <>
          <PageSpace size={40} />
          <AlertBanner
            label={`${t('Login.Passcode.Hint')}${
              incorrectPasscodeCounterRef?.current
            }/3`}
            withRightArrow={false}
          />
        </>
      )}

      {/* Last Attempt Modal */}
      <InfoModal
        sheetSize="S"
        ref={lastAttemptModalRef}
        isOpen={isOpen}
        titleLabel={{key: 'general.warning'}}
        messageLabel={{key: 'Login.Passcode.LastAttempt'}}
        icon={{
          name: 'warning',
          color: 'transparent',
        }}
        primaryButton={{
          label: {key: 'general.forgotYourPassword'},
          action: onForgotPassword,
          type: BUTTON_TYPES.PRIMARY_DEFAULT,
        }}
        secondaryButton={{
          type: BUTTON_TYPES.SECONDARY_DEFAULT,
          label: {key: 'general.cancel'},
          action: () => lastAttemptModalRef.current?.close(),
        }}
      />

      {/* Unlink Device Modal */}
      <InfoModal
        ref={unlinkModalRef}
        isOpen={false}
        titleLabel={{key: 'ProfileSet.Unlink.Title'}}
        messageLabel={{key: 'ProfileSet.Unlink.Description'}}
        icon={{
          name: 'exclamationMarkNoFill',
          color: viewStyle.unlinkIconColor,
          backgroundColor: viewStyle.unlinkIconBackground,
        }}
        primaryButton={{
          label: {key: 'UnlinkDevice.Button'},
          action: confirmUnlink,
          type: BUTTON_TYPES.PRIMARY_DEFAULT,
          loading: unlinking,
          preventAutoClose: true,
        }}
        secondaryButton={{
          label: {key: 'Cancel.Button'},
          action: () => {},
          type: BUTTON_TYPES.SECONDARY_DEFAULT,
          disable: unlinking,
        }}
      />
    </ScreenWithVerificationCode>
  );
};

export default QuickLoginPasscode;
