import React, { useCallback, useMemo } from "react";
import { useStyle } from "src/Theme/useStyle";
import View from "src/v2/components/atoms/view";
import styles from "./styles";
import useController from "./controller";
import CellView, { ICellViewProps } from "src/v2/components/molecules/cellView";
import ScreenWithListView from "src/v2/components/templates/screens/screenWithListView";
import { ListViewRequest, ListViewResponse } from "src/v2/components/organisms/screenListView";

const STCServicesScreen: React.FC = () => {
    const viewStyle = useStyle(styles);
    const {
        services,
        headerTitle,
        headerDescription,
    } = useController();

    const headerProps = useMemo(() => ({
        headerLabel: headerTitle,
        subTitleLabel: headerDescription,
        closeIndicator: 'POP' as const,
    }), [headerTitle, headerDescription]);

    const fetchData = useCallback(async (request?: ListViewRequest): Promise<ListViewResponse<ICellViewProps>> => {
        return {
            data: services,
            pagination: null,
        };
    }, [services]);

    const renderItem = useCallback((item: ICellViewProps, index: number): React.ReactElement => {
        return (
                <CellView {...item} />
        );
    }, [viewStyle.itemContainer]);

    return (
        <ScreenWithListView<ICellViewProps>
            fetchData={fetchData}
            renderItem={renderItem}
            headerProps={headerProps}  
            withoutBackground={true}
            itemSeparatorView={<View style={viewStyle.itemSeparator} />}
        />
    );
};

export default React.memo(STCServicesScreen);

