// @flow
import * as React from 'react';
import {View, FlatList, SafeAreaView, ActivityIndicator, SectionList} from 'react-native';
import style from './style';
import Text from '../../components/Text';
import {EmptyView} from './emptyView';

type Props = {
    data: any,
    isSectionList?: boolean,
    onRefresh: ()=>Promise<any>,
    onLoadMore: ()=>Promise<any>,
    renderComponent: (x: { item: any })=>React.Node,
};
export const ListView = (props: Props): * => {
    const [isRefreshing, setIsRefreshing] = React.useState(false);
    const [isLoadingMore, setIsLoadingMore] = React.useState(false);
    const isLoadingMoreRef = React.useRef(false);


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
    const onLoadMore = async () => {
        if (isLoadingMoreRef.current === true) {
            return;
        }
        isLoadingMoreRef.current = true;
        setIsLoadingMore(true);
        await props.onLoadMore();
        setIsLoadingMore(false);
        isLoadingMoreRef.current = false;
    };

    const LoadingIndicator = React.useCallback(() => {
        return (<ActivityIndicator/>);
    }, []);

    const LoadingMore = React.useCallback(() => {
        return (
            <View style={{paddingBottom: 100}}>
                {isLoadingMore && <ActivityIndicator/>}
            </View>
        );
    }, [isLoadingMore]);

    const sectionHeader = React.useCallback(({section: {title}}) => {
        return (
            <Text size={4} style={style.sectionHeaderText}>{title}</Text>
        );
    }, []);

    if (props.data === null) {
        return (<ActivityIndicator/>);
    }

    if (props.isSectionList === true) {
        return (
            <SectionList
                showsVerticalScrollIndicator={false}
                sections={props.data}
                renderSectionHeader={sectionHeader}
                contentContainerStyle={{paddingBottom: 100}}
                stickySectionHeadersEnabled={false}
                renderItem={props.renderComponent}
                onEndReached={onLoadMore}
                onEndReachedThreshold={0.1}
                ListFooterComponent={LoadingMore}
                RefreshControl={LoadingIndicator}
                onRefresh={onRefresh}
                ListEmptyComponent={EmptyView}
                refreshing={isRefreshing}
                keyExtractor={(item, index) => (index)}
            />
        );
    } else {
        return (
            <FlatList
                data={props.data}
                contentContainerStyle={{paddingBottom: 100}}
                renderItem={props.renderComponent}
                onEndReached={onLoadMore}
                onEndReachedThreshold={0.1}
                ListFooterComponent={LoadingMore}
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
