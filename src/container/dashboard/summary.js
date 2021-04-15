// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './summary.style';
import {Dashboard_HeaderText} from './headerText';
import {AppStyles} from '../../App.style';
import {Tabs} from '../../components/Tabs';

type Props = {};
export const Dashboard_Summary = (props: Props) => {
    const [activeTabIndex, setActiveTabIndex] = React.useState(0);

    const expand = React.useCallback(() => {
        console.log('---->');
    }, []);

    const onTabPressed = () => {

    };



    return (
        <View style={{paddingHorizontal: AppStyles.page_padding}}>
            <View style={style.mainContainer}>
                <Dashboard_HeaderText title={'Notifications'} seeAllAction={expand}/>
                <Tabs onPress={onTabPressed} items={['Requests', 'Bills', 'Messages']} type={1}
                      color={AppStyles.primary_color_3} style={style.tabsStyle}/>
            </View>
        </View>
    );
};
