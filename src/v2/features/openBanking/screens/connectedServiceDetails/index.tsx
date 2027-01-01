import * as React from 'react';
import View from 'src/v2/components/atoms/view';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Image from 'src/v2/components/atoms/media/image';
import Title from 'src/v2/components/atoms/title';
import Text from 'src/v2/components/atoms/text';
import Tags from 'src/v2/components/atoms/tags';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import ConsentDetailsBody from '../../components/consentDetailsBody';
import { useController } from './controller';
import styles from './styles';

const ConnectedServiceDetailsScreen: React.FC = () => {
  const {
    loading,
    data,
    readOnly,
    providerName,
    logoUrl,
    connectionStatus,
    statusColor,
    revokedByLabelKey,
    revokeLoading,
    showDisconnectConfirm,
    openDisconnectConfirm,
    closeDisconnectConfirm,
    onDisconnect,
  } = useController();
  const { AppStylesV2 } = useTheme();
  const viewStyle = useStyle(styles);

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: { key: 'neopWallet&Vas.ConnectDets.Header' },
        closeIndicator: 'POP',
      }}
      screenLoader={loading || revokeLoading}
      footerProps={
        !readOnly
          ? {
              primaryButton: {
                label: { key: 'StopSharing.Button' },
                onPress: openDisconnectConfirm,
              },
            }
          : undefined
      }
    >
      {data ? (
        <>
          <View style={viewStyle.providerHeader}>
            {logoUrl ? (
              <View style={viewStyle.logoCircle}>
                <Image
                  name={logoUrl}
                  width={32}
                  height={32}
                  style={viewStyle.logo}
                />
              </View>
            ) : null}
            <Title
              textSize="M"
              weight="bold"
              align="center"
              label={providerName || ''}
              style={viewStyle.providerName}
            />
            {connectionStatus ? (
              <View style={viewStyle.statusRow}>
                <Text
                  label={{ key: connectionStatus }}
                  textSize="XS"
                  weight="medium"
                  color={statusColor}
                />
                {revokedByLabelKey ? (
                  <>
                    <Text label="•" textSize="XXXS" />
                    <Tags label={{ key: revokedByLabelKey }} size="XXS" />
                  </>
                ) : null}
              </View>
            ) : null}
          </View>
          <ConsentDetailsBody
            variant="details"
            data={data}
            isHistory={readOnly}
          />
        </>
      ) : null}
      {!readOnly ? (
        <InfoModal
          isOpen={showDisconnectConfirm}
          onClose={closeDisconnectConfirm}
          sheetSize="S"
          modalType="error"
          icon={{
            name: 'Cross',
            color: AppStylesV2.content_negative,
          }}
          titleLabel={{ key: 'OB.Disconnect.Title' }}
          messageLabel={{
            key: 'OB.Disconnect.Description',
            interpolationMap: { consentName: providerName ?? '' },
          }}
          primaryButton={{
            label: { key: 'Reject.Button' },
            type: 'negative_state',
            action: onDisconnect,
          }}
          secondaryButton={{
            label: { key: 'NoThanks.Button' },
            type: 'secondary_default',
            action: closeDisconnectConfirm,
          }}
        />
      ) : null}
    </ScreenWithScroll>
  );
};

export default React.memo(ConnectedServiceDetailsScreen);
