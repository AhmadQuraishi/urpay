import {useNavigation} from '@react-navigation/native';
import {useCallback, useState, useEffect, useRef} from 'react';
import {Animated, Platform, I18nManager} from 'react-native';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {useGiftContext} from '../../context';
import {getGiftTypesFromFirebase} from '../../utils/firebaseController';
import type {GiftGallaryType, GiftThemeType} from '../../apis/types';
import remoteConfig from 'urpay/utils/remoteConfig';

const useController = () => {
  const navigation = useNavigation<any>();
  const {
    giftTypes: contextGiftTypes,
    setGiftTypes,
    setSelectedGift,
    selectedGift: contextSelectedGift,
    isEditing,
  } = useGiftContext();

  const [giftTypes, setLocalGiftTypes] =
    useState<GiftGallaryType[]>(contextGiftTypes);
  const [giftThemes, setGiftThemes] = useState<GiftThemeType[]>([]);
  const [selectedGiftType, setSelectedGiftType] =
    useState<GiftGallaryType | null>(null);
  const [selectedThemeIndex, setSelectedThemeIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const scrollAnimationRef = useRef(new Animated.Value(0)).current;
  const carouselRef = useRef<any>(null);
  const categoryCarouselRef = useRef<any>(null);
  const themeCarouselRef = useRef<any>(null);

  useEffect(() => {
    const fetchGiftTypes = async () => {
      const types = await getGiftTypesFromFirebase();
      setLocalGiftTypes(types);
      setGiftTypes(types);

      // If editing and we have a selected gift, restore it
      if (isEditing && contextSelectedGift) {
        const selectedType = types.find(
          (t) => t.giftTypeId === contextSelectedGift.giftTypeId
        );
        if (selectedType) {
          setSelectedGiftType(selectedType);
          const themes = selectedType.themes || [];
          setGiftThemes(themes);

          // Find the selected theme index
          const themeIndex = themes.findIndex(
            (theme) => theme.themeId === contextSelectedGift.themeData.themeId
          );
          setSelectedThemeIndex(themeIndex >= 0 ? themeIndex : 0);

          // Scroll to selected category
          const categoryIndex = types.findIndex(
            (t) => t.giftTypeId === contextSelectedGift.giftTypeId
          );
          if (categoryIndex >= 0 && categoryCarouselRef.current) {
            setTimeout(() => {
              categoryCarouselRef.current?.scrollTo(categoryIndex, 0, true);
            }, 300);
          }

          // Scroll to selected theme
          if (themeIndex >= 0 && themeCarouselRef.current) {
            setTimeout(() => {
              themeCarouselRef.current?.scrollTo(themeIndex, 0, true);
            }, 400);
          }
        } else if (types.length > 0) {
          const firstType = types[0];
          setSelectedGiftType(firstType);
          const themes = firstType.themes || [];
          setGiftThemes(themes);
          setSelectedThemeIndex(0);
        }
      } else if (types.length > 0) {
        const firstType = types[0];
        setSelectedGiftType(firstType);
        const themes = firstType.themes || [];
        setGiftThemes(themes);
        setSelectedThemeIndex(0);
      }
    };

    if (!contextGiftTypes || contextGiftTypes.length === 0) {
      fetchGiftTypes();
    } else {
      // Use context types if available
      if (contextGiftTypes.length > 0) {
        // If editing and we have a selected gift, restore it
        if (isEditing && contextSelectedGift) {
          const selectedType = contextGiftTypes.find(
            (t) => t.giftTypeId === contextSelectedGift.giftTypeId
          );
          if (selectedType) {
            setSelectedGiftType(selectedType);
            const themes = selectedType.themes || [];
            setGiftThemes(themes);

            // Find the selected theme index
            const themeIndex = themes.findIndex(
              (theme) => theme.themeId === contextSelectedGift.themeData.themeId
            );
            setSelectedThemeIndex(themeIndex >= 0 ? themeIndex : 0);

            // Scroll to selected category
            const categoryIndex = contextGiftTypes.findIndex(
              (t) => t.giftTypeId === contextSelectedGift.giftTypeId
            );
            if (categoryIndex >= 0 && categoryCarouselRef.current) {
              setTimeout(() => {
                categoryCarouselRef.current?.scrollTo(categoryIndex, 0, true);
              }, 300);
            }

            // Scroll to selected theme
            if (themeIndex >= 0 && themeCarouselRef.current) {
              setTimeout(() => {
                themeCarouselRef.current?.scrollTo(themeIndex, 0, true);
              }, 400);
            }
          } else {
            const firstType = contextGiftTypes[0];
            setSelectedGiftType(firstType);
            const themes = firstType.themes || [];
            setGiftThemes(themes);
            setSelectedThemeIndex(0);
          }
        } else {
          const firstType = contextGiftTypes[0];
          setSelectedGiftType(firstType);
          const themes = firstType.themes || [];
          setGiftThemes(themes);
          setSelectedThemeIndex(0);
        }
      }
    }
  }, [contextGiftTypes, setGiftTypes, isEditing, contextSelectedGift]);

  const handleGiftTypeSelect = useCallback(
    (type: GiftGallaryType, index: number) => {
      setSelectedGiftType(type);
      const themes = type.themes || [];
      setGiftThemes(themes);
      setSelectedThemeIndex(0);

      // Scroll category carousel to selected item
      if (categoryCarouselRef.current) {
        setTimeout(() => {
          categoryCarouselRef.current?.scrollTo(index, 0, true);
        }, 100);
      }

      // Scroll theme carousel to first theme
      if (themeCarouselRef.current && themes.length > 0) {
        setTimeout(() => {
          themeCarouselRef.current?.scrollTo(0, 0, true);
        }, 200);
      }
    },
    []
  );

  // Handle theme scroll (for scroll events with RTL adjustment)
  const handleThemeScroll = useCallback(
    (index: number) => {
      const adjustedIndex =
        I18nManager.isRTL && Platform.OS === 'android'
          ? giftThemes.length - 1 - index
          : index;

      setSelectedThemeIndex(adjustedIndex);
    },
    [giftThemes.length]
  );

  // Handle theme tap (direct selection without RTL adjustment)
  const handleThemeTap = useCallback((index: number) => {
    setSelectedThemeIndex(index);
  }, []);

  const handleNext = useCallback(() => {
    if (!selectedGiftType) {
      return;
    }

    setIsSubmitting(true);

    const themeIndex =
      selectedThemeIndex >= 0 && selectedThemeIndex < giftThemes.length
        ? selectedThemeIndex
        : 0;
    const selectedTheme = giftThemes[themeIndex];

    if (!selectedTheme) {
      setIsSubmitting(false);
      return;
    }

    setSelectedGift({
      giftTypeId: selectedGiftType.giftTypeId,
      giftTypeKey: selectedGiftType.giftTypeKey,
      themeData: selectedTheme,
    });

    // If editing, go back to confirmation
    if (isEditing) {
      navigation.navigate(PRV_Routes.GIFT.CONFIRMATION);
    } else {
      navigation.navigate(PRV_Routes.GIFT.MESSAGE);
    }
    setIsSubmitting(false);
  }, [
    selectedGiftType,
    giftThemes,
    selectedThemeIndex,
    setSelectedGift,
    navigation,
    isEditing,
  ]);

  return {
    giftTypes,
    giftThemes,
    selectedGiftType,
    selectedThemeIndex,
    handleGiftTypeSelect,
    handleThemeScroll,
    handleThemeTap,
    handleNext,
    scrollAnimationRef,
    carouselRef,
    categoryCarouselRef,
    themeCarouselRef,
    isSubmitting,
  };
};

export default useController;
