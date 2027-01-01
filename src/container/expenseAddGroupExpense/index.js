//@flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {MultiStepFlow} from '../../components/MultiStepFlow/multiStepFlow';
import {
  SliderModalTitle,
  SliderModalV2,
} from '../../components/SliderModalV2/sliderModalV2';
import {useTranslation} from 'react-i18next';

import {GroupMemberType} from './index.type';
import {GroupDetails} from './GroupDetails';
import Button from '../../components/ButtonV2';
import {ExpenssesContactsPage} from './expensessContactPage';
import {AddNewNumberForm} from './addNewNumberForm';

import {useSelector} from 'react-redux';
import {
  getUserMobile,
  getUserShowingFIrstNameBasedOnLang,
} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  onSuccess: () => void,
};
let GroupExpense = (props, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const addNewContactRef = React.useRef();
  const [activeStep, setActiveStep] = React.useState(0);
  const mobile = useSelector(getUserMobile);
  const showingFirstNameBasedOnLang = useSelector(
    getUserShowingFIrstNameBasedOnLang
  );
  const groupMembersRef = React.useRef([
    {
      fullName: showingFirstNameBasedOnLang,
      mobile: mobile,
    },
  ]);
  const [selectedGroup, setSelectedGroup] = React.useState([]);
  const newNumberSliderRef = React.useRef();
  const [isContactPicked, setIsContactPicked] = React.useState(false);
  const creatActionRef = React.useRef();
  const setCreatActionRef = (action: () => void) => {
    creatActionRef.current = action;
  };
  const getCreatActionRef = () => {
    return creatActionRef.current;
  };
  const stepSetter = (step) => {
    setActiveStep(step);
    try {
      ref.current.scrollTop();
    } catch (e) {}
  };

  const addToGroupMember = (item) => {
    groupMembersRef.current.push(item);
    if (isContactPicked === false) {
      setIsContactPicked(true);
    }
  };

  const setGroupList = (list) => {
    groupMembersRef.current = list;
  };

  const removeFromGroupMember = (item) => {
    groupMembersRef.current = groupMembersRef.current.filter((element) => {
      return element.mobile != item.mobile;
    });

    if (groupMembersRef.current.length === 0) {
      setIsContactPicked(false);
    }
  };
  const updateGroupMembers = (item: GroupMemberType) => {
    let isItemInArray = isItemInGroup(item);
    if (isItemInArray === false) {
      addToGroupMember(item);
    } else {
      removeFromGroupMember(item);
    }
  };
  const goBack = () => {
    if (activeStep <= 0) {
      return;
    }
    setActiveStep((pre) => pre - 1);
  };
  const onClose = () => {
    setActiveStep(0);

    groupMembersRef.current = [];
    setSelectedGroup([]);
  };

  const getCurrentGroupMembersRef = () => {
    return groupMembersRef.current;
  };
  const isItemInGroup = (item: GroupMemberType): boolean => {
    const foundItem = groupMembersRef.current.find((element) => {
      return element.mobile === item.mobile;
    });
    return foundItem === undefined ? false : true;
  };
  const footerButton = () => {
    if (activeStep === 0) {
      return (
        <View
          {...getTestId('View.92bf91c1-915d-48d0-b66e-0ea1ed033ee0')}
          style={{
            paddingBottom: 20,
            paddingHorizontal: AppStylesV2.page_padding,
          }}>
          <Button
            type={'primary'}
            label={t('expenses.continue')}
            style={{marginBottom: 20}}
            action={() => {
              setActiveStep(1);
            }}
            disabled={isContactPicked === false}
          />
        </View>
      );
    } else {
      return (
        <View
          {...getTestId('View.9dde4106-a83f-4289-8f49-263dbc64544d')}
          style={{
            paddingBottom: 20,
            paddingHorizontal: AppStylesV2.page_padding,
          }}>
          <Button
            type={'primary'}
            label={t('expenses.continue')}
            style={{marginBottom: 20}}
            action={() => {
              creatActionRef.current();
            }}
            disabled={isContactPicked === false}
          />
        </View>
      );
    }
  };

  const close = () => {
    ref.current.close();
  };
  const openNewNumber = () => {
    addNewContactRef.current.open('top');
  };
  const handleBack = () => {
    setActiveStep(0);
  };

  return (
    <>
      <SliderModalV2
        {...getTestId('SliderModalV2.695f8228-a0ed-46f0-9439-e59083aef947')}
        ref={ref}
        withTopPadding={false}
        onClose={onClose}
        Icon={'ArrowDownWithLine'}
        withPaddingBottom={false}
        footerComponent={footerButton}
        style={{backgroundColor: AppStylesV2.background_light}}>
        {activeStep == 1 && (
          <SliderModalTitle
            {...getTestId(
              'SliderModalTitle.e6285e8d-30aa-4547-b767-d353f701fe63'
            )}
            title={t('expenses.newGroup')}
            icon={{
              onPress: handleBack,
              size: 15,
              color: AppStylesV2.secondary_yellow,
              name: 'Back',
            }}
          />
        )}
        <MultiStepFlow
          {...getTestId('MultiStepFlow.bca2071b-a3ab-4f6b-8919-6c6024f980fb')}
          activeStep={activeStep}
          keepComponentIndex={[0, 1]}
          slideOnStart={false}
          states={{
            setActiveStep: stepSetter,
            updateGroupMember: updateGroupMembers,
            setSelectedGroup: setSelectedGroup,
            selectedGroup: selectedGroup,
            setGroupMembers: setGroupList,
            isItemInGroup: isItemInGroup,
            getCurrentGroupMembersRef: getCurrentGroupMembersRef,
            onGroupCreation: props.onSuccess,
            openNewNumber: openNewNumber,
            close,
            setCreatActionRef: setCreatActionRef,
            getCreatActionRef: getCreatActionRef,
          }}>
          <ExpenssesContactsPage
            {...getTestId(
              'ExpenssesContactsPage.0412a741-666f-4450-ab6d-02014d1cfe5e'
            )}
          />
          <GroupDetails
            {...getTestId('GroupDetails.494958ce-a15c-4831-a50a-fdbdd5b8b9eb')}
          />
        </MultiStepFlow>
      </SliderModalV2>
      <AddNewNumberForm
        {...getTestId('AddNewNumberForm.7408dfae-3d52-4f9b-9394-67bdfcc3c422')}
        onSuccess={() => addNewContactRef.current.close()}
        addNewMobileRef={addNewContactRef}
      />
    </>
  );
};
GroupExpense = React.forwardRef<Props>(GroupExpense);
module.exports = {
  GroupExpense,
};
