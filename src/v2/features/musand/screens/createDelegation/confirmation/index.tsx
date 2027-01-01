import React from 'react';
import View from 'src/v2/components/atoms/view';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Text from 'src/v2/components/atoms/text';
import Link from 'src/v2/components/atoms/link';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {useTheme} from 'src/Theme/useTheme';
import styles from './styles';
import useController from './useController';
import {TermsAndConditions} from 'src/v2/constants/termsAndConditions';

export default function Confirmation() {
  const {AppStylesV2} = useTheme();
  const {
    selectedEmployees,
    employeesCellData,
    delegateeCellData,
    overviewCellData,
    notesCellData,
    submitting,
    onConfirm,
    onEditEmployees,
    onEditContact,
    onEditDuration,
  } = useController({AppStylesV2});

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neopMusaned.SalaryDelegate.Header'},
        subTitleLabel: {key: 'neopMusaned.ConfirmDeleg.Description'},
        closeIndicator: 'POP',
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'Confirm.Button'},
          onPress: onConfirm,
          disabled: submitting,
          loading: submitting,
        },
      }}>
      <CardDetails
        header={{
          label: {
            key: 'neopMusaned.DelConfirm.Label',
            interpolationMap: {value: selectedEmployees.length},
          },
        }}
        tailIcon={{name: 'edit', onPress: onEditEmployees, type: 'text_action'}}
        cellType={CellType.CELL_VIEW}
        data={employeesCellData}
      />

      {delegateeCellData.length > 0 && (
        <CardDetails
          style={styles.cardSpacing}
          header={{label: {key: 'neopMusaned.DelConfirm.Section2'}}}
          tailIcon={{name: 'edit', onPress: onEditContact, type: 'text_action'}}
          cellType={CellType.CELL_VIEW}
          data={delegateeCellData}
        />
      )}

      <CardDetails
        style={styles.cardSpacing}
        header={{label: {key: 'neopMusaned.Overview.Section'}}}
        cellType={CellType.KEY_VAL_CELL_VIEW}
        data={overviewCellData as ICellViewProps[]}
      />

      {notesCellData.length > 0 && (
        <CardDetails
          style={styles.cardSpacing}
          header={{label: {key: 'neopMusaned.Overview.Label7'}}}
          tailIcon={{
            name: 'edit',
            onPress: onEditDuration,
            type: 'text_action',
          }}
          cellType={CellType.CELL_VIEW}
          data={notesCellData}
        />
      )}

      <View style={styles.termsRow}>
        <Text
          label={{key: 'neoMusaned.Confirm.Hint'}}
          textSize="XS"
          weight="light"
          color={AppStylesV2.content_paragraph}
        />
        <Link
          label={{key: 'Terms&Conditions.Button'}}
          textSize="XS"
          weight="bold"
          link={TermsAndConditions.MusandTermsUrl}
        />
      </View>
    </ScreenWithScroll>
  );
}
