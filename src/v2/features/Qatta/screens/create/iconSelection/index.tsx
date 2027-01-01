import React, { useMemo } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import Avatar from 'src/v2/components/atoms/avatar';
import { useController } from './controller';
import styles from './styles';
import Header from 'src/v2/components/atoms/header';

const IconSelection = () => {
    const style = useStyle(styles);
    const { AppStylesV2 } = useTheme();
    const {
        qattaType,
        icons,
        selectedIcon,
        loading,
        isNextEnabled,
        isEditMode,
        handleIconSelect,
        handleNext,
    } = useController();

    const headerLabel = useMemo(() => ({
        key: qattaType === 'group' ? 'neopQatta.GrIcon.Header' : 'QattaN.Creation.Label2',
    }), [qattaType]);

    const footerProps = useMemo(() => ({
        primaryButton: {
            label: { key: 'General.Next' },
            onPress: handleNext,
            disabled: !isNextEnabled,
        },
    }), [handleNext, isNextEnabled]);

    return (
        <ScreenWithScroll
            headerProps={{
                headerLabel,
                closeIndicator: isEditMode ? 'NONE' : 'POP',
            }}
            footerProps={footerProps}
        >
            <View>
                <View style={style.selectedIconContainer}>
                    <Avatar
                        svgXml={icons.find(icon => icon.key === selectedIcon)?.svg}
                        size="large"
                        backgroundColor={AppStylesV2.button_secondary}
                        stroke={AppStylesV2.primary}
                        skeleton={loading}
                    />
                </View>
                <View>
                    <Header headerStyle='CARD' color={AppStylesV2.neutrals_500} style={style.iconsGridHeader} label={{ key: 'neopQatta.GrIcon.Section' }} />
                    <View style={style.iconsGrid}>
                        {icons.map((icon) => (
                            <Avatar
                                key={icon.key}
                                svgXml={icon.svg}
                                size="medium"
                                stroke={selectedIcon !== icon.key ? AppStylesV2.neutrals_500 : AppStylesV2.primary}
                                onPress={() => handleIconSelect(icon.key)}
                                backgroundColor={'transparent'}
                                style={selectedIcon !== icon.key && style.iconItemUnselected}
                                skeleton={loading}
                            />

                        ))}
                    </View>
                </View>
            </View>
        </ScreenWithScroll>
    );
};

export default IconSelection;
