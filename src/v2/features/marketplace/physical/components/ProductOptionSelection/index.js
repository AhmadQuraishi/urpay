// @flow

import type {ProductOptionSelectionProps} from './types';

import * as React from 'react';
import {useCallback} from 'react';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useStyle} from 'src/Theme/useStyle';
import style from './styles';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';

const ProductOptionSelection = ({
  title,
  productOptions,
  selectedOption,
  onOptionSelected,
}: ProductOptionSelectionProps): React.Node => {
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();

  const renderOptions = useCallback(() => {
    return productOptions.map((option) => {
      const isSelected = selectedOption === option.id;
      return (
        <TouchableOpacity
          key={option.id}
          onPress={() => onOptionSelected(option.id)}>
          <View
            style={[
              styles.buttonView,
              isSelected && styles.selectedButtonView,
            ]}>
            <Text
              size="12"
              weight="regular"
              color={
                isSelected
                  ? AppStylesV2.content_inverted
                  : AppStylesV2.content_paragraph
              }>
              {option.text}
            </Text>
          </View>
        </TouchableOpacity>
      );
    });
  }, [AppStylesV2, onOptionSelected, productOptions, selectedOption, styles]);

  return (
    <View>
      <Text size="16" color={AppStylesV2.content_body}>
        {title}
      </Text>
      <View
        style={[
          styles.flexRow,
          styles.flexFill,
          styles.optionsContainer,
          styles.mt16,
        ]}>
        {renderOptions()}
      </View>
    </View>
  );
};

export default ProductOptionSelection;
