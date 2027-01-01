import ScreenWithScroll from "src/v2/components/templates/screens/screenWithScroll";
import React, { useMemo } from "react";
import CardDetails from "src/v2/components/organisms/cardDetails";
import View from "src/v2/components/atoms/view";
import i18n from "src/i18next/i18n";
import { CHECKBOX_SIZE } from "src/v2/components/atoms/checkView/constants";
import {TermsAndConditions} from 'src/v2/constants/termsAndConditions';
import { useStyle } from "src/Theme/useStyle";
import styles from "./styles";
import useAutoTopupConfirmationController from "./controller";
import CheckBox from "src/v2/components/atoms/checkBox";
import Icon from "src/v2/components/atoms/media/icon";
import Text from "src/v2/components/atoms/text";
import TopUpFromCard from "../settings/components/topUpFromCard";

const AutoTopupConfirmation: React.FC = () => {

    const viewStyle = useStyle(styles);
    const { isAccepted, setIsAccepted, amountDetails, cardDetails, cardIcon, navigateBackToSelectCard, onConfirm, isCardMITEnabled, preAuthAmount, isLoading, onChangeBalanceLimitOrAmount } = useAutoTopupConfirmationController();

    const footerChildren = useMemo(() => {
        return (
            <CheckBox
                label={{ key: 'Accept.TNC' }}
                checked={isAccepted}
                size={CHECKBOX_SIZE.LARGE}
                onChange={setIsAccepted}
                style={viewStyle.checkBox}
                textSize="S"
                link={{ key: 'Terms&Conditions.Button' }}
                url={TermsAndConditions.CardsTermsUrl}
                containerStyle={viewStyle.checkBoxContainer}
            />
        );
    }, [isAccepted]);



    return (
        <ScreenWithScroll
            headerProps={{
                headerLabel: { key: "neoC&P.ConfDD.Title1" },
                closeIndicator: 'POP',
            }}

            footerProps={{
                children: footerChildren,
                primaryButton: {
                    label: { key: 'Confirm.Button' },
                    onPress: onConfirm,
                    disabled: !isAccepted,
                    loading: isLoading,
                },
            }}
        >
            <View style={ viewStyle.contentContainer }>
                <CardDetails header={{ label: { key: "neoC&P.ConfDD.Section1" } }} data={amountDetails} onItemPress={onChangeBalanceLimitOrAmount} cellType='keyValCellView'/>
                <TopUpFromCard
                    cardDetails={cardDetails}
                    cardIcon={cardIcon}
                    onSelectCard={navigateBackToSelectCard}
                />
                {!isCardMITEnabled && (
                    <View style={viewStyle.infoContainer}>
                        <Icon name='topupInfo#revamp' width={20} height={20} fill={viewStyle.infoIcon} />
                        <Text label={{ key: 'neoC&P.ConfDD.Hint1', interpolationMap: { amount: preAuthAmount } }} textSize="XS" color={viewStyle.infoText}  style={viewStyle.infoTextStyle}/>
                    </View>
                )}
            </View>



        </ScreenWithScroll>
    )
}

export default React.memo(AutoTopupConfirmation);