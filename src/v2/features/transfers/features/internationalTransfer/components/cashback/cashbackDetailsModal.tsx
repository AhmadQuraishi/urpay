import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useMemo,
  useState,
  useCallback,
} from 'react';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import View from 'src/v2/components/atoms/view';
import Text, {LabelTranslationType} from 'src/v2/components/atoms/text';
import {FlatList} from 'react-native';
import {Util} from 'urpay/utils';
import {styles} from './styles';
import {ICashbackSlab} from './useController';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';
import {INTERNATIONAL_TRANSFER_CONSTANTS} from '../../constants';
import {formatMtoNamesFromTransactionTypes} from '../../utils/cashbackUtils';

export interface ICashbackDetailsModalProps {
  data: ICashbackSlab[];
  achievedCashback?: ICashbackSlab;
  amountCashback?: string;
  isPercentCashback?: boolean;
  cashbackPercentage?: number;
}

export interface ICashbackDetailsModalRef {
  open: () => void;
  close: () => void;
}

interface IInfoModalRef {
  open: () => void;
  close: () => void;
}

const CashbackDetailsModal = forwardRef<
  ICashbackDetailsModalRef,
  ICashbackDetailsModalProps
>(
  (
    {
      data,
      achievedCashback,
      amountCashback,
      isPercentCashback,
      cashbackPercentage,
    },
    ref
  ) => {
    const {t} = useTranslation();
    const {AppStylesV2} = useTheme();
    const viewStyle = useStyle(styles);
    const modalRef = useRef<IInfoModalRef>(null);
    const [isOpen, setIsOpen] = useState(false);

    const handleClose = useCallback(() => {
      setIsOpen(false);
    }, []);

    useImperativeHandle(ref, () => ({
      open: () => {
        setIsOpen(true);
      },
      close: () => {
        setIsOpen(false);
      },
    }));

    // Use data directly - each item shows its own MTOs
    const cashbackItems = useMemo(() => {
      return data;
    }, [data]);

    const renderItem = useMemo(
      () =>
        ({item}: {item: ICashbackSlab}) => {
          const mtoNames = formatMtoNamesFromTransactionTypes(
            item.transactionRequestType,
            t
          );
          const hasRange =
            item.minimumTransferSlabAmount !== null &&
            item.minimumTransferSlabAmount !== undefined;
          const cashbackAmount = Util.Functions.MoneyFormat(
            parseFloat(item.cashbackValue),
            0
          );
          const minAmount = Util.Functions.MoneyFormat(item.minimumSlab, 0);
          const maxAmount = Util.Functions.MoneyFormat(item.maximumSlab, 0);
          const sarSymbol = INTERNATIONAL_TRANSFER_CONSTANTS.defaultCurrencySAR;

          return (
            <View style={viewStyle.detailItem}>
              {hasRange ? (
                <>
                  <Text
                    label={
                      {
                        key: 'IntTransfer.CashbackRewards.Des4',
                        interpolationMap: {
                          cashbackAmount,
                          minAmount,
                          maxAmount,
                        sarSymbol,
                        },
                      } as LabelTranslationType
                    }
                    textSize="S"
                    weight="regular"
                    align="center"
                    color={AppStylesV2.content_paragraph}
                    style={viewStyle.detailText}
                  />
                  {mtoNames && (
                    <Text
                      label={mtoNames}
                      textSize="S"
                      weight="medium"
                      align="center"
                      color={AppStylesV2.content_heading}
                      style={viewStyle.providerText}
                    />
                  )}
                </>
              ) : (
                <Text
                  label={
                    {
                      key: 'IntTransfer.CashbackRewards.Des3',
                      interpolationMap: {
                        mto: mtoNames,
                      },
                    } as LabelTranslationType
                  }
                  textSize="S"
                  weight="regular"
                  align="center"
                  color={AppStylesV2.content_paragraph}
                  style={viewStyle.detailText}
                />
              )}
            </View>
          );
        },
      [viewStyle, AppStylesV2, t]
    );

    const modalProps = useMemo(() => {
      // Main message: "Send international transfer to get X SAR as a cashback"
      const messageLabel: LabelTranslationType = achievedCashback
        ? ({
            key: 'IntTransfer.Cashback.Hint5',
            interpolationMap: {
              amount: Util.Functions.MoneyFormat(
                parseFloat(achievedCashback.cashbackValue || '0'),
                0
              ),
            },
          } as LabelTranslationType)
        : amountCashback
          ? ({
              key: 'IntTransfer.Cashback.Hint5',
              interpolationMap: {
                amount: Util.Functions.MoneyFormat(
                  parseFloat(amountCashback || '0'),
                  0
                ),
              },
            } as LabelTranslationType)
          : ({key: 'IntTransfer.Cashback.Hint1'} as LabelTranslationType);

      return {
        titleLabel: {key: 'IntTransfer.CashbackRewards.Title'} as LabelTranslationType,
        messageLabel,
        icon: {
          name: 'gift#Revamp',
          backgroundColor: AppStylesV2.primary_50,
          color: AppStylesV2.primary,
        },
        primaryButton: {
          label: {key: 'general.Done'},
          action: handleClose,
          type: BUTTON_TYPES.PRIMARY_DEFAULT,
        },
      };
    }, [
      achievedCashback,
      amountCashback,
      AppStylesV2.primary,
      AppStylesV2.primary_50,
      handleClose,
    ]);

    return (
      <InfoModal
        ref={modalRef}
        isOpen={isOpen}
        onClose={handleClose}
        titleLabel={modalProps.titleLabel}
        messageLabel={modalProps.messageLabel}
        icon={modalProps.icon}
        primaryButton={modalProps.primaryButton}
        snapPoint={600}>
        {/* List of cashback items */}
        <View style={viewStyle.listWrapper}>
          <FlatList
            data={cashbackItems}
            renderItem={renderItem}
            keyExtractor={(item, index) =>
              `cashback-${index}-${item.cashbackValue}-${item.transactionRequestType.join('-')}`
            }
            contentContainerStyle={viewStyle.listContainer}
            showsVerticalScrollIndicator={false}
            scrollEnabled={true}
          />
        </View>
      </InfoModal>
    );
  }
);

CashbackDetailsModal.displayName = 'CashbackDetailsModal';

export default React.memo(CashbackDetailsModal);
