import React, { forwardRef, useCallback } from 'react';
import { View } from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import { BottomSheet, BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import Icon from 'src/v2/components/atoms/media/icon';

interface IShareTelecomOrderSheetProps {
    onClose: () => void;
    onSelect: (option: 'text' | 'image') => void;
}

const ShareTelecomOrderSheet = forwardRef<BottomSheetRef, IShareTelecomOrderSheetProps>(({
    onClose,
    onSelect,
}, ref) => {

    const viewStyles = useStyle(styles);

    const handleClose = useCallback(() => {
        onClose();
    }, [onClose]);


    return (
        <BottomSheet
            ref={ref}
            footerComponent={
                [
                    <View style={viewStyles.footerContainer}>
                        <Button label={{ key: 'Close.Button' }} onPress={handleClose} appearance='button_large' type='primary_default' style={{ flex: 1 }} />
                    </View>
                ]
            }
            style={viewStyles.container}
        >
            <Text label={{ key: 'neopRemitt.ShareSS.Title1' }} textSize='XXL' style={viewStyles.header} />
            <View style={viewStyles.content}>
              
                <TouchableOpacity style={viewStyles.shareItem} onPress={() => onSelect('image')}>
                    <Icon name={'ImageFile'} />
                    <Text label={{ key: 'Image.Button' }} color={viewStyles.textColor} />
                </TouchableOpacity>

                <TouchableOpacity style={viewStyles.shareItem} onPress={() => onSelect('text')}>
                    <Icon name={'TextFile'} />
                    <Text label={{ key: 'Text.Button' }} color={viewStyles.textColor} />
                </TouchableOpacity>
            </View>


        </BottomSheet>
    );
});

export default React.memo(ShareTelecomOrderSheet);
