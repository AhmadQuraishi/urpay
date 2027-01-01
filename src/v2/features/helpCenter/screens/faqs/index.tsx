import React, {useMemo, useCallback} from 'react';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import useController from './controller';
import FAQItem from '../../components/FAQItem';
import Button from 'src/v2/components/atoms/button';
import {View} from 'react-native';
import Text from 'src/v2/components/atoms/text';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

const FAQsScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {categoryChips, fetchFAQs, version, handleContactUsPress} =
    useController();

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      headerLabel: {key: 'neopHelp&Support.FAQs.Header'},
      closeIndicator: 'POP',
    }),
    []
  );

  const footerView = (
    <View style={viewStyle.footerView}>
      <Text label={{key: 'Help&Sup.Center.Section2'}} />
      <Button
        label={{key: 'ContactUs.Button'}}
        type="text_action"
        appearance="button_medium"
        onPress={handleContactUsPress}
      />
    </View>
  );

  const renderItem = useCallback((faq: any, index: number) => {
    return (
      <FAQItem
        key={faq.id || index}
        question={faq.question}
        answer={faq.answer}
      />
    );
  }, []);

  return (
    <ScreenWithListView
      fetchData={fetchFAQs}
      renderItem={renderItem}
      headerProps={headerProps}
      footerView={footerView}
      filterProps={{
        chipsList: categoryChips,
      }}
      withoutBackground={true}
      version={version}
    />
  );
};

export default React.memo(FAQsScreen);
