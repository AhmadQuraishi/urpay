import React, { memo, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Title from 'src/v2/components/atoms/title';
import Button from 'src/v2/components/atoms/button';
import Card from 'src/v2/components/atoms/card';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import FAQItem from '../../components/FAQItem';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import languageUtil from 'urpay/utils/languageUtil';
import useController from './controller';
import styles from './styles';

const RecommendationCenter: React.FC = () => {
    const { t } = useTranslation();
    const viewStyle = useStyle(styles);
    const { AppStylesV2 } = useTheme();

    const {
        mostRelated,
        relatedFAQs,
        handleViewAllFAQs,
        handleHelpful,
        handleNotHelpful,
    } = useController();

    const headerProps: IScreenHeaderProps = useMemo(() => ({
        headerLabel: { key: 'Help&Sup.Helpful.Section1' },
        closeIndicator: 'POP',
    }), [t]);

    const handleYesHelpful = useCallback(() => {
        handleHelpful(t('Help&Sup.FeedBack.SuccessMsg'));
    }, [handleHelpful, t]);

    const recommendationText = useMemo(() => {
        if (!mostRelated) return null;
        return languageUtil.translate(
            mostRelated?.question?.text || mostRelated?.question
        );
    }, [mostRelated]);

    const recommendationAnswer = useMemo(() => {
        if (!mostRelated) return null;
        return languageUtil.translate(
            mostRelated?.answer?.text || mostRelated?.answer
        );
    }, [mostRelated]);

    const renderRecommendationCard = useMemo(() => {
        if (!mostRelated) return null;

        return (
            <Card style={viewStyle.recommendationCard}>
                <Text
                    textSize="S"
                    color={AppStylesV2.content_paragraph}
                    label={recommendationText || ''}
                />
                <View style={viewStyle.bulletContainer}>
                    <Text
                        textSize="S"
                        color={AppStylesV2.content_paragraph}
                        label={recommendationAnswer || ''}
                    />
                </View>
            </Card>
        );
    }, [mostRelated, viewStyle, AppStylesV2, recommendationText, recommendationAnswer]);

    const renderRelatedQuestions = useMemo(() => {
        if (!relatedFAQs || relatedFAQs.length === 0) return null;

        return (
            <View style={viewStyle.relatedQuestionsContainer}>
                {relatedFAQs.map((item: any, index: number) => (
                    <FAQItem
                        key={item.id || index}
                        question={item.question}
                        answer={item.answer}
                        noDivider={index === relatedFAQs.length - 1}
                    />
                ))}
            </View>
        );
    }, [relatedFAQs, viewStyle]);

    return (
        <ScreenWithScroll headerProps={headerProps}>
            <View style={viewStyle.container}>


                {/* Recommendation Card */}
                {renderRecommendationCard}

                {/* Related Questions Section */}
                <View style={viewStyle.relatedHeader}>
                    <Title
                        label={{ key: 'Help&Sup.Helpful.Section2' }}
                        textSize="XXL"
                        style={{ flex: 1 }}
                    />

                </View>

                {renderRelatedQuestions}

                {/* Was this Helpful Section */}
                <View style={viewStyle.helpfulSection}>
                    <Button
                        type="text_action"
                        label={{key: ' ViewAllFAQs.Button'}}
                        onPress={handleViewAllFAQs}
                    />
                    <Title
                        label={{ key: 'Help&Sup.Helpful.Question4' }}
                        textSize="L"
                        align="center"
                        style={viewStyle.title}
                    />

                    <View style={viewStyle.buttonsRow}>
                        <Button
                            type="primary_default"
                            appearance="button_small"
                            iconName="like#revamp"
                            label={{ key: 'YesItsHelpful.Button' }}
                            onPress={handleYesHelpful}
                        />
                        <Button
                            type="secondary_default"
                            appearance="button_medium"
                            iconName="dislike#revamp"
                            label={{ key: 'NoSubmitATicket.Button' }}
                            onPress={handleNotHelpful}
                        />
                    </View>
                </View>
            </View>
        </ScreenWithScroll>
    );
};

export default memo(RecommendationCenter);
