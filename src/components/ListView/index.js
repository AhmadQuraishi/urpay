// @flow
import * as React from 'react';
import {View, FlatList, SafeAreaView, ActivityIndicator, SectionList} from 'react-native';
import style from './style';
import Text from '../../components/Text';
import {EmptyView} from './emptyView';

type Props = {
    data: any,
    isSectionList?: boolean,
    sectionHeader?: (section: { title: string })=>React.Node,
    onRefresh: ()=>Promise<any>,
    onLoadMore: ()=>Promise<any>,
    renderComponent: (x: { item: any })=>React.Node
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
            return <ActivityIndicator/>;
        }
    }, [isLoadingMore]);

    const sectionHeader = React.useCallback(({section: {title}}) => {
        return (
            <Text size={4} style={style.sectionHeaderText}>{title}</Text>
        );
    }, []);

    if (props.isSectionList === true) {
        return (
            <SectionList
                sections={props.data}
                renderSectionHeader={sectionHeader}
                renderItem={props.renderComponent}
                onEndReached={onLoadMore}
                ListFooterComponentStyle={LoadingMore}
                RefreshControl={LoadingIndicator}
                onRefresh={onRefresh}
                refreshing={isRefreshing}
                keyExtractor={(item, index) => (item.id + index)}
            />
        );
    } else {
        return (
            <FlatList
                data={props.data}
                renderItem={props.renderComponent}
                onEndReached={onLoadMore}
                ListFooterComponentStyle={LoadingMore}
                RefreshControl={LoadingIndicator}
                onRefresh={onRefresh}
                ListEmptyComponent={EmptyView}
                refreshing={isRefreshing}
                keyExtractor={item => item.id}
            />

        );
    }


};

ListView.defaultProps = {
    isSectionList: false,
};
