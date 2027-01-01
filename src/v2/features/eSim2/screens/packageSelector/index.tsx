import React, { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import CellView from 'src/v2/components/molecules/cellView';
import View from 'src/v2/components/atoms/view';
import { useController } from './controller';
import styles from './styles';
import { ESimPackageType } from '../../types';
import { getESimAvatarProps } from '../../utils/functions';
import CountriesBottomSheet from '../../components/countriesBottomSheet';
import languageUtil from 'src/util/languageUtil';
import { ESIM_REGION_BG_COLORS } from '../../utils/constants';

const PackageSelectorScreen = () => {
  const { t } = useTranslation();
  const style = useStyle(styles);
  const {
    selectedPackage,
    headerInfo,
    fetchData,
    handlePackageSelect,
    handleNextPress,
    isCountriesBottomSheetVisible,
    handleOpenCountriesBottomSheet,
    handleCloseCountriesBottomSheet,
    countriesList,
    packageName,
    isValidating,
  } = useController();

  const renderHeader = useMemo(() => {
    // Logic to display the 'selected context' header cell
    let title: any = headerInfo.title;
    let avatarInput: any = {};

    if (headerInfo.isGlobal) {
      title = { key: 'Global.Button' };
      avatarInput = {
        counterpartBeneficiaryName: 'Global',
        packageCategory: 'global',
        packageName: 'Global',
      };
    } else if (headerInfo.countryCode) {
      const localizedName = languageUtil.GetCountryValue(
        headerInfo.countryCode,
        headerInfo.title
      );
      title = localizedName || headerInfo.title;
      avatarInput = {
        counterpartBeneficiaryName: headerInfo.title,
        packageCategory: 'country',
        countryCode: headerInfo.countryCode,
      };
    } else if (headerInfo.regionCode) {
      // Use same logic as RegionSelector
      const regionConfig = ESIM_REGION_BG_COLORS[headerInfo.regionCode];
      title = regionConfig?.titleCountry
        ? { key: regionConfig.titleCountry }
        : headerInfo.title;

      avatarInput = {
        counterpartBeneficiaryName: headerInfo.title,
        packageCategory: 'region',
        regionCode: headerInfo.regionCode,
        packageName: headerInfo.title,
      };
    }

    // Fallback for avatarInput is handled by object matching above or default
    if (Object.keys(avatarInput).length === 0) {
      avatarInput = headerInfo.title;
    }

    const avatarProps = getESimAvatarProps(avatarInput);

    return (
      <View style={style.headerCellContainer}>
        <CellView
          id="header-cell"
          title={title}
          avatar={avatarProps}
          // Non-clickable
        />
      </View>
    );
  }, [headerInfo, style, getESimAvatarProps]);

  const renderItem = useCallback(
    (item: ESimPackageType, index: number) => {
      const isSelected = selectedPackage?.packageCode === item.packageCode;

      // Build subtitle with validity and country count for region/global packages
      const numberOfCountries = item.countryCode?.length || 0;

      return (
        <CellView
          id={item.packageCode}
          analyticsLabel={item.packageCode}
          title={{ key: `${item.dataLimit || ''} ${item.dataUnit || ''}` }}
          subtitle={{
            key: 'neopC&P.eSIM.Label1',
            interpolationMap: { value: `${item.validity}` },
          }}
          subtitleLinkLabel={
            numberOfCountries > 0
              ? {
                  key: t('neoC&P.Countries.Hint', { value: numberOfCountries }),
                }
              : undefined
          }
          onSubtitleLinkPress={
            numberOfCountries > 0
              ? () => handleOpenCountriesBottomSheet(item)
              : undefined
          }
          amount={item.packagePrice}
          currency={'SAR'}
          radioButtonProps={{
            selected: isSelected,
            id: item.packageCode,
            onSelect: () => handlePackageSelect(item),
          }}
          onPress={() => handlePackageSelect(item)}
          withArrow={false}
        />
      );
    },
    [selectedPackage, handlePackageSelect, handleOpenCountriesBottomSheet, t]
  );

  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: { key: 'Next.Button' },
        onPress: handleNextPress,
        disabled: !selectedPackage || isValidating,
        loading: isValidating,
      },
    }),
    [handleNextPress, selectedPackage, isValidating]
  );

  return (
    <>
      <ScreenWithListView<ESimPackageType>
        headerProps={{
          headerLabel: { key: 'neopC&P.eSIM.Title1' },
          closeIndicator: 'POP' as const,
        }}
        fetchData={fetchData}
        renderItem={renderItem}
        // Insert header cell at top of scrolling content
        headerView={renderHeader}
        footerProps={footerProps}
        emptyViewProps={{
          iconName: 'eSim_eSIM',
          subTitleKey: { key: 'neopStore.Results.Description' },
          titleKey: { key: 'neopStore.Results.Title' },
        }}
      />

      {/* Countries Bottom Sheet */}
      <CountriesBottomSheet
        items={countriesList}
        isVisible={isCountriesBottomSheetVisible}
        onClose={handleCloseCountriesBottomSheet}
        withDragHandle={false}
        title={ packageName }
        subtitle={{ key: 'neoC&P.EuropeSelect.Des1' }}
        closeButton={true}
      />
    </>
  );
};

export default PackageSelectorScreen;
