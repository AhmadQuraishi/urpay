import React from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {MOIStackParamList} from 'src/v2/features/sadadMOI/routes/types';
import {useMOIViolationsController} from 'src/v2/features/sadadMOI/screens/violations/useController';

type Props = NativeStackScreenProps<MOIStackParamList, 'SadadMOIViolations'>;

const SadadMOIViolations: React.FC<Props> = () => {
  const {
    data,
    amount,
    selected,
    loading,
    refreshing,
    detailsRef,
    submitting,
    onSetSelected,
    onConfirm,
  } = useMOIViolationsController();

  return (
    <ScreenWithScroll
      isRefresh={refreshing}
      headerProps={{
        headerLabel: {key: 'neoC&P.TraffViol.Title'},
        subTitleLabel: {key: 'neoC&P.TraffViol.Des'},
        closeIndicator: 'BOTH',
      }}
      footerProps={{
        primaryButton: {
          label: {
            key: 'PayNBills.Button',
            interpolationMap: {value: selected.length},
          },
          amount: {
            value: Number(amount),
          },
          onPress: onConfirm,
          disabled: !selected.length || submitting,
          loading: submitting,
        },
      }}>
      <CardDetails
        header={{
          label: {key: 'neoC&P.TraficV.Title1'},
        }}
        onSelectionChange={onSetSelected}
        ref={detailsRef}
        skeleton={loading}
        withCheckBox
        withSelectAll
        data={data}
        cellType={CellType.CELL_VIEW}
      />
    </ScreenWithScroll>
  );
};

export default SadadMOIViolations;
