import React from 'react';
import { View, StyleSheet } from 'react-native';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import CardRadioItem from '../../components/CardRadioItem';
import useController from './controller';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
const CardSelection: React.FC = () => {
    const {
        loading,
        cardItems,
        selectedValue,
        handleValueChange,
        handleCardConfirm,
        isNextDisabled,
    } = useController();

    const viewStyle = useStyle(styles);

    const headerProps: IScreenHeaderProps = {
        headerLabel: { key: 'Help.SelectCard.Section' },
        closeIndicator: 'POP',
    };

    return (
        <ScreenWithScroll
            headerProps={headerProps}
            screenLoader={loading}
            footerProps={{
                primaryButton: {
                    label: { key: 'General.Next' },
                    onPress: handleCardConfirm,
                    disabled: isNextDisabled,
                },
            }}>
            <View style={viewStyle.container}>
                {cardItems.map((item, index) => (
                    <CardRadioItem
                        cardName={item.cardName}
                        maskedPan={item.maskedPan}
                        cardImageUrl={item.cardImageUrl}
                        selected={selectedValue === index.toString()}
                        onSelect={() => handleValueChange(index.toString())}
                    />
                ))}
            </View>
        </ScreenWithScroll>
    );
};


export default CardSelection;
