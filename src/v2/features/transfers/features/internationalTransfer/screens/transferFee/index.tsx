// @ts-nocheck
import React, { useMemo, useRef, useEffect, useCallback } from 'react';
import Screen from 'src/v2/components/templates/screens/screen';
import EmptyView from 'src/v2/components/molecules/emptyView';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import { useStyle } from 'src/Theme/useStyle';
import { styles } from './styles';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import {
  BUTTON_APPEARANCE,
  BUTTON_TYPES,
} from 'src/v2/components/atoms/button/constants';

import { View } from 'react-native';
import InsufficientBalanceModal from 'src/v2/components/templates/sheets/InsufficientBalanceModal';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import Card from 'src/v2/components/atoms/card';
import CellView from 'src/v2/components/molecules/cellView';
import Divider from 'src/v2/components/atoms/divider';
import { useController } from './useController';
import { Util } from 'urpay/utils';
import { useTheme } from 'src/Theme/useTheme';
import SwitchButton from 'src/v2/components/atoms/switchButton';
import { IScreenFooterProps } from 'src/v2/components/molecules/screenFooter';
import { INTERNATIONAL_TRANSFER_CONSTANTS } from '../../constants';
import { useTranslation } from 'react-i18next';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';
import { MTOs } from '../../components';
import { useNavigation } from '@react-navigation/native';
import { PrivateRoutes } from 'src/routes/RoutesList';
import { useInternationalTransferContext } from '../../context';
import { TransferJourneyMode } from '../../types';
import { DIVIDER_TYPES } from 'src/v2/components/atoms/divider/constants';

const TransferFee: React.FC = () => {
  const style = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const {
    accountHolderName,
    onToggleIncludeFees,
    includeFeesAndVatOnSender,
    onNext,
    onTransferNow,
    onDone,
    amount,
    receiverCurrency,
    countryCode,
    headerSubtitle,
    receiverAmountAndCurrency,
    resetTransferFeeState,
    // Display logic from controller
    sarDisplayAmount,
    receiverDisplayAmount,
    fromSAR,

    // Validation
    isNextDisabled,
    isLoading,

    // Estimator mode flags
    isEstimatorMode,
    hasSelectedMTO,
    vCashContent,

    // Country / service block
    blockErrorViewProps,
  } = useController();

  const navigation = useNavigation();
  const context = useInternationalTransferContext();

  // Check if we're in Wallet International mode
  const isGlobalWalletMode =
    context?.states?.journeyMode === TransferJourneyMode.GLOBAL_WALLET;

  // Flag props for SAR currency cell
  const sarFlagProps = useMemo(
    () => ({
      countryIsoCode: INTERNATIONAL_TRANSFER_CONSTANTS.defaultCountryCode,
      size: 42,
      type: 'flat' as const,
    }),
    []
  );

  const headerProps: IScreenHeaderProps = useMemo(() => {
    let formattedSubtitle: string | undefined;

    if (
      headerSubtitle &&
      typeof headerSubtitle === 'object' &&
      'currency' in headerSubtitle
    ) {
      // Format: "{currency} - {deliveryOption}"
      const deliveryOptionLabel = headerSubtitle.deliveryOptionKey
        ? t(headerSubtitle.deliveryOptionKey)
        : '';
      formattedSubtitle = deliveryOptionLabel
        ? `${headerSubtitle.currency} - ${deliveryOptionLabel}`
        : headerSubtitle.currency;
    } else if (headerSubtitle) {
      formattedSubtitle =
        typeof headerSubtitle === 'string' ? headerSubtitle : undefined;
    }

    return {
      closeIndicator: 'BOTH',
      headerLabel: accountHolderName || { key: 'IntTransfer.Providers.Header' },
      subTitleLabel: formattedSubtitle,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accountHolderName, headerSubtitle]);

  // Flag props for receiver currency cell
  const receiverFlagProps = useMemo(
    () => ({
      countryIsoCode: countryCode,
      size: 24,
      type: 'flat' as const,
    }),
    [countryCode]
  );

  const isIncludeXVatEntitled = Util.Functions.IsItemEntitled(
    Util.Constants.ITEM_ENTITLEMENTS.TRANSFER_SHOW_TOGGLE_FEE_VAT
  )?.entitled;

  const footerProps: IScreenFooterProps = useMemo(() => {
    // In estimator mode, show "Transfer Now" and "Done" buttons when MTO is selected
    if (isEstimatorMode) {
      return {
        secondaryButton: {
          label: { key: 'General.Done' },
          onPress: onDone,
          disabled: isLoading,
        },
        primaryButton: {
          label: { key: 'General.Transfer' }, // TODO: Update translation key
          onPress: onTransferNow,
          disabled: isLoading || isNextDisabled,
          loading: isLoading,

        },
        horizontal: true,
      };
    }

    // Default: Show "Next" button (transfer mode or estimator mode without MTO)
    return {
      primaryButton: {
        label: { key: 'General.Next' },
        onPress: onNext,
        disabled: isNextDisabled || isLoading,
        loading: isLoading,
      },
    };
  }, [
    isEstimatorMode,
    hasSelectedMTO,
    onTransferNow,
    onDone,
    onNext,
    isNextDisabled,
    isLoading,
  ]);

  const RIYAL_SYMBOL = '\u{FDFC}';

  if (blockErrorViewProps) {
    return (
      <Screen headerProps={headerProps}>
        <EmptyView {...blockErrorViewProps} />
      </Screen>
    );
  }

  return (
    <>
      <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
        <Card style={style.card}>
          {/* Amount cells */}
          {/* Show SAR cell when:
              - Wallet International mode (always), OR
              - Non-wallet mode and fromSAR = true */}
          {(isGlobalWalletMode || fromSAR) && (
            <CellView
              flag={sarFlagProps}
              amount={sarDisplayAmount}
              title={RIYAL_SYMBOL}
            />
          )}

          {isGlobalWalletMode && (
            <View style={style.globalWalletModeContainer}>
              <Divider type={DIVIDER_TYPES.CELL_DIVIDER} />
              <PageSpace size={16} />
              <Text
                align="end"
                textSize="XXS"
                color={AppStylesV2.content_paragraph}
                label={{ key: 'neopRemitt.willReceive' }}
              />
            </View>
          )}

          {/* Show receiver currency cell when:
              - Wallet International mode (always), OR
              - Non-wallet mode and fromSAR = false */}
          {(isGlobalWalletMode || !fromSAR) && (
            <CellView
              flag={receiverFlagProps}
              title={receiverCurrency}
              amount={receiverDisplayAmount}
              currency={receiverAmountAndCurrency?.currency || receiverCurrency}
            />
          )}
        </Card>

        {isIncludeXVatEntitled && (
          <Card style={style.switchButtonCard}>
            <SwitchButton
              value={includeFeesAndVatOnSender}
              onValueChange={onToggleIncludeFees}
              label={{ key: 'neopRemitt.FeeSend.Toggle1' }}
              subLabel={{ key: 'neopRemitt.FeeSend.Des' }}
              size="medium"
              type="primary"
              switchPosition="end"
              iconColor={AppStylesV2.content_tertiary}
              textSize="M"
              subLebelSize="XS"
              color={AppStylesV2.content_tertiary}
            />
          </Card>
        )}

        <PageSpace />
        {vCashContent && (
          <>
            {vCashContent}
            <PageSpace />
          </>
        )}

        {/* Hide MTO selection UI in Wallet International mode - MTO is auto-selected */}
        {!isGlobalWalletMode && (
          <MTOs label={{ key: 'neopRemitt.FeeSend.Dropdown2' }} />
        )}
      </ScreenWithScroll>
    </>
  );
};

export default React.memo(TransferFee);
