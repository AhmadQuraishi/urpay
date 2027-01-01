import React, { useMemo } from 'react';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';

import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import Icon from 'src/v2/components/atoms/media/icon';
import InputField from 'src/v2/components/atoms/inputField';
import { useController } from './controller';
import styles from './styles';
import Avatar from 'src/v2/components/atoms/avatar';

const NameEntry = () => {
    const style = useStyle(styles);
    const { AppStylesV2 } = useTheme();
    const {
        qattaType,
        selectedIcon,
        selectedIconSvg,
        name,
        isNextEnabled,
        isEditMode,
        handleNameChange,
        handleEditIcon,
        handleNext,
    } = useController();

    const headerLabel = useMemo(() => ({
        key: qattaType === 'group' ? 'neopQatta.GrIcon.Header' : 'QattaN.Creation.Header',
    }), [qattaType]);

    const inputLabel = useMemo(() => ({
        key: qattaType === 'group' ? 'neopQatta.GrName.Placeholder' : 'QattaN.Creation.Label1',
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
            enableKeyboardAvoidance
        >
            <View style={style.container}>
                {/* Icon with Edit Button */}
                <View style={[style.iconContainer]}>
                    {selectedIconSvg ? (
                        <Avatar
                            svgXml={selectedIconSvg}
                            size="large"
                            backgroundColor={AppStylesV2.button_secondary}
                            stroke={AppStylesV2.primary}
                        />

                    ) : (
                        <Icon
                            name={selectedIcon}
                            width={40}
                            height={40}
                            fill={AppStylesV2.background_light}
                        />
                    )}
                    {!isEditMode && (
                        <TouchableOpacity
                            style={style.editButton}
                            onPress={handleEditIcon}
                        >
                            <Icon
                                name="Edit"
                                width={16}
                                height={16}
                                fill={AppStylesV2.background_default}
                            />
                        </TouchableOpacity>
                    )}
                </View>

                {/* Name Input */}
                <View style={style.inputContainer}>
                    <InputField
                        placeholder={inputLabel}
                        value={name}
                        onChangeText={handleNameChange}
                        maxLength={25}
                        autoFocus
                    />
                </View>
            </View>
        </ScreenWithScroll>
    );
};

export default NameEntry;
