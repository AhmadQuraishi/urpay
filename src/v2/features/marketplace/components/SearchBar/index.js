// @flow

import * as React from 'react';
import {useRef} from 'react';
import {TextInput, View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import type {SearchBarProps} from './types';
import {useTranslation} from 'react-i18next';
import {SquircleView} from 'react-native-figma-squircle';
import style from './styles';
import IconsV2 from 'src/components/IconsV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const SearchBar = ({
  onTextChanged,
  isSortOn,
  onSortPress,
  navigateOnPress,
}: SearchBarProps): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const debouncedTextChanged = useRef<TimeoutID | null>(null);

  const onChange = React.useCallback(
    (newText: string) => {
      if (debouncedTextChanged.current) {
        clearTimeout(debouncedTextChanged.current);
      }
      debouncedTextChanged.current = setTimeout(() => {
        onTextChanged(newText);
      }, 512);
    },
    [onTextChanged],
  );

  return (
    <View >
      <SquircleView
        
        style={styles.searchContainer}
        squircleParams={{
          cornerSmoothing: 1,
          cornerRadius: 16,
          fillColor: AppStylesV2.input_default,
        }}>
        <IconsV2
          
          name={'Search'}
          width={20}
          height={20}
          fill={AppStylesV2.content_paragraph}
          style={styles.searchIcons}
        />
        <TouchableOpacity
          activeOpacity={1}
          disabled={!navigateOnPress}
          onPress={navigateOnPress}>
          <TextInput
            pointerEvents={navigateOnPress ? 'none' : 'auto'}
            
            onChangeText={onChange}
            editable={!navigateOnPress}
            style={styles.searchInput}
            placeholder={t('DigitalPro.AllCard.Placeholer', 'Search')}
            placeholderTextColor={AppStylesV2.content_paragraph}
            returnKeyType={'search'}
          />
        </TouchableOpacity>
        {onSortPress && (
          <TouchableOpacity
            
            hitSlop={{top: 5, bottom: 5, left: 5, right: 5}}
            onPress={() => onSortPress()}
            style={styles.sortButton}>
            <IconsV2
              
              name={'DigitalProductsFilterEditable'}
              width={22}
              height={22}
              fill={AppStylesV2.content_paragraph}
              stroke="10"
              style={{}}
            />
            {isSortOn ? (
              <View
                
                style={styles.filterOn}
              />
            ) : null}
          </TouchableOpacity>
        )}
      </SquircleView>
    </View>
  );
};

export default SearchBar;
