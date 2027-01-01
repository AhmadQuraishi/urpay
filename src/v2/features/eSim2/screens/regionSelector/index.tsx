import React, { useCallback, useMemo } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithSectionList from 'src/v2/components/templates/screens/screenWithSectionList';
import CellView from 'src/v2/components/molecules/cellView';
import { useController, ListItemType } from './controller';
import styles from './styles';
import {
  ESimCountryType,
  ESimRegionType,
} from '../../types';
import { getESimAvatarProps, getLocalizedName } from '../../utils';
import {useTranslation} from "react-i18next";

const RegionSelectorScreen = () => {
  const style = useStyle(styles);

  const {
    chipsList,
    handleFilterPress,
    fetchData,
    groupingFunction,
    handleItemPress,
  } = useController();

  const {t} = useTranslation()

  const renderItem = useCallback(
    (item: ListItemType, index: number) => {
      let id = '';
      let avatarInput: any = {};
      const localizedName = getLocalizedName(item);
      // Ensure name is translated if it's a key (Regions) or already translated string (Country)
      const title =
        t(localizedName) &&
        typeof t(localizedName, {returnObjects: true}) === 'string'
          ? t(localizedName)
          : localizedName;

      if ('isGlobalPlaceholder' in item || 'packageCode' in item) {
        // Global
        id = (item as any).packageCode;
        avatarInput = {
          counterpartBeneficiaryName: 'Global',
          packageCategory: 'global',
          packageName: 'Global',
        };
      } else if ('countryCode' in item) {
        const country = item as ESimCountryType;
        id = country.countryCode;
        avatarInput = {
          counterpartBeneficiaryName: country.countryName,
          packageCategory: 'country',
          countryCode: country.countryCode,
        };
      } else if ('regionCode' in item) {
        const region = item as ESimRegionType;
        id = region.regionCode;
        avatarInput = {
          counterpartBeneficiaryName: region.regionName,
          packageCategory: 'region',
          regionCode: region.regionCode,
          packageName: region.regionName,
        };
      }

      const avatarProps = getESimAvatarProps(avatarInput);

      return (
        <CellView
          id={id}
          key={id}
          item={item}
          onPress={() => handleItemPress(item)}
          title={title}
          withArrow={true}
          avatar={avatarProps}
        />
      );
    },
    [handleItemPress]
  );

  const filterProps = useMemo(
    () => ({
      chipsList: chipsList,
      initialIndex: 0,
      contentStyle: style.chipContentStyle,
      onPress: handleFilterPress,
    }),
    [chipsList, style, handleFilterPress]
  );

  const searchProps = useMemo(
    () => ({
      placeholderKey: 'SearchFor.Placeholder',
    }),
    []
  );

  return (
    <ScreenWithSectionList<ListItemType>
      headerProps={{
        headerLabel: { key: 'neoC&P.TelecomS.Des1' },
        subTitleLabel: { key: 'neoC&P.TelecomS.Des2' },
        closeIndicator: 'POP' as const,
      }}
      searchProps={searchProps}
      filterProps={filterProps}
      fetchData={fetchData}
      groupingFunction={groupingFunction}
      renderItem={renderItem}
      refreshable={false}
      isIdel={false}
      emptyViewProps={{
        iconName: 'eSim_eSIM',
        titleKey: { key: 'neopC&P.EmotyESIM.Title' },
      }}
      errorViewProps={{
        iconName: 'error',
        titleLabel: { key: 'Error' },
      }}
    />
  );
};

export default RegionSelectorScreen;
