import React, { useMemo } from 'react';
import i18n from 'i18next';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import useTravelINSConfirmController from './useController';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import { CellType } from 'src/v2/components/organisms/cardDetails/constants';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';
import { IScreenFooterProps } from 'src/v2/components/molecules/screenFooter';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import { TermsAndConditions } from 'src/v2/constants/termsAndConditions.ts';
import { AdContainer } from 'src/v2/features/advertisements';
import languageUtil from 'src/util/languageUtil.ts';

const TravelINSConfirmation = () => {
  const { onConfirm, travelerDetails, insuranceDetails, amountDetails } =
    useTravelINSConfirmController();

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      headerLabel: { key: 'neopC&P.TravelDets.Header' },
      closeIndicator: 'BOTH',
    }),
    []
  );

  const footerProps: IScreenFooterProps = useMemo(
    () => ({
      acceptancelinks: [
        {
          label: { key: 'Accept.TNC' },
          buttonLabel: { key: 'TNC.Button2' },
          link: TermsAndConditions.GeneralTermsUrl,
        },
      ],
      primaryButton: {
        label: { key: 'General.Next' },
        onPress: onConfirm,
      },
    }),
    [onConfirm]
  );

  return (
    <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
      <AdContainer
        screenName={'TravelINSConfirmation'}
        marginSize={32}
        onLoadAd={() => {}}
      />
      <PageSpace />
      <CardDetails
        collapsable
        header={{ label: { key: 'neopC&P.TravelDets.Section1' } }}
        cellType={CellType.KEY_VAL_CELL_VIEW}
        data={travelerDetails}
      />
      <PageSpace />
      <CardDetails
        collapsable
        header={{ label: { key: 'neopC&P.TravelDets.Section2' } }}
        cellType={CellType.KEY_VAL_CELL_VIEW}
        data={insuranceDetails}
      />
      <PageSpace />
      <CardDetails
        collapsable
        header={{ label: { key: 'neopC&P.TravelDets.Section3' } }}
        cellType={CellType.KEY_VAL_CELL_VIEW}
        data={amountDetails}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(TravelINSConfirmation);
