// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './summary.style';
import {Dashboard_HeaderText} from './headerText';
import {AppStyles} from '../../App.style';
import {Tabs} from '../../components/Tabs';
import Card from '../../components/Card';
import {Section_Container} from '../../components/Section.Container';

type Props = {};
export const Dashboard_Summary = (props: Props) => {
    const [activeTabIndex, setActiveTabIndex] = React.useState(0);

    const expand = React.useCallback(() => {
        console.log('---->');
    }, []);

    const onTabChange = (index: number) => {
        setActiveTabIndex(index);
    };


    return (
        <View style={{paddingHorizontal: AppStyles.page_padding}}>
            <Card style={style.mainContainer}>
                <Dashboard_HeaderText title={'Notifications'} seeAllAction={expand}/>
                <Tabs onPress={onTabChange} activeTab={activeTabIndex} items={['Requests', 'Bills', 'Messages']}
                      type={1}
                      color={AppStyles.primary_color_3} style={style.tabsStyle}/>

            </Card>
            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <Section_Container actions={[{label: 'Share', icon: 'Share', iconColor: AppStyles.primary_color_3}, {
                    label: 'Share',
                    icon: 'Share',
                    iconColor: AppStyles.primary_color_3,
                }, {label: 'Share', icon: 'Share', iconColor: AppStyles.primary_color_3}]}
                                   title={'Flash Group'} status={'Split Request'} amount={20.00} currency={'SAR'} icon={
                    {
                        type: 'img',
                        icon: {name: 'https://i.pinimg.com/originals/44/b0/b6/44b0b6460f9ad67ee5e3f762e123263b.png'},

                    }
                }/>
                <Section_Container style={{marginHorizontal: 16}} title={'Flash Group'} status={'Split Request'}
                                   amount={20.00} currency={'SAR'} icon={
                    {
                        type: 'img',
                        icon: {name: 'https://i.pinimg.com/originals/44/b0/b6/44b0b6460f9ad67ee5e3f762e123263b.png'},

                    }
                }/>

                <Section_Container title={'Flash Group'} status={'Split Request'} amount={20.00} currency={'SAR'} icon={
                    {
                        type: 'img',
                        icon: {name: 'https://i.pinimg.com/originals/44/b0/b6/44b0b6460f9ad67ee5e3f762e123263b.png'},

                    }
                }/>
            </View>
        </View>
    );
};
