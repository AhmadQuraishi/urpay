import * as React from 'react';
import View from 'src/v2/components/atoms/view';
import {useStyle} from 'src/Theme/useStyle';
import SharedAccountCard from '../sharedAccountCard';
import SponsorDetailsCard from '../sponsorDetailsCard';
import ConsentIdCard from '../consentIdCard';
import DataPermissionsCard from '../dataPermissionsCard';
import ConsentDurationCard from '../consentDurationCard';
import PurposeCard from '../purposeCard';
import Disclaimer from 'src/v2/components/molecules/disclaimer';
import {DISCLAMIER_TYPES} from 'src/v2/components/molecules/disclaimer/constants';
import type {IConsentDetailsBodyProps} from './types';
import {useController} from './controller';
import styles from './styles';

export type {IConsentDetailsBodyProps} from './types';

// Shared body of the consent approval screen (variant="approval") and the
// connected service details screen (variant="details", active or history).
const ConsentDetailsBody: React.FC<IConsentDetailsBodyProps> = ({
  variant,
  data,
  isHistory,
}) => {
  const viewStyle = useStyle(styles);
  const {
    showSharedAccountTitle,
    cardsDefaultExpanded,
    dataPermissionsTitleKey,
    durationMode,
    showPurpose,
  } = useController({variant, isHistory});

  return (
    <View style={viewStyle.infoSection}>
      <SharedAccountCard data={data} showTitle={showSharedAccountTitle} />

      <SponsorDetailsCard data={data} />

      <ConsentIdCard data={data} defaultExpanded={cardsDefaultExpanded} />

      <DataPermissionsCard
        data={data}
        titleKey={dataPermissionsTitleKey}
        defaultExpanded={cardsDefaultExpanded}
      />

      <ConsentDurationCard
        data={data}
        mode={durationMode}
        defaultExpanded={cardsDefaultExpanded}
      />

      {showPurpose && (
        <PurposeCard data={data} defaultExpanded={cardsDefaultExpanded} />
      )}

      <Disclaimer
        type={DISCLAMIER_TYPES.GENERAL}
        message={{key: 'neopWallet&Vas.OpenBMain.Hint'}}
        showCloseButton={false}
      />
    </View>
  );
};

export default React.memo(ConsentDetailsBody);
