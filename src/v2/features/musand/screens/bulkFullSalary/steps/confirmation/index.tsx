import React from 'react';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import { BulkFullSalaryScreens } from 'src/v2/features/musand/constants';
import { CellType } from 'src/v2/components/organisms/cardDetails/constants';
import useController from './useController';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Link from 'src/v2/components/atoms/link';
import { useStyle } from 'src/Theme/useStyle';
import {TermsAndConditions} from 'src/v2/constants/termsAndConditions';
import styles from './styles';
import AlertBanner from 'src/v2/features/musand/components/alertBanner';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';

const Confirmation = () => {
    const {
        ctx,
        salaryCardDetails,
        hasZeroPayroll,
        numberOfZeroPayrolls,
        onEditPress,
        onAlertPress
    } = useController();
    const { container, confirmHintColor } = useStyle(styles);

    return (
        <ScreenWithScroll
            headerProps={{
                headerLabel: { key: 'neoMusaned.BulkConf.Title' },
                subTitleLabel: { key: 'neoMusaned.BulkConf.Description' },
                closeIndicator: 'POP'
            }}
            footerProps={{
                primaryButton: {
                    label: { key: 'General.Confirm' },
                    onPress: () => ctx?.goToScreen(BulkFullSalaryScreens.VERIFICATION_CODE),
                },
            }}
        >
            <View style={container}>
                <CardDetails
                    header={{
                        label: { key: 'neoMusaned.Salaries.Label2', interpolationMap: { value: ctx?.states?.values?.items?.length } },
                        onPress: undefined,
                    }}
                    tailIcon={{
                        name: 'OutlinedEditPen',
                        type: BUTTON_TYPES.HERO_DEFAULT_1,
                        onPress: onEditPress
                    }}
                    data={ctx?.states?.values?.mappedCellViewData}
                />
                {hasZeroPayroll &&
                    <AlertBanner label={{ key: 'neoMusaned.Employees.Hint', interpolationMap: { value: numberOfZeroPayrolls } }} onPress={onAlertPress} />}
                <CardDetails
                    header={{
                        label: { key: 'neoMusand.DeductDet.Section1' },
                        onPress: undefined,
                    }}
                    cellType={CellType.KEY_VAL_CELL_VIEW}
                    data={salaryCardDetails}
                />

                <View>
                    <Text
                        label={{ key: 'neoMusaned.Confirm.Hint' }}
                        textSize='S'
                        color={confirmHintColor}
                        weight='medium'
                    />
                    <Link
                        label={{ key: 'Terms&Conditions.Button' }}
                        textSize='S'
                        weight='medium'
                        link={TermsAndConditions.MusandTermsUrl}
                    />
                </View>
            </View>
        </ScreenWithScroll>
    )
}

export default Confirmation;