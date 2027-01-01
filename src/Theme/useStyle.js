import {useMemo} from 'react';
import {useTheme} from './useTheme';

export const useStyle = (style) => {
  const {AppStylesV2} = useTheme();

  const newStyles = useMemo(() => {
    return style(AppStylesV2);
  }, [AppStylesV2, style]);

  return newStyles;
};
