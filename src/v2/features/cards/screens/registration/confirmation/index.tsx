import React from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import useController from './controller';
import Image from 'src/v2/components/atoms/media/image';
import CardWithDetails from 'src/v2/components/organisms/cardDetails';
import i18n from 'src/i18next/i18n';
import { TermsAndConditions } from 'src/v2/constants/termsAndConditions';

const CardIssuanceInRegistration: React.FC = () => {
  const viewStyle = useStyle(styles);
  const { cardUrl, benefits, onConfirm, onSkip } = useController();

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: { key: 'neopRegistration.CardIssue.Header' },
        subTitleLabel: { key: 'neopRegistration.CardIssue.Description' },
        closeIndicator: 'NONE',
      }}
      footerProps={{
        acceptancelinks: [
          {
            label: { key: 'Accept.TNC' },
            buttonLabel: { key: 'TNC.Button2' },
            link: TermsAndConditions.CardsTermsUrl,
          },
        ],
        horizontal: true,
        primaryButton: { label: { key: 'General.Next' }, onPress: onConfirm },
        secondaryButton: { label: { key: 'Skip.Button' }, onPress: onSkip },
      }}
    >
      <Image
        name={cardUrl}
        style={viewStyle.imageContainer}
        resizeMode="contain"
      />
      <CardWithDetails
        header={{ label: { key: 'neopCards.SigView.Title2' } }}
        data={benefits}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(CardIssuanceInRegistration);
