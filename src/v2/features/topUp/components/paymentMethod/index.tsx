import React from "react";
import { useStyle } from "src/Theme/useStyle";
import AmountLabel, { IAmountLabelProps } from "src/v2/components/atoms/amountLabel";
import Card from "src/v2/components/atoms/card";
import Icon, { IIconProps } from "src/v2/components/atoms/media/icon";
import SubTitle from "src/v2/components/atoms/subTitle";
import Title from "src/v2/components/atoms/title";
import View from "src/v2/components/atoms/view";
import styles from "./styles";
import { LabelTranslationType } from "src/v2/components/atoms/text";

export interface IPaymentMethodProps {
  titleLabel: LabelTranslationType;
  subTitleLabel: LabelTranslationType;
  icons: IIconProps[];
  amount?: IAmountLabelProps;
  onPress?: () => void;
  skeleton?: boolean;
}

const PaymentMethod: React.FC<IPaymentMethodProps> = ({
  titleLabel,
  subTitleLabel,
  icons,
  amount,
  onPress,
  skeleton,
}) => {

  const viewStyle = useStyle(styles);
  return (
    
    <Card style={viewStyle.cardContainer} onPress={onPress} skeleton={skeleton}>
      <View style={viewStyle.titleContainer} skeleton={skeleton}>
        <Title label={titleLabel} skeleton={skeleton}/>
        <View style={viewStyle.amountContainer}>
        <SubTitle label={subTitleLabel} skeleton={skeleton}/>
        {amount && <AmountLabel {...amount} textColor={viewStyle.amountColor} skeleton={skeleton} />}
        </View>
      </View>

      <View style={viewStyle.iconsContainer} skeleton={skeleton}>
        {icons.map((icon) => (
          <View style={viewStyle.iconWrapper}>
            <Icon name={icon.name} width={24} height={14} fill={icon.fill} style={viewStyle.iconStyle} />
          </View>
        ))}
      </View>
    </Card>


  );
};

export default React.memo(PaymentMethod);