// @flow
import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { ViewStyle } from 'react-native/Libraries/StyleSheet/StyleSheet';
import PagerView from 'react-native-pager-view';
import type { Node } from 'react';

type Props = {
  activeStep: number,
  states?: Object,
  children: Node[],
  styles?: ViewStyle,
  scrollEnabled: boolean,
  initialPage?: number,
};

type MultiStepFlowContextType<T = {}> =
  | ({
      activeStep: number,
      setActiveStep: (step: number) => void,
    } & T & {
        [key: string]: any,
      })
  | null;

// Fix: Explicitly provide the type argument, even though it has a default
export const MultiStepFlowContextV2: React$Context<
  MultiStepFlowContextType<{}>
> = React.createContext<MultiStepFlowContextType<{}>>(null);

export const MultiStepFlowV2 = ({
  activeStep = 0,
  states = {},
  children = [],
  styles = {},
  scrollEnabled = false,
  initialPage = 0,
}: Props): Node => {
  const [currentPage, setCurrentPage] = useState(0);
  const { i18n } = useTranslation();

  const refPagerView = React.useRef<typeof PagerView | null>(null);

  React.useEffect(() => {
    if (refPagerView.current) {
      setCurrentPage(activeStep);
      requestAnimationFrame(() => {
        refPagerView.current?.setPage(activeStep);
      });
    }
  }, [activeStep]);

  return (
    <MultiStepFlowContextV2.Provider
      {...getTestId(
        'MultiStepFlowContextV2.Provider.17ff4335-3f1c-4458-8cf1-9d2d5993a1ae'
      )}
      value={states}
    >
      <PagerView
        ref={refPagerView}
        style={[{ flex: 1 }, styles]}
        initialPage={initialPage}
        scrollEnabled={scrollEnabled}
        layoutDirection={i18n.dir()}
      >
        {React.Children.toArray<Node>(children).map((child, index) =>
          currentPage === index ? (
            <React.Fragment key={index}>{child}</React.Fragment>
          ) : (
            <React.Fragment key={index} />
          )
        )}
      </PagerView>
    </MultiStepFlowContextV2.Provider>
  );
};
