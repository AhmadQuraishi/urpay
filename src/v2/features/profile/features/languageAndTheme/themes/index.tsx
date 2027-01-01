import View from "src/v2/components/atoms/view";
import ScreenWithScroll from "src/v2/components/templates/screens/screenWithScroll";
import { IScreenHeaderProps } from "src/v2/components/molecules/screenHeader";
import { useMemo, useCallback, useEffect } from "react";
import { useStyle } from "src/Theme/useStyle";

import styles from "./styles";
import { IScreenFooterProps } from "src/v2/components/molecules/screenFooter";
import { useWindowDimensions } from "react-native";
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import Title from "src/v2/components/atoms/title";
import Text from "src/v2/components/atoms/text";
import useController from "./controller";
import { useTheme } from "src/Theme/useTheme";
import Image from "src/v2/components/atoms/media/image";
import LinearGradient from "react-native-linear-gradient";
import Lottie from "src/v2/components/atoms/media/lottie";
import React from "react";
import Carousel from "src/v2/components/atoms/carousel";
import { getScreenWidth } from "urpay/utils/dimensionsUtil";

const ThemesScreen: React.FC = () => {
  const { AppStylesV2 } = useTheme();

  const headerProps: IScreenHeaderProps = useMemo(() => {
    return {
      headerLabel: { key: 'neopProfile.Theme.Title' },
      subTitleLabel: { key: 'neopProfile.Theme.Description' },
      subTitleProp: {
        color: AppStylesV2.content_inverted,
      },
      closeIndicator: 'POP',
      type: 'action'
    };
  }, []);

  const viewStyle = useStyle(styles);
  const { width, height } = useWindowDimensions();
  const imageWidth = (230 / 375) * width;
  const imageHeight = (330 / 812) * height;
  const { themes, selectedTheme, handleSelectTheme, handleSaveTheme, isUserEligible, handleActionPress, isThemeLocked } = useController();

  // Check if user is eligible for the selected theme
  const isEligibleForSelectedTheme = selectedTheme ? isUserEligible(selectedTheme) : true;

  const renderThemeItem = useCallback((theme: typeof themes[0]) => {
    const isSelected = selectedTheme?.id === theme.id;
    return (
      <TouchableOpacity
        key={theme.id}
        style={[
          // viewStyle.themeItem,
          isSelected && viewStyle.themeItemSelected,
        ]}
        onPress={() => {
          handleSelectTheme(theme, "Button");
        }}

        activeOpacity={0.7}
      >
        {/* {theme.data.background_gradient_preview ?
          <LinearGradient

            // colors={theme.data.background_gradient_preview?.length >= 2 ? 
            //   theme.data.background_gradient_preview : ['transparent', 'transparent']}
            colors={theme.data.background_gradient_preview}
            style={viewStyle.themeItem}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}


          />
          : */}
          <LinearGradient

            // colors={theme.data.background_gradient_preview?.length >= 2 ? 
            //   theme.data.background_gradient_preview : ['transparent', 'transparent']}
            colors={[theme.data.background_action, theme.data.background_light]}
            style={viewStyle.themeItem}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}


          />
        {/* } */}
      </TouchableOpacity>
    );
  }, [selectedTheme, handleSelectTheme, viewStyle, AppStylesV2]);

  const footerProps: IScreenFooterProps = useMemo(() => {
    // If user is not eligible for the selected theme and action exists, show action button
    if (!isEligibleForSelectedTheme && selectedTheme?.action) {
      return {
        style: viewStyle.footer,
        primaryButton: {
          label: { key: selectedTheme.action.label },
          onPress: () => handleActionPress(selectedTheme.action?.url || ''),
        },
        children: (
          renderCircles()
        ),
      };
    }

    if (isThemeLocked()) {
      return {
        style: viewStyle.footer,
        primaryButton: {
          label: { key: 'Subscribe.Button' },
          onPress: handleSaveTheme,
        },
        children: (
          renderCircles()
        ),
      };
    }

    return {
      style: viewStyle.footer,
      primaryButton: {
        label: { key: 'SelectTheme.Button' },
        onPress: handleSaveTheme,
      },
      children: (
        renderCircles()
      ),
    };

    function renderCircles(): React.JSX.Element {
      return <View style={viewStyle.themesContainer}>
        {themes?.map?.(renderThemeItem)}
      </View>;
    }
  }, [handleSaveTheme, isEligibleForSelectedTheme, selectedTheme, handleActionPress, isThemeLocked, viewStyle.footer, themes, renderThemeItem, handleSelectTheme]);


  const themeBackground = useMemo(() => {
    if (selectedTheme?.id.includes('premium')) {
      return 'PremiumBackground'
    }

    if (selectedTheme?.id.includes('kid')) {
      return 'KidBackground'
    }

    if (selectedTheme?.isDark) {
      return 'DarkBackground'
    }

    return 'LightBackground';
  }, [selectedTheme]);

  return (
    <>
      <ScreenWithScroll
        headerProps={headerProps}
        footerProps={footerProps}
        refreshable={false}
        backgroundProps={{
          lottieProps: {
            name: themeBackground,
            withGradient: true,

          },
        }}
        screenStyle={{
          style: viewStyle.screen,
          contentStyle: viewStyle.screen
        }}>

        <View style={viewStyle.container}>
          {selectedTheme &&

            <>
              <View style={viewStyle.previewContainer}>
                <Image
                  name={selectedTheme.imageUrl}
                  style={{ width: imageWidth, height: imageHeight }}
                  resizeMode="contain"
                  sourceType="image" />
              </View>
              <Title label={{ key: selectedTheme.titleKey }} textSize="XXL" />
              <Text
                label={{ key: selectedTheme.subtitleKey }}
                textSize="S"
                align="center"
                style={viewStyle.descriptionText}
                numberOfLines={2} />
            </>
          }
        </View>

      </ScreenWithScroll>

    </>

  );
};

export default React.memo(ThemesScreen);