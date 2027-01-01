import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, View as RNView } from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import languageUtil from 'urpay/utils/languageUtil';
import styles from './styles'
import Card from 'src/v2/components/atoms/card';
import { analytics } from 'src/analytics';

export interface IFAQItemProps {
    question: { text: { en: string; ar: string } } | string;
    answer: { text: { en: string; ar: string } } | string;
    noDivider?: boolean;
}

const FAQItem: React.FC<IFAQItemProps> = ({ question, answer, noDivider }) => {
    const [expanded, setExpanded] = useState(false);
    const contentHeight = useSharedValue(0);
    const animatedHeight = useSharedValue(0);
    const _styles = useStyle(styles);
    const { AppStylesV2 } = useTheme();
    const contentRef = useRef(null);

    const toggleExpand = () => {
        if (!expanded) {
            const faqLabel = typeof question === 'string' ? question : question?.text?.en;
            
            if (faqLabel) {
                analytics.onButtonPress(`FAQ.${faqLabel}`);
            }
        }
        setExpanded((prev) => {
            const newState = !prev;
            animatedHeight.value = withTiming(newState ? contentHeight.value : 0, {
                duration: 300,
            });
            return newState;
        });
    };

    const onContentLayout = (event: any) => {
        const height = event.nativeEvent.layout.height;
        if (height !== 0 && contentHeight.value === 0) {
            contentHeight.value = height;
        }
    };

    const rotate = useSharedValue('0deg');

    const animatedStyle = useAnimatedStyle(() => ({
        height: animatedHeight.value,
        opacity: withTiming(expanded ? 1 : 0, { duration: 200 }),
    }));

    const animatedIconStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: rotate.value }],
    }));

    useEffect(() => {
        rotate.value = withTiming(expanded ? '180deg' : '0deg', { duration: 200 });
    }, [expanded]);

    const questionText = typeof question === 'string'
        ? question
        : languageUtil.translate(question.text);

    const answerText = typeof answer === 'string'
        ? answer
        : languageUtil.translate(answer.text);

    return (
        <Card style={_styles.container} >
            <TouchableOpacity onPress={toggleExpand} style={_styles.header}>
                <Text
                    textSize="S"
                    color={AppStylesV2.content_body}
                    label={questionText}
                    style={_styles.question}
                />
                <Animated.View style={[_styles.icon, animatedIconStyle]}>
                    <Icon name="downArrow" fill={AppStylesV2.content_heading} />
                </Animated.View>
            </TouchableOpacity>
            {/* Invisible view for measuring height */}
            <RNView
                ref={contentRef}
                style={_styles.hiddenContent}
                onLayout={onContentLayout}>
                <Text
                    textSize="S"
                    color={AppStylesV2.content_paragraph}
                    label={answerText}
                    numberOfLines={9999}
                />
            </RNView>
            {/* Animated collapsible view */}
            <Animated.View style={[_styles.answerContainer, animatedStyle]}>
                <Text
                    textSize="S"
                    color={AppStylesV2.content_paragraph}
                    label={answerText}
                    numberOfLines={999}
                />
            </Animated.View>
        </Card>
    );
};


export default React.memo(FAQItem);
