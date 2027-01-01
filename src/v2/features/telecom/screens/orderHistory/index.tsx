import React, { useMemo, useCallback } from "react";
import { useStyle } from "src/Theme/useStyle";
import ScreenWithListView from "src/v2/components/templates/screens/screenWithListView";
import styles from "./styles";
import useController from "./controller";
import OrderHistoryCell from "../../components/orderHistoryCell";
import type { IOrderHistoryCellProps } from "../../components/orderHistoryCell";
import { View } from "react-native";
import { PageSpace } from "src/v2/components/molecules/pageSpace";
import CellSkeletonView from "../../components/cellSkeletonView";
import { useNavigation } from "@react-navigation/native";
import CellView, { ICellViewProps } from "src/v2/components/molecules/cellView";
import AmountLabel from "src/v2/components/atoms/amountLabel";
import SubTitle from "src/v2/components/atoms/subTitle";

const TelecomOrderHistory: React.FC = () => {
    const viewStyle = useStyle(styles);
    const { fetchData, onPressItem, onPressReorder } = useController();
    const navigation = useNavigation();
    const headerProps = useMemo(() => ({
        headerLabel: { key: "neopC&P.History.Header" },
        subTitleLabel: { key: "neopC&P.History.Description" },
        closeIndicator: 'POP' as const,
    }), []);

    const renderItem = useCallback((item: ICellViewProps, index: number) => {
        return (
            <CellView {...item}  subtitle2CustomComponent={
                <View style={viewStyle.amountContainer}>
                    <AmountLabel amount={item.item.amount?.toString() || '0'} currency={item.item.currency || 'SAR'} amountSize="XS" decimalSize="XS" currencySize="XS" />
                    <SubTitle label={{ key: 'neopC&P.TelecomS.Label' }} textSize="XS" />
                </View>
            }/>
        );
    }, [onPressItem, onPressReorder, viewStyle.itemContainer]);

    const emptyViewProps = useMemo(() => ({
        iconName: 'billsIssue#revamp',
        titleKey: { key: 'neoC&P.EmptyS.Title1' },
        subTitleKey: { key: 'neoC&P.EmptyS.Des1' },
        cta: {
            iconName: 'billIcon#revamp',
            label: { key: 'neopC&P.TelecomS.RechargeNow' },
            onPress: () => {
                navigation.goBack();
            },
        },
    }), []);

    return (
        <ScreenWithListView<ICellViewProps>
            headerProps={headerProps}
            fetchData={fetchData}
            renderItem={renderItem}
            refreshable={true}
            withoutBackground={true}
            emptyViewProps={emptyViewProps}
        />
    );
};

export default React.memo(TelecomOrderHistory);

