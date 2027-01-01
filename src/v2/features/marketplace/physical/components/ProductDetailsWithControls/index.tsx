import * as React from 'react';
import {useCallback} from 'react';
import {View} from 'react-native';
import style from './styles';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import type {ProductDetailsWithControlsProps} from './types';
import Card from 'src/v2/components/atoms/card';
import Divider from 'src/v2/components/atoms/divider';
import Text from 'src/v2/components/atoms/text';
import ChipsFilterGroup, {
  IChipFilterItem,
} from 'src/v2/components/molecules/chipsFilterGroup';

const ProductDetailsWithControls = ({
  optionsGroup,
  selectedOptions,
  onOptionSelected,
  containerStyle,
}: ProductDetailsWithControlsProps) => {
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();

  const renderOptionGroups = useCallback(() => {
    if (!Array.isArray(optionsGroup) || optionsGroup.length < 1) {
      return null;
    }
    return optionsGroup?.map((group, index) => {
      const {label, values, attribute_id} = group;
      const productOptions: IChipFilterItem[] =
        values?.map((value) => ({
          // id: value.value_index,
          label: value.label,
          value,
        })) ?? [];
      const selectedOption = selectedOptions?.[attribute_id] ?? '';
      const initialIndex =
        productOptions.findIndex(
          (option) => option.value.value_index === selectedOption
        ) || 0;
      return (
        <Card style={[styles.ph, containerStyle]}>
          <Text label={label} textSize="M" />
          <ChipsFilterGroup
            chipsList={productOptions}
            initialSelected={initialIndex}
            layout="wrap"
            onChipPress={(_, value) => {
              onOptionSelected(attribute_id, value?.value.value_index);
            }}
            style={styles.chipsFilterContainer}
            chipStyle={styles.chipStyle}
          />
          {index < optionsGroup.length - 1 ? (
            <Divider
              key={`${group.id}_divider`}
              style={[
                styles.mv24,
                {borderColor: AppStylesV2.neutrals_1000 + '1A'},
              ]}
              type={'cell_divider'}
            />
          ) : (
            <View />
          )}
        </Card>
      );
    });
  }, [
    AppStylesV2,
    containerStyle,
    onOptionSelected,
    optionsGroup,
    selectedOptions,
    styles,
  ]);
  return <>{renderOptionGroups()}</>;
};

export default ProductDetailsWithControls;
