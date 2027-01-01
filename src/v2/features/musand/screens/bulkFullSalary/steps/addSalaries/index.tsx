import React from 'react';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import useController from './useController';
import FormBuilder from 'src/v2/components/organisms/formBuilder';

const AddSalaries = () => {
    const {
        ctx,
        addSalariesConfig,
        showEmployeeList,
        setShowEmployeeList,
        allHaveZeroPayroll,
        transformedData,
        handleConfirmIndividual,
        handleConfirmSetAll,
        formRef
    } = useController();

    return (
        <ScreenWithScroll
            headerProps={{
                headerLabel: {key: 'neoMusaned.AddBulk.Title'},
                subTitleLabel: {key: 'neoMusaned.AddBulk.Description'},
                closeIndicator: 'POP'
            }}
            footerProps={{
                primaryButton: {
                    label: { key: 'General.Confirm' },
                    onPress: () => allHaveZeroPayroll ? formRef?.current?.submitForm() : handleConfirmIndividual(),
                },
            }}
        >
            {allHaveZeroPayroll &&
                <FormBuilder
                    ref={formRef}
                    config={addSalariesConfig}
                    onFieldChange={(fieldName, value) => {
                        if (fieldName === 'sameAmountAddSalaries') {
                            if (value) {
                                setShowEmployeeList(false)
                            }
                            else {
                                setShowEmployeeList(true)
                            }
                        }
                    }}
                    onSubmit={handleConfirmSetAll}
                />
            }
            {showEmployeeList &&
                <CardDetails
                    header={{
                        label: { key: 'neoMusaned.Salaries.Label2', interpolationMap: { value: ctx?.states?.values?.items?.length } },
                        onPress: undefined,
                    }}
                    data={transformedData}
                />}
        </ScreenWithScroll>
    )
}

export default AddSalaries;