import React, { useMemo } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import InputField from 'src/v2/components/atoms/inputField';
import { useController } from './controller';
import styles from './styles';

const EnterContactNumber = () => {
    const style = useStyle(styles);
    const {
        mobileNumber,
        setMobileNumber,
        handleNext,
        isNextEnabled,
        submitting
    } = useController();



    const footerProps = useMemo(() => ({
        primaryButton: {
            label: { key: 'General.Next' },
            onPress: handleNext,
            disabled: !isNextEnabled,
            loading: submitting,
        },
    }), [handleNext, isNextEnabled, submitting]);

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
                        placeholder={{ key: 'neopQatta.Unsaved.Description' }}
                        value={mobileNumber}
                        onChangeText={setMobileNumber}
                        keyboardType="phone-pad"
                        maxLength={15}
                        autoFocus
                    />
                </View>
            </View>
        </ScreenWithScroll>
    );
};

export default EnterContactNumber;
