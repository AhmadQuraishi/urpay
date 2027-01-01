import { useStyle } from "src/Theme/useStyle";
import styles from "./styles";
import View from "src/v2/components/atoms/view";
import InputField from "src/v2/components/atoms/inputField";
import { ViewStyle } from "react-native";
import { StyleProp } from "react-native";
import { Util } from "urpay/utils/index";
import { useMemo } from "react";
import Icon from "src/v2/components/atoms/media/icon";
import { useTheme } from "src/Theme/useTheme";


export interface ICreditCardFieldProps {
    value?: string;
    onTextChange?: (value: string) => void;
    disabled?: boolean;
    style?: StyleProp<ViewStyle>;
    placeholder?: string;
    valueKey?: string;
    codeRequired?: boolean;
    form?: any;
    field?: any;
}
const CreditCardField: React.FC<ICreditCardFieldProps> = ({
    value = '',
    onTextChange,
    disabled = false,
    style,
    placeholder,
    valueKey,
    form,
    field,
}) => {
    const viewStyle = useStyle(styles);
    const { AppStylesV2 } = useTheme();
    // const creditCardNumber =
    const cardType = useMemo(() => {
        return Util.Functions.GetCreditCardType(value);
    }, [value]);


    const cardIcon = useMemo(() => {
        if (cardType === Util.Constants.CREDIT_CARD_TYPES.MADA) {
            return <Icon name="mada-logo-v2" width={20} height={20}  />;
        }
        if (cardType === Util.Constants.CREDIT_CARD_TYPES.MASTER) {
            return <Icon name="Mastercard" width={20} height={20}  />;
        }
        if (cardType === Util.Constants.CREDIT_CARD_TYPES.VISA) {
            return <Icon name="VisaCard" width={20} height={20} fill={AppStylesV2.content_heading} />;
        }
       
        return null;
    }, [cardType]);

    const endElement = useMemo(() => {
        return cardIcon ? <View style={viewStyle.cardIconContainer}>
            {cardIcon}
        </View> : null;
    }, [cardIcon,viewStyle]);

    return (
        <View style={style}>
            <InputField 
            endElement={endElement} 
            placeholder={placeholder} 
            value={value} 
            onTextChange={onTextChange} 
            disabled={disabled} 
            style={style} 
            form={form} 
            field={field} 
            />
        </View>

    );
};

export default CreditCardField;