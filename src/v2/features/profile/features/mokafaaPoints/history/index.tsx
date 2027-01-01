import React, { useCallback, useMemo } from 'react';
import ScreenWithSectionList from 'src/v2/components/templates/screens/screenWithSectionList';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import CellView, { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { Section } from 'src/v2/components/organisms/screenSectionList';
import Header from 'src/v2/components/atoms/header';
import { HEADER_STYLES } from 'src/v2/components/atoms/header/constants';
import useController from './controller';

interface TransactionData extends ICellViewProps {
    transactionRequestType?: string;
}

const MokafaaHistory: React.FC = () => {
    const viewStyle = useStyle(styles);

    const {
        fetchData,
        groupingFunction,
        emptyViewProps,
    } = useController();

    const renderItem = useCallback(
        (
            item: TransactionData,
            index: number,
            section: Section<TransactionData>
        ) => {
            return (
                <CellView
                    noBorderRadius={true}
                    id={item.id}
                    title={item.title}
                    subtitle={item.subtitle}
                    amount={`${item.amount}`}
                    currency={item.currency}
                    amountColor={item.amountColor || viewStyle.content_positive}
                    status={item.status}
                    statusColor={item.statusColor}
                    avatar={item.avatar}
                />
            );
        },
        [viewStyle]
    );

    const renderSectionHeader = useCallback(
        (section: Section<TransactionData>) => (
            <Header
                label={section.title ?? ''}
                headerStyle={HEADER_STYLES.SECTION_LIST}
            />
        ),
        []
    );

    const headerProps = useMemo(
        () => ({
            headerLabel: { key: 'neopProfile.History.Title' },
            subTitleLabel: { key: 'neopProfile.History.Description' },
            closeIndicator: 'POP' as const,
        }),
        []
    );

    const errorViewProps = useMemo(() => {
        return {};
    }, []);

    return (
        <ScreenWithSectionList<TransactionData>
            headerProps={headerProps}
            fetchData={fetchData}
            groupingFunction={groupingFunction}
            renderItem={renderItem}
            renderSectionHeader={renderSectionHeader}
            refreshable={true}
            emptyViewProps={emptyViewProps}
            errorViewProps={errorViewProps}
            idleView={undefined}
        />
    );
};

export default React.memo(MokafaaHistory);
