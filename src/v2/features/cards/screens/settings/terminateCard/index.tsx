import React, {useMemo} from 'react';
import View from 'src/v2/components/atoms/view';
import Screen from 'src/v2/components/templates/screens/screen';
import {RadioGroup} from 'src/v2/components/organisms/radioGroup';
import {TerminateCardController} from './controller';
import {useCardsContent} from 'src/v2/features/cards/hooks/useCardsContent';

const CardsSettingsTerminateCard: React.FC = () => {
  // Use the controller for all business logic
  const {
    selectedReason,
    cancellationReasons,
    handleReasonSelection,
    onRequestCard,
  } = TerminateCardController();

  const content = useCardsContent('CANCEL');

  const renderReasonSelection = useMemo(
    () => (
      <View style={{marginVertical: 24}}>
        <RadioGroup
          withRadius
          options={cancellationReasons}
          value={selectedReason}
          onValueChange={handleReasonSelection}
          size="medium"
          radioPosition="end"
          showSelectionBackground={true}
        />
      </View>
    ),
    [cancellationReasons, selectedReason, handleReasonSelection]
  );

  return (
    <Screen
      headerProps={{
        headerLabel: content.header,
        subTitleLabel: {key: 'neopCards.Terminate.Des1'},
        closeIndicator: 'POP',
        type: 'default',
      }}
      footerProps={{
        horizontal: true,
        primaryButton: {
          label: {key: 'cards.replaceCard'},
          onPress: onRequestCard,
          disabled: !selectedReason,
        },
      }}>
      {renderReasonSelection}
    </Screen>
  );
};

export default React.memo(CardsSettingsTerminateCard);
