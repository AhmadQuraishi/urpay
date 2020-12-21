// @flow
import * as React from 'react';
import {View} from 'react-native';
import {AppHeader} from '../../components/AppHeader';
import {useTranslation} from 'react-i18next';
import {ListView} from '../../components/ListView';
import {ListView_FlatListItemWithMoreMenu} from '../../components/ListView.FlatListItemWithMoreMenu';
import {AppStyles} from '../../App.style';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';


const xxx = [
    {
        title: 'Today',
        data: [
            {
                id: 23,
                title: 'Hunger Station',
                subTitle: 'An incoming request of POS purchase is required to confirm 550.00 SAR',
                amt: '3,000',
                date: '12-02-20',
                img: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/1200px-Starbucks_Corporation_Logo_2011.svg.png',
            },
        ],
    },
    {
        title: 'Yesterday',
        data: [
            {
                id: 23,
                title: 'Hunger Station',
                subTitle: 'An incoming request of POS purchase is required to confirm 550.00 SAR',
                img: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/1200px-Starbucks_Corporation_Logo_2011.svg.png',
                actions: [{label: 'Refund', action: () => null, type: 'primary'}, {
                    label: 'Return',
                    action: () => null,
                    type: 'tertiary',
                }],
            },
        ],
    },
    {
        title: '12-02-2020',
        data: [
            {
                id: 23,
                title: 'Hunger Station',
                subTitle: 'An incoming request of POS purchase is required to confirm 550.00 SAR',
                img: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/1200px-Starbucks_Corporation_Logo_2011.svg.png',
                actions: [{label: 'Refund', action: () => null, type: 'primary'}, {
                    label: 'Return',
                    action: () => null,
                    type: 'tertiary',
                }],
            },
        ],
    },
    {
        title: '12-02-2020',
        data: [
            {
                id: 23,
                title: 'Hunger Station',
                subTitle: 'An incoming request of POS purchase is required to confirm 550.00 SAR',
                img: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/1200px-Starbucks_Corporation_Logo_2011.svg.png',
                actions: [{label: 'Refund', action: () => null, type: 'primary'}, {
                    label: 'Return',
                    action: () => null,
                    type: 'tertiary',
                }],
            },
        ],
    },
];

type Props = {};
export const Requests_RequestList = (props: Props) => {
    const {t} = useTranslation();

    const goBack = React.useCallback(() => {

    }, []);

    const onRefresh = React.useCallback(async () => {
        console.log('refresh');
        return new Promise((resolve) => {
            try {
                //call API
            } catch (e) {
                //stop loader
                resolve();
            }
        });
    }, []);

    const onLoadMore = React.useCallback(async () => {
        console.log('loading more');
        return new Promise((resolve) => {
            try {
                //call API
            } catch (e) {
                //stop loader
                resolve();
            }
        });
    }, []);

    const moreMenuAction = (id) => {
        console.log(id);
    };

    const componentRender = ({item}) => {
        return (
            <ListView_FlatListItemTransactional leftIcon={item.img} iconType={'img'}
                                                firstRow={{leftValue: item.title, rightValue: item.amt}}
                                                secRow={{leftValue: item.subTitle, rightValue:item.date}}
                                                menuOptions={[{
                                                    label: 'Delete',
                                                    action: moreMenuAction.bind(this, item),
                                                }]}
                                                actions={item.actions}/>
        );
    };

    return (
        <View style={{flex: 1}}>
            <AppHeader headerText={t('requests.requests')} leftIcon={{icon: 'Back', action: goBack}}/>
            <View style={{padding: AppStyles.page_padding}}>
                <ListView data={xxx} isSectionList={true} onRefresh={onRefresh} onLoadMore={onLoadMore}
                          renderComponent={componentRender}/>
            </View>
        </View>
    );
};
