// @ts-nocheck
import React, {useMemo} from 'react';
import ScreenWithRadioGroup from 'src/v2/components/templates/screens/screenWithRadioGroup';
import {useController} from './useController';
import {useInternationalTransferContext} from '../../context/useInternationalTransferContext';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';

const PurposeOfTransfer: React.FC = () => {
  const context = useInternationalTransferContext();
  const {
    radioGroupProps,
    onNext,
    selectedPurpose,
    isCheckingDetails,
    isValidating,
    purposesLoading,
  } = useController();

  // Header props
  const headerProps: IScreenHeaderProps = useMemo(() => {
    const accountHolderName =
      context?.states?.beneficiaryDetails?.firstName ||
      context?.states?.beneficiaryDetails?.nickname;

    return {
      closeIndicator: 'BOTH',
      headerLabel: {key: 'neopRemitt.Purps.Title1'},
      subTitleLabel: {key: 'neopRemitt.Purps.Des1'},
    };
  }, [context?.states?.beneficiaryDetails]);

  // Footer props
  const footerProps: IScreenFooterProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'General.Next'},
        onPress: onNext,
        disabled:
          !selectedPurpose ||
          isCheckingDetails ||
          isValidating ||
          purposesLoading,
        loading: isCheckingDetails || isValidating,
      },
    }),
    [onNext, selectedPurpose, isCheckingDetails, isValidating, purposesLoading]
  );

  return (
    <ScreenWithRadioGroup
      screenLoader={purposesLoading}
      scrollEnabled={true}
      headerProps={headerProps}
      footerProps={footerProps}
      radioGroupProps={radioGroupProps}
    />
  );
};

export default React.memo(PurposeOfTransfer);
