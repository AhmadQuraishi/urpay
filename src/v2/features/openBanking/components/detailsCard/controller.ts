import {useCallback, useState} from 'react';
import {LayoutAnimation} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';

export type DetailsCardControllerParams = {
  defaultExpanded: boolean;
  titleColor?: string;
  chevronColor?: string;
  headerBgColor?: string;
  bodyBgColor?: string;
  iconBgColor?: string;
};

export const useController = ({
  defaultExpanded,
  titleColor,
  chevronColor,
  headerBgColor,
  bodyBgColor,
  iconBgColor,
}: DetailsCardControllerParams) => {
  const {AppStylesV2} = useTheme();
  const [open, setOpen] = useState(defaultExpanded);

  const toggle = useCallback(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpen((prev) => !prev);
  }, []);

  const headerBg = headerBgColor || AppStylesV2.background_light;
  const bodyBg = bodyBgColor || headerBg;
  const iconColor = titleColor || AppStylesV2.content_heading;

  return {
    open,
    toggle,
    headerBg,
    bodyBg,
    iconColor,
    titleTextColor: iconColor,
    chevronFill: chevronColor || iconColor,
    iconCircleBg: iconBgColor ? {backgroundColor: iconBgColor} : null,
  };
};
