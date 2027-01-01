import React, { useCallback } from "react";
import { useStyle } from "src/Theme/useStyle";
import styles from "./styles";
import ScreenWithListView from "src/v2/components/templates/screens/screenWithListView";
import { ListViewRequest, ListViewResponse } from "src/v2/components/organisms/screenListView";
import useController from "./controller";
import { ICellViewProps } from "src/v2/components/molecules/cellView";
import CellView from "src/v2/components/molecules/cellView";
import View from "src/v2/components/atoms/view";

const LocalRechargeLandingScreen: React.FC = () => {
    const viewStyle = useStyle(styles);
    const { fetchProviders } = useController();

    const renderItem = useCallback((item: ICellViewProps, index: number): React.ReactElement => {
        return (
            <CellView {...item} />
        );
    }, [viewStyle.itemContainer]);

    return (
        <ScreenWithListView<ICellViewProps>
            headerProps={{
                headerLabel: { key: "neoC&P.LRecharge.Title1" },
                subTitleLabel: { key: "neoC&P.TelecomS.Des1" },
                closeIndicator: 'POP' as const,
            }}
            fetchData={fetchProviders}
            renderItem={renderItem}
            withoutBackground={true}
            itemSeparatorView={<View style={viewStyle.itemSeparator} />}
        />
    );
};

export default React.memo(LocalRechargeLandingScreen);