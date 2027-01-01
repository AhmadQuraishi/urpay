import React from 'react';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import { useStyle } from 'src/Theme/useStyle';
import View from 'src/v2/components/atoms/view';
import Text, { LabelTranslationType } from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import styles from './styles';

export interface ICodeFieldProps {
    label: LabelTranslationType;
    value: string | null;
    onCopy: () => void;
    skeleton?: boolean;
}

const CodeField: React.FC<ICodeFieldProps> = ({
    label,
    value,
    onCopy,
    skeleton = false,
}) => {
    const viewStyle = useStyle(styles);

    return (
        <View style={viewStyle.container} skeleton={skeleton}>
            <TouchableOpacity
                style={viewStyle.contentContainer}
                onPress={onCopy}
                disabled={!value}>
                <View style={viewStyle.textContainer}>
                    <Text label={label} textSize="XS" color={viewStyle.labelColor} />
                    
                        <Text
                            label={value || ''}
                            textSize="M"
                            color={viewStyle.valueColor}
                            numberOfLines={1}
                            skeleton={!value}
                        />
                </View>
                <Icon name="CopyV2" width={20} height={20} fill={viewStyle.iconColor} />
            </TouchableOpacity>
        </View>
    );
};

export default React.memo(CodeField);
