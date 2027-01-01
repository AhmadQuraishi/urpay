import React from 'react';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Text from 'src/v2/components/atoms/text';
import BulletPointText from 'src/v2/components/atoms/bulletPointText';
import Button from 'src/v2/components/atoms/button';
import Image from 'src/v2/components/atoms/media/image/index';
import View from 'src/v2/components/atoms/view';
import useController from './useController';
import getStyles from './styles';

const OfferDetails = () => {
    const { AppStylesV2 } = useTheme();
    const styles = useStyle(getStyles);
    const {
        offer,
        formattedDate,
        hasLocation,
        hasWebsite,
        promoCode,
        isCodeCopied,
        handleCopyPromoCode,
        handleShare,
        handleGetDirections,
        handleVisitWebsite,
        t,
    } = useController();

    if (!offer) {
        return null;
    }

    const renderHeader = () => (
        <View style={styles.headerContainer}>
            {/* Left side - Info */}
            <View style={styles.headerLeft}>
                {/* Discount + Merchant Name on same row */}
                <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' }}>
                    <Text
                        label={offer.shortDescription}
                        textSize="XL"
                        weight="bold"
                        color={AppStylesV2.content_heading}
                    />
                    <Text
                        label={` • ${offer.merchantName}`}
                        textSize="XL"
                        color={AppStylesV2.content_heading}
                    />
                </View>

                <View style={{ flexDirection: 'row' }}>
                    {offer.offerCategoryLabel && (
                        <Text
                            label={offer.offerCategoryLabel}
                            textSize="S"
                            color={AppStylesV2.content_positive}
                        />
                    )}
                </View>

                {/* In-Store / Online Indicators */}
                {offer.offerType && (
                    <View style={styles.indicatorRow}>
                        {offer.offerType === 'physical' && (
                            <Text
                                label={t('offers.inStore')}
                                textSize="S"
                                color={AppStylesV2.content_paragraph}
                            />
                        )}
                        {offer.offerType === 'ecom' && (
                            <Text
                                label={t('offers.online')}
                                textSize="S"
                                color={AppStylesV2.content_paragraph}
                            />
                        )}
                    </View>
                )}
            </View>

            {/* Right side - Merchant Logo */}
            <Image
                name={offer.logoUrl}
                style={styles.merchantLogo}
                resizeMode="contain"
            />
        </View>
    );

    const renderContent = () => (
        <View style={styles.content}>
            {/* Action Buttons */}
            <View style={styles.actionButtonsContainer}>
                {promoCode && (
                    <Button
                        label={isCodeCopied ? t('Copied.Status') : t('CopyCode.Button')}
                        onPress={handleCopyPromoCode}
                        type={isCodeCopied ? "positive_state" : "primary_default"}
                        appearance="button_medium"
                        iconName={isCodeCopied ? "offersV2_tick" : "CopyOutline"}
                        iconSize={20}
                        iconFill='none'
                        disabled={isCodeCopied}
                    />
                )}
                <Button
                    label={t('Share.Button')}
                    onPress={handleShare}
                    type="secondary_default"
                    appearance="button_medium"
                    iconName="offersV2_sharebtn"
                />
            </View>

    {/* Section : About */}
            <View style={styles.sectionCard}>
                <Text
                    label={t('neopOffers.Dets.Section1')}
                    textSize="M"
                    weight="bold"
                    color={AppStylesV2.content_heading}
                />
                <View>
                    <BulletPointText
                        label={offer.bodyText}
                        textSize="XS"
                        color={AppStylesV2.content_paragraph}
                    />
                </View>
            </View>
            {/* Section 1: Valid Until */}
            <View style={styles.sectionCard}>
                <Text
                    label={t('offers.validTo')}
                    textSize="M"
                    color={AppStylesV2.content_heading}
                />
                <Text
                    label={formattedDate}
                    textSize="XS"
                    color={AppStylesV2.content_paragraph}
                />
            </View>

          

            {/* Section 2: How to Redeem */}
            {offer.howToRedeem && (
                <View style={styles.sectionCard}>
                    <Text
                        label={t('neopOffers.Dets.Section2')}
                        textSize="M"
                        weight="bold"
                        color={AppStylesV2.content_heading}
                    />
                    <BulletPointText
                        label={offer.howToRedeem}
                        textSize="XS"
                        color={AppStylesV2.content_paragraph}
                    />

                </View>
            )}

            {/* Section 3: Terms and Conditions */}
            {offer.termsAndCondition && (
                <View style={styles.sectionCard}>
                    <Text
                        label={t('neopOffers.Dets.Section3')}
                        textSize="M"
                        weight="bold"
                        color={AppStylesV2.content_heading}
                    />
                    <BulletPointText
                        label={offer.termsAndCondition}
                        textSize="XS"
                        color={AppStylesV2.content_paragraph}
                    />
                </View>
            )}
        </View>
    );

    const renderActions = () => {
        if (!hasWebsite && !hasLocation) {
            return null;
        }
        
        return (
            <View style={styles.bottomActions}>
                {hasWebsite && (
                    <Button
                        label={t('offers.visitWeb')}
                        onPress={handleVisitWebsite}
                        type="primary_default"
                        appearance="button_small"
                    />
                )}
                {hasLocation && (
                    <Button
                        label={t('ViewDirections.Button')}
                        onPress={handleGetDirections}
                        type="secondary_default"
                        appearance="button_small"
                    />
                )}
            </View>
        );
    };

    return (
        <ScreenWithScroll
            headerProps={{
                closeIndicator: 'POP',
                bottomComponent: renderHeader()
            }}
            screenStyle={{
                contentStyle: {
                    paddingTop: 0
                }
            }}
            style={styles.container}>
            {renderContent()}
            {renderActions()}
        </ScreenWithScroll>
    );
};

export default OfferDetails;

