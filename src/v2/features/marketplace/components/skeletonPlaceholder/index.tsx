import * as React from 'react';
import type {StyleProp, ViewStyle} from 'react-native';
import View from 'src/v2/components/atoms/view';
import {useTheme} from 'src/Theme/useTheme';


type SkeletonContextValue = {
  backgroundColor?: string;
  borderRadius?: number;
};

const SkeletonContext = React.createContext<SkeletonContextValue>({});

export type SkeletonPlaceholderItemProps = ViewStyle & {
  children?: React.ReactNode;
  backgroundColor?: string;
  style?: StyleProp<ViewStyle>;
};

const SkeletonPlaceholderItem = ({
  children,
  backgroundColor,
  style,
  ...styleProps
}: SkeletonPlaceholderItemProps) => {
  const {AppStylesV2} = useTheme();
  const {backgroundColor: contextColor, borderRadius: contextBorderRadius} =
    React.useContext(SkeletonContext);
  const hasChildren = React.Children.count(children) > 0;

  if (hasChildren) {
    return <View style={[styleProps as ViewStyle, style]}>{children}</View>;
  }

  return (
    <View
      skeleton
      style={[
        {borderRadius: contextBorderRadius},
        styleProps as ViewStyle,
        style,
        {
          backgroundColor:
            backgroundColor ?? contextColor ?? AppStylesV2.skeleton_primary,
        },
      ]}
    />
  );
};

export type SkeletonPlaceholderProps = {
  children?: React.ReactNode;
  backgroundColor?: string;
  highlightColor?: string;
  speed?: number;
  borderRadius?: number;
};

const SkeletonPlaceholderBase = ({
  children,
  backgroundColor,
  borderRadius,
}: SkeletonPlaceholderProps) => {
  const contextValue = React.useMemo(
    () => ({backgroundColor, borderRadius}),
    [backgroundColor, borderRadius]
  );
  return (
    <SkeletonContext.Provider value={contextValue}>
      {children}
    </SkeletonContext.Provider>
  );
};

const SkeletonPlaceholder = Object.assign(SkeletonPlaceholderBase, {
  Item: SkeletonPlaceholderItem,
});

export default SkeletonPlaceholder;
