import {useCallback} from 'react';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import React from 'react';
import {useStyle} from 'src/Theme/useStyle';
import Text from 'src/v2/components/atoms/text';
import Flag from 'src/v2/components/molecules/flag';
import {
  Section,
  ISectionListRequest,
  ISectionListResponse,
} from 'src/v2/components/organisms/screenSectionList';
import languageUtil from 'urpay/utils/languageUtil';
import styles from './styles';
import {ICountryItem} from './types';

export function useCountrySelection(
  countries: ICountryItem[],
  onCountrySelect: (country: ICountryItem) => void,
  onClose?: () => void
) {
  const viewStyle = useStyle(styles);

  const fetchData = useCallback(
    async (
      request?: ISectionListRequest
    ): Promise<ISectionListResponse<ICountryItem>> => {
      const search = request?.search?.trim();
      const filtered = search
        ? languageUtil.SearchItems(
            countries,
            search,
            {en: 'name_en', ar: 'name_ar'},
            ['code', 'name'],
            true
          )
        : countries;
      return {data: filtered as any, pagination: {total: filtered.length}};
    },
    [countries]
  );

  const groupingFunction = useCallback(
    (data: ICountryItem[]): Section<ICountryItem>[] => {
      const grouped: Record<string, ICountryItem[]> = {};
      data.forEach((country) => {
        const letter = country.name.charAt(0).toUpperCase();
        grouped[letter] = [...(grouped[letter] ?? []), country];
      });
      return Object.keys(grouped)
        .sort()
        .map((letter, index) => ({
          title: letter,
          data: grouped[letter].sort((a, b) => a.name.localeCompare(b.name)),
          index,
        }));
    },
    []
  );

  const renderItem = useCallback(
    (item: ICountryItem) => (
      <TouchableOpacity
        onPress={() => {
          onCountrySelect(item);
          onClose?.();
        }}
        style={viewStyle.countryItem}>
        <View style={viewStyle.flagContainer}>
          <Flag countryIsoCode={item.icon} size={24} type="flat" />
        </View>
        <Text
          label={languageUtil.translate(item.name, item.name)}
          textSize="M"
          weight="medium"
          style={viewStyle.countryName}
        />
      </TouchableOpacity>
    ),
    [viewStyle, onCountrySelect, onClose]
  );

  const keyExtractor = useCallback((item: ICountryItem) => item.code, []);

  const version = countries.length > 0 ? 'loaded' : 'empty';

  return {
    fetchData,
    groupingFunction,
    renderItem,
    keyExtractor,
    viewStyle,
    version,
  };
}
