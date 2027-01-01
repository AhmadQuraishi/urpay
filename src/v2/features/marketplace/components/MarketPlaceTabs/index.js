//flow


import React from 'react';
import {Tabs} from 'src/components/TabsV2/tabs';
import  {TabsProps} from 'src/components/TabsV2/tabs';
import { useStyle } from 'src/Theme/useStyle';
import style from './styles';
import { useTheme } from 'src/Theme/useTheme';
type MarketPlaceTabsProps = TabsProps & {

}

const MarketPlaceTabs = (props: MarketPlaceTabsProps) => {
    const {AppStylesV2} = useTheme();
    const styles = useStyle(style);
return (
    <Tabs


          {...props}
          height={props?.height ?? 40}
          tabStyle={[styles.tabStyle]}
          activeTabStyle={[styles.activeTabStyle, props.activeTabStyle]}
          tabTextStyles={[styles.tabTextStyles, props.tabTextStyles]}
          activeTabTextStyles={[styles.activeTabTextStyles, props.activeTabTextStyles]}
          iconFill={AppStylesV2.content_paragraph}
        />
);
};



export default MarketPlaceTabs;




