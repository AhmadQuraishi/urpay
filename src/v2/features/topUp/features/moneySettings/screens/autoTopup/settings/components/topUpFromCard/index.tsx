import React from "react";
import Card from "src/v2/components/atoms/card";
import View from "src/v2/components/atoms/view";
import { useStyle } from "src/Theme/useStyle";
import { useTheme } from "src/Theme/useTheme";
import { BUTTON_APPEARANCE } from "src/v2/components/atoms/button/constants";
import Text from "src/v2/components/atoms/text";
import Icon from "src/v2/components/atoms/media/icon";
import Button from "src/v2/components/atoms/button";
import SubTitle from "src/v2/components/atoms/subTitle";
import { IKeyValViewProps } from "src/v2/components/molecules/KeyValCellView";
import styles from "./styles";

export interface ITopUpFromCardProps {
    cardDetails: IKeyValViewProps[];
    cardIcon: { name: string; fill: string } | null;
    onSelectCard: () => void;
}

const TopUpFromCard: React.FC<ITopUpFromCardProps> = ({
    cardDetails,
    cardIcon,
    onSelectCard,
}) => {
    const viewStyle = useStyle(styles);
    const { AppStylesV2 } = useTheme();

    return (
        <>
            <Card
                style={cardDetails.length === 0 ? {
                    borderColor: AppStylesV2.border_negative,
                    borderWidth: 1,
                    paddingBottom: 0,
                } : undefined}
            >
                <View style={viewStyle.cardMainContainer}>
                    <View style={viewStyle.cardHeaderContainer}>
                        <Text label={{ key: "neoC&P.ConfDD.Section2" }} textSize="M" weight="medium" color={cardDetails.length > 0 ? AppStylesV2.content_heading : AppStylesV2.content_negative} />
                        <Button
                            type="icon_button"
                            iconName="OutlinedEditPen"
                            onPress={onSelectCard}
                            appearance={BUTTON_APPEARANCE.SMALL}
                        />
                    </View>
                    <View style={viewStyle.cardLeftContainer}>
                        <View style={{ flex: 1 }}>
                            {cardDetails.length > 0 && (
                                <View style={viewStyle.cardContentContainer}>
                                    {cardDetails.map((item) => (
                                        <SubTitle
                                            key={item.id}
                                            label={item.title || ''}
                                            textSize="XS"
                                        />
                                    ))}
                                </View>
                            )}
                        </View>
                        <View style={{flex: 1, justifyContent: 'flex-start', alignItems: 'flex-end', margin:8}}>
                        {cardIcon && (
                            <View style={viewStyle.iconWrapper}>
                                <Icon name={cardIcon.name} width={24} height={14} fill={cardIcon.fill}  style={viewStyle.iconStyle} />
                            </View>
                        )}
                        </View>
                    </View>
                </View>
            </Card>
            {cardDetails.length === 0 && (
                <View style={viewStyle.errorContainer}>
                    <Icon name='topupInfo#revamp' width={20} height={20} fill={AppStylesV2.content_negative} />
                    <Text label={{ key: 'neoC&P.MMCard.ErrorMsg1' }} textSize="XS" color={AppStylesV2.content_negative} />
                </View>
            )}
        </>
    );
};

export default React.memo(TopUpFromCard);

