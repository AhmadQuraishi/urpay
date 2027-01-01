import React, { useMemo, useCallback } from 'react';
import { StyleProp, ViewStyle, View } from 'react-native';
import { useStyle } from 'src/Theme/useStyle';
import ScrollContainer from 'src/v2/components/atoms/scrollContainer';
import ButtonBase from 'src/v2/components/atoms/base/buttonBase';
import Text from 'src/v2/components/atoms/text';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import DateFilterSheet from 'src/v2/features/transactions/components/template/sheets/dateFilterSheet';
import AmountFilterSheet from 'src/v2/features/transactions/components/template/sheets/amountFilterSheet';
import CardFilterSheet from 'src/v2/features/transactions/components/template/sheets/cardFilterSheet';
import BeneficiaryFilterSheet from 'src/v2/features/transactions/components/template/sheets/beneficiaryFilterSheet';
import { FilterOption, FilterValue } from './type';
import styles from './style';
import Button from 'src/v2/components/atoms/button';
import useSearchFilterController from './useController';
import TypeFilterSheet from 'src/v2/features/transactions/components/template/sheets/typeFilterSheet';

import { SectionListRequest, SectionListResponse } from 'src/v2/components/organisms/screenSectionList';
import { BeneficiaryItem } from 'src/v2/features/transactions/components/template/sheets/beneficiaryFilterSheet';

export interface ISearchFilterBarProps {
  filterOptions: FilterOption[];
  cardData: Array<{ id: string; icon: string; label: string }>;
  beneficiaryGlobalWalletFetchData?: (request: SectionListRequest) => Promise<SectionListResponse<BeneficiaryItem>>;
  beneficiaryLocalFetchData?: (request: SectionListRequest) => Promise<SectionListResponse<BeneficiaryItem>>;
  beneficiaryInternationalFetchData?: (request: SectionListRequest) => Promise<SectionListResponse<BeneficiaryItem>>;
  onFiltersChange: (filters: FilterValue[]) => void;
  style?: StyleProp<ViewStyle>;
  skeleton?: boolean;
  disableFilters?: {
    disableType?: boolean;
    disableCard?: boolean;
    disableAmount?: boolean;
    disableDate?: boolean;
    disableBeneficiary?: boolean;
  };
  currentFilters?: FilterValue[]; // Current filters from parent (reactive)
}

interface SearchFilterBarInnerProps extends ISearchFilterBarProps { }

const SearchFilterBarInner: React.FC<SearchFilterBarInnerProps> = ({
  filterOptions,
  cardData,
  beneficiaryGlobalWalletFetchData,
  beneficiaryLocalFetchData,
  beneficiaryInternationalFetchData,
  onFiltersChange,
  style,
  skeleton,
  disableFilters,
  currentFilters,
}) => {
  const viewStyle = useStyle(styles);

  const {
    handleFilterPress,
    handleDateConfirm,
    handleAmountConfirm,
    handleCardConfirm,
    handleTypeConfirm,
    handleBeneficiaryConfirm,
    clearFilter,
    getDisplayValue,
    isFilterActive,
    dateFilterRef,
    amountFilterRef,
    cardFilterRef,
    typeFilterRef,
    beneficiaryFilterRef,
    currentBeneficiaryFetchData,
    activeBeneficiaryFilterType,
  } = useSearchFilterController({
    onFiltersChange,
    currentFilters,
    cardData,
    beneficiaryGlobalWalletFetchData,
    beneficiaryLocalFetchData,
    beneficiaryInternationalFetchData,
  });

  const renderAmountDisplay = useCallback(
    (amountValue: string, textColor: string) => {
      const rangeMatch = amountValue.match(
        /^(\d+(?:\.\d*)?)\s*SAR\s*-\s*(\d+(?:\.\d*)?)\s*SAR$/
      );
      if (rangeMatch) {
        const [, minAmount, maxAmount] = rangeMatch;
        return (
          <View style={viewStyle.rowCenterAlign}>
            <AmountLabel
              amount={minAmount}
              currency="SAR"
              amountSize="XS"
              currencySize="S"
              decimalSize="XS"
              textColor={textColor}
            />
            <Text label=" - " textSize="XS" color={textColor} />
            <AmountLabel
              amount={maxAmount}
              currency="SAR"
              amountSize="XS"
              currencySize="S"
              decimalSize="XS"
              textColor={textColor}
            />
          </View>
        );
      }
      return (
        <AmountLabel
          amount={amountValue}
          currency="SAR"
          amountSize="XS"
          currencySize="XS"
          decimalSize="XXS"
          textColor={textColor}
        />
      );
    },
    [viewStyle.rowCenterAlign]
  );

  return (
    <>
      <ScrollContainer
        isHorizontal
        style={style}
        contentStyle={viewStyle.container}>
        {filterOptions.map((option, index) => {
          const displayValue = getDisplayValue(option.type);
          const isSelected = isFilterActive(option.type);
          const isAmount = option.type === 'amount';
          const isDisabled =
            skeleton ||
            (option.type === 'date' && disableFilters?.disableDate) ||
            (option.type === 'amount' && disableFilters?.disableAmount) ||
            (option.type === 'cardType' && disableFilters?.disableCard) ||
            (option.type === 'transactionType' &&
              disableFilters?.disableType) ||
            (option.type === 'beneficiary' &&
              disableFilters?.disableBeneficiary) ||
            (option.type === 'beneficiaryLocal' &&
              disableFilters?.disableBeneficiary) ||
            (option.type === 'beneficiaryInternational' &&
              disableFilters?.disableBeneficiary) ||
            (option.type === 'beneficiaryWalletInternational' &&
              disableFilters?.disableBeneficiary);
          return (
            <ButtonBase
              key={option.type + index}
              disabled={isDisabled}
              skeleton={skeleton}
              action={() => !isDisabled && handleFilterPress(option)}
              style={[
                viewStyle.mainContainer,
                isSelected && viewStyle.selectedContainer,
              ]}>
              <View style={viewStyle.buttonContainer}>
                {displayValue && isAmount ? (
                  renderAmountDisplay(
                    displayValue,
                    isSelected
                      ? viewStyle.content_inverted
                      : viewStyle.content_paragraph
                  )
                ) : (
                  <Text
                    label={displayValue ? displayValue : {key: option.labelKey}}
                    textSize="XS"
                    color={
                      isSelected
                        ? viewStyle.content_inverted
                        : viewStyle.content_paragraph
                    }
                    numberOfLines={1}
                    style={{maxWidth: 120}}
                  />
                )}
                <Button
                  type="icon_action"
                  iconName={isSelected ? 'Close' : 'IconArrowFilter'}
                  style={viewStyle.iconStyle}
                  iconSize={12}
                  iconFill={
                    isSelected
                      ? viewStyle.content_inverted
                      : viewStyle.content_paragraph
                  }
                  disabled={isDisabled && isSelected}
                  onPress={() => {
                    if (isDisabled) return;
                    if (isSelected) {
                      clearFilter(option.type);
                    } else {
                      handleFilterPress(option);
                    }
                  }}
                />
              </View>
            </ButtonBase>
          );
        })}
      </ScrollContainer>

      <TypeFilterSheet
        ref={typeFilterRef}
        onConfirm={handleTypeConfirm}
        // onCancel={() => {
        //   clearFilter('transactionType');
        // }}
      />

      <DateFilterSheet
        ref={dateFilterRef}
        onConfirm={handleDateConfirm}
        // onCancel={() => {
        //   clearFilter('date');
        // }}
      />
      <AmountFilterSheet
        ref={amountFilterRef}
        onConfirm={handleAmountConfirm}
        // onCancel={() => {
        //   clearFilter('amount');
        // }}
      />
      <CardFilterSheet
        ref={cardFilterRef}
        data={cardData}
        onConfirm={handleCardConfirm}
        // onCancel={() => {
        //   // clearFilter('cardType');
        //   // cardFilterRef.current?.close();
        // }}
      />
      {currentBeneficiaryFetchData && (
        <BeneficiaryFilterSheet
          ref={beneficiaryFilterRef}
          fetchData={currentBeneficiaryFetchData}
          onConfirm={handleBeneficiaryConfirm}
          onCancel={() => {
            // Clear the appropriate filter based on which one is active
            if (isFilterActive('beneficiaryLocal')) {
              clearFilter('beneficiaryLocal');
            } else if (isFilterActive('beneficiaryInternational')) {
              clearFilter('beneficiaryInternational');
            } else if (isFilterActive('beneficiaryWalletInternational')) {
              clearFilter('beneficiaryWalletInternational');
            } else {
              clearFilter('beneficiary');
            }
          }}
        />
      )}
    </>
  );
};

const SearchFilterBar = React.memo<ISearchFilterBarProps>(
  (props: ISearchFilterBarProps) => <SearchFilterBarInner {...props} />
);

export default SearchFilterBar;
