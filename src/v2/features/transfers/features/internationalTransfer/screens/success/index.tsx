import React, { useMemo } from 'react';
import { View } from 'react-native';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import ShareTransaction from '../../components/shareTransaction';

// @ts-ignore
import { useController } from './useController';

import { useStyle } from 'src/Theme/useStyle';
// @ts-ignore
import { styles } from './styles';
import CellView from 'src/v2/components/molecules/cellView';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import { CellType } from 'src/v2/components/organisms/cardDetails/constants';
import { IKeyValViewProps } from 'src/v2/components/molecules/successCellView/types';
import { IAvatarViewProps } from 'src/v2/components/atoms/avatar';
import VCashSuccessCard from 'src/v2/features/vCash/components/vCashSuccessCard';
import VCashUtils from 'src/v2/features/vCash/utils';

const Success: React.FC = () => {
  const style = useStyle(styles);
  const {
    integerPart,
    fractionalPart,
    referenceNumber,
    done,
    share,
    transactionDetails,
    pdfShareData,
    modalRef,
    accountHolderName,
    countryCode,
    sentToSubtitle,
    currencyLabel,
    transferOption,
    totalAmount,
    vCashUsed,
    walletAmount,
  } = useController();

  const amountDisplay = `${integerPart}.${fractionalPart}`;

  const primaryButton = useMemo(
    () => ({
      label: { key: 'general.Done' },
      onCustomPress: done,
    }),
    [done]
  );

  const secondaryButton = useMemo(
    () => ({
      label: { key: 'general.share' },
      onPress: share,
    }),
    [share]
  );

  const avatarProps: IAvatarViewProps = useMemo(
    () => ({
      text: accountHolderName as string,
      size: 'small',
      badgeCountryCode: countryCode,
    }),
    [accountHolderName, countryCode]
  );

  const successData: IKeyValViewProps[] = useMemo(
    () => [
      {
        id: 'reference-number',
        title: { key: 'neopRemitt.ProvConSu.Label2' },
        subtitle: referenceNumber as string,
        copyable: true,
      },
      {
        id: 'amount-sent',
        title: { key: 'neopRemitt.ProvConSu.Label3' },
        currency: currencyLabel as string,
        amountProps: {
          amount: amountDisplay,
          textColor: style.content_heading,
        },
      },
    ],
    [referenceNumber, amountDisplay, currencyLabel, style]
  );

  return (
    <>
      <ScreenWithSuccess
        titleLabel={{ key: 'SuccessMsg.Title' }}
        primaryButton={primaryButton}
        secondaryButton={secondaryButton}
        withDivider={true}
        fitContent
        compact
        iconSize={{ width: 130, height: 130 }}
        dividerOffsetY={180}
      >
        <View style={style.contentContainer}>
          <CellView
            contentStyle={style.cellView}
            id="sent-to"
            avatar={avatarProps}
            title={{ key: 'neopRemitt.ProvCon.Section3' }}
            subtitle={accountHolderName as string}
            subtitle2={sentToSubtitle as string}
          />
          <CardDetails
            cellType={CellType.SUCCESS_CELL_VIEW}
            data={successData}
          />
        </View>
        <VCashSuccessCard
          serviceId={VCashUtils.GetServiceIds().INTERNATIONAL_TRANSFER}
          mtoId={transferOption}
          totalAmount={totalAmount}
          vCashUsed={vCashUsed}
          walletAmount={walletAmount}
        />
      </ScreenWithSuccess>
      <ShareTransaction
        ref={modalRef}
        transactionDetails={transactionDetails}
        pdfShareData={pdfShareData}
      />
    </>
  );
};

export default Success;
