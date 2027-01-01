import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/core';
import type {CountryItem} from 'src/util/types.remote-config';
import languageUtil from 'src/util/languageUtil';
import API from 'urpay/api';
import {Util} from 'src/util';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';
import {IChoiceChipProps} from 'src/v2/components/organisms/choiceBar';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import type {IFeaturedProduct} from 'src/v2/features/globalGifts/components/FeaturedProductCard';
import type {IPriceFilter} from 'src/v2/features/globalGifts/components/PriceFilterSheet';
import type {GiftsendaGiftOffering} from 'src/v2/features/globalGifts/api/types';

export const PRICE_FILTER_RANGE = {min: 0, max: 20000};

const ALL_CATEGORY = 'all';

type GiftCountry = CountryItem & {id?: number};

const getCountryName = (country?: CountryItem): string =>
  (country && languageUtil.GetCountryValue(country.code, country.name_en)) ||
  country?.name_en ||
  country?.code ||
  '';

// regexConfig.globalGifts.alcoholPattern: regex string, e.g. "alcohol|wine|كحول"
// (the "/pattern/flags" literal form is also accepted). Always case-insensitive.
const getAlcoholPattern = (): RegExp | undefined => {
  const pattern = Util.RemoteConfig.getRegexConfig()?.globalGifts?.alcoholPattern;
  if (typeof pattern !== 'string' || !pattern) {
    return undefined;
  }
  const literal = pattern.match(/^\/(.*)\/([a-z]*)$/s);
  const source = literal ? literal[1] : pattern;
  const flags = literal ? Array.from(new Set(`${literal[2]}i`)).join('') : 'i';
  try {
    return new RegExp(source, flags);
  } catch {
    return undefined;
  }
};

const isAlcohol = (
  alcoholPattern: RegExp | undefined,
  ...values: (string | null | undefined)[]
): boolean =>
  !!alcoholPattern && values.some(value => !!value && alcoholPattern.test(value));

const mapOffering = (offering: GiftsendaGiftOffering): IFeaturedProduct => ({
  id: String(offering.id),
  imageUrl: offering.image ?? '',
  titleLabel: offering.name,
  categoryLabel: offering.description,
  priceLabel: {key: 'neopGlobalGifts.Price.Title'},
  amount: offering.price,
  currency: 'SAR',
  shipping: offering.shipping,
  offering,
});

const useController = () => {
  const {params} = useRoute<any>();
  const navigation = useNavigation<any>();

    const priceFilterSheetRef = useRef<BottomSheetRef>(null);
  const [priceFilter, setPriceFilter] = useState<IPriceFilter | undefined>();
  const [itemsFoundCount, setItemsFoundCount] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [categoryChips, setCategoryChips] = useState<
    IChoiceChipProps<string>[]
  >([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
const SKELETON_ITEMS = [0, 1, 2, 3, 4, 5];

  const ALCOHOL_PATTERN = useMemo(getAlcoholPattern, []);

  const country: GiftCountry | undefined = params?.country;

  const countryName = useMemo(() => getCountryName(country), [country]);

  const headerLabel = useMemo(
    () => ({
      key: 'neopGlobalGifts.Market.Header',
      interpolationMap: {country: countryName},
    }),
    [countryName]
  );
 const emptyViewProps = useMemo(
    () => ({
      iconName: 'emptysearch',
      titleKey: {key: 'GlobalGifts.Market.EmptyTitle'},
      subTitleKey: {key: 'GlobalGifts.Market.EmptySubtitle'},
      // hide the empty state while the skeleton is shown
      // style: isLoadingProducts ? viewStyle.hidden : undefined,
    }),
    [isLoadingProducts]
  );

  useEffect(() => {
    const loadCategories = async () => {
      setIsLoadingCategories(true);
      try {
        const response = await API.API_Calls.GlobalGifts.getCategories({
          country_id: country?.id,
        });
        if (response.withError) {
          return;
        }
        setCategoryChips([
          {
            label: {key: 'All.Tab'},
            payload: ALL_CATEGORY,
          },
          ...(response.body?.data || [])
            .filter(category => !isAlcohol(ALCOHOL_PATTERN, category.name))
            .map((category) => ({
            label: category.name,
            payload: String(category.id),
          })),
        ]);
      } catch {
        setCategoryChips([]);
      } finally {
        setIsLoadingCategories(false);
      }
    };
    loadCategories();
  }, [country?.id]);

  const navigateToFilters = useCallback(() => {
    priceFilterSheetRef.current?.open();
  }, []);

  const applyPriceFilter = useCallback((filter: IPriceFilter) => {
    setPriceFilter(filter);
  }, []);

  const clearPriceFilter = useCallback(() => {
    setPriceFilter(undefined);
  }, []);

  const goToProductDetails = useCallback(
    (product: IFeaturedProduct) => {
      navigation.navigate(PrivateRoutes.GLOBAL_GIFTS.PRODUCT_DETAILS, {
        product,
        country,
      });
    },
    [navigation, country]
  );

  const fetchData = useCallback(
    async (
      request: ListViewRequest
    ): Promise<ListViewResponse<IFeaturedProduct>> => {
      const category = request?.filter ?? ALL_CATEGORY;
      const page = (request?.pagination?.page ?? 0) + 1;
      setIsSearching(!!request?.search?.trim());
      const isFirstPage = page === 1;
      if (isFirstPage) {
        setIsLoadingProducts(true);
      }
      try {
        const response = await API.API_Calls.GlobalGifts.getProducts({
          countryId: country?.id as number,
          categoryId: category === ALL_CATEGORY ? undefined : Number(category),
          minPrice: priceFilter?.min,
          maxPrice: priceFilter?.max,
          search: request?.search || undefined,
          page,
        });
        if (response.withError || !response.body) {
          setItemsFoundCount(0);
          return {data: [], pagination: {total: 0}};
        }
        const {products: offerings, meta} = response.body;
        // Only show products that come with an image
        const products = (offerings || [])
          .map(mapOffering)
          .filter(
            product =>
              !!product.imageUrl &&
              !isAlcohol(
                ALCOHOL_PATTERN,
                product.titleLabel,
                product.categoryLabel,
                product.offering.contentList
              )
          );
        if (priceFilter) {
          products.sort((a, b) =>
            priceFilter.sort === 'ASC' ? a.amount - b.amount : b.amount - a.amount
          );
        }
        setItemsFoundCount(meta.total);
        return {
          data: products,
          pagination: {
            total: meta.total,
            page: meta.currentPage,
            isCompleted: meta.currentPage >= meta.lastPage,
          },
        };
      } catch {
        setItemsFoundCount(0);
        return {data: [], pagination: {total: 0}};
      } finally {
        if (isFirstPage) {
          setIsLoadingProducts(false);
        }
      }
    },
    [country?.id, priceFilter, ALCOHOL_PATTERN]
  );

  return {
    headerLabel,
    categoryChips,
    isLoadingCategories,
    fetchData,
    goToProductDetails,
    navigateToFilters,
    priceFilterSheetRef,
    priceFilter,
    itemsFoundCount,
    isSearching,
    isLoadingProducts,
    applyPriceFilter,
    clearPriceFilter,
    emptyViewProps,
    SKELETON_ITEMS
  };
};

export default useController;
