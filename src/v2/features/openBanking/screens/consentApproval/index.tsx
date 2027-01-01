import * as React from 'react';
import View from 'src/v2/components/atoms/view';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import SubTitle from 'src/v2/components/atoms/subTitle';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import ConsentDetailsBody from '../../components/consentDetailsBody';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import type {ConsentDetails} from '../../types';
import {useController} from './controller';
import styles from './styles';

export interface IConsentApprovalScreenProps {
  data: ConsentDetails | null;
  onApprove: () => void;
  onReject: () => void;
}

const ConsentApprovalScreen: React.FC<IConsentApprovalScreenProps> = ({
  data,
  onApprove,
  onReject,
}) => {
  const {
    providerName,
    isRejectVisible,
    approveConsent,
    openRejectConfirm,
    closeRejectConfirm,
    confirmReject,
  } = useController({
    data,
    onApprove,
    onReject,
  });
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neopWallet&Vas.OpenBMain.Header'},
        closeIndicator: 'POP',
      }}
      footerProps={{
        horizontal: true,
        secondaryButton: {
          label: {key: 'OpenBanking.AccessRequest.SecondaryButton'},
          onPress: openRejectConfirm,
        },
        primaryButton: {
          label: {key: 'OpenBanking.AccessRequest.PrimaryButton'},
          onPress: approveConsent,
        },
      }}>
      {/* TEMP: 'neopWallet&Vas.OpenBMain.Title' resolves via the remote Firebase
          translation backend, not the local en.json, and its live copy doesn't
          carry a working {{consentName}} placeholder. Building the string
          directly here until that's fixed on the translation side. */}
      <SubTitle
        textSize="M"
        label={{key: 'neopWallet&Vas.OpenBneoT.Section',   interpolationMap: { value: providerName },}}
        style={viewStyle.screenTitle}
        color={AppStylesV2.content_heading}
      />
      <ConsentDetailsBody variant="approval" data={data} />
      <InfoModal
        isOpen={isRejectVisible}
        onClose={closeRejectConfirm}
        sheetSize="S"
        modalType="error"
          icon={{
            name: 'Cross',
            color: AppStylesV2.content_negative,
          }}
        titleLabel={{key: 'neopWallet&Vas.RejectRequest.Title'}}
        messageLabel={{key: 'neopWallet&Vas.RejectRequest.Description'}}
        primaryButton={{
          label: {key: 'Reject.Button'},
          type: 'negative_state',
          action: confirmReject,
        }}
        secondaryButton={{
          label: {key: 'Back.Button'},
          type: 'secondary_default',
          action: closeRejectConfirm,
        }}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(ConsentApprovalScreen);
