import React, { useCallback, useMemo } from 'react';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import { ISearchBarProps } from 'src/v2/components/molecules/searchBar';
import CellView from 'src/v2/components/molecules/cellView';
import useController, { BeneficiaryCellItem } from './controller';

const BeneficiarySelection: React.FC = () => {
    const {
        showSearch,
        selectedBeneficiary,
        isNextDisabled,
        fetchBeneficiaries,
        handleSelect,
        handleNext,
    } = useController();

    const headerProps: IScreenHeaderProps = useMemo(() => ({
        headerLabel: { key: 'Select the beneficiary' },
        closeIndicator: 'POP',
    }), []);

    const searchProps: ISearchBarProps | undefined = useMemo(() => {
        if (!showSearch) return undefined;
        return {
            placeholderKey: 'HelpCenter.Issues.Label5',
        };
    }, [showSearch]);

    const footerProps = useMemo(() => ({
        primaryButton: {
            label: { key: 'General.Next' },
            onPress: handleNext,
            disabled: isNextDisabled,
        },
    }), [handleNext, isNextDisabled]);

    const renderItem = useCallback((item: BeneficiaryCellItem, _index: number) => (
        <CellView
            {...item}
            radioButtonProps={{
                id: item.id,
                selected: selectedBeneficiary?.id === item.id,
                onSelect: () => handleSelect(item),
                radioPosition:'start'
            }}
            onPress={() => handleSelect(item)}
        />
    ), [selectedBeneficiary, handleSelect]);

    return (
        <ScreenWithListView<BeneficiaryCellItem>
            headerProps={headerProps}
            searchProps={searchProps}
            fetchData={fetchBeneficiaries}
            renderItem={renderItem}
            footerProps={footerProps}
        />
    );
};

export default React.memo(BeneficiarySelection);
