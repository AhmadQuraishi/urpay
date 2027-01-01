import { IScreenHeaderProps } from "src/v2/components/molecules/screenHeader";
import ScreenWithScroll from "src/v2/components/templates/screens/screenWithScroll";
import { useMemo } from "react";
import { useStyle } from "src/Theme/useStyle";
import styles from "./styles";
import View from "src/v2/components/atoms/view";
import Card from "src/v2/components/atoms/card";
import Button from "src/v2/components/atoms/button";
import SubTitle from "src/v2/components/atoms/subTitle";
import Text from "src/v2/components/atoms/text";
import useController from "./controller";
import AmountLabel from "src/v2/components/atoms/amountLabel";
import CardDetails from "src/v2/components/organisms/cardDetails";
import { BUTTON_APPEARANCE } from "src/v2/components/atoms/button/constants";
import Icon from "src/v2/components/atoms/media/icon";
import Title from "src/v2/components/atoms/title";
import CardDetailsWithTransactions from "src/v2/components/organisms/cardDetailsWithTransactions";
import { useSelector } from "react-redux";
import { getUserWallets } from "urpay/redux/redux.selectors";
import Image from "src/v2/components/atoms/media/image";
import { I18nManager, StyleSheet } from "react-native";
import { Util } from "urpay/utils/index";
import React from "react";

const MokafaaPointsLanding: React.FC = () => {
    const viewStyle = useStyle(styles);

    const headerProp: IScreenHeaderProps = useMemo(() => {
        return {
            closeIndicator: 'POP',
            bottomComponent: (
                <View>
                    <View style={viewStyle.headerContainer}>
                        <Icon name={"mokafaaHeaderIcon"} width={24} height={24} />
                        <Title label={{ key: "neopProfile.Mokafaa.Title" }} textSize="XXL" />
                    </View>
                    <SubTitle label={{ key: "neopProfile.Mokafaa.Description" }} textSize="S" />
                </View>
            )
        };
    }, [viewStyle]);
    const { balance, conversionRate, transactions, loading, onRedeemPress, AppStylesV2, userWallet } = useController();
    return (
        <ScreenWithScroll headerProps={headerProp} >

            <View style={viewStyle.container}>
                <Card style={[viewStyle.card, { overflow: 'hidden' }]}>
                    <View style={[StyleSheet.absoluteFill, I18nManager.isRTL && { transform: [{ scaleX: -1 }] }]}>
                        <Image name="mokafaaBalance" resizeMode="cover" style={{ width: '100%', height: '100%' }} />
                    </View>
                    <SubTitle label={{ key: "neopProfile.Mokafaa.Label1" }} />
                    <View style={viewStyle.balanceContainer}>
                        <Text label={balance.toString()} textSize="XL" />
                        <Text label={{ key: "neopProfile.Mokafaa.Label2" }} textSize="XXS" />
                        <Text label={'='} textSize="M" color={AppStylesV2.content_paragraph} />
                        <AmountLabel amount={balance / conversionRate} currency="SAR" amountSize="M" currencySize="M" decimalSize="M" textColor={AppStylesV2.content_paragraph} />
                    </View>
                    <Button label={{ key: "Redeem.Button" }} appearance={BUTTON_APPEARANCE.LARGE} onPress={onRedeemPress} />
                </Card>
              <CardDetailsWithTransactions
                    headerProps={{ label: { key: "neopProfile.Mokafaa.Section" } }}            
                    navigationConfig={{
                        header: {
                            title: { key: 'neopProfile.History.Title' },
                            subtitle: { key: 'neopProfile.History.Description' },
                        },
                        filters: {
                            available: [],
                        },
                        hideBanner: true,
                        hideAccountStatement: true,
                        params: {
                            transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_LOYALTY,
                        },
                    }}
                />
            </View>

        </ScreenWithScroll>
    );
};

export default React.memo(MokafaaPointsLanding);


