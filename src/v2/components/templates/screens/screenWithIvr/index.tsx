import React from 'react';
import Screen from '../screen';
import IVRCall from 'src/v2/components/organisms/iVRCall';
import useScreenWithIvrController from './controller';
import {t} from 'i18next';
import {IReSendCodeReviewProps} from 'src/v2/components/molecules/resendCodeReview';
import {ISubTitleProps} from 'src/v2/components/atoms/subTitle';

// Main component
interface IScreenWithIVRProps {
  onSuccess?: () => void;
  bulkId?: string;
  requestId?: string;
  popScreen: () => void;
  resendCodeProps?: IReSendCodeReviewProps;
  onFailed?: () => void;
  subTitle?: ISubTitleProps;
  onExpired?: () => void;
}

const ScreenWithIVR: React.FC<IScreenWithIVRProps> = ({
  onSuccess,
  bulkId,
  requestId,
  popScreen,
  resendCodeProps,
  onFailed,
  subTitle,
  onExpired,
}) => {
  const {userMobile} = useScreenWithIvrController({
    onSuccess,
    bulkId,
    requestId,
    onFailed,
    onExpired,
  });

  return (
    <Screen
      footerProps={{
        primaryButton: {
          label: {key: 'Close.Button'},
          onPress: popScreen,
        },
      }}>
      <IVRCall
        subTitle={
          subTitle || {
            label: `${t('IVR.Transfer.Description')} +05XXXX${userMobile?.substring?.(9)}`,
            textSize: 'M',
            align: 'center',
          }
        }
        resendCodeProps={resendCodeProps}
      />
    </Screen>
  );
};

export default React.memo(ScreenWithIVR);
