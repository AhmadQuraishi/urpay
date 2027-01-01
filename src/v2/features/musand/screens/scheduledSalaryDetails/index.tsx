import React, { useRef } from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import useController from './useController';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import { CellType } from 'src/v2/components/organisms/cardDetails/constants';
import { MUSANED_PAYMENT_STATUS } from '../../constants';
import DaysUntilNextPayment from '../../components/scheduleDetailsPaymentState';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import Card from 'src/v2/components/atoms/card';
import CellView from 'src/v2/components/molecules/cellView';
import ConfirmSheet, { ConfirmSheetRef } from 'src/v2/components/templates/sheets/confirmSheet';

const ScheduledSalaryDetails = ({ route }) => {
    const { details } = route?.params;
    const {
        scheduledCardDetails,
        daysUntilNextPayment,
        cancelPayment,
        onEditPress,
        scheduledPaymentDetails,
        loading
    } = useController({ details });
    const viewStyle = useStyle(styles);
    const confirmSheetRef = useRef<ConfirmSheetRef>(null);

    let payDetails: any = {};
    try {
        payDetails = JSON.parse(scheduledPaymentDetails.paymentDetails || '{}');
    } catch (e) {
        console.error('Failed to parse paymentDetails', e);
    }

    return (
        <ScreenWithScroll
            headerProps={{
                headerLabel: { key: 'neopMusaned.SchedDets.Title' },
                subTitleLabel: { key: 'neopMusaned.SchedDets.Description' },
                closeIndicator: 'POP'
            }}
            footerProps={
                scheduledPaymentDetails.status === MUSANED_PAYMENT_STATUS.ACTIVE ? {
                    primaryButton: {
                        label: { key: 'CancelPayment.Button' },
                        onPress: () => confirmSheetRef?.current?.open()
                    }

                } : undefined}
        >
            <Card style={viewStyle.cardContainer}>
                <CellView
                    id={'schedule-details-cell-view'}
                    title={payDetails?.laborName}
                    subtitle={payDetails?.laborerPoi?.poiNumber}
                    avatar={{
                        badgeIconName: 'UrpayBadge',
                        badgeSize: 'large',
                        text: payDetails?.laborName
                    }}
                    status={{ key: 'neopMusaned.SchedDets.Label6' }}
                    statusColor={viewStyle.labelColor}
                    amount={scheduledPaymentDetails?.amount}
                    amountContainerStyle={viewStyle.amountContainer}
                />
                <DaysUntilNextPayment
                    daysLeft={
                        scheduledPaymentDetails.status === MUSANED_PAYMENT_STATUS.ACTIVE
                            ? daysUntilNextPayment : 0}
                    totalCycleDays={Math.ceil(daysUntilNextPayment / 30) * 30}
                    
                    />
            </Card>
            <CardDetails
                header={{
                    label: { key: 'neopMusaned.SchedDets.Section' },
                    onPress: undefined,
                }}
                tailIcon={scheduledPaymentDetails.status === MUSANED_PAYMENT_STATUS.ACTIVE ? {
                    name: 'OutlinedEditPen',
                    onPress: onEditPress,
                    type: 'hero_default_1'
                } : undefined}
                cellType={CellType.KEY_VAL_CELL_VIEW}
                data={scheduledCardDetails}
            />
            <ConfirmSheet
                ref={confirmSheetRef}
                onConfirm={cancelPayment}
                iconName='OutlinedWarningTriangle'
                titleLabel={{ key: 'neoMusaned.CanSched.Title' }}
                descriptionLabel={{ key: 'neoMusaned.CanSched.Description' }}
                confirmButtonLabel={{ key: 'CancelPayment.Button' }}
                cancelButtonLabel={{ key: 'NoThanks.Button' }}
            />
        </ScreenWithScroll>
    )
}

export default ScheduledSalaryDetails;