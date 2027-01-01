import ScreenWithForm from "src/v2/components/templates/screens/screenWithForm";
import ScreenWithScanCard from "src/v2/components/templates/screens/screenWithScanCard";
import React, { useMemo } from "react";
import useEnterDetailsManuallyController from "./controller";
import CheckBox from "src/v2/components/atoms/checkBox";
import { useStyle } from "src/Theme/useStyle";
import styles from "./styles";
import { RouteProp } from "@react-navigation/core";
import { CHECKBOX_SIZE } from "src/v2/components/atoms/checkView/constants";

interface IEnterDetailsManuallyProps {
    route: RouteProp<
        {
            params: {
                cardInfo?: any;
            };
        },
        'params'
    >;
}
const EnterDetailsManually: React.FC<IEnterDetailsManuallyProps> = ({ route }) => {
    const { cardInfo } = route?.params || {};
    const { config, saveCard, setSaveCard, onSubmit, isAutoTopup } = useEnterDetailsManuallyController();
    const viewStyles = useStyle(styles);

    const parseExpiryDate = (dateStr: string | undefined): Date | undefined => {
        if (!dateStr) return undefined;

        const parts = dateStr.split('/');

        if (parts.length === 2) {
            const month = parseInt(parts[0], 10);
            const yearPart = parts[1];

            // Format: MM/YY (e.g., "12/25")
            if (yearPart.length === 2) {
                const year = 2000 + parseInt(yearPart, 10);
                return new Date(year, month - 1, 1);
            }

            // Format: MM/YYYY (e.g., "12/2025")
            if (yearPart.length === 4) {
                const year = parseInt(yearPart, 10);
                return new Date(year, month - 1, 1);
            }
        }

        // Format: MM/DD/YYYY (e.g., "12/12/2025")
        if (parts.length === 3) {
            const month = parseInt(parts[0], 10);
            const day = parseInt(parts[1], 10);
            const year = parseInt(parts[2], 10);
            return new Date(year, month - 1, day);
        }

        return undefined;
    };

    const initialValues = useMemo(() => {
        return {
            cardNumber: cardInfo?.cardNumber,
            cardHolderName: cardInfo?.cardHolderName,
            expiry: parseExpiryDate(cardInfo?.expiryDate),
        };
    }, [cardInfo]);

    const renderCheckbox = useMemo(() => {
        return isAutoTopup ? null : (
            <CheckBox
                label={{ key: 'neoC&P.CardDT.Hint1' }}
                size={CHECKBOX_SIZE.LARGE}
                checked={saveCard}
                onChange={setSaveCard}
                textSize="S"
                style={viewStyles.checkbox}
            />
        );

    }, [saveCard, setSaveCard]);



    return (
        <ScreenWithForm headerProps={{
            headerLabel: { key: 'neoC&P.CardDT.Title1' },
            closeIndicator: 'POP',
        }}
            footerProps={{
                children: renderCheckbox,
            }}
            initialValues={initialValues}
            formConfig={config}
            onSubmit={onSubmit}
            submitButtonLabel={{ key: 'General.Next' }} />
    );
};

export default React.memo(EnterDetailsManually);