// @flow

import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {ScreenContainer} from 'src/v2/features/marketplace/digital/components/ScreenContainer';
import Text from 'src/components/TextV2/TextV2';
import {View} from 'react-native';
import styles from './styles';
import {RadioButton} from 'src/components/InputFieldsV2';
import AmountSlider from 'src/v2/features/marketplace/components/AmountSlider';
import useController from './useController';
import {MAX_PRICE_RANGE} from './types';

const SearchSort = (): React.Node => {
  const {t} = useTranslation();
  const {
    primaryButton,
    secondaryButton,
    endActions,
    selectedItem,
    options,
    amountSliderRef,

    setSelectedItem,
    onAmountChanged,
    onSliderLayout,
    priceRange,
  } = useController();

  return (
    <ScreenContainer
      
      title={t('DigitalPro.Sort.Header')}
      primaryButton={primaryButton}
      secondaryButton={secondaryButton}
      endActions={endActions}>
      <View
        
        style={styles.container}>
        <Text
          
          size="20">
          {t('DigitalPro.Sort.Section')}
        </Text>
        <View
          
          style={styles.optionsHolder}>
          <RadioButton
            
            value={selectedItem}
            onChange={(value) => {
              setSelectedItem(value);
            }}
            options={options}
          />
        </View>
        <Text
          
          size="20">
          {t('UrpayStore.SortFilt.Section2')}
        </Text>
        <View
          
          style={styles.amountSliderHolder}>
          <AmountSlider
            
            ref={amountSliderRef}
            minAmount={priceRange?.min ?? 0}
            onSliderLayout={onSliderLayout}
            maxAmount={priceRange?.max ?? MAX_PRICE_RANGE}
            onAmountChanged={onAmountChanged}
          />
        </View>
      </View>
    </ScreenContainer>
  );
};

export default SearchSort;
