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
import { ScheduleSalaryScreens } from 'src/v2/features/musand/constants';

const Confirmation = () => {
  const viewStyle = useStyle(styles);
  const {
    notesCard,
    salaryCardDetails,
    scheduleCardDetails,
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
            ctx?.goToScreen(ScheduleSalaryScreens.VERIFICATION_CODE),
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
          {ctx?.values?.isScheduled &&
            <CardDetails
              header={{
                label: { key: 'neoMusaned.ConfirmDets.Section2' },
                onPress: undefined,

              }}
              tailIcon={{
                name: 'OutlinedEditPen',
                type: BUTTON_TYPES.HERO_DEFAULT_1,
                onPress: () => {
                  ctx?.setValues({
                    currentStep: 1,
                    canGoPrev: true,
                    canGoNext: true
                  });
                  ctx?.goToScreen(ScheduleSalaryScreens.SCHEDULE_SALARY);
                },
              }}
              cellType={CellType.KEY_VAL_CELL_VIEW}
              data={scheduleCardDetails}
            />
          }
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
            textSize='S'
            color={viewStyle.confirmHintColor}
            weight='medium'
          />
          <Link
            label={{key: 'Terms&Conditions.Button'}}
            textSize='S'
            weight='medium'
            link={TermsAndConditions.MusandTermsUrl}
          />
        </View>
      </View>
    </ScreenWithScroll>
  );
};

export default Confirmation;
