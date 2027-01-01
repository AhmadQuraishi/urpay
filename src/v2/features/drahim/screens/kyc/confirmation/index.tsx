import React from 'react';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithScroll from '../../../../../components/templates/screens/screenWithScroll';
import View from '../../../../../components/atoms/view';
import Text from '../../../../../components/atoms/text';
import CheckView from '../../../../../components/atoms/checkView';
import ExpandableDetailsCard from 'src/v2/features/drahim/components/expandableDetailsCard';
import useConfirmationController from './controller';
import styles from './styles';

const DrahimConfirmation: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {
    personalInformationData,
    kycSectionCards,
    termsData,
    checkedTermIds,
    onToggleTerm,
    onConfirm,
    onEditPersonalInformation,
    isLoading,
    submitDisabled,
  } = useConfirmationController();

  return (
    <ScreenWithScroll
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: { key: 'neopWallet&Vas.DarahimConfirmation.Header' },
      }}
      footerProps={{
        primaryButton: {
          label: { key: 'Submit.Button' },
          onPress: onConfirm,
          loading: isLoading,
          disabled: submitDisabled,
        },
      }}
    >
      <View style={viewStyle.container}>
        <ExpandableDetailsCard
          header={{ label: { key: 'neopWallet&Vas.DarahimPersonalQuestions.Header' } }}
          data={personalInformationData}
          tailIcon={{ name: 'edit', onPress: onEditPersonalInformation, type: 'text_action' }}
        />
        {kycSectionCards.map(({ sectionId, headerLabel, data, onEdit }) => (
          <ExpandableDetailsCard
            key={sectionId}
            header={{ label: headerLabel }}
            data={data}
            tailIcon={{ name: 'edit', onPress: onEdit, type: 'text_action' }}
          />
        ))}
        <View style={viewStyle.termsList}>
          {termsData.map((term) => (
            <CheckView
              key={term.id}
              style={viewStyle.termCheckbox}
              checked={checkedTermIds.has(term.id)}
              onChange={() => onToggleTerm(term.id)}
            >
              <View style={viewStyle.termTextWrapper}>
                <Text label={term.title} textSize="S" />
              </View>
            </CheckView>
          ))}
        </View>
      </View>
    </ScreenWithScroll>
  );
};

export default React.memo(DrahimConfirmation);
