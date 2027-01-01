// @flow

import getTestId from 'urpay/utils/getTestId';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {View} from 'react-native';
import {ExpensesContactsPage} from './newAddExpenseAddContacts';
import React from 'react';
import Button from '../../components/ButtonV2';
import {useTranslation} from 'react-i18next';
import {useFormikContext} from 'formik';
import {useTheme} from 'src/Theme/useTheme';
type Props = {
  closeAddParticipants: () => void,
  groupMemebers: any,
  allMembers: any,
};
export const AddExpenseContactSlider = React.forwardRef((props: Props, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const {values, setValues} = useFormikContext();
  const participants = React.useRef({});
  const footerRef = React.useRef();
  const getInitialNewContacts = () => {
    return Object.values(values.participants).filter(
      (element) => element.newContact === true
    );
  };

  const setGroupMembers = () => {
    // to not override the amount!!
    let participantsForm = {...values.participants};
    let newParticipants = {};
    Object.values(participants.current).forEach((element) => {
      if (participantsForm[element.mobile] !== undefined) {
        newParticipants[element.mobile] = participantsForm[element.mobile];
      } else {
        newParticipants[element.mobile] = element;
      }
    });

    props.closeAddParticipants(newParticipants);
    ref.current.close();
  };

  const isItemInGroup = (item: any) => {
    return values.participants[item.mobile] !== undefined;
  };

  const onClose = () => {
    participants.current = {};
  };

  const updateGroupMember = (item: any) => {
    if (participants.current[item.mobile] === undefined) {
      let newParticipants = {...participants.current};
      newParticipants[item.mobile] = item;
      participants.current = newParticipants;
    } else {
      let newParticipants = {...participants.current};
      delete newParticipants[item.mobile];
      participants.current = newParticipants;
    }
    let firstArray = Object.keys(participants.current).sort();
    let secondArray = Object.keys(values.participants).sort();
    if (JSON.stringify(firstArray) === JSON.stringify(secondArray)) {
      footerRef.current.enable(false);
    } else {
      footerRef.current.enable();
    }
  };

  const onOpened = () => {
    participants.current = {...values.participants};
  };
  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.27b4b5cd-cece-4b47-8dea-9e180dec0cd2')}
      ref={ref}
      onOpened={onOpened}
      alwaysRendered={false}
      onClose={onClose}
      avoidKeyboard={true}
      biggerHeader={true}
      footerComponent={() => (
        <Footer
          {...getTestId('Footer.90dc86c0-2b8e-43c6-97c3-d8cd6ef2aaea')}
          ref={footerRef}
          action={setGroupMembers}
        />
      )}
      style={{
        backgroundColor: AppStylesV2.background_light,
      }}>
      <ExpensesContactsPage
        {...getTestId(
          'ExpensesContactsPage.432d3991-f4cd-4573-91be-477a56ec0e28'
        )}
        setGroupMembers={setGroupMembers}
        updateGroupMember={updateGroupMember}
        isItemInGroup={isItemInGroup}
        initialNewContacts={getInitialNewContacts()}
        groupMembers={
          Object.keys(values.participants).length === 0
            ? []
            : Object.values(values.participants)
        }
        allMembers={props.allMembers}
      />
    </SliderModalV2>
  );
});

type FooterProps = {
  action: () => void,
};

const Footer = React.forwardRef((props: FooterProps, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const [disabled, setDisabled] = React.useState({
    disabled: true,
    loading: false,
  });

  const enable = (status: boolean = true) => {
    setDisabled((pre) => ({...pre, disabled: !status}));
  };

  const setLoading = (status: boolean = true) => {
    return setDisabled({disabled: status, loading: status});
  };

  React.useImperativeHandle(ref, () => ({
    enable: enable,
    setLoading: setLoading,
  }));

  return (
    <View
      {...getTestId('View.b666c25e-0654-4254-bf42-9d67eba89251')}
      style={{
        paddingBottom: 20,
        paddingHorizontal: AppStylesV2.page_padding,
      }}>
      <Button
        type={'primary'}
        label={t('splitBill.next')}
        disabled={disabled.disabled}
        loading={disabled.loading}
        style={{marginBottom: 20}}
        action={() => {
          props.action();
        }}
      />
    </View>
  );
});
