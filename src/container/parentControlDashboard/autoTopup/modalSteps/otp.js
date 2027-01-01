
import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import PageContainer from '../../../../components/PageContainer';
import type {AutoTopupModalContext} from '../autoTopupModal';
import OTP from '../../../../components/OTP';
import {useOTP} from '../hooks/useOTP';
import {useTopupCreate} from '../hooks/useTopupCreate';
import {Loader} from '../../../../components/Loader';
import { useTheme } from 'src/Theme/useTheme';

export const OTPPage = (props) => {

  const {AppStylesV2} = useTheme()
  const multiStepContext: AutoTopupModalContext =
    React.useContext(MultiStepFlowContext);

  const {createAutoTopupLoading, createAutoTopup} = useTopupCreate();

  const {loading, validateOTP, resendOTP} = useOTP();

  const [forceResend, setForceResend] = React.useState(false);
  const [otpRef, setOTPRef] = React.useState(null);

  return (
    <PageContainer

{...getTestId('PageContainer.6fcbc43a-3db1-4781-bd15-8bde2eb1d843')}
      withScroll={false}
      withPadding={false}
      bgColor={AppStylesV2.background_light}>
      <View

{...getTestId('View.3130833d-2e7f-4595-b03c-779f7146de23')}
        style={{
          paddingHorizontal: AppStylesV2.page_padding,
        }}>
        <OTP

{...getTestId('OTP.9af196f4-d493-458d-90e2-0baf0898b13f')}
          autoFocus={true}
          onSubmit={async (otp) => {
            const validOTP = await validateOTP(
              otp,
              multiStepContext.topupData.amount,
              multiStepContext.topupData.otpDate,
            );
            const created =
              validOTP && (await createAutoTopup(multiStepContext.topupData));
            multiStepContext.updateContextData({
              createResponse: created,
            });
            !created && multiStepContext.close();
            validOTP && created && multiStepContext.setActiveStep(5);
          }}
          resendAction={async () => {
            const otpRef = await resendOTP(
              multiStepContext.topupData.amount,
              multiStepContext.topupData.otpDate,
            );
            setOTPRef(otpRef);
          }}
          forceResend={forceResend}
          setForceResend={setForceResend}
          isPage={false}
        />
        <Loader
{...getTestId('Loader.ce5dd5aa-0f37-4365-bfd3-2813c6a0682c')}
 visible={createAutoTopupLoading || loading} />
      </View>
    </PageContainer>
  );
};
