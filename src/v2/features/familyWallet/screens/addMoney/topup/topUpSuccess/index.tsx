import React, {useCallback, useMemo, useRef} from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import CellView from 'src/v2/components/molecules/cellView';
import Title from 'src/v2/components/atoms/title';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Button from 'src/v2/components/atoms/button';
import ShareOptionsSheet, {
  ShareOptionsSheetRef,
} from 'src/v2/components/templates/sheets/shareOptionsSheet';
import AccountViewShot, {
  AccountViewShotProps,
} from 'src/v2/features/transactions/components/molecules/AccountViewShot';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils/index';
import Text from 'src/v2/components/atoms/text';
import {AppStylesV2} from 'src/AppV2.style';

type ShareField = AccountViewShotProps['list'][number];

const TopUpSuccess = () => {
  const {
    scheduleButton,
    mobileNumber,
    topupAmount,
    userName,
    referenceNumber,
    txnTime,
    navToHome,
    shareText,
    shareImage,
    onCaptureImage,
    shareImageUri,
  } = useController();
  const viewStyle = useStyle(styles);
  const {t} = useTranslation();

  const shareSheetRef = useRef<ShareOptionsSheetRef>(null);

  const handleSharePress = useCallback(() => {
    shareSheetRef.current?.open();
  }, []);

  const shareList: ShareField[] = useMemo(
    () => [
      {
        label: 'W2W.SharePDF.Label1',
        value: referenceNumber || '-',
      },
      {
        label: 'W2W.SharePDF.Label2',
        value: userName || mobileNumber || '-',
      },
      {
        label: 'W2W.SharePDF.Label3',
        value: t('general.transactionRequestType.FAMILY_TOPUP'),
      },
      {
        label: 'W2W.SharePDF.Label4',
        value: (
          <Text
            weight="regular"
            textSize="M"
            label={txnTime}
            color={AppStylesV2.content_body}
          />
        ),
      },
      {
        label: 'W2W.SharePDF.Label5',
        value: `${Util.Functions.MoneyFormat(topupAmount || 0)} ${t('general.sar')}`,
      },
    ],
    [referenceNumber, userName, mobileNumber, txnTime, topupAmount, t]
  );

  return (
    <>
      <ScreenWithSuccess
        titleLabel={{
          key: 'TransferSuccess.Title',
        }}
        primaryButton={{
          label: {key: 'General.Done'},
          onPress: navToHome,
        }}
        secondaryButton={{
          label: 
             {key: 'General.Share'},
    
          onPress: handleSharePress,
        }}
        withDivider
        fitContent
        tight
        dividerOffsetY={200}>
 <CellView
        id={userName}
        avatar={{
          text: userName,
        }}
        title={{
          key: 'neopLocal.TeansferComp.Label1',
        }}
        subtitle2CustomComponent={
          <Title label={mobileNumber} textSize="XS" />
        }
      />
        <CellView
          id={topupAmount?.toString() || ''}
          title={{
            key: 'neopLocal.TeansferComp.Label3',
          }}
          contentStyle={{paddingHorizontal: 0}}
          subtitle2CustomComponent={
            <AmountLabel
              amount={topupAmount || 0}
              amountSize="S"
              decimalSize="S"
              currencySize="S"
            />
          }
        />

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
    </>
  );
};

export default React.memo(TopUpSuccess);
