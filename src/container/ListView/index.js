// @flow
import * as React from 'react';
import {View, FlatList, SafeAreaView, ActivityIndicator, SectionList} from 'react-native';
import style from './style';
import Text from "../../components/Text";

type Props = {
    data: any,
    isSectionList: boolean,
    onRefresh: ()=>Promise<any>,
    onLoadMore: ()=>Promise<any>,
    renderComponent: React.Node
};
export const ListView = (props: Props) => {
    const [isRefreshing, setIsRefreshing] = React.useState(false);
    const [isLoadingMore, setIsLoadingMore] = React.useState(false);


    /**
     * Call refresh api and wait until we got the response to stop the loader
     * @returns {Promise<void>}
     */
    const onRefresh = React.useCallback(async () => {
        setIsRefreshing(true);
        await props.onRefresh();
        setIsRefreshing(false);
    }, []);

    /**
     * call load more and wait until we got the response to stop the loader
     * @returns {Promise<void>}
     */
    const onLoadMore = React.useCallback(async () => {
        setIsLoadingMore(true);
        await props.onLoadMore();
        setIsLoadingMore(false);
    }, []);

    const LoadingIndicator = React.useCallback(() => {
        return (<ActivityIndicator/>);
    }, []);

    const LoadingMore = React.useCallback(() => {
        if (isLoadingMore === true) {
            return <ActivityIndicator/>
        }
    }, [isLoadingMore]);

    const sectionHeader = React.useCallback(({section: {title}}) => {
        return (
            <Text>{title}</Text>
        )
    }, []);

    if (props.isSectionList) {
        return (
            <SafeAreaView style={style.container}>
                <SectionList
                    data={props.data}
                    renderSectionHeader={sectionHeader}
                    renderItem={props.renderComponent}
                    onEndReached={onLoadMore}
                    ListFooterComponentStyle={LoadingMore}
                    RefreshControl={LoadingIndicator}
                    onRefresh={onRefresh}
                    refreshing={isRefreshing}
                    keyExtractor={item => item.id}
                />
            </SafeAreaView>
        )
    } else {
        return (
            <SafeAreaView style={style.container}>
                <FlatList
                    data={props.data}
                    renderItem={props.renderComponent}
                    onEndReached={onLoadMore}
                    ListFooterComponentStyle={LoadingMore}
                    RefreshControl={LoadingIndicator}
                    onRefresh={onRefresh}
                    refreshing={isRefreshing}
                    keyExtractor={item => item.id}
                />
            </SafeAreaView>
        );
    }


};