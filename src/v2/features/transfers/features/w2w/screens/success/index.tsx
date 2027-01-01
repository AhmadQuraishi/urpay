import React, {useMemo, useRef, useCallback} from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import {useController} from './useController';
import View from 'src/v2/components/atoms/view';
import CellView from 'src/v2/components/molecules/cellView';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {IKeyValViewProps} from 'src/v2/components/molecules/KeyValCellView';
import {useTranslation} from 'react-i18next';
import ShareOptionsSheet, {
  ShareOptionsSheetRef,
} from 'src/v2/components/templates/sheets/shareOptionsSheet';
import AccountViewShot, {
  AccountViewShotProps,
} from 'src/v2/features/transactions/components/molecules/AccountViewShot';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import {Util} from 'src/util';
import Hivedashboard from 'src/v2/features/hive';

type ShareField = AccountViewShotProps['list'][number];

const OneTimeTransferSuccessScreen: React.FC = () => {
  const {
    onDone,
    shareText,
    displayName,
    referenceNumber,
    amount,
    mobile,
    formattedMobile,
    initials,
    beneficiaryName,
    contact,
    onCaptureImage,
    shareImage,
    shareImageUri,
    txnTime,
    userId,
    isHiveEnabled,
    isSurveyVisible,
    closeSurvey,
  } = useController();
  const viewStyle = useStyle(styles);
  const {t} = useTranslation();

  const shareSheetRef = useRef<ShareOptionsSheetRef>(null);

  const handleSharePress = useCallback(() => {
    shareSheetRef.current?.open();
  }, []);

  const successData: IKeyValViewProps[] = useMemo(
    () => [
      {
        id: 'referenceNumber',
        title: {key: 'neopRemit.ConDetS.Label1'},
        subtitle: referenceNumber,
        copyable: true,
      },
      {
        id: 'amount',
        title: {key: 'neopRemit.ConDetS.Label2'},
        currency: 'SAR',
        amountProps: {amount, textColor: viewStyle.content_heading},
      },
    ],
    [referenceNumber, amount, mobile, formattedMobile, viewStyle]
  );

  const shareList: ShareField[] = useMemo(
    () => [
      {
        label: 'W2W.SharePDF.Label1',
        value: referenceNumber,
      },
      {
        label: 'W2W.SharePDF.Label2',
        value: displayName || formattedMobile || mobile || '-',
      },
      {
        label: 'W2W.SharePDF.Label3',
        value:
          t('general.transactionRequestType.PAY_WALLET') || 'Wallet Transfer',
      },
      {
        label: 'W2W.SharePDF.Label4',
        value: txnTime,
      },
      {
        label: 'W2W.SharePDF.Label5',
        value: `${Util.Functions.MoneyFormat(amount)} ${t('general.sar')}`,
      },
    ],
    [referenceNumber, displayName, formattedMobile, mobile, txnTime, amount, t]
  );

  return (
    <>
      <ScreenWithSuccess
        titleLabel={{key: 'neopRemit.ConDet.SuccessMsg1'}}
        messageLabel={undefined}
        primaryButton={{label: {key: 'Done.Button'}, onPress: onDone}}
        withDivider
        secondaryButton={{
          label: {key: 'Share.Button'},
          onPress: handleSharePress,
        }}>
        <View style={viewStyle.childrenContainer}>

          <CellView
          cellViewStyle={viewStyle.cellViewStyle}
          id={'success-to'}
          avatar={{
            text: initials || beneficiaryName?.[0] || '?',
            badgeIconName:
              contact?.isURPay || contact?.isUrpay ? 'UrpayBadge' : undefined,
            fill: '',
            size: 'medium',
          }}
          title={{key: 'neopRemit.ConDetS.Section1'}}
          subtitle={displayName || formattedMobile || mobile || '-'}
        />

          <CardDetails
            cellType={CellType.SUCCESS_CELL_VIEW}
            data={successData}
            style={viewStyle.transparentBg}
          />
        </View>
        {!shareImageUri && (
          <AccountViewShot
            title="W2W.SharePDF.Title"
            list={shareList}
            logo="ThumbsUp"
            onCaptureImage={onCaptureImage}
          />
        )}
      </ScreenWithSuccess>
      <ShareOptionsSheet
        ref={shareSheetRef}
        onShareText={shareText}
        onShareImage={shareImage}
        showPDFOption={false}
      />
      {isHiveEnabled && (
        <Hivedashboard
          showSurvey={isSurveyVisible}
          onCloseSurvey={closeSurvey}
          userId={userId}
        />
      )}
    </>
  );
};

export default React.memo(OneTimeTransferSuccessScreen);
