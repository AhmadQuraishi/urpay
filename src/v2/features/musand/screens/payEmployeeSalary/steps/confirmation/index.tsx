import React from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import { CellType } from 'src/v2/components/organisms/cardDetails/constants';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import Text from 'src/v2/components/atoms/text';
import Link from 'src/v2/components/atoms/link';
import useController from './useController';
import {TermsAndConditions} from 'src/v2/constants/termsAndConditions';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';
import { DEDUCTION_REASON, EmployeeSalaryScreens, OTHER_REASON } from 'src/v2/features/musand/constants';

export type DeductionReasonType = (typeof DEDUCTION_REASON)[keyof typeof DEDUCTION_REASON];
export type OtherReasonType = (typeof OTHER_REASON)[keyof typeof OTHER_REASON];

const Confirmation = () => {
  const viewStyle = useStyle(styles);
  const {
    notesCard,
    salaryCardDetails,
    ctx,
    profileBadgeDetails
  } = useController({ viewStyle });

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neoMusaned.ConfirmDets.Title'},
        subTitleLabel: {key: 'neoMusaned.ConfirmDets.Description'},
        closeIndicator: 'POP',
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'Confirm.Button'},
          onPress: () =>
            ctx?.goToScreen(EmployeeSalaryScreens.VERIFICATION_CODE),
        },
      }}>
      <View style={viewStyle.container}>
        <CardDetails
          header={{
            label: { key: 'neoMusaned.ConfirmDets.Section3' },
            onPress: undefined
          }}
          data={profileBadgeDetails}

        />
        <View style={viewStyle.cardsContainer}>
          <CardDetails
            header={{
              label: {key: 'neoMusand.OtherDets.Section'},
              onPress: undefined,
            }}
            cellType={CellType.KEY_VAL_CELL_VIEW}
            data={salaryCardDetails}
          />
          <CardDetails
            header={{
              label: {key: 'neoMusand.OtherDets.Label4'},
              onPress: undefined,
            }}
            cellType={CellType.CELL_VIEW}
            data={notesCard}
          />
        </View>
        <View>
          <Text
            label={{key: 'neoMusaned.Confirm.Hint'}}
            textSize="S"
            color={viewStyle.confirmHintColor}
            weight="medium"
          />
          <Link
            label={{key: 'Terms&Conditions.Button'}}
            textSize="S"
            weight="medium"
            link={TermsAndConditions.MusandTermsUrl}
          />
        </View>
      </View>
    </ScreenWithScroll>
  );
};

export default Confirmation;
