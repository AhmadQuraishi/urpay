import React from "react";
import Avatar from "src/v2/components/atoms/avatar";
import Card from "src/v2/components/atoms/card";
import View from "src/v2/components/atoms/view";
import { ICellViewProps } from "src/v2/components/molecules/cellView";
import { useStyle } from "src/Theme/useStyle";
import styles from "./styles";
import Text from "src/v2/components/atoms/text";
import { BaseButton } from "react-native-gesture-handler";

const Services: React.FC<ICellViewProps> = ({ avatar, title, onPress, id, item }) => {
    const viewStyle = useStyle(styles);

    const handlePress = () => {
        if (onPress) {
            onPress(id || '', item);
        }
    };

    return (
        <Card style={viewStyle.card}>
            <BaseButton onPress={handlePress}>

                <View style={viewStyle.container}>
                    <Avatar {...avatar} />
                    <Text label={title || ''} textSize="S"  style={viewStyle.text}/>
                </View>
            </BaseButton>

        </Card>
    )
}

export default React.memo(Services);