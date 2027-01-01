import React from 'react';
import { View } from 'react-native';
import Text from 'src/v2/components/atoms/text';
import Image from 'src/v2/components/atoms/media/image';
import { useStyle } from 'src/Theme/useStyle';
import RadioBase from 'src/v2/components/atoms/radioBase';
import styles from './styles';
import Card from 'src/v2/components/atoms/card';

export interface CardRadioItemProps {
    cardName: string;
    maskedPan: string;
    cardImageUrl: string;
    selected: boolean;
    onSelect: () => void;
}

const CardRadioItem: React.FC<CardRadioItemProps> = ({
    cardName,
    maskedPan,
    cardImageUrl,
    selected,
    onSelect,
}) => {
    const viewStyles = useStyle(styles);

    return (
        <Card style={viewStyles.card}  >
            <RadioBase
                id="card-radio"
                selected={selected}
                onSelect={onSelect}
                style={[
                    viewStyles.container,
                    selected && viewStyles.selectedContainer,
                    { margin: 0 }
                ]}
                showSelectionBackground={false}
                radioPosition="end">
                <View style={viewStyles.contentContainer}>
                    <Image
                        name={cardImageUrl}
                        style={viewStyles.cardImage}
                        resizeMode="contain"
                    />
                    <View style={viewStyles.textContainer}>
                        <Text
                            label={cardName}
                            textSize="S"
                        />
                        <Text
                            label={`**** ${maskedPan}`}
                            textSize="XS"
                        />
                    </View>
                </View>
            </RadioBase>
        </Card>




    );
};

export default React.memo(CardRadioItem);
