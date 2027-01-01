import React, {useMemo} from 'react';
import View from 'src/v2/components/atoms/view';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import styles from './styles';
import {useStyle} from 'src/Theme/useStyle';
import useController from './controller';
import CellView from 'src/v2/components/molecules/cellView';
import Title from 'src/v2/components/atoms/title';
import ChipsFilterGroup from 'src/v2/components/molecules/chipsFilterGroup';
import FAQItem from '../../components/FAQItem';
import Button from 'src/v2/components/atoms/button';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';

const HelpCenterLanding: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {
    items,
    categoryChips,
    filteredFAQs,
    loading,
    handleTabChange,
    activeTab,
    isFraudModalVisible,
    handleReportFraudPress,
    handleCloseFraudModal,
    handleCallFromSaudi,
    handleCallFromOther,
    handleHistoryPress,
    handleViewAllFAQs,
  } = useController();

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      headerLabel: {key: 'neopHelp&Support.Center.Header'},
      subTitleLabel: {key: 'neopHelp&Support.Center.Description1'},
      closeIndicator: 'POP',
      rightActions: [
        {
          iconName: 'historyClockv2',
          onPress: handleHistoryPress,
        },
      ],
    }),
    [handleHistoryPress]
  );

  return (
    <ScreenWithScroll
      headerProps={headerProps}
      footerProps={{
        secondaryButton: {
          label: {key: 'ReportFraud.Button'},
          onPress: handleReportFraudPress,
          iconName: 'OutlinedWarningTriangle',
        },
      }}>
      <View style={viewStyle.container}>
        <View style={viewStyle.itemsContainer}>
          {items.map((item) => (
            <CellView key={item.id} {...item} />
          ))}
        </View>

        <Title
          label={{key: 'neopHelp&Support.Center.Section'}}
          textSize="XXL"
        />
        <ChipsFilterGroup
          chipsList={categoryChips}
          layout="horizontal"
          initialSelected={activeTab}
          scrollContentStyle={viewStyle.chipsGap}
          onSelectionChange={(selectedIndexes) => {
            handleTabChange(selectedIndexes[0] || 0);
          }}
        />

        <View style={viewStyle.faqContainer}>
          {filteredFAQs.map((faq: any, index: number) => (
            <FAQItem
              key={faq.id || index}
              question={faq.question}
              answer={faq.answer}
              noDivider={index === filteredFAQs.length - 1}
            />
          ))}
        </View>
        <Button
          label={{key: 'NUViewAllFAQs.Button'}}
          type="text_action"
          appearance="button_small"
          onPress={handleViewAllFAQs}
        />
      </View>

      <InfoModal
        isOpen={isFraudModalVisible}
        onClose={handleCloseFraudModal}
        titleLabel={{key: 'neopHelp&Support.Calling.Title'}}
        messageLabel={{key: 'neopHelp&Support.Calling.Description'}}
        icon={{
          name: 'phone#revamp',
        }}
        primaryButton={{
          label: {key: 'InsideSaudi.Button'},
          action: handleCallFromSaudi,
          type: BUTTON_TYPES.SECONDARY_DEFAULT,
        }}
        secondaryButton={{
          label: {key: 'neopButton.OtherCountry'},
          action: handleCallFromOther,
          type: BUTTON_TYPES.SECONDARY_DEFAULT,
        }}
      />
    </ScreenWithScroll>
  );
};
export default HelpCenterLanding;
