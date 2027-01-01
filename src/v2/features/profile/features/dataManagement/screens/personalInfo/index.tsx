import React, { useMemo } from 'react';

import { useStyle } from 'src/Theme/useStyle';
import Button from 'src/v2/components/atoms/button';
import View from 'src/v2/components/atoms/view';
import ScreenFooter from 'src/v2/components/molecules/screenFooter';
import ScreenHeader from 'src/v2/components/molecules/screenHeader';
import type { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import { CellType } from 'src/v2/components/organisms/cardDetails/constants';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import PreviewSoAModal from 'src/v2/features/transactions/components/modal/PreviewSoAModal';

import useController from './controller';
import styles from './styles';

const DataManagementPersonalInfo: React.FC = () => {
  const {
    personalInformation,
    financialInformation,
    handleDownload,
    generating,
    pdf,
    previewRef,
    exporting,
    handleExport,
    closePreview,
    clearPreview,
    handlePreviewError,
  } = useController();
  const viewStyle = useStyle(styles);

  const headerProps = useMemo<IScreenHeaderProps>(
    () => ({
      headerLabel: { key: 'neopProfile.DataM.Header' },
      closeIndicator: 'BOTH',
    }),
    []
  );

  const personalHeader = useMemo(
    () => ({ label: { key: 'neopProfile.DataInfo.Section1' } }),
    []
  );
  const financialHeader = useMemo(
    () => ({ label: { key: 'neopProfile.DataInfo.Section2' } }),
    []
  );
  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: { key: 'DownloadData.Button' },
        disabled: generating,
        loading: generating,
        onPress: handleDownload,
      },
    }),
    [handleDownload, generating]
  );

  const previewHeader = useMemo(
    () => (
      <ScreenHeader
        closeIndicator="CUSTOM"
        leftComponent={
          <Button
            type="icon_secondary"
            appearance="button_large"
            iconName="RevampClose2"
            style={viewStyle.headerBtn}
            onPress={closePreview}
          />
        }
      />
    ),
    [closePreview]
  );
  const previewFooter = useMemo(
    () => (
      <ScreenFooter
        primaryButton={{
          label: { key: 'Download.Button' },
          onPress: handleExport,
          disabled: exporting,
          loading: exporting,
        }}
      />
    ),
    [handleExport, exporting]
  );

  return (
    <ScreenWithScroll
      headerProps={headerProps}
      footerProps={footerProps}
      refreshable={false}
    >
      <View style={viewStyle.cards}>
        <CardDetails
          header={personalHeader}
          data={personalInformation}
          cellType={CellType.KEY_VAL_CELL_VIEW}
          style={viewStyle.card}
        />
        <CardDetails
          header={financialHeader}
          data={financialInformation}
          cellType={CellType.KEY_VAL_CELL_VIEW}
          style={viewStyle.card}
        />
      </View>
      <PreviewSoAModal
        withDragHandle={false}
        ref={previewRef}
        sourceUri={pdf ? `file://${pdf}` : ''}
        headerComponent={previewHeader}
        footerComponent={previewFooter}
        cache={false}
        onClose={clearPreview}
        onError={handlePreviewError}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(DataManagementPersonalInfo);
