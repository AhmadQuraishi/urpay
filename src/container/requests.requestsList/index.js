// @flow
import * as React from 'react';
import {View} from 'react-native';
import {AppHeader} from '../../components/AppHeader';
import {useTranslation} from 'react-i18next';
import {ListView} from '../../components/ListView';
import {ListView_SectionHeaderDefault} from '../../components/ListView.SectionHeaderDefaultItem';
import {ListView_FlatListDefault} from '../../components/ListView.FlatListDefaultItem';


const xxx = [
    {
        title: '12-02-2020',
        data: {id: 23, title: 'test', subTitle: 'sfsfsfsf'},
    },
];

type Props = {};
export const Requests_RequestList = (props: Props) => {
    const {t} = useTranslation();

    const goBack = React.useCallback(() => {

    }, []);

    const onRefresh = React.useCallback(async () => {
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
        return new Promise((resolve) => {
            try {
                //call API
            } catch (e) {
                //stop loader
                resolve();
            }
        });
    }, []);


    const componentRender = ({item}) => {
        console.log('----', item);
        return (
            <ListView_FlatListDefault leftIcon={'Back'} iconType={'icon'} title={'sdlfjsdflk'}
                                      subTitle={'sldkfjsdflj'} actions={[{label: 'Testin', action: onLoadMore}]}/>
        );
    };

    return (
        <View style={{flex: 1}}>
            <AppHeader headerText={t('requests.requests')} leftIcon={{icon: 'Back', action: goBack}}/>
            <View>
                <ListView data={xxx} isSectionList={false} onRefresh={onRefresh} onLoadMore={onLoadMore}
                          renderComponent={componentRender}/>
            </View>
        </View>
    );
};
