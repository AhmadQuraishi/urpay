import React, { forwardRef, useCallback, useImperativeHandle, useRef } from 'react';
import View from 'src/v2/components/atoms/view';
import { BottomSheet, BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import Text from 'src/v2/components/atoms/text';
import Image from 'src/v2/components/atoms/media/image';
import Button from 'src/v2/components/atoms/button';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';

export interface LearnMoreAboutMusandRef {
    open: () => void;
    close: () => void;
}

const LearnMoreAboutMusandModal = forwardRef<LearnMoreAboutMusandRef>(({ }, ref) => {
    const bottomSheetRef = useRef<BottomSheetRef>(null);
    const viewStyle = useStyle(styles);

    const open = useCallback(() => {
        bottomSheetRef.current?.open();
    }, []);

    const close = useCallback(() => {
        bottomSheetRef.current?.close();
    }, []);

    useImperativeHandle(ref, () => ({
        open,
        close,
    }));

    return (
        <BottomSheet
            ref={bottomSheetRef}
            adjustToContentHeight
            style={viewStyle.container}
            footerComponent={
                <View style={viewStyle.footerContainer}>
                    <Button
                        label={{ key: 'Close ' }}
                        type='secondary_default'
                        appearance='button_large'
                        onPress={close}
                        style={viewStyle.footerButton}
                    />
                </View>
            }
        >
            <View style={viewStyle.content}>
                <Image name='musanedLogo' />
                <Text
                    label={{ key: 'neopMusaned.Info.Description' }}
                    textSize='M'
                    color={viewStyle.contentTextColor}
                />
            </View>
        </BottomSheet>
    )
})

export default React.memo(LearnMoreAboutMusandModal);