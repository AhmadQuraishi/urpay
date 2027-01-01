import React from 'react';
import { View, StyleProp, ViewStyle, I18nManager } from 'react-native';
import Text, { Weight } from '../text';
import { useTheme } from 'src/Theme/useTheme';
import { getScaleSize } from 'urpay/utils/dimensionsUtil';

export interface IBulletPointTextProps {
    label: string;
    textSize?: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL';
    weight?: 'light' | 'regular' | 'medium' | 'semibold' | 'bold';
    color?: string;
    style?: StyleProp<ViewStyle>;
    bulletColor?: string;
    bulletSymbol?: string;
}

const BulletPointText: React.FC<IBulletPointTextProps> = ({
    label,
    textSize = 'M',
    weight = 'regular',
    color,
    style,
    bulletColor,
    bulletSymbol = '•',
}) => {
    const { AppStylesV2 } = useTheme();

    // Function to parse and format bullet points and ordered lists
    const formatBulletPoints = (text: string) => {
        if (!text) return [];

        // Split by common bullet patterns and line breaks
        const lines = text.split('\n').filter(line => line.trim().length > 0);

        return lines.map((line, index) => {
            const trimmedLine = line.trim();

            // Check if line starts with numbered list pattern (e.g., "1.", "2.", etc.)
            const numberedPattern = /^(\d+)\.\s*/;
            const numberedMatch = trimmedLine.match(numberedPattern);

            if (numberedMatch) {
                // Remove the number and return the cleaned text with the number
                const number = numberedMatch[1];
                const cleanedText = trimmedLine.replace(numberedPattern, '').trim();
                return {
                    type: 'numbered' as const,
                    text: cleanedText,
                    number: number,
                    key: `numbered-${index}`,
                };
            }

            // Check if line starts with common bullet patterns
            const bulletPatterns = /^[•*-]\s*/;
            const hasBullet = bulletPatterns.test(trimmedLine);

            if (hasBullet) {
                // Remove the original bullet and return the cleaned text
                const cleanedText = trimmedLine.replace(bulletPatterns, '').trim();
                return {
                    type: 'bullet' as const,
                    text: cleanedText,
                    key: `bullet-${index}`,
                };
            } else {
                // Regular paragraph text
                return {
                    type: 'paragraph' as const,
                    text: trimmedLine,
                    key: `paragraph-${index}`,
                };
            }
        });
    };

    const formattedLines = formatBulletPoints(label);

    const bulletTextColor = bulletColor || color || AppStylesV2.content_accent;
    const textColor = color || AppStylesV2.content_paragraph;

    return (
        <View style={style}>
            {formattedLines.map((item) => {
                if (item.type === 'bullet') {
                    return (
                        <View
                            key={item.key}
                            style={{
                                flexDirection: 'row',
                                alignItems: 'flex-start',
                                marginBottom: getScaleSize(12),
                                paddingStart: getScaleSize(12),
                            }}>
                            {/* Bullet Symbol */}
                            <Text
                                label={bulletSymbol}
                                textSize={textSize}
                                weight={weight as Weight}
                                color={bulletTextColor}
                                style={{
                                    marginEnd: getScaleSize(6),
                                    marginTop: getScaleSize(2),
                                    minWidth: 12,
                                }}
                            />
                            {/* Bullet Text */}
                            <Text
                                label={item.text}
                                textSize={textSize}
                                weight={weight as Weight}
                                color={textColor}
                                style={{
                                    flex: 1,
                                    lineHeight: textSize === 'S' ? 18 : textSize === 'M' ? 20 : 22,
                                }}
                            />
                        </View>
                    );
                } else if (item.type === 'numbered') {
                    return (
                        <View
                            key={item.key}
                            style={{
                                flexDirection: 'row',
                                alignItems: 'flex-start',
                                marginBottom: getScaleSize(12),
                                paddingStart: getScaleSize(12),
                            }}>
                            {/* Number */}
                            <Text
                                label={I18nManager.isRTL ? `.${item.number}` : `${item.number}.`}
                                textSize={textSize}
                                weight={weight as Weight}
                                color={bulletTextColor}
                                style={{
                                    marginEnd: getScaleSize(6),
                                    marginTop: getScaleSize(2),
                                    minWidth: 20,
                                }}
                            />
                            {/* Numbered Text */}
                            <Text
                                label={item.text}
                                textSize={textSize}
                                weight={weight as Weight}
                                color={textColor}
                                style={{
                                    flex: 1,
                                    lineHeight: textSize === 'S' ? 18 : textSize === 'M' ? 20 : 22,
                                }}
                            />
                        </View>
                    );
                } else {
                    return (
                        <Text
                            key={item.key}
                            label={item.text}
                            textSize={textSize}
                            weight={weight as Weight}
                            color={textColor}
                            style={{
                                lineHeight: textSize === 'S' ? 18 : textSize === 'M' ? 24 : 22,
                            }}
                        />
                    );
                }
            })}
        </View>
    );
};

export default React.memo(BulletPointText);
