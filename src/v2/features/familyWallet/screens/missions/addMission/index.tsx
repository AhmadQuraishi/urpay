import React, {useMemo} from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import VerticalCellView from 'src/v2/components/molecules/verticalCellView';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import BottomSheet from 'src/v2/components/organisms/bottomSheet';
import ScreenHeader from 'src/v2/components/molecules/screenHeader';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {VALIDATION_TYPES} from 'src/v2/components/organisms/formBuilder/constants';

const AddMissions = () => {
  const {
    selectedMissionType,
    isSwitchActive,
    familyMembersOptions,
    modalRef,
    missionIcons,
    showModal,
    handleSwitchButton,
    onMissionSelect,
    handleSubmit,
    isEditing,
    initialValues,
    isSavingMission,
    maxBalanceLimit,
  } = useController();
  const viewStyle = useStyle(styles);

  // editing an existing mission keeps it tied to the one kid it was created
  // for, so the "apply to other members" toggle only applies when creating
  const missionDetailsFields = useMemo(() => {
    const fields: any[] = [
      {
        name: 'missionName',
        type: 'text',
        label: {key: 'FamilyWallets.MissDetails1.Label2'},
        placeholder: {key: 'FamilyWallets.MissDetails1.Placeholder2'},
        required: true,
      },
      // SAVING missions ask for a savings goal amount instead of a free-text
      // target — the goal is a separate figure from the reward entered later
      isSavingMission
        ? {
            name: 'savingAmount',
            type: 'number',
            label: {key: 'FW.SavingMiss.Label'},
            placeholder: {key: 'FW.SavingMiss.Label'},
            required: true,
            validation: maxBalanceLimit
              ? [
                  {
                    type: VALIDATION_TYPES.MAX,
                    value: maxBalanceLimit,
                    message: {key: 'FW.SavingMiss.ErrorMsg'},
                  },
                ]
              : undefined,
          }
        : {
            name: 'missionDetails',
            type: 'textarea',
            label: {key: 'FamilyWallets.MissDetails2.Title'},
            placeholder: {key: 'FamilyWallets.MissDetails2.Placeholder'},
            required: true,
          },
    ];

    if (!isEditing) {
      fields.push({
        name: 'members',
        type: 'switch',
        align: 'start',
        helpTextResolver: handleSwitchButton,
        options: [
          {
            label: {
              key: 'FamilyWallets.MissDetails1.Toggle',
            },
            value: false,
          },
        ],
      });
    }

    return fields;
  }, [isEditing, isSavingMission, maxBalanceLimit, handleSwitchButton]);

  return (
    <>
      <ScreenWithForm
        onSubmit={handleSubmit}
        submitButtonLabel={{key:'General.Next'}}
        initialValues={initialValues}
        formConfig={{
          id: 'addMissionForm',
          sections: [
            {
              name: 'missionDetails',
              order: 1,
              fields: missionDetailsFields,
            },
          ],
        }}
        headerProps={{
          closeIndicator: 'BOTH',
          headerLabel: {key: 'FamilyWallets.MissDetails1.Title'},
          subTitleLabel: {key: 'FamilyWallets.MissDetails1.Description'},
        }}
        bannerProps={{
          component: (
            <VerticalCellView
              text="Hi"
              badgeIconName="pen"
              title={{key: 'FamilyWallets.MissionEntry.Label1'}}
              onPress={showModal}
              titleProps={{
                label: {
                  key: selectedMissionType?.label || '',
                },
              }}
            />
          ),
        }}>
        <CardDetails
          style={{
            display: isSwitchActive ? 'flex' : 'none',
          }}
          data={familyMembersOptions}
        />
      </ScreenWithForm>

      <BottomSheet
        ref={modalRef}
        withDragHandle
        sheetSize="L"
        closeButton
        scrollEnabled>
        <ScreenHeader
          headerLabel={{
            key: 'AddNewMission.Button',
          }}
        />
        <CardDetails
          data={missionIcons
            ?.filter(({enabled}) => enabled)
            .map((item: {key: any; label: any; icon: any; color: any}) => {
              return {
                id: item.key,
                item: item,
                title: {key: item.label},
                avatar: {
                  svgXml: item.icon,
                  size: 'small',
                  backgroundColor: item.color,
                },

                onPress: onMissionSelect,
              } as ICellViewProps;
            })}
        />
      </BottomSheet>
    </>
  );
};
export default React.memo(AddMissions);
