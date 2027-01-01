import * as React from 'react';
import View from 'src/v2/components/atoms/view';
import Loader from 'src/v2/components/atoms/loader';
import {useStyle} from 'src/Theme/useStyle';
import ConsentApprovalScreen from '../consentApproval';
import noop from 'lodash/noop';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import {useController} from './controller';
import styles from './styles';

const ConsentTermsScreen: React.FC = () => {
  const {
    showLoader,
    showApproval,
    consentTerms,
    showServiceUnavailableModal,
    errorMessage,
    onApprove,
    onReject,
    onServiceUnavailableDone,
  } = useController();
  const viewStyle = useStyle(styles);

  return (
    <View style={viewStyle.container}>
      {showLoader ? (
        <View style={viewStyle.loadingContainer}>
          <Loader size="large" />
        </View>
      ) : showApproval ? (
        <ConsentApprovalScreen
          data={consentTerms}
          onApprove={onApprove}
          onReject={onReject}
        />
      ) : null}
      <InfoModal
        isOpen={showServiceUnavailableModal}
        onClose={onServiceUnavailableDone}
        sheetSize="S"
        modalType="warning"
        icon={{name: 'RevampTriangleExclamationMark'}}
        titleLabel={{key: 'OpenBanking.Error.Title'}}
        messageLabel={errorMessage}
        primaryButton={{
          label: {key: 'GotIt.Button'},
          type: 'primary_default',
          action: noop,
        }}
      />
    </View>
  );
};

export default React.memo(ConsentTermsScreen);