import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { mmkvStorage } from 'src/hooks/mmkv';
import { Util } from 'src/util';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import BottomSheet, {
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import AvatarView from 'src/v2/components/atoms/avatar';
import Button from 'src/v2/components/atoms/button';
import CheckView from 'src/v2/components/atoms/checkView';
import Text from 'src/v2/components/atoms/text';
import Title from 'src/v2/components/atoms/title';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import View from 'src/v2/components/atoms/view';
import Loader from 'src/v2/components/atoms/loader';
import ErrorView from 'src/v2/components/molecules/errorView';
import { useJourneyOverview } from '../../hooks/useJourneyOverview';
import VCashUtils from '../../utils';
import VCashProgressServiceRow from '../vCashProgressServiceRow';
import styles from './styles';

export type VCashConfirmationModalRef = Pick<BottomSheetRef, 'open' | 'close'>;

export interface VCashConfirmationModalProps {
  /** The caller handles confirmation and closes the sheet when appropriate. */
  onConfirm: () => void;
  onCancel?: () => void;
  onClose?: () => void;
}

const VCashConfirmationModal = forwardRef<
  VCashConfirmationModalRef,
  VCashConfirmationModalProps
>(({ onConfirm, onCancel, onClose }, ref) => {
  const sheetRef = useRef<BottomSheetRef>(null);
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const { data, loading, errorProps } = useJourneyOverview();
  const canConfirm = !!data && !loading && !errorProps;

  const open = useCallback(async () => {
    let skipConfirmation =
      mmkvStorage.getBoolean(
        Util.Constants.MMKV_KEYS.V_CASH_CONFIRMATION_HIDE_PREFIX
      ) === true;
    if (skipConfirmation && canConfirm) {
      onConfirm();
      return;
    }
    setDontShowAgain(false);
    sheetRef.current?.open();
  }, [onConfirm, canConfirm]);

  const close = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const handleClose = useCallback(() => {
    onClose?.();
  }, [onClose]);

  useImperativeHandle(ref, () => ({ open, close }), [open, close]);

  const cancel = useCallback(() => {
    close();
    onCancel?.();
  }, [close, onCancel]);

  const toggleDontShowAgain = useCallback(
    () => setDontShowAgain((checked) => !checked),
    []
  );

  const confirm = useCallback(async () => {
    if (dontShowAgain) {
      mmkvStorage.set(
        Util.Constants.MMKV_KEYS.V_CASH_CONFIRMATION_HIDE_PREFIX,
        true
      );
    }
    onConfirm();
  }, [dontShowAgain, onConfirm]);

  const contentStyle = useMemo(
    () => [
      viewStyle.content,
      { paddingBottom: insets.bottom + AppStylesV2.page_padding },
    ],
    [viewStyle.content, insets.bottom, AppStylesV2.page_padding]
  );
  const rows = useMemo(() => {
    const services = VCashUtils.GetServices();
    return Object.values(services).flatMap((service) => {
        const journey = data?.services.find((item) => item.id === service.id);
        if (!journey) {
          return [];
        }
        const progress = VCashUtils.GetProgress(
          journey.currentMilestoneOrder,
          journey.progressSegments
        );
        return [
          {
            id: service.id,
            labelKey: service.resetLabelKey,
            iconName: service.iconName,
            percentage: progress.percentage,
            before: progress.before,
            after: progress.after,
          },
        ];
      });
  }, [data]);

  const renderService = useCallback(
    (service: (typeof rows)[number], index: number) => (
      <VCashProgressServiceRow
        key={service.id}
        {...service}
        showDivider={index > 0}
      />
    ),
    []
  );

  return (
    <BottomSheet
      ref={sheetRef}
      sheetSize="S"
      withDragHandle={false}
      onClose={handleClose}
      scrollEnabled
    >
      <View style={contentStyle}>
        <View style={viewStyle.handle} />
        <View style={viewStyle.body}>
          <AvatarView
            size="large"
            iconName="squareWarning_revamp"
            fill={AppStylesV2.content_action}
            withBgColor={false}
            style={viewStyle.avatar}
            iconStyle={viewStyle.warningIcon}
          />
          <Title
            label={{ key: 'neopVirtualMoney.Reset.Title' }}
            textSize="XXL"
            align="center"
          />
          <Text
            label={{
              key: 'neopVirtualMoney.Reset.Description',
              interpolationMap: {
                value: data?.services.length ?? 0,
              },
            }}
            textSize="M"
            color={AppStylesV2.content_paragraph}
            align="center"
          />
          <View style={viewStyle.services}>
            {loading ? (
              <Loader />
            ) : errorProps ? (
              <ErrorView {...errorProps} />
            ) : (
              rows.map(renderService)
            )}
          </View>
        </View>
        <TouchableOpacity
          onPress={toggleDontShowAgain}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: dontShowAgain }}
          accessibilityLabel={t('neopVirtualMoney.Reset.Checkbox')}
          style={viewStyle.preference}
        >
          <TouchableOpacity
            pointerEvents="none"
            accessible={false}
            importantForAccessibility="no-hide-descendants"
            style={viewStyle.checkbox}
          >
            <CheckView
              checked={dontShowAgain}
              style={viewStyle.checkboxControl}
            />
          </TouchableOpacity>
          <Text
            label={{ key: 'neopVirtualMoney.Reset.Checkbox' }}
            textSize="S"
            weight="medium"
          />
        </TouchableOpacity>
        <View style={viewStyle.actions}>
          <Button
            label={{ key: 'Cancel.Button' }}
            type="secondary_default"
            appearance="button_large"
            onPress={cancel}
            style={viewStyle.button}
          />
          <Button
            label={{ key: 'UsevCash.Button' }}
            type="primary_default"
            appearance="button_large"
            onPress={confirm}
            disabled={!canConfirm}
            style={viewStyle.button}
          />
        </View>
      </View>
    </BottomSheet>
  );
});

VCashConfirmationModal.displayName = 'VCashConfirmationModal';

export default React.memo(VCashConfirmationModal);
