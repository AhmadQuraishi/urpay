/**
 * Confirmation Screen for International Beneficiary Creation
 *
 * Displays beneficiary details summary and handles beneficiary creation.
 * Uses the base Screen template following the pattern from local beneficiary confirmation.
 */

import React, {useCallback, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {useController} from './useController';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {TermsAndConditions} from 'src/v2/constants/termsAndConditions';
import {BeneficiaryScreens} from '../../../../types';

const ConfirmationScreen: React.FC = () => {
  const {t} = useTranslation();
  const navigation = useNavigation<any>();
  const {handleConfirm, loading, groupedSummaries} = useController();

  const handleSubmit = useCallback(async () => {
    await handleConfirm();
  }, [handleConfirm]);

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'BOTH',
      headerLabel: {key: 'neopIntrans.BeneSum.Title1'},
    }),
    []
  );

  const footerProps: IScreenFooterProps = useMemo(
    () => ({
      acceptancelinks: [
        {
          label: {key: 'neopIntrans.BeneSum.Hint1'},
          buttonLabel: {key: 'TNC.Button2'},
          link: TermsAndConditions.BeneficiariesTermsUrl,
          onPress: () => {
            navigation.navigate(BeneficiaryScreens.INTERNATIONAL_TERMS, {
              url: TermsAndConditions.BeneficiariesTermsUrl,
            });
          },
        },
      ],
      primaryButton: {
        label: {key: 'General.Confirm'},
        onPress: handleSubmit,
        disabled: loading,
        loading: loading,
      },
    }),
    [handleSubmit, loading, navigation]
  );

  const {cards} = groupedSummaries;

  return (
    <ScreenWithScroll
      headerProps={headerProps}
      footerProps={footerProps}
      refreshable={false}>
      {cards?.map(({groupKey, displayLabel, data}) =>  (
        <React.Fragment key={groupKey}>
          <CardDetails
            header={{label: displayLabel}}
            cellType={CellType.KEY_VAL_CELL_VIEW}
            data={data}
          />
          <PageSpace />
        </React.Fragment>
      ))}
    </ScreenWithScroll>
  );
};

export default React.memo(ConfirmationScreen);
