import React, { useCallback } from 'react';
import { useStyle } from "src/Theme/useStyle";
import { IScreenHeaderProps } from "src/v2/components/molecules/screenHeader";
import ScreenWithScroll from "src/v2/components/templates/screens/screenWithScroll";
import styles from "./styles";
import CellView from "src/v2/components/molecules/cellView";
import View from "src/v2/components/atoms/view";
import useController from "./controller";
import DropdownSheet from "src/v2/components/templates/sheets/dropdownSheet";
import RadioButton from "src/v2/components/atoms/radioButton";
import { RADIO_SIZE } from "src/v2/components/atoms/radioBase/constants";
import { IDropDownOption } from "src/v2/components/organisms/form/dropDownListField";

const LanguageAndThemeLandingScreen: React.FC = () => {

    const viewStyle = useStyle(styles);
    const {
        items,
        ref,
        closeLanguageSheet,
        languageOptions,
        selectedLanguage,
        handleLanguageSelect,
        saveLanguage,
    } = useController();

    const headerProps: IScreenHeaderProps = {
        headerLabel: { key: 'neopWallet&Vas.LangTheme.Header' },
        subTitleLabel: { key: 'neopWallet&Vas.LangTheme.Description' },
        closeIndicator: 'POP'
    }

    const renderLanguageOption = useCallback(
        (option: IDropDownOption & { iconUrl?: string }, isSelected: boolean, onSelect: (option: IDropDownOption) => void) => {
            return (
                <RadioButton
                    id={option.value}
                    label={option.label}
                    selected={isSelected}
                    onSelect={() => onSelect(option)}
                    showSelectionBackground={true}
                    size={RADIO_SIZE.LARGE}
                    avatar={{
                        imageName: option.iconUrl,
                        size: 'small',
                    }}
                />
            );
        },
        []
    );

    return (
        <ScreenWithScroll
            headerProps={headerProps}
            refreshable={false}
            disableBottomPadding={true}
            >
            <View style={viewStyle.container}>
                {items.map((item) => (
                    <CellView key={item.id} {...item} />
                ))}
            </View>

            <DropdownSheet
                ref={ref}
                onClose={closeLanguageSheet}
                title={{ key: 'neopProfile.Language.Title' }}
                subtitle={{ key: 'neopProfile.Language.Description' }}
                showCloseButton={false}
                options={languageOptions}
                selected={selectedLanguage}
                onOptionSelect={saveLanguage}
                renderOption={renderLanguageOption}
            />
        </ScreenWithScroll>
    )
}

export default React.memo(LanguageAndThemeLandingScreen) ;