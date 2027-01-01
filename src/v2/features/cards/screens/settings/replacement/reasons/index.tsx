import React, {useMemo} from 'react';
import Screen from 'src/v2/components/templates/screens/screen';
import View from 'src/v2/components/atoms/view';
import {RadioGroup} from 'src/v2/components/organisms/radioGroup';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {useCardsSettingsReplacementController} from './controller';
import styles from './styles';
import {useCardsContent} from 'src/v2/features/cards/hooks/useCardsContent';

const CardsSettingsReplacementCard: React.FC = () => {
  const style = useStyle(styles);

  const content = useCardsContent('REPLACEMENT');

  const {
    selectedReason,
    replacementReasons,
    handleReasonSelection,
    onRequestReplacement,
  } = useCardsSettingsReplacementController();

  const renderReasonSelection = useMemo(
    () => (
      <View style={style.reasonSelectionContainer}>
        <RadioGroup
          withRadius
          options={replacementReasons}
          value={selectedReason}
          onValueChange={handleReasonSelection}
          size="medium"
          radioPosition="end"
          showSelectionBackground={true}
        />
      </View>
    ),
    [replacementReasons, selectedReason, handleReasonSelection]
  );

  return (
    <Screen
      headerProps={{
        headerLabel: content.header,
        subTitleLabel: content.subtitle,
        closeIndicator: 'BOTH',
        type: 'default',
      }}
      footerProps={{
        horizontal: true,
        primaryButton: {
          label: {key: 'cards.replaceCard'},
          onPress: onRequestReplacement,
          disabled: !selectedReason,
        },
      }}>
      {renderReasonSelection}
    </Screen>
  );
};

export default React.memo(CardsSettingsReplacementCard);
