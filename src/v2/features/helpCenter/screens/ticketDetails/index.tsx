import React, { useMemo, memo, useCallback } from 'react';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import { useTranslation } from 'react-i18next';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';

import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';
import useController from './controller';
import styles from './styles';
import { TICKET_STATUS } from 'src/features/helpCenter&Support/constants';
import SubTitle from 'src/v2/components/atoms/subTitle';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import { dateFormatter, displayCategory, getTicketStatusLabelKey } from '../../util/utils';
import Title from 'src/v2/components/atoms/title';
import HiveComponent from 'src/v2/features/hive/components/HiveComponent';
import { Util } from 'urpay/utils';

const TicketDetailsScreen: React.FC = () => {
    const { t } = useTranslation();
    const { AppStylesV2 } = useTheme();
    const viewStyles = useStyle(styles);

    const {
        loading,
        ticketDetails,
        cancelSheetRef,
        showCancelButton,
        showReopenButton,
        handleCopyTicketNumber,
        handleCopyTransactionNumber,
        openCancelSheet,
        handleCancelTicket,
        openReopenModal,
        handleReopenConfirm,
        hiveTrigger,
        setHiveTrigger,
        handleRateService,
        reopenSheetRef,
        isCanceling,
    } = useController();

    // Header configuration
    const headerProps: IScreenHeaderProps = useMemo(
        () => ({
            headerLabel: { key: 'Help.TicketDetails.Header' },
            closeIndicator: 'BOTH',
        }),
        []
    );

    // Get status color based on ticket status
    const getStatusColor = useCallback((status: string) => {
        switch (status) {
            case TICKET_STATUS.Created:
                return AppStylesV2.secondary_yellow;
            case TICKET_STATUS.Processing:
                return AppStylesV2.content_positive;
            case TICKET_STATUS.Resolved:
                return AppStylesV2.content_accent;
            case TICKET_STATUS.Cancelled:
                return AppStylesV2.content_negative;
            default:
                return AppStylesV2.content_negative;
        }
    }, [AppStylesV2]);

    // Footer configuration based on ticket status
    const footerProps = useMemo(() => {
        if (showCancelButton) {
            return {
                primaryButton: {
                    label: { key: 'CancelTicket.Button' },
                    onPress: openCancelSheet,
                    loading:isCanceling
                },
            };
        }
        if (showReopenButton) {
            return {
                horizontal: true,
                primaryButton: {
                    label: { key: 'ReopenTicket.Button' },
                    onPress: openReopenModal,
                 
                },
                secondaryButton: {
                    label: { key: 'RateService.Button' },
                    onPress: handleRateService,
                },
            };
        }
        return undefined;
    }, [showCancelButton, showReopenButton, openCancelSheet, openReopenModal, handleRateService]);

    // Loading state


    return (
        <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
            <View style={viewStyles.content}>
                {/* Ticket Info Card */}
                <View style={viewStyles.ticketInfoCard}>
                    <View style={viewStyles.ticketHeader} skeleton={loading}>
                        <View style={viewStyles.ticketHeaderLeft}>
                            <Title
                                label={displayCategory(ticketDetails?.ServiceCategory) || ''}
                                textSize="M"
                            />
                            <SubTitle
                                label={t(ticketDetails?.ClassificationCode || '')}
                                textSize="S"
                            />
                        </View>
                        <View
                            style={[
                                viewStyles.statusBadge,
                                { backgroundColor: getStatusColor(ticketDetails?.Status || '') + '1A' }
                            ]}

                        >
                            <Text
                                label={{ key: getTicketStatusLabelKey(ticketDetails?.Status || '') }}
                                textSize="XS"
                                color={getStatusColor(ticketDetails?.Status || '')}
                            />
                        </View>
                    </View>

                    <View style={viewStyles.ticketMeta} skeleton={loading}>
                        <View style={viewStyles.ticketNumberContainer}>
                            <SubTitle
                                label={{ key: 'Help.TicketDetails.Label3' }}
                                textSize="XS"
                                skeleton={loading}
                            />
                            <TouchableOpacity
                                style={viewStyles.ticketNumberContainer}
                                onPress={handleCopyTicketNumber}

                            >
                                <Icon
                                    name="mpCopyV2"
                                    width={14}
                                    height={14}
                                    fill={AppStylesV2.primary}
                                />
                                <Text
                                    label={ticketDetails?.Ticket || ''}
                                    textSize="XS"
                                    color={AppStylesV2.primary}
                                />
                            </TouchableOpacity>
                        </View>
                        <View style={viewStyles.ticketNumberContainer}>
                            <SubTitle
                                label={{ key: 'Help.MyTickets.Label' }}
                                textSize="XS"
                                skeleton={loading}
                            />
                            <SubTitle
                                label={dateFormatter(ticketDetails?.Date) || ''}
                                textSize="XS"
                                skeleton={loading}
                            />
                        </View>
                    </View>

                    {/* Card Details Section */}
                    {ticketDetails?.CardNumber && (
                        <>
                            <View style={viewStyles.sectionDivider} />
                            <View>
                                <Text
                                    label={{ key: 'Card.Label' }}
                                    textSize="M"
                                    color={AppStylesV2.content_paragraph}
                                    style={viewStyles.sectionTitle}
                                />
                                <View style={viewStyles.cardDetailsContainer}>
                                    <Icon
                                        name="signature"
                                        width={56}
                                        height={36}
                                    />
                                    <View style={viewStyles.cardInfo}>
                                        <SubTitle
                                            label={`**** ${ticketDetails.CardNumber?.slice(-4) || '****'}`}
                                            textSize="XS"
                                        />
                                        <Text
                                            label={ticketDetails.CardType || { key: 'Card.Type.Default' }}
                                            textSize="S"
                                        />
                                    </View>
                                </View>
                            </View>
                        </>
                    )}

                    {/* Transaction Details Section */}
                    {ticketDetails?.TransactionAmount && (
                        <>
                            <View style={viewStyles.sectionDivider} />
                            <View style={viewStyles.transactionContainer}>
                                <Text
                                    label={{ key: 'Transaction.Label' }}
                                    textSize="S"

                                />
                                <View style={viewStyles.transactionRow}>
                                    <View style={viewStyles.transactionLeft}>
                                        <View style={viewStyles.avatar}>
                                            <Text
                                                label={ticketDetails.BenificiaryName?.charAt(0) || 'U'}
                                                textSize="M"
                                                color={AppStylesV2.content_inverted}
                                            />
                                        </View>
                                        <View>
                                            <Text
                                                label={ticketDetails.BenificiaryName || 'TEST'}
                                                textSize="M"
                                                weight="medium"
                                            />
                                            <SubTitle
                                                label={{ key: 'Outgoing.Transfer.Label' }}
                                                textSize="XS"
                                            />
                                        </View>
                                    </View>
                                    <View style={viewStyles.transactionRight}>
                                        {ticketDetails.TransactionAmount && (
                                            <AmountLabel
                                                amount={ticketDetails.TransactionAmount || 100}
                                                currency="SAR"
                                                currencySize='S'
                                                decimalSize="M"
                                                amountSize='M'


                                            />
                                        )}
                                    </View>
                                </View>
                                <View style={viewStyles.transactionNumberRow}>
                                    <Text
                                        label={{ key: 'Help.TicketDetails.Label2' }}
                                        textSize="XS"
                                    />
                                    <TouchableOpacity
                                        style={viewStyles.ticketNumberContainer}
                                        onPress={handleCopyTransactionNumber}
                                    >
                                        <Icon
                                            name="mpCopyV2"
                                            width={14}
                                            height={14}
                                            fill={AppStylesV2.primary}
                                        />
                                        <Text
                                            label={ticketDetails.TransactionReference || ''}
                                            textSize="S"
                                            color={AppStylesV2.primary}
                                        />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </>
                    )}
                </View>

                {/* Description Section */}
                {ticketDetails?.Description && (
                    <View
                        style={[
                            viewStyles.descriptionCard,
                        ]}
                    >
                        <SubTitle
                            label={{ key: 'Help.Note.Section' }}
                            textSize="XS"
                        />
                        <Text
                            label={ticketDetails.Description}
                            textSize="M"
                        />
                    </View>
                )}


            </View>

            {/* Cancel Ticket Confirmation Sheet */}
            <InfoModal
                ref={cancelSheetRef}
                icon={
                    {
                        name: 'documnetCancel#revamp'
                    }
                }
                titleLabel={{ key: 'neopHelp&Support.CancelTicket.Title' }}
                messageLabel={{ key: 'neopHelp&Support.CancelTicket.Description' }}
                primaryButton={{
                    label: { key: 'CancelTicket.Button' },
                    action: handleCancelTicket,
                    type: BUTTON_TYPES.PRIMARY_DEFAULT,
                }}
                secondaryButton={{
                    label: { key: 'NoThanks.Button' },
                    action: ()=>{},
                    type: BUTTON_TYPES.SECONDARY_DEFAULT,
                }}
                isOpen={false}

            />

            {/* Reopen Ticket Confirmation Modal */}
            <InfoModal
                ref={reopenSheetRef}
                onClose={() => { } }
                titleLabel={{ key: 'Help.Reopen.Title' }}
                messageLabel={{ key: 'Help.Reopen.Description' }}
                icon={{
                    name: 'RefreshV2',
                }}
                primaryButton={{
                    label: { key: 'ReopenTicket.Button' },
                    action: handleReopenConfirm,
                    type: BUTTON_TYPES.PRIMARY_DEFAULT,
                }}
                secondaryButton={{
                    label: { key: 'NoThanks.Button' },
                    action: () => { },
                    type: BUTTON_TYPES.SECONDARY_DEFAULT,
                }} isOpen={false} 
                           />

            {/* Hive Rating Component */}
            <HiveComponent
                interactionID={ticketDetails?.Ticket}
                hiveTrigger={hiveTrigger}
                setHiveTrigger={setHiveTrigger}
                dispositionCodes={[
                    Util.Constants.HIVE_SURVEY_CODES.HIVE_NPS_SURVEY_MANUAL,
                ] as any}
                text={{
                    title: 'Help&Supp.Rated.Title',
                    description: 'Help&Supp.Rated.Description',
                }}
            />
        </ScreenWithScroll>
    );
};

export default memo(TicketDetailsScreen);
