import React from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import useController from './useController';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import FormBuilder from 'src/v2/components/organisms/formBuilder';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import { BulkFullSalaryScreens } from 'src/v2/features/musand/constants';

const EmployeesList = () => {
    const {
        ctx,
        employeesData,
        bulkSalaryConfig,
        onEditPress,
        infoModalRef,
        onConfirm,
        onProceedPress,
        bulkSalaryInitialValue,
        totalAmountToPay,
        loading
    } = useController();

    const { modalIconColor, modalBgIconColor } = useStyle(styles);

    return (
        <ScreenWithScroll
            headerProps={{
                headerLabel: { key: 'neoMusand.Advanced.Title' },
                subTitleLabel: { key: 'neoMusand.Advanced.Description' },
                closeIndicator: 'POP',
            }}
            footerProps={{
                primaryButton: {
                    label: { key: 'General.Confirm' },
                    amount: {
                        value: totalAmountToPay,
                    },
                    onPress: onConfirm,
                    loading
                },
            }}
        >
            <CardDetails
                header={{
                    label: {
                        key: 'neoMusaned.Salaries.Label2', interpolationMap: {
                            value: ctx?.states?.values?.mappedCellViewData?.length ?? ctx?.states?.values?.items?.length?.toString() ?? ''
                        }
                    },
                    onPress: undefined,
                }}
                tailIcon={{
                    name: 'OutlinedEditPen',
                    type: BUTTON_TYPES.HERO_DEFAULT_1,
                    onPress: onEditPress
                }}
                data={employeesData}
            />
            <FormBuilder
                config={bulkSalaryConfig}
                initialValues={bulkSalaryInitialValue}
            />
            <InfoModal
                ref={infoModalRef}
                onClose={() => { }}
                titleLabel={{ key: 'neoMusaned.BulkPay.Title' }}
                messageLabel={{ key: 'neoMusaned.BulkPay.Description' }}
                icon={{
                    name: 'FailedMoney',
                    color: modalIconColor,
                    backgroundColor: modalBgIconColor
                }}
                primaryButton={{
                    label: { key: 'Proceed.Button' },
                    action: onProceedPress,
                    disable: false,
                    type: BUTTON_TYPES.PRIMARY_DEFAULT,
                }}
                secondaryButton={{
                    label: { key: 'NoThanks.Button' },
                    type: 'secondary_default',
                    action: () => infoModalRef?.current?.close(),
                    disable: false
                }}
                snapPoint={600}
                isOpen={false}
            />

        </ScreenWithScroll>
    )
}

export default EmployeesList;