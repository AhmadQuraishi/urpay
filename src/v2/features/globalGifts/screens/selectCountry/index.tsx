// @ts-nocheck
import React, {useCallback, useMemo} from 'react';
import {Dimensions} from 'react-native';
import ScreenWithSectionList from 'src/v2/components/templates/screens/screenWithSectionList';
import {Section} from 'src/v2/components/organisms/screenSectionList';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import CellView from 'src/v2/components/molecules/cellView';
import Header from 'src/v2/components/atoms/header';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import type {CountryItem} from 'src/util/types.remote-config';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import useController, {IGlobalGiftsControllerProps} from './controller';
import styles from './styles';
import { getScreenHight } from 'urpay/utils/dimensionsUtil';
// Resolved per theme to globalGiftsHero@dark.svg / globalGiftsHero@light.svg
const HERO_IMAGE_NAME = 'globalGiftsHero';
// The hero SVG's viewBox is 375x250; matching its ratio avoids letterboxing.
const HERO_ASPECT_RATIO = 250 / 375;

const SelectCountry: React.FC<IGlobalGiftsControllerProps> = (props) => {
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const {
    groupingFunction,
    fetchData,
    getCountryName,
    handleSelectCountry,
    onOrderHistoryPress,
  } = useController(props);

  const renderItem = useCallback(
    (item: CountryItem) => (
      <CellView
        id={item.code}
        item={item}
        noBorderRadius
        withArrow
        title={getCountryName(item)}
        onPress={() => handleSelectCountry(item)}
        flag={{countryIsoCode: item.code, type: 'flat', size: 40}}
      />
    ),
    [getCountryName, handleSelectCountry]
  );

  const renderSectionHeader = useCallback(
    (section: Section<CountryItem>) => (
      <Header label={section.title} headerStyle="SECTION_LIST" />
    ),
    []
  );

  const headerView = useMemo(
    () => (
      <View style={viewStyle.headerView}>
        <Text
          label={{key: 'neopGlobalGifts.Main.Section2'}}
          textSize="XL"
          weight="medium"
          style={viewStyle.sectionTitle}
        />
      </View>
    ),
    [viewStyle]
  );

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'POP',
      type: 'action',
      rightActions: [
        {
          iconName: 'mpBoxV2',
          iconSize: 24,
          iconFill: AppStylesV2.content_inverted,
          onPress: onOrderHistoryPress,
        },
      ],
      headerLabel: {key: 'neopGlobalGifts.Main.Header'},
      headerColor: AppStylesV2.content_inverted,
      subTitleLabel: {key: 'neopGlobalGifts.Main.Description'},
      subTitleProp: {color: AppStylesV2.content_inverted},
    }),
    [AppStylesV2, onOrderHistoryPress]
  );

  const backgroundProps = useMemo(
    () => {
      const width = Dimensions.get('window').width;
      return {
        imageProps: {
          source: HERO_IMAGE_NAME,
          resizeMode: 'cover' as const,
          // style: {width, height: width },
          style: {height: getScreenHight(25),bottom: undefined},
        },
      };
    },
    []
  );

  const searchProps = useMemo(
    () => ({
      placeholderKey: 'neopGlobalGifts.Main.Placeholder',
    }),
    []
  );

  return (
    <ScreenWithSectionList<CountryItem>
      headerProps={headerProps}
      backgroundProps={backgroundProps}
      searchProps={searchProps}
      headerView={headerView}
      fetchData={fetchData}
      renderItem={renderItem}
      renderSectionHeader={renderSectionHeader}
      groupingFunction={groupingFunction}
      refreshable={false}
      emptyViewProps={{
        iconName: 'emptysearch',
        titleKey: {key: 'GlobalGifts.EmptyTitle'},
        subTitleKey: {key: 'GlobalGifts.EmptySubtitle'},
      }}
    />
  );
};

export default React.memo(SelectCountry);
