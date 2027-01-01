import React from 'react';
import { View } from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import { useTranslation } from 'react-i18next';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import { useStyle } from 'src/Theme/useStyle';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import styles from './styles';
import useController from './controller';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Button from 'src/v2/components/atoms/button';

const HelpCenterSuccessScreen = () => {
    const { caseNumber, onPressDone, onPressViewTickets, handleCopy } = useController();
    const viewStyle = useStyle(styles);
    const { t } = useTranslation();

    return (
        <ScreenWithSuccess
            titleLabel={{ key: 'neopHelp&Support.Created.Title' }} // Updated to a hypothetical key or existing one
            primaryButton={{
                label: { key: 'General.Done' },
                onPress: onPressDone,
            }}
            secondaryButton={{
                label: { key: 'ViewTickets.Button' },
                onPress: onPressViewTickets,
            }}
            withDivider={true}
            dividerOffsetY={200}
            screenStyle={{
                contentStyle: viewStyle.contentContainer
            }}
        >
            <View style={viewStyle.ticketInfoContainer}>
                <View style={viewStyle.detailsColumn}>
                    <SubTitle
                        label={{ key: 'neopHelp&Support.Created.Label' }}
                        style={viewStyle.label}
                        textSize="XS"
                    />
                    <Text
                        label={caseNumber || '-'}
                        style={viewStyle.value}
                        textSize="S"
                    />
                </View>


                <Button
                    label={{ key: 'Copy.Button' }}
                    onPress={handleCopy}
                    iconName="mpCopyV2"
                    style={viewStyle.copyBtn}
                    type='text_action'
                    appearance='button_small'
                />

            </View>
        </ScreenWithSuccess>
    );
};

export default React.memo(HelpCenterSuccessScreen);
