import React, { useMemo, useRef } from "react";
import SwitchButton from "src/v2/components/atoms/switchButton";
import ScreenWithScroll from "src/v2/components/templates/screens/screenWithScroll";
import useAutoTopupSettingsController from "./controller";
import CardDetails from "src/v2/components/organisms/cardDetails";
import View from "src/v2/components/atoms/view";
import { useStyle } from "src/Theme/useStyle";
import { useTheme } from "src/Theme/useTheme";
import styles from "./style";
import Card from "src/v2/components/atoms/card";
import InfoModal, { InfoModelRef } from "src/v2/components/templates/sheets/infoModal";
import { BUTTON_TYPES } from "src/v2/components/atoms/button/constants";
import Button from "src/v2/components/atoms/button";
import TopUpFromCard from "./components/topUpFromCard";



const AutoTopupSettings: React.FC = () => {

    const {
        amountDetails,
        cardDetails,
        cardIcon,
        isEnabled, onToggleAutoTopup,
        onCancelAutoTopup,
        goToSelectCard,
        onChangeAmountOrLimit,
        submitting,
        isCardDeleted,
        loading,
    } = useAutoTopupSettingsController();
    const viewStyle = useStyle(styles);
    const { AppStylesV2 } = useTheme();
    const infoModalRef = useRef<InfoModelRef>(null);

    const footerContent = useMemo(() => {
        return (
            <Button
                type={BUTTON_TYPES.NEGATIVE_DARK_STATE}
                label={{ key: 'Delete.Button' }}
                onPress={() => infoModalRef.current?.open()}
                loading={submitting || loading}
                appearance="button_large"
                style={viewStyle.deleteButton}
            />
        )
    }, [submitting, loading, infoModalRef]);
    return (
        <ScreenWithScroll
            headerProps={{
                headerLabel: { key: 'neoC&P.ConfDD.Title2' },
                closeIndicator: 'POP',
            }}
            footerProps={{
                children: footerContent,
            }}
        >
            <View style={viewStyle.container}>
                <Card>
                    <SwitchButton
                        value={isEnabled}
                        onValueChange={() => onToggleAutoTopup()}
                        label={{ key: 'neoC&P.ConfDD.Toggle1' }} />
                </Card>
                <CardDetails header={{ label: { key: "neoC&P.ConfDD.Section1" } }} data={amountDetails} onItemPress={onChangeAmountOrLimit} skeleton={loading} cellType="keyValCellView" />
                <TopUpFromCard
                    cardDetails={cardDetails}
                    cardIcon={cardIcon}
                    onSelectCard={goToSelectCard}
                />
            </View>
            <InfoModal
                ref={infoModalRef}
                isOpen={false}
                onClose={() => { }}
                titleLabel={{ key: 'neoC&P.DeleteAuto.Title1' }}
                messageLabel={{ key: 'neoC&P.DeleteAuto.Des1' }}
                icon={{
                    name: 'topupInfo#revamp',
                    color: AppStylesV2.content_negative,
                    backgroundColor: AppStylesV2.background_light_negative,
                }}
                primaryButton={{
                    label: { key: 'Delete.Button' },
                    action: onCancelAutoTopup,
                    disable: false,
                    type: BUTTON_TYPES.NEGATIVE_DARK_STATE,
                }}
                secondaryButton={{
                    label: { key: 'NoThanks.Button' },
                    action: () => { },
                    disable: false,
                }}
                snapPoint={600}
            />
        </ScreenWithScroll>
    );
};

export default React.memo(AutoTopupSettings);