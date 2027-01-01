import React, {useEffect, useMemo, useRef} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import InputField from 'src/v2/components/atoms/inputField';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import styles from './styles';
import {useController} from './useController';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';

const OneTimeTransferScreen: React.FC = () => {
  const {
    mobileNumber,
    setMobileNumber,
    handleSubmit,
    submitting,
    isValidMobile,
    showNonUrpayInfo,
    handleNonUrpayContinue,
    handleNonUrpayCancel,
  } = useController();
  const style = useStyle(styles);
  const inputRef = useRef<any>(null);

  useEffect(() => {
    setTimeout(() => {
      inputRef.current?.focus();
    }, 300);
  }, []);

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      headerLabel: {key: 'neopRemit.ToTran.Title2'},
      subTitleLabel: {key: 'neopRemit.ToTran.Des2'},
      closeIndicator: 'POP',
    }),
    []
  );

  const footerProps: IScreenFooterProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'General.Next'},
        onPress: handleSubmit,
        loading: submitting,
        disabled: !isValidMobile || submitting,
      },
    }),
    [handleSubmit, submitting, isValidMobile]
  );

  const handleMobileChange = (value: string) => {
    // Allow only digits - user can type freely in any format
    const digitsOnly = value.replace(/[^0-9]/g, '');
    setMobileNumber(digitsOnly);
  };

  return (
    <>
      <ScreenWithScroll
        enableKeyboardAvoidance
        headerProps={headerProps}
        footerProps={footerProps}>
        <InputField
          ref={inputRef}
          value={mobileNumber}
          onTextChange={handleMobileChange}
          placeholder={{key: 'neopRemit.ToTran.Label1'}}
          keyboardType="phone-pad"
          //  maxLength={14}
          style={style.input}
        />
      </ScreenWithScroll>
      <InfoModal
        isOpen={showNonUrpayInfo}
        onClose={handleNonUrpayCancel}
        titleLabel={{key: 'neopRemit.Recip.Title1'}}
        messageLabel={{
          key: 'neopRemit.Recip.Description1',
        }}
        icon={{name: 'information'}}
        primaryButton={{
          label: {key: 'TransferAnyway.Button'},
          action: handleNonUrpayContinue,
          disable: false,
          type: 'primary_default',
        }}
        secondaryButton={{
          label: {key: 'Discard.Button'},
          action: handleNonUrpayCancel,
          disable: false,
          type: 'secondary_default',
        }}
      />
    </>
  );
};

export default React.memo(OneTimeTransferScreen);
