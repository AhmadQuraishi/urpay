import React from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import useController from './controller';

import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import SubTitle from 'src/v2/components/atoms/subTitle';

import QrCode from 'src/v2/components/molecules/qrCode';
import ActionBar from 'src/v2/components/organisms/actionBar';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import useIbanController from './ibanController';
import { PreviewSoAModal } from '../transactions/components/modal/PreviewSoAModal';
import Button from 'src/v2/components/atoms/button';
import QrViewShot from './components/qrViewShot';
import HoldAmountsSection from './screens/sections/holdAmountsSection';
import CashbackSection from './screens/sections/cashbackSection';
import ConsumptionsLimits from './screens/sections/consumptionsLimits';

const WalletDetails = () => {
  const {
    isLoading,
    ibanLetterLink,
    ibanModalRef,
    onIbanSave,
    generateIBANLetter,
  } = useIbanController();

  const { qrCode, iban, userName, actionItems, cardDetailsData, viewShotRef } =
    useController(generateIBANLetter);

  return (
    <>
      <ScreenWithScroll
        refreshable={false}
        screenLoader={isLoading}
        style={{ gap: 24, paddingBottom: 100 }}
        contentStyle={{ paddingHorizontal: 0, paddingBottom: 0 }}
        headerProps={{
          headerLabel: { key: 'neopWalletVas.WalletDets.Title' },
          subTitleLabel: { key: 'neopWalletVas.WalletDets.Description' },
          closeIndicator: 'POP',
        }}
      >
        {/* QR Section */}
        <View style={{ alignItems: 'center', gap: 16, paddingTop: 8 }}>
          {typeof qrCode === 'string' && <QrCode qrData={qrCode} />}

          <View style={{ gap: 4 }}>
            <Text
              label={userName}
              weight="bold"
              align="center"
              numberOfLines={2}
              textSize="L"
            />
            <SubTitle
              label={{ key: 'neopProfile.ScanQr.Description' }}
              textSize="XS"
            />
          </View>
        </View>

        {/* Actions */}
        <ActionBar
          contentStyle={{ paddingStart: 16 }}
          actionItems={actionItems}
        />

        {/* Wallet Details */}
        <CardDetails
          style={{ marginHorizontal: 16 }}
          header={{ label: { key: 'neopWalletVas.WalletDets.Section' } }}
          cellType="keyValCellView"
          data={cardDetailsData}
        />
        <ConsumptionsLimits />
        <HoldAmountsSection />
        <CashbackSection showAll={false} />
      </ScreenWithScroll>

      <QrViewShot
        ref={viewShotRef}
        data={{
          name: userName,
          iban: iban,
          qrCode: qrCode,
        }}
      />

      <PreviewSoAModal
        panGestureEnabled
        link={ibanLetterLink}
        ref={ibanModalRef}
        withHeader={false}
        footerComponent={
          <Button
            type="primary_default"
            label={{ key: 'Save.Button' }}
            appearance="button_large"
            onPress={onIbanSave}
          />
        }
      />
    </>
  );
};

export default React.memo(WalletDetails);
