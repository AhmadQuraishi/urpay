import { useState, useEffect, useCallback, useRef } from 'react';
import { useSelector } from 'react-redux';
import { getUserTierCode } from 'urpay/redux/redux.selectors';
import {
    getFilteredThemes,
    getCurrentAppTheme,
    setCurrentAppTheme,
} from 'src/Theme/util';
import { ThemeDataType } from 'src/Theme/util/types';
import { useNavigation } from '@react-navigation/native';
import { Util } from 'urpay/utils';
import { usePremiumTier } from 'src/hooks/usePremiumTier';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import _ from 'lodash';

const useController = () => {
    const navigation = useNavigation<any>();
    const tierCode = useSelector(getUserTierCode);
    const [themes, setThemes] = useState<ThemeDataType[]>([]);
    const [selectedTheme, setSelectedTheme] = useState<ThemeDataType | null>(null);
    const isKidAccount = Util.Functions.isKidAccount();
    const { isPremiumTier } = usePremiumTier();

    // Check if user's tier is in the theme's tiers array (for selection permission)
    const isUserEligible = useCallback((theme: ThemeDataType): boolean => {
        // If tiers array is empty or undefined, all users can select
        if (!theme.tiers || theme.tiers.length === 0) {
            return true;
        }
        // Check if user's tierCode is in the tiers array
        return theme.tiers.includes(tierCode);
    }, [tierCode]);

    // Fetch themes and set initial selection
    useEffect(() => {

        const filteredThemes = getFilteredThemes(tierCode)

        setThemes(filteredThemes);

        const currentTheme = getCurrentAppTheme();
        if (currentTheme) {
            const matchingTheme = filteredThemes.find(t => t.id === currentTheme.id);
            setSelectedTheme(matchingTheme ?? filteredThemes[0] ?? null);
        } else if (filteredThemes.length > 0) {
            setSelectedTheme(filteredThemes[0]);
        }
    }, [tierCode, isKidAccount]);

    const handleSelectTheme = useCallback((theme: ThemeDataType, source: "Carousel" | "Button") => {   
        setSelectedTheme(theme);
    }, []);

    // ✅ premium lock check
    const isThemeLocked = useCallback(() => {
        const isPremium = selectedTheme?.id?.includes('premium');
        const locked = isPremium && !isPremiumTier;
        return locked;
    }, [isPremiumTier, selectedTheme]);


    const handleSaveTheme = useCallback(() => {
        if (!selectedTheme) return;
        if (isThemeLocked()) {
            navigation.navigate(PrivateRoutes.PREMIUM.STACK, {
                screen: PrivateRoutes.PREMIUM.ONBOARDING
            });
            return;
        }

        setCurrentAppTheme(selectedTheme);
        navigation.goBack();
    }, [selectedTheme, navigation, isThemeLocked]);

    // Handle action button press for ineligible themes
    const handleActionPress = useCallback((url: string) => {
        if (url) {
            // Handle deep link navigation
            const { Linking } = require('react-native');
            Linking.openURL(url).catch((err: Error) => {
                console.warn('Failed to open deep link:', err);
            });
        }
    }, []);

    return {
        themes,
        selectedTheme,
        handleSelectTheme,
        handleSaveTheme,
        isUserEligible,
        handleActionPress,
        isThemeLocked
    };
};

export default useController;