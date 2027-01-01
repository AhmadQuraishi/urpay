import React, { useMemo, useRef } from 'react';
import View from 'src/v2/components/atoms/view';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Text from 'src/v2/components/atoms/text';
import FormBuilder, {
    IFormBuilderRef,
} from 'src/v2/components/organisms/formBuilder';
import useController from './useController';
import { getMonthDifference } from 'src/v2/features/musand/utils/utils';
import CellView from 'src/v2/components/molecules/cellView';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import { SalaryType } from 'src/v2/features/musand/constants';

export type SalaryChipType = (typeof SalaryType)[keyof typeof SalaryType];

const UpdateScheduledPayment = ({ route }) => {
    const { scheduledDetails } = route?.params;
    const {
        loading,
        scheduledPaymentConfig,
        initialValues,
        onSubmit,
    } = useController({ scheduledDetails });
    
    const viewStyle = useStyle(styles);

    const formRef = useRef<IFormBuilderRef>(null);

     let payDetails: any = {};
    try {
        payDetails = JSON.parse(scheduledDetails.paymentDetails || '{}');
    } catch (e) {
        console.error('Failed to parse paymentDetails', e);
    }

    const renderContent = useMemo(() => {
        return (
            <FormBuilder
                ref={formRef}
                config={scheduledPaymentConfig}
                onSubmit={onSubmit}
                initialValues={initialValues}
                computedFields={[
                    {
                        watchFields: ['date'],
                        compute: (values) => {
                            const start = values?.date?.startDate;
                            const end = values?.date?.endDate;
                            const diffInMonths = getMonthDifference(end, start);
                            return {
                                numberOfMonths: diffInMonths?.toLocaleString(),
                            };
                        }
                    },
                     {
                        watchFields: ['numberOfMonths', 'totalAmount'],
                        compute: (values) => {
                            const numberOfMonths = values?.numberOfMonths;
                            return {
                                totalAmount: (scheduledDetails?.amount * numberOfMonths).toLocaleString(),
                            };

                        }
                    }
                ]}
            />
        );
    }, []);

    return (
        <ScreenWithScroll
            headerProps={{
                headerLabel: { key: 'neoMusaned.Type.Title' },
                subTitleLabel: { key: 'neoMusaned.Type.Description' },
                closeIndicator: 'POP',
            }}
            footerProps={{
                primaryButton: {
                    label: { key: 'Edit.Button' },
                    onPress: () => formRef.current?.submitForm(),
                },
            }}
        >
            <View>
                <CellView
                    id={payDetails?.laborID?.toString() || ''}
                    avatar={{
                        imageName: payDetails?.image || '',
                        badgeIconName: 'UrpayBadge',
                        text: payDetails?.laborName || ''
                    }}
                    title={payDetails?.laborName || ''}
                    subtitle={payDetails?.laborerPoi.poiNumber || ''}
                    cellViewStyle={viewStyle.profileBadge}
                />
                {renderContent}
            </View>
        </ScreenWithScroll>
    );
};

export default UpdateScheduledPayment;
