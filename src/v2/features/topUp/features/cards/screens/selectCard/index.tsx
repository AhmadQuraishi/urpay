import React, { useCallback, useMemo, useState } from 'react';
import { View } from 'react-native';

import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Button from 'src/v2/components/atoms/button';

import { useStyle } from 'src/Theme/useStyle';

import useController from './controller';
import styles from './styles';
import CardRow from 'src/v2/features/topUp/features/cards/components/cardRow';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { useTheme } from 'src/Theme/useTheme';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';

interface ISelectCardProps {
  route: RouteProp<
    {
      params: {
        popOnSelect?: boolean;
        onSelectCard?: (card: any) => void;
      };
    },
    'params'
  >;
}
const SelectCardScreen: React.FC<ISelectCardProps> = ({ route }) => {
  const { popOnSelect, onSelectCard } = route.params || {};
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const navigation = useNavigation();
  const {
    plusAction,
    manageCard,
    selectCard,
    bankCardItems,
    expandedIndex,
    onCardPress,
  } = useController();



  const renderItems = useMemo(() => {
    const hasSingleCard = (bankCardItems || []).length === 1;
    return (bankCardItems || []).map((item: any, index: number) => (
      <CardRow
        key={String(item.id || index)}
        index={index}
        expandedIndex={expandedIndex}
        onPress={() => onCardPress(index)}
        onManage={() => manageCard(item.rawCard)}
        onSelect={() => selectCard(item.rawCard, popOnSelect, onSelectCard)}
        bankCardProps={item.bankCardProps}
        showButtonsAlways={hasSingleCard}
      />
    ));
  }, [bankCardItems, expandedIndex, onCardPress, manageCard, selectCard, popOnSelect, onSelectCard]);

  const handleBackIndicator = () => {
    navigation.goBack();
  };
  const colors = {
    background: AppStylesV2.header_background,
    // icon_background: AppStylesV2.header_icon_background,
    icon_fill: AppStylesV2.dark, // AppStylesV2.header_icon_fill,
    // text: AppStylesV2.header_text,
    // title: AppStylesV2.header_title,
    status_bar_background:
      AppStylesV2.header_status_bar_background ||
      AppStylesV2.background_default,
    status_bar_style: AppStylesV2.header_status_bar_content_style,
  };
  return (
    <ScreenWithScroll
      headerProps={{
        closeIndicator: 'CUSTOM',
        headerLabel: { key: 'neoC&P.SCards.Title1' },
        leftComponent: (
          <Button
            onPress={handleBackIndicator}
            iconName="ArrowLeft"
            type={BUTTON_TYPES.HEADER_DEFAULT_ICON}
            appearance="button_small"
            iconFill={colors.icon_fill}
            style={viewStyle.actionButton}
          />
        ),
        rightComponent: (
          <Button
            type={'icon_button'}
            iconName={'Plus'}
            onPress={plusAction}
            iconFill={viewStyle.plusButton}
          />
        ),
      }}

      style={viewStyle.container}
    >
      <View style={[viewStyle.container, viewStyle.cardsContainer]}>{renderItems}</View>
    </ScreenWithScroll>
  );
};

export default React.memo(SelectCardScreen);


