import React from "react";
import SwitchButton from "src/v2/components/atoms/switchButton";
import ScreenWithScroll from "src/v2/components/templates/screens/screenWithScroll";
import useLowBalanceAlertSettingsController from "./controller";
import CardDetails from "src/v2/components/organisms/cardDetails";
import View from "src/v2/components/atoms/view";
import { useStyle } from "src/Theme/useStyle";
import styles from "./style";
import Card from "src/v2/components/atoms/card";

const LowBalanceAlertSettings: React.FC = () => {
    const {
        amountDetails,
        isEnabled,
        onToggleLowBalanceAlert,
        onEditBalanceLimit,
        submitting,
        loading,
    } = useLowBalanceAlertSettingsController();
    const viewStyle = useStyle(styles);

    return (
        <ScreenWithScroll
            headerProps={{
                headerLabel: { key: 'neoC&P.BalanceLimit.Title1' },
                closeIndicator: 'POP',
            }}

        >
            <View style={viewStyle.container}>
                <Card>
                    <SwitchButton
                        value={isEnabled}
                        onValueChange={() => onToggleLowBalanceAlert()}
                        label={{ key: 'neoC&P.BalanceLimit.Toggle' }}
                        disabled={submitting}
                    />
                </Card>
                <CardDetails
                    header={{ label: { key: "neoC&P.ConfDD.Section1" } }}
                    data={amountDetails}
                    onItemPress={onEditBalanceLimit}
                    cellType="keyValCellView"
                />
            </View>
        </ScreenWithScroll>
    );
};

export default React.memo(LowBalanceAlertSettings);

