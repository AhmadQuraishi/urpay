import { useStyle } from "src/Theme/useStyle";
import ScreenWithScroll from "src/v2/components/templates/screens/screenWithScroll";
import styles from "./styles";
import { useMemo, useCallback, useState } from "react";
import useController from "./controller";
import View from "src/v2/components/atoms/view";
import React from "react";
import Services from "../../components/services";
import Card from "src/v2/components/atoms/card";

import SectionHeader from "src/v2/components/molecules/sectionHeader";
import OrderHistoryCell from "../../components/orderHistoryCell";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import EmptyView from "src/v2/components/molecules/emptyView";
import CardDetails from "src/v2/components/organisms/cardDetails";
import { ICellViewProps } from "src/v2/components/molecules/cellView";
import { Util } from "urpay/utils/index";
import i18n from "src/i18next/i18n";
import AmountLabel from "src/v2/components/atoms/amountLabel";
import SubTitle from "src/v2/components/atoms/subTitle";
import { BUTTON_TYPES } from "src/v2/components/atoms/button/constants";


const TelecomLandingScreen: React.FC = () => {
    const viewStyle = useStyle(styles);
    const { data, orderHistory, loading, onPressDetails, onPressReorder, navigation, getNameAndIcon } = useController();

    const headerProps = useMemo(() => ({
        headerLabel: { key: "neoC&P.TelecomS.Title1" },
        subTitleLabel: { key: "neoC&P.TelecomS.Des1" },
        closeIndicator: 'POP' as const,
        rightActions: [
            {
                iconName: 'historyClockv2',
                onPress: () => {
                    (navigation as any).navigate(PrivateRoutes.TELECOM.TRANSACTIONS);
                },
            }
        ]
    }), []);


    const mappedOrderHistory: ICellViewProps[] = useMemo(() => {
        return orderHistory.map((transaction) => {
            const avatar = getNameAndIcon(
                transaction.transactionRequestType,
                transaction.providerCode,
                transaction.providerLogo ,
                transaction.providerName
            );

            return {
                id: `${transaction.productCode}-${transaction.transactionDate}`,
                avatar,
                title: transaction.productName || '',
                subtitle: Util.Functions.DateTimeFormat(
                    transaction.transactionDate,
                    false,
                    false,
                    i18n.language as 'en' | 'ar',
                    true
                ),
                subtitle2CustomComponent: <View style={viewStyle.amountContainer}>
                    <AmountLabel amount={transaction.amount?.toString() || '0'} currency={transaction.currency || 'SAR'} amountSize="XS" decimalSize="XS" currencySize="XS" />
                    <SubTitle label={{ key: 'neopC&P.TelecomS.Label' }} textSize="XS" />
                </View>,
                onPress: (id,item) => {
                    onPressDetails(transaction);
                },
                button: {
                    id: `${transaction.productCode}-${transaction.transactionDate}`,
                    type: BUTTON_TYPES.TEXT_ACTION,
                    label: { key: 'Reorder.Button' },
                    onPress: (id,item) => {
                        onPressReorder(transaction);
                    },
                  
                },
              
                transactionData: transaction, // Store full transaction for callbacks
            };
        });
    }, [orderHistory, i18n.language]);



    return (
        <ScreenWithScroll
            headerProps={headerProps}>
            <View style={viewStyle.container}>
                {data.map((item) => (
                    <Services {...item} key={item.id} />
                ))}
            </View>

           
                <CardDetails
                    skeleton={loading}
                    emptyViewProps={{
                        iconName:"billsIssue#revamp",
                        titleKey: { key: "neoC&P.EmptyS.Title1" },
                        subTitleKey: { key: "neoC&P.EmptyS.Des1" },
                    }}
                    data={mappedOrderHistory}
                    header={{
                        label: { key: 'neopC&P.TelecomS.Section' },
                        onPress: () => {
                            (navigation as any).navigate(PrivateRoutes.TELECOM.TRANSACTIONS);
                        }
                    }}
                />
            {/* )}

            {
                orderHistory.length === 0 && (
                    <>
                        <EmptyView
                            iconName="billsIssue#revamp"
                            titleKey={{ key: "neoC&P.EmptyS.Title1" }}
                            subTitleKey={{ key: "neoC&P.EmptyS.Des1" }}
                        />
                    </>

                )
            } */}
        </ScreenWithScroll>
    );
};

export default React.memo(TelecomLandingScreen);