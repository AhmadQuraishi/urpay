import { useCallback, useContext, useMemo, useRef, useState } from "react";
import { BulkFullSalaryFlowContext } from "../..";
import { FIELD_TYPES } from "src/v2/components/organisms/formBuilder/constants";
import { ICellViewProps } from "src/v2/components/molecules/cellView";
import { BulkFullSalaryScreens } from "src/v2/features/musand/constants";
import { IFormBuilderRef } from "src/v2/components/organisms/formBuilder";

const useController = () => {
    const ctx = useContext(BulkFullSalaryFlowContext);
    const formRef = useRef<IFormBuilderRef>(null);
    const [showEmployeeList, setShowEmployeeList] = useState(true);
    const [editedAmounts, setEditedAmounts] = useState<Record<string, string>>({});

    const allHaveZeroPayroll = useMemo(() => {
        return ctx?.states?.values?.items?.every(item => item?.payrollAmt === 0);
    }, [ctx?.states?.values?.items]);

    const addSalariesConfig = useMemo(() => ({
        id: 'add-salaries-form',
        layout: 'vertical',
        sections: [
            {
                name: 'add-salaries-section',
                order: 1,
                fields: [
                    {
                        name: 'sameAmountAddSalaries',
                        options: [{ label: { key: 'neoMusaned.AddBulk.Toggle' } }],
                        type: FIELD_TYPES.SWITCH,
                        align: 'end',
                    },
                    {
                        name: 'addSalarieAmount',
                        type: FIELD_TYPES.TEXT,
                        label: {key: 'neoMusaned.FullType.Placeholder1'},
                        defaultValue: ctx?.states?.values?.totalAmountToPay?.toLocaleString(),
                        required: true,
                        conditional: {
                            show: [
                                {
                                    field: 'sameAmountAddSalaries',
                                    operator: 'equals',
                                    value: true,
                                    action: 'required'
                                }
                            ],
                        }

                    }
                ],

            }
        ]
    }), [ctx?.states?.values?.totalAmountToPay]);

    const transformedData = useMemo(() => {
        const data = ctx?.states?.values?.mappedCellViewData ?? [];

        return data.map(item => {
            const { amount, id, ...rest } = item;
            const currentValue = editedAmounts[id] ?? amount;

            return {
                ...rest,
                amountInput: {
                    initialValue: currentValue,
                    textSize: 'S',
                    currencySize: 'S',
                    disabled: amount != 0,
                    onChangeText: (newValue: string) => {
                        setEditedAmounts(prev => ({
                            ...prev,
                            [id]: newValue
                        }));
                    },
                }
            } as ICellViewProps;
        });
    }, [ctx?.states?.values?.mappedCellViewData, editedAmounts]);

    const handleConfirmIndividual = useCallback(() => {
        const originalData = ctx?.states?.values?.mappedCellViewData ?? [];

        const updatedData = originalData.map(item => ({
            ...item,
            amount: editedAmounts[item?.id] ?? item?.amount,
        }));

        ctx?.states?.setValues({
            ...ctx.states.values,
            mappedCellViewData: updatedData,
        });

        setEditedAmounts({});
        ctx?.goToScreen(BulkFullSalaryScreens.EMPLOYEES_LIST);
    }, [ctx, editedAmounts]);


    const handleConfirmSetAll = useCallback(async (values) => {
        if (!values) return;

        const originalData = ctx?.states?.values?.mappedCellViewData ?? [];

        const updatedData = originalData.map(item => ({
            ...item,
            amount: values?.addSalarieAmount,
        }));

        ctx?.states?.setValues({
            ...ctx?.states?.values,
            mappedCellViewData: updatedData,
        });

        ctx?.goToScreen(BulkFullSalaryScreens.EMPLOYEES_LIST);
    }, [ctx]);


    return {
        ctx,
        allHaveZeroPayroll,
        addSalariesConfig,
        showEmployeeList,
        setShowEmployeeList,
        transformedData,
        handleConfirmIndividual,
        handleConfirmSetAll,
        formRef
    }
}

export default useController;