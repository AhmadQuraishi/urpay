import { useEffect, useState, useMemo } from 'react';
import ESimAPI from '../../api';
import { Transaction } from '../../../transactions/apis/transactions.types';

export type HydratedOrderType = {
    transactionReferenceId?: string;
    transactionDateAndTime?: string;
    counterpartBeneficiaryName?: string;
    amount?: {
        currency?: string;
        value?: number;
    };
    status?: string;
    packageName?: string;
    packageDescription?: string;
    packageCategory?: string;
    packageCode?: string;
    orderId?: string;
    expiryDate?: string;
    planStatus?: string;
    countryNames?: string[];
    countryCodes?: string[];
    dataRemaining?: number;
    dataUnit?: string;
    dataAllocated?: number;
    dataUsed?: number;
};

type UseControllerParams = {
    transaction?: Transaction;
};

export const useController = ({ transaction }: UseControllerParams) => {
    const [order, setOrder] = useState<HydratedOrderType | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (!transaction) {
            setOrder(null);
            return;
        }

        const fetchOrderDetails = async () => {
            try {
                setIsLoading(true);
                const txId = transaction?.transactionReferenceId;

                if (txId) {
                    // Fetch order details and consumption data
                    const [detailsRes, consumptionRes] = await Promise.allSettled([
                        ESimAPI.getOrderDetails({
                            orderReference: txId,
                        }),
                        ESimAPI.getPackageConsumption({
                            orderReference: txId,
                        }),
                    ]);

                    const detailsRaw =
                        detailsRes.status === 'fulfilled' ? detailsRes.value?.body : undefined;
                    const detailsBody =
                        (detailsRaw as any)?.data !== undefined ? (detailsRaw as any).data : detailsRaw;

                    const consumptionRaw =
                        consumptionRes.status === 'fulfilled'
                            ? consumptionRes.value?.body
                            : undefined;
                    const consumptionBody =
                        (consumptionRaw as any)?.data !== undefined
                            ? (consumptionRaw as any).data
                            : consumptionRaw;

                    const hydratedOrder: HydratedOrderType = {
                        ...transaction,
                        packageDescription: detailsBody?.packageDescription,
                        packageName: detailsBody?.packageName,
                        packageCategory: detailsBody?.packageCategory,
                        packageCode: detailsBody?.packageCode,
                        orderId: detailsBody?.orderId,
                        countryNames: detailsBody?.countryMapping?.map((c: any) => c.name),
                        countryCodes: detailsBody?.countryMapping?.map((c: any) => c.isoCode),
                        expiryDate: consumptionBody?.endDate,
                        planStatus: consumptionBody?.planStatus ?? transaction.status,
                        dataRemaining: consumptionBody?.dataRemaining,
                        dataUnit: consumptionBody?.dataUnit,
                        dataAllocated: consumptionBody?.dataAllocated,
                        dataUsed: consumptionBody?.dataUsed,
                    };

                    setOrder(hydratedOrder);
                }
            } catch (error) {
                console.error('Error fetching last purchased eSim:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchOrderDetails();
    }, [transaction]);

    const consumptionText = useMemo(() => {
        if (!order) return '';

        const used = order.dataUsed ?? 0;
        const allocated = order.dataAllocated ?? 0;
        const unit = order.dataUnit?.toLowerCase() ?? 'mb';

        return `${used}/${allocated} ${unit}`;
    }, [order]);

    return {
        order,
        isLoading,
        consumptionText,
    };
};
