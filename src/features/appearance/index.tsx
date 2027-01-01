
import getTestId from 'urpay/utils/getTestId';
import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import Screen from 'src/features/sadad/components/screen';
import Cell from './components/cell/cell';
import {useSelector} from 'react-redux';
import {getUserTierCode} from 'urpay/redux/redux.selectors';
import {
  getFilteredThemes,
  getCurrentAppTheme,
  setCurrentAppTheme,
} from 'src/Theme/util';
import {ThemeDataType} from 'src/Theme/util/types';
import PremiumUpgrade from 'src/features/appearance/components/premiumUpgrade';

function AppTheme() {
  const {t} = useTranslation();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [themes, setThemes] = useState<ThemeDataType[]>([]);
  const tierCode = useSelector(getUserTierCode);

  useEffect(() => {
    const storedThemes = getFilteredThemes(tierCode) ?? [];
    setThemes(storedThemes);
    const currentTheme = getCurrentAppTheme() ?? {};
    const themeIndex = storedThemes.findIndex(
      (i) => i?.id === currentTheme?.id
    );
    setSelectedIndex(themeIndex);
  }, [tierCode]);
  const handleOnItemPress = (item: ThemeDataType, index: number) => {
    if (index !== selectedIndex) {
      setCurrentAppTheme(item);
      setSelectedIndex(index);
    }
  };
  return (
    <Screen

{...getTestId('Screen.0bc9b35f-7807-4126-a3c1-8eaefa4480a0')}
      withScroll
      withPadding
      withBottomPadding
      withHeaderLeftIcon
      headerText={t('Appearance.header')}
      title={t('Appearance.title')}>
      {themes &&
        themes?.length > 0 &&
        themes?.map((item, index) => {
          return (
            <Cell

{...getTestId('Cell.0b91b4e3-8e4c-4de2-8b31-3d7780ded385')}
              key={index}
              item={item}
              index={index}
              onPress={handleOnItemPress}
              isSelected={selectedIndex === index}
            />
          );
        })}
      <PremiumUpgrade />
    </Screen>
  );
}

export default AppTheme;
