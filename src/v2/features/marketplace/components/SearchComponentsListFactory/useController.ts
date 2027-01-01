import React from 'react';
import {SearchComponentsListFactoryProps} from './types';
import {PriceFilter} from 'src/v2/features/marketplace/components/searchFilters/components/templates/mixed/price';
import {TemplateType} from 'src/v2/features/marketplace/components/searchFilters/components/filterTemplate';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import {IChipFilterItem} from 'src/v2/components/molecules/chipsFilterGroup';
import {ProductListSortBy} from 'src/v2/features/marketplace/api/marketplace.types';
import {CategoryType} from 'src/v2/features/marketplace/components/searchFilters/components/templates/mixed/categories';

const defaultIconSettings = {
  selectedIcon: {
    iconName: 'dmpSplit-arrow-down',
  },
  unSelectedIcon: {
    iconName: 'dmpSplit-arrow-down',
  },
};
const useController = ({
  productListConfiguration: configuration,
  searchKeyword = '',
  isPhysicalProduct = undefined,
  selectedCategory = undefined,
}: SearchComponentsListFactoryProps) => {
  type FilterChipItem = IChipFilterItem & {value: TemplateType};

  const [isLoading, setIsLoading] = React.useState(false);
  const [filterProps, setfilterProps] = React.useState<{
    selectedIndex: number;
    initialValue: string | PriceFilter;
    type: TemplateType;
  }>(
    selectedCategory?.value
      ? {
          selectedIndex: 2,
          initialValue: selectedCategory?.value,
          type: 'category',
        }
      : {
          selectedIndex: 0,
          initialValue: ProductListSortBy.BestSeller,
          type: 'sortBy',
        }
  );

  /*
  objects should be same name as TemplateType
  */
  const [appliedFilters, setAppliedFilters] = React.useState<{
    sortBy?: string;
    voucherType?: string;
    category?: CategoryType;
    deviceType?: string;
    brands?: string;
    price?: PriceFilter;
    appliedFilters?: number[];
  }>(
    selectedCategory?.value
      ? {
          category: {
            value: selectedCategory?.value,
            isVirtual: selectedCategory?.isVirtual,
          },
          appliedFilters: [2],
        }
      : {
          appliedFilters: [],
        }
  );

  React.useEffect(() => {
    if (selectedCategory?.value) {
      setAppliedFilters({
        category: {
          value: selectedCategory?.value,
          isVirtual: selectedCategory?.isVirtual,
        },
        appliedFilters: [2],
      });
      setfilterProps({
        selectedIndex: 2,
        initialValue: selectedCategory?.value,
        type: 'category',
      });
    } else {
      setAppliedFilters({appliedFilters: []});
      setfilterProps({
        selectedIndex: 0,
        initialValue: ProductListSortBy.BestSeller,
        type: 'sortBy',
      });
    }
  }, [selectedCategory?.value, selectedCategory?.isVirtual]);

  const filterSheetRef = React.useRef<BottomSheetRef>(null);

  const filterChips: FilterChipItem[] = React.useMemo(() => {
    const removeFromFilterList = (
      list: FilterChipItem[],
      value: TemplateType
    ) => {
      return list.filter((item) => item.value !== value);
    };

    let filterChipsList: FilterChipItem[] = [
      {
        label: {key: 'SortBy.Tab'}, 
        value: 'sortBy',
        ...defaultIconSettings,
      },
      {
        label: {key: 'Price.Tab'},
        value: 'price',
        ...defaultIconSettings,
      },
      {
        label: {key: 'Categories.Tab'},
        value: 'category',
        ...defaultIconSettings,
      },
      {
        label: {key: 'VoucherType.Tab'},
        value: 'voucherType',
        ...defaultIconSettings,
      },
      {
        label: {key: 'DeviceType.Tab'},
        value: 'deviceType',
        ...defaultIconSettings,
      },
      // TODO: need to check if category has brands
      {
        label: {key: 'Brands.Tab'},
        value: 'brands',
        ...defaultIconSettings,
      },
    ];
    if (appliedFilters?.category) {
      if (appliedFilters?.category?.isVirtual) {
        // remove physical filters
        filterChipsList = removeFromFilterList(filterChipsList, 'brands');
        filterChipsList = removeFromFilterList(filterChipsList, 'deviceType');
      } else {
        // remove virtual filters
        filterChipsList = removeFromFilterList(filterChipsList, 'voucherType');
      }
    } else {
      filterChipsList = removeFromFilterList(filterChipsList, 'brands');
      filterChipsList = removeFromFilterList(filterChipsList, 'deviceType');
      filterChipsList = removeFromFilterList(filterChipsList, 'voucherType');
    }
    return filterChipsList;
  }, [appliedFilters]);

  const rerenderFilters = React.useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);
  const onCloseFilter = React.useCallback(
    (isCloseSheet: boolean = true) => {
      isCloseSheet && filterSheetRef?.current?.close();
      rerenderFilters();
    },
    [rerenderFilters]
  );

  const handleChipPress = React.useCallback(
    (index: number, item: FilterChipItem) => {
      filterSheetRef.current?.open();
      setfilterProps({
        type: item.value,
        initialValue: appliedFilters[item.value] || undefined,
        selectedIndex: index,
      });
    },
    [appliedFilters, filterChips]
  );

  const handleApplyFilter = React.useCallback(
    (
      value?: string | PriceFilter | CategoryType,
      filterType?: TemplateType
    ) => {
      setIsLoading(true);
      const type = filterType || filterProps?.type;
      const removeFiltersBasedOnType = (previousFilters) => {
        let newAppliedFilters = previousFilters;
        if (type === 'category') {
          const voucherTypeIndex = filterChips.findIndex(
            (item) => item.value === 'voucherType'
          );
          const deviceTypeIndex = filterChips.findIndex(
            (item) => item.value === 'deviceType'
          );
          const brandsIndex = filterChips.findIndex(
            (item) => item.value === 'brands'
          );
          newAppliedFilters = newAppliedFilters?.filter(
            (item) =>
              item !== voucherTypeIndex &&
              item !== deviceTypeIndex &&
              item !== brandsIndex
          );
        } else if (type === 'deviceType') {
          const brandsIndex = filterChips.findIndex(
            (item) => item.value === 'brands'
          );
          newAppliedFilters = newAppliedFilters?.filter(
            (item) => item !== brandsIndex
          );
        }

        return newAppliedFilters;
      };

      setAppliedFilters((prev) => ({
        ...prev,
        ...(type === 'category'
          ? {
              voucherType: undefined,
              deviceType: undefined,
              brands: undefined,
            }
          : type === 'deviceType'
            ? {
                brands: undefined,
              }
            : {}),
        [type]: value,
        appliedFilters: [
          ...removeFiltersBasedOnType(prev?.appliedFilters ?? []),
          filterProps?.selectedIndex,
        ],
      }));
      onCloseFilter();
      setIsLoading(false);
    },
    [filterChips, filterProps, onCloseFilter]
  );

  const productListConfiguration = React.useMemo(() => {
    let configs = {...configuration, keyword: searchKeyword};
    const isPHProduct = appliedFilters?.category
      ? !appliedFilters?.category?.isVirtual
      : isPhysicalProduct;

    if (appliedFilters.sortBy) {
      configs = {
        ...configs,
        filterOn: appliedFilters.sortBy as ProductListSortBy,
      };
    } else {
      configs = {
        ...configs,
        filterOn: undefined,
      };
    }
    if (appliedFilters?.category) {
      configs = {
        ...configs,
        mainCategoryId: appliedFilters.category?.value,
        isPhysicalProduct: isPHProduct,
      };
    } else {
      configs = {
        ...configs,
        mainCategoryId: configuration?.mainCategoryId,
        isPhysicalProduct,
      };
    }
    if (appliedFilters?.deviceType || appliedFilters?.voucherType) {
      configs = {
        ...configs,
        categoryId: isPHProduct
          ? appliedFilters.deviceType
          : appliedFilters.voucherType,
      };
    } else {
      configs = {
        ...configs,
        // Keep the category passed in (e.g. from a deep link) when no filter overrides it.
        categoryId: configuration?.categoryId,
      };
    }
    if (appliedFilters?.brands) {
      configs = {
        ...configs,
        brandId: appliedFilters.brands,
      };
    } else {
      configs = {
        ...configs,
        brandId: undefined,
      };
    }
    if (appliedFilters?.price) {
      configs = {
        ...configs,
        filterOn: ProductListSortBy.Price,
        sortOrder: appliedFilters?.price?.option,
        amountFilter: {
          min: appliedFilters?.price?.filter?.min,
          max: appliedFilters?.price?.filter?.max,
        },
      };
    } else {
      configs = {
        ...configs,
        filterOn:
          (appliedFilters.sortBy as ProductListSortBy) ??
          ProductListSortBy.BestSeller,
        amountFilter: undefined,
        sortOrder: 'ASC',
      };
    }
    return configs;
  }, [configuration, searchKeyword, appliedFilters, isPhysicalProduct]);

  const handleClearFilters = () => {
  
      setAppliedFilters({
        appliedFilters: [],
      });
  };
  return {
    productListConfiguration,
    isLoading,
    filterProps,
    filterChips,
    filterSheetRef,
    onCloseFilter,
    handleChipPress,
    handleApplyFilter,
    handleClearFilters,
    appliedFilters,
    setAppliedFilters,
  };
};

export default useController;
