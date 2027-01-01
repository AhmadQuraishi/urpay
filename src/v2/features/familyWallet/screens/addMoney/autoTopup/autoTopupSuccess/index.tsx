import React, {useCallback, useMemo, useRef} from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import CellView from 'src/v2/components/molecules/cellView';
import Title from 'src/v2/components/atoms/title';
import KeyValCellView from 'src/v2/components/molecules/KeyValCellView';
import View from 'src/v2/components/atoms/view';
import {Util} from 'urpay/utils/index';
import ShareOptionsSheet, {
  ShareOptionsSheetRef,
} from 'src/v2/components/templates/sheets/shareOptionsSheet';
import AccountViewShot, {
  AccountViewShotProps,
} from 'src/v2/features/transactions/components/molecules/AccountViewShot';
import {useTranslation} from 'react-i18next';

type ShareField = AccountViewShotProps['list'][number];

const AutoTopUpSuccess = () => {
  const {
    scheduleButton,
    amount,
    timeKey,
    frequencykey,
    mobile,
    userName,
    referenceNumber,
    txnTime,
    frequencyLabel,
    timeLabel,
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
        value: userName || mobile || '-',
      },
      {
        label: 'FamilyW.Edit.Label2',
        value: frequencyLabel,
      },
      {
        label: 'FamilyW.Edit.Label3',
        value: timeLabel,
      },
      {
        label: 'W2W.SharePDF.Label5',
        value: `${Util.Functions.MoneyFormat(amount || 0)} ${t('general.sar')}`,
      },
    ],
    [referenceNumber, userName, mobile, frequencyLabel, timeLabel, amount, t]
  );

  return (
    <>
      <ScreenWithSuccess
        titleLabel={{
          key: 'FamilyWSuccessMsg.Title',
        }}
        messageLabel={{
          key: 'FamilyWSuccessMsg.des',
          interpolationMap: {
            Value: Util.Constants.AUTO_TOPUP_FREQUENCY[frequencykey]?.label,
          },
        }}
        primaryButton={{
          label: {key: 'General.Done'},
          onCustomPress: navToHome,
        }}
        secondaryButton={{
          label: {
            key: 'Share.Button',
          },
          onPress: handleSharePress,
        }}
        withDivider
        fitContent
        tight
        dividerOffsetY={256}>
        <CellView
          id=""
          avatar={{
            iconName: 'person#revamp',
          }}
          title={{
            key: 'neopLocal.TeansferComp.Label1',
          }}
          // titleSize="XXS"
          titleProps={{
            color: viewStyle.content_paragraph,
          }}
          subtitle2CustomComponent={<Title label={mobile} textSize="XS" />}
        />

        <View style={{paddingHorizontal: 8, gap: 16}}>
          <KeyValCellView
            id="Time"
            title={{key: 'FamilyW.Edit.Label3'}}
            // titleSize="XXS"
            subtitle={Util.Constants.AUTO_TOPUP_TIME[timeKey]?.label}
            vertical
          />

          <KeyValCellView
            id="Frequency"
            title={{key: 'FamilyW.Edit.Label2'}}
            // titleSize="XXS"
            subtitle={Util.Constants.AUTO_TOPUP_FREQUENCY[frequencykey].label}
            vertical
          />

          <KeyValCellView
            id=""
            title={{
              key: 'neopLocal.TeansferComp.Label3',
            }}
            // titleSize="XXS"
            amountProps={{
              amount: amount || 0,
              textColor: viewStyle.content_heading,
            }}
            vertical
          />
        </View>
        {!shareImageUri && (
          <AccountViewShot
            title="FamilyWSuccessMsg.Title"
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

export default React.memo(AutoTopUpSuccess);
