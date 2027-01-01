import React, { forwardRef, useCallback } from 'react';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import { BottomSheet, BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import Icon from 'src/v2/components/atoms/media/icon';
import Card from 'src/v2/components/atoms/card';

interface IShareTransactionSheetProps {
    onClose: () => void;
    onSelect: (option: 'pdf' | 'image' | 'text') => void;
}

const ShareTransactionSheet = forwardRef<BottomSheetRef, IShareTransactionSheetProps>(({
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
            adjustToContentHeight={true}
            footerComponent={
                <Button label={{ key: 'Close.Button' }} onPress={handleClose} appearance='button_medium' type='primary_default' style={viewStyles.footerButton} />
            }
            style={viewStyles.container}
        >
            <View style={viewStyles.header}>
                <Text label={{ key: 'neopMusaned.Share.Title' }} weight='bold' textSize='XL' />
            </View>
            <View style={viewStyles.content}>
                <Card style={viewStyles.shareItem} onPress={() => onSelect('pdf')}>
                    <Icon name={'PdfFile'} width={32} height={32} />
                    <Text label={{ key: 'PDF.Button' }} textSize='XS' color={viewStyles.textColor} />
                </Card>

                <Card style={viewStyles.shareItem} onPress={() => onSelect('image')}>
                    <Icon name={'ImageFile'} width={32} height={32} />
                    <Text label={{ key: 'Image.Button' }} textSize='XS' color={viewStyles.textColor} />
                </Card>

                <Card style={viewStyles.shareItem} onPress={() => onSelect('text')}>
                    <Icon name={'TextFile'} width={32} height={32} />
                    <Text label={{ key: 'Text.Button' }} textSize='XS' color={viewStyles.textColor} />
                </Card>
            </View>
        </BottomSheet>
    );
});

export default React.memo(ShareTransactionSheet);
