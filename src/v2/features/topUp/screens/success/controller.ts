import { StackActions, useNavigation } from "@react-navigation/native";
import { useTopupContext } from "../../context/topupContext";

const useController = () => {
    const navigation = useNavigation<any>();
    const { backToPage } = useTopupContext();
    const onPressDone = () => {
        if (backToPage) {
            navigation.navigate(backToPage);
        } else {
            navigation.dispatch(StackActions.popToTop());
        }
    };
    return {
        onPressDone,
    };
};

export default useController;