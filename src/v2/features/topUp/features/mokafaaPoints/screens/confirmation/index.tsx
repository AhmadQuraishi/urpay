import CardDetails from "src/v2/components/organisms/cardDetails";
import ScreenWithScroll from "src/v2/components/templates/screens/screenWithScroll";
import useController from "./controller";

const MokafaaPointsConfirmation: React.FC = () => {
    const {amountDetails,isLoading,validateTxn} = useController();
    return (
        <ScreenWithScroll
            headerProps={{
                headerLabel: {key: 'neoC&P.AAmCC.Title1'},
                closeIndicator: 'BOTH',
            }}
            footerProps={{
                primaryButton: {
                    loading: isLoading,
                    label: {key: "Confirm.Button"},
                    onPress: validateTxn,
                },
            }}
        >
            <CardDetails header={{
                label: {key:"neoC&P.Mokafaa.Section"},
            }}
            data={amountDetails}
            cellType="keyValCellView"
            />

        </ScreenWithScroll>
    );
};

export default MokafaaPointsConfirmation;