import React, {useMemo} from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import {useController} from './useController';
import View from 'src/v2/components/atoms/view';
import CellView from 'src/v2/components/molecules/cellView';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import useBankImageFromCode from 'src/container/beneficiaryManagement/hooks/useBankImageFromCode';
import {BeneficiaryUtils} from '../../../beneficiaries/util/functions';
import {useStyle} from 'src/Theme/useStyle';
import styles from './style';
import {AppStylesV2} from 'src/AppV2.style';
import {IKeyValViewProps} from 'src/v2/components/molecules/KeyValCellView';
import ShareTransaction from '../../components/shareTransaction';
import {Util} from 'src/util';

const LocalTransferSuccessScreen: React.FC = () => {
  const {
    onDone,
    shareReceipt,
    shareText,
    displayName,
    referenceNumber,
    amount,
    bankName,
    bankCode,
    modalRef,
  } = useController();
  const viewStyle = useStyle(styles);
  const getBankImageFromCode = useBankImageFromCode();

  const bankImage = useMemo(() => {
    return getBankImageFromCode(bankCode);
  }, [bankCode, getBankImageFromCode]);

  const badgeIconName = useMemo(() => {
    const item = {
      bank: {bankCode, bankName},
    };
    return BeneficiaryUtils.badgeIconName(item, getBankImageFromCode);
  }, [bankCode, bankName, getBankImageFromCode]);

  const successData: IKeyValViewProps[] = useMemo(
    () => [
      {
        id: 'referenceNumber',
        title: {key: 'neopLocal.TeansferComp.Label2'},
        subtitle: referenceNumber,
        copyable: true,
      },
      {
        id: 'amount',
        title: {key: 'neopLocal.TeansferComp.Label3'},
        currency: 'SAR',
        amountProps: {amount, textColor: viewStyle.content_heading},
      },
    ],
    [referenceNumber, amount, viewStyle]
  );

  const amountFormatted = useMemo(
    () => Util.Functions.MoneyFormat(amount ?? 0) + ' SAR',
    [amount],
  );

  return (
    <>
      <ScreenWithSuccess
     
      titleLabel={{key: 'TransferSuccess.Title'}}
      messageLabel={undefined}
      primaryButton={{label: {key: 'General.Done'}, onPress: onDone}}
      secondaryButton={{label: {key: 'Share.Button'}, onPress: shareReceipt}}
      withDivider>
      <View style={viewStyle.childrenContainer}>
        <CellView
          cellViewStyle={viewStyle.cellViewStyle}
          id={'success-to'}
          avatar={{
            text: displayName,
            iconName: bankImage,
            badgeIconName,
            backgroundColor: AppStylesV2.background_action,
            fill: '',
            size: 'medium',
          }}
          title={'To'}
          subtitle={displayName}
        />

        <CardDetails cellType={CellType.SUCCESS_CELL_VIEW} data={successData} />
      </View>
    </ScreenWithSuccess>
    <ShareTransaction
      ref={modalRef}
      displayName={displayName}
      referenceNumber={referenceNumber as string}
      amount={amountFormatted}
      shareText={shareText}
    />
  </>
  );
};

export default LocalTransferSuccessScreen;
