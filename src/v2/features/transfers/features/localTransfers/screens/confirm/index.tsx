import React, { useMemo, useRef } from 'react';
import CellView from 'src/v2/components/molecules/cellView';
import Disclaimer from 'src/v2/components/molecules/disclaimer';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';
import { IScreenFooterProps } from 'src/v2/components/molecules/screenFooter';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import SectionHeader from 'src/v2/components/molecules/sectionHeader';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import { CellType } from 'src/v2/components/organisms/cardDetails/constants';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import ConfirmSheet, {
  IConfirmSheetRef,
} from '../../components/confirmSheet';
import useController from './useController';
import { useStyle } from 'src/Theme/useStyle';
import styles from './style';
import View from 'src/v2/components/atoms/view';
import useBankImageFromCode from 'src/container/beneficiaryManagement/hooks/useBankImageFromCode';
import { BeneficiaryUtils } from '../../../beneficiaries/util/functions';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';

const currency = (v?: number) => `﷼${Number(v ?? 0).toFixed(2)}`;
const formatIban = (iban?: string) =>
  (iban || '')
    .replace(/\s+/g, '')
    .replace(/(.{2})(.*)/, (_, p1, p2) => `${p1} ${p2}`)
    .trim();

// Matches the value->key mapping in localTransfers/screens/purpose/useController.ts
const purposeLabelMap: Record<string, string> = {
  '001': 'neopLocal.Purpose.Option3',
  '002': 'neopLocal.Purpose.Option4',
  '004': 'neopLocal.Purpose.Option1',
  '005': 'neopLocal.Purpose.Option2',
};

const initials = (name?: string) => {
  if (!name) {
    return '';
  }
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] || '';
  const last = parts.length > 1 ? parts[parts.length - 1][0] || '' : '';
  return `${first}${last}`.toUpperCase();
};

const ConfirmLocalTransferScreen: React.FC = () => {
  const style = useStyle(styles);
  const getBankImageFromCode = useBankImageFromCode();
  const confirmSheetRef = useRef<IConfirmSheetRef>(null);

  const {
    amount,
    purpose,
    purposeIcon,
    note,
    bankName,
    iban,
    beneficiaryName,
    bankCode,
    isArb,
    isIPS,
    fees,
    vatRate,
    vat,
    total,
    handleConfirm,
    handleEditAmount,
    handleEditPurpose,
    handleEditBeneficiary,
    handleCancelTransfer,
  } = useController();

  const headerProps: IScreenHeaderProps = useMemo(() => {
    return {
      headerLabel: { key: 'neopLocal.TeansferConf.Title' },
      closeIndicator: 'BOTH',
      onDismiss: handleCancelTransfer,
    };
  }, []);

  const footerProps: IScreenFooterProps = useMemo(() => {
    return {
      primaryButton: {
        label: { key: 'Confirm.Button' },
        onPress: () => confirmSheetRef.current?.open(),
      },
    };
  }, []);

  const amountDetailsData = useMemo(
    () => [
      {
        id: 'receivedAmount',
        title: { key: 'neopLocal.TeansferConf.Label5' },
        amount: amount,
        trailingIconProps: { name: 'pen', onPress: handleEditAmount },
      },
      {
        id: 'fees',
        title: { key: 'neopLocal.TeansferConf.Label2' },
        amount: fees,
      },
      {
        id: 'vat',
        title: {
          key: 'neopLocal.TeansferConf.Label3',
          interpolationMap: {
            vatRate: Math.round((vatRate ?? 0) * 100),
          },
        },
        amount: vat,
      },
      {
        id: 'total',
        title: { key: 'neopLocal.TeansferConf.Label6' },
        amount: total,
      },
    ],
    [amount, fees, vat, vatRate, total, handleEditAmount]
  );

  const bankDetailsData = useMemo(
    () => [
      {
        id: 'bankName',
        title: { key: 'neopLocal.TeansferConf.Label4' },
        subtitle: bankName || '-',
      },
      {
        id: 'iban',
        title: { key: 'neopLocal.TeansferConf.Label7' },
        subtitle: formatIban(iban),
      },
    ],
    [bankName, iban]
  );

  const purposeData = useMemo(
    () => [
      {
        id: 'purpose',
        title: purposeLabelMap[purpose || '']
          ? { key: purposeLabelMap[purpose || ''] }
          : '-',
        subtitle: '',
        avatar: purposeIcon
          ? {
              iconName: purposeIcon,
              size: 'small' as const,
              backgroundColor: 'transparent',
            }
          : undefined,
        button: {
          id: 'edit-purpose',
          iconName: 'pen',
          type: BUTTON_TYPES.TEXT_ACTION,
          onPress: handleEditPurpose,
        },
      },
    ],
    [purpose, purposeIcon, handleEditPurpose]
  );

  const noteData = useMemo(
    () => [
      {
        id: 'note',
        title: note?.trim() ? note : note,
        subtitle: '',
        trailingIconProps: { name: 'pen', onPress: handleEditPurpose },
      },
    ],
    [note, handleEditPurpose]
  );

  const prefixCode = useMemo(
    () => initials(beneficiaryName),
    [beneficiaryName]
  );

  const bankImage = useMemo(() => {
    return getBankImageFromCode(bankCode);
  }, [bankCode, getBankImageFromCode]);

  const badgeIconName = useMemo(() => {
    const item = {
      bank: { bankCode, bankName },
    };
    return BeneficiaryUtils.badgeIconName(item, getBankImageFromCode);
  }, [bankCode, bankName, getBankImageFromCode]);

  return (
    <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
      <View style={style.disclaimer}>
        <Disclaimer
          message={
            isArb || isIPS ? 'IntTransfer.Days.Hint2' : 'IntTransfer.Days.Hint1'
          }
          showCloseButton={false}
        />
      </View>

      <CardDetails
        header={{ label: { key: 'neopLocal.TeansferConf.Section3' } }}
        cellType={CellType.KEY_VAL_CELL_VIEW}
        data={amountDetailsData}
      />

      <PageSpace />

      <CardDetails
        header={{ label: { key: 'neopLocal.TeansferConf.Section4' } }}
        cellType={CellType.KEY_VAL_CELL_VIEW}
        data={bankDetailsData}
      />

      <PageSpace />

      <View style={style.ibanContainer}>
        <SectionHeader
          style={style.header}
          header={{ label: { key: 'neopLocal.TeansferConf.Section1' } }}
        />
        <CellView
          id={'sent-to'}
          avatar={{
            text: beneficiaryName,
            badgeIconName,
            size: 'medium',
          }}
          title={beneficiaryName || '-'}
          subtitle={formatIban(iban) || '-'}
          onPress={handleEditBeneficiary}
        />
      </View>
      <PageSpace />

      <CardDetails
        header={{ label: { key: 'neopLocal.TeansferConf.Section2' } }}
        cellType={CellType.CELL_VIEW}
        data={purposeData}
      />

      <PageSpace />

      <CardDetails
        header={{ label: { key: 'neopLocal.TeansferConf.Label1' } }}
        cellType={CellType.KEY_VAL_CELL_VIEW}
        data={noteData}
      />

      <ConfirmSheet ref={confirmSheetRef} onConfirm={handleConfirm} />
    </ScreenWithScroll>
  );
};

export default ConfirmLocalTransferScreen;
