import React from 'react';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import styles from './styles';
import useController from './controller';
import CardWithDetails from 'src/v2/components/organisms/cardDetails';
import View from 'src/v2/components/atoms/view';
import CountriesBottomSheet from '../../components/countriesBottomSheet';
import NetworkBottomSheet from '../../components/networkBottomSheet';

interface IESimConfirmationProps { }

export const ESimConfirmation: React.FC<IESimConfirmationProps> = () => {
    const {
        totalAmount,
        amountDetails,
        planDetails,
        handleConfirm,
        loading,
        isNetworkBottomSheetVisible,
        closeNetworkBottomSheet,
        networkList,
        isCountriesBottomSheetVisible,
        closeCountriesBottomSheet,
        countriesList,
        packageName,
    } = useController();

    const viewStyle = useStyle(styles);

    return (
        <>
            <ScreenWithScroll
                headerProps={{
                    headerLabel: { key: 'neoC&P.AAmCC.Title1' },
                    closeIndicator: 'POP',
                }}
                footerProps={{
                    primaryButton: {
                        label: { key: 'Confirm.Button' },
                        onPress: handleConfirm,
                        disabled: loading,
                        loading: loading,
                        amount: {
                            value: totalAmount,
                            currency: 'SAR',
                            textColor: viewStyle.amount,
                        },
                    },
                }}>
                <View style={viewStyle.container}>
                    <CardWithDetails
                        header={{ label: { key: 'neoC&P.ConfPlan.Section1' } }}
                        data={amountDetails}
                        style={viewStyle.card}
                        skeleton={loading}
                    />

                    <CardWithDetails
                        header={{ label: { key: 'neoC&P.ConfPlan.Section2' } }}
                        data={planDetails}
                        style={viewStyle.card}
                        skeleton={loading}
                    />
                </View>
            </ScreenWithScroll>

            {/* Network Coverage Bottom Sheet */}
            <NetworkBottomSheet
                title={{ key: 'neoC&P.Cover.Title1' }}
                subtitle={{ key: 'neoC&P.Cover.Des1' }}
                networks={networkList}
                isVisible={isNetworkBottomSheetVisible}
                onClose={closeNetworkBottomSheet}
                closeButton={true}
            />

            {/* Countries Bottom Sheet */}
            <CountriesBottomSheet
                items={countriesList}
                isVisible={isCountriesBottomSheetVisible}
                onClose={closeCountriesBottomSheet}
                withDragHandle={false}
                title={{ key: packageName || '' }}
                subtitle={{ key: 'neoC&P.EuropeSelect.Des1' }}
                closeButton={true}
            />
        </>
    );
};

export default ESimConfirmation;
