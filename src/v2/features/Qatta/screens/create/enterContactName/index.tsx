import React, { useMemo } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import InputField from 'src/v2/components/atoms/inputField';
import { useController } from './controller';
import styles from './styles';

const EnterContactName = () => {
    const style = useStyle(styles);
    const {
        contactName,
        setContactName,
        handleAdd,
        isAddEnabled
    } = useController();



    const footerProps = useMemo(() => ({
        primaryButton: {
            label: { key: 'General.Next' },
            onPress: handleAdd,
            disabled: !isAddEnabled,
        },
    }), [handleAdd, isAddEnabled]);

    return (
        <ScreenWithScroll
            headerProps={{
                headerLabel: { key: 'neopQatta.Unsaved.Header' },
                subTitleLabel:{key:"neopQatta.Unsaved.Description"},
                closeIndicator: 'POP',
            }}
            footerProps={footerProps}
            enableKeyboardAvoidance
        >
            <View style={style.container}>
                <View style={style.inputContainer}>
                    <InputField
                        placeholder={{ key: 'neopQatta.Name.Placeholder' }}
                        value={contactName}
                        onChangeText={setContactName}
                        maxLength={50}
                        autoFocus
                    />
                </View>
            </View>
        </ScreenWithScroll>
    );
};

export default EnterContactName;
