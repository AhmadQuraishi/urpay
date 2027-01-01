// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Fragment} from 'react';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Dimensions, Platform, StatusBar, StyleSheet, View} from 'react-native';
import {Util} from 'urpay/utils';
import {AppHeader} from '../AppHeaderV2';
import Button from '../ButtonV2';
import ContactsListWithCheckBox from '../contactsListWithCheckbox';
import {SearchInputV2} from '../SearchInputV2';
import {SliderModalV2} from '../SliderModalV2/sliderModalV2';
import type {AppHeaderProps} from '../AppHeaderV2';
import type {ContactType} from 'urpay/redux/types';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import _ from 'lodash';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  onAddContactsSuccess?: (
    values: Record<string, ContactType>
  ) => void | Promise<void>,
  rightIcon?: AppHeaderProps['rightIcon'],
  leftIcon?: AppHeaderProps['leftIcon'],
  singleSelect?: boolean,
  renderAsScreen?: boolean,
  roundedCheck?: boolean,
  buttonLabel?: string,
  listHeader?: React.Element<any>,
  maxLimit?: number,
  data?: ContactType[],
  selectedContacts?: Record<string, ContactType>,
  onRemoveItem?: (value: ContactType) => Promise<void> | void,
  onAddItem?: (value: ContactType) => Promise<void> | void,
  removeContacts?: string[],
  isNoLineSeperater?: boolean,
  disableOwnNumber?: boolean,
  splitMode?: boolean,
  showOnlyUrpayContacts?: boolean,
  checkBoxColor?: string,
};

let deviceHeight = Dimensions.get('screen').height;
let windowHeight = Dimensions.get('window').height;
let bottomNavBarHeight = Platform.select({
  ios: deviceHeight - windowHeight - (StatusBar.currentHeight || 0) || 34,
  android: 50,
});

type SliderRefProps = {
  open: () => void,
  close: () => void,
} | null;

const {height} = Dimensions.get('screen');

export const SearchableContactList: React.AbstractComponent<Props, Object> =
  React.forwardRef(({splitMode = false, ...props}, ref) => {
    const styles = useStyle(style);
    const {AppStylesV2} = useTheme();
    const {t} = useTranslation();
    const dispatch = useDispatch();

    const [contacts, setContacts] = React.useState<Record<string, ContactType>>(
      {}
    );

    const sliderRef = React.useRef<SliderRefProps>(null);

    const [search, setSearch] = React.useState('');

    const open = () => sliderRef.current?.open();
    const close = () => sliderRef.current?.close();

    React.useImperativeHandle(ref, () => ({
      clear: () => setSearch(''),
      open,
      close,
    }));
    React.useEffect(() => {
      if (props.selectedContacts) {
        setContacts((items) => ({...items, ...props.selectedContacts}));
      }
    }, [props.selectedContacts]);

    const addItemToList = (item: ContactType) => {
      if (props.singleSelect) {
        setContacts({
          [item.mobile]: item,
        });
        return;
      }

      const len = Object.keys({...contacts, [item.mobile]: item}).length;
      if (props.maxLimit && typeof len === 'number' && len > props.maxLimit) {
        dispatch(SetToast(t('NRequest.SelectedCon.ErrorMsg'), 'danger'));
        return;
      }
      if (props.onAddItem) {
        props.onAddItem(item);
      } else {
        setContacts((items) => ({...items, [item.mobile]: item}));
      }
    };

    const isSelected = (item: ContactType) => !!contacts[item?.mobile];

    const updateList = (item: ContactType) =>
      isSelected(item) ? removeItem(item) : addItemToList(item);

    const numberOfContacts = React.useMemo(
      () => Object.keys(contacts).length,
      [contacts]
    );

    const removeItem = (item: ContactType) => {
      props.onRemoveItem?.(item);
      setContacts((items) => _.omit(items, [item.mobile]));
    };

    const onAddContacts = () => {
      props.onAddContactsSuccess?.(contacts);
    };

    const {bottom} = useSafeAreaInsets();

    if (props.renderAsScreen) {
      return (
        <Fragment>
          <View
            {...getTestId('View.3c7bf4ca-8d98-4f31-810a-6a4f048a3386')}
            style={styles.contactsContainer}>
            <View
              {...getTestId('View.d5a9de1a-73f7-421d-becf-d907078a851c')}
              style={styles.searchContainer}>
              <SearchInputV2
                {...getTestId(
                  'SearchInputV2.274e54d7-12f4-4903-bdc2-ed370995a43c'
                )}
                placeholder={t('Contacts.Placeholder')}
                onChange={setSearch}
                //inputFieldStyle={{justifyContent: 'center', marginTop: 0}}
              />
            </View>
            {props.listHeader ? props.listHeader : null}

            <ContactsListWithCheckBox
              {...getTestId(
                'ContactsListWithCheckBox.0b590cfd-108a-4d63-9f8b-6b930ea4787d'
              )}
              disableOwnNumber={props.disableOwnNumber}
              data={props.data}
              isNoLineSeperater={props.isNoLineSeperater}
              removeContacts={props.removeContacts}
              updateItem={updateList}
              isSelected={isSelected}
              search={search}
              singleSelect={props.singleSelect}
              selectedNumbers={Object.keys(contacts)}
              onlyUrpayContacts={props?.showOnlyUrpayContacts || false}
              roundedCheck={
                props.roundedCheck !== undefined ? props.roundedCheck : true
              }
              checkBoxColor={props?.checkBoxColor}
              splitMode={splitMode}
            />

            <View
              {...getTestId('View.b7d53882-2e43-45b0-b05c-fd977e3685bc')}
              style={[
                styles.buttonContainer,
                {bottom: bottom || bottomNavBarHeight},
              ]}>
              <Button
                type="primary"
                label={
                  props.buttonLabel
                    ? props.buttonLabel
                    : props.singleSelect
                      ? t('Select.Button')
                      : t('Eidiya.Contacts.Button', {
                          params1: numberOfContacts,
                        })
                }
                action={onAddContacts}
                disabled={
                  props.singleSelect
                    ? numberOfContacts <= 0
                    : numberOfContacts <= 0 ||
                      numberOfContacts > (props.maxLimit ?? 25)
                }
              />
            </View>
          </View>
        </Fragment>
      );
    }

    return (
      <SliderModalV2
        {...getTestId('SliderModalV2.a78973f1-921d-43db-b08b-c8a5602fc46d')}
        ref={sliderRef}
        Icon={'Alert'}
        withTopPadding={true}
        withHeader={false}
        panGestureEnabled={false}
        maxHeight={Util.Functions.GetDeviceDimensions().height}
        snapPoint={Util.Functions.GetDeviceDimensions().height}
        bgColor={AppStylesV2.background_default}>
        <AppHeader
          headerText={t('Contacts.Header')}
          bgColor={AppStylesV2.background_default}
          rightIcon={props?.rightIcon ? props?.rightIcon : undefined}
          style={styles.containerStatusBar}
          leftIcon={props?.leftIcon || undefined}
        />
        <View
          {...getTestId('View.f05cc4a9-0138-46c4-abbd-dcd15cd40557')}
          style={styles.contactsContainerModal}>
          <View
            {...getTestId('View.5fa7fd52-4563-4572-9935-db217f705e67')}
            style={styles.searchContainer}>
            <SearchInputV2
              {...getTestId(
                'SearchInputV2.b50918f7-3f10-4205-8001-a57cc8b9f5a7'
              )}
              placeholder={t('Contacts.Placeholder')}
              onChange={setSearch}
              //inputFieldStyle={{justifyContent: 'center', marginTop: 0}}
            />
          </View>
          {props.listHeader ? props.listHeader : null}

          <ContactsListWithCheckBox
            {...getTestId(
              'ContactsListWithCheckBox.191d51c7-7220-43c6-a4b6-daa99693145c'
            )}
            disableOwnNumber={props.disableOwnNumber}
            data={props.data}
            updateItem={updateList}
            isSelected={isSelected}
            search={search}
            singleSelect={props.singleSelect}
            selectedNumbers={Object.keys(contacts)}
            onlyUrpayContacts={props?.showOnlyUrpayContacts || false}
            roundedCheck={
              props.roundedCheck !== undefined ? props.roundedCheck : true
            }
            splitMode={splitMode}
            checkBoxColor={props?.checkBoxColor}
          />
          <View
            {...getTestId('View.2b482eeb-d5bb-431e-b38e-dbd2d76c6779')}
            style={[
              styles.buttonContainer,
              {bottom: bottom || bottomNavBarHeight},
            ]}>
            <Button
              type="primary"
              label={
                props.buttonLabel
                  ? props.buttonLabel
                  : props.singleSelect
                    ? t('Select.Button')
                    : t('Eidiya.Contacts.Button', {params1: numberOfContacts})
              }
              action={onAddContacts}
              disabled={
                props.singleSelect
                  ? numberOfContacts <= 0
                  : numberOfContacts < 2 ||
                    numberOfContacts > (props.maxLimit ?? 25)
              }
            />
          </View>
        </View>
      </SliderModalV2>
    );
  });

const style = (AppStylesV2) =>
  StyleSheet.create({
    searchContainer: {
      marginTop: 32,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    // common
    containerStatusBar: {
      paddingTop: AppStylesV2.status_bar_height,
    },

    // contacts page
    contactsContainer: {
      backgroundColor: AppStylesV2.background_default,
      height: windowHeight * (Util.Functions.IsIOS() ? 0.89 : 0.92),
    },
    // contacts page for modal
    contactsContainerModal: {
      backgroundColor: AppStylesV2.background_default,
      height: windowHeight * 0.88,
    },
    inputContainer: {
      marginVertical: 10,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    buttonContainer: {
      position: 'absolute',
      alignSelf: 'center',
      width: '100%',
      paddingHorizontal: AppStylesV2.page_padding,
    },

    // Enter Wheel Details
    enterDetailsContainer: {
      height: '100%',
      backgroundColor: AppStylesV2.background_default,
      padding: 5,
    },
    descriptionContainer: {
      padding: AppStylesV2.page_padding,
    },
    formContainer: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
      paddingTop: 10,
    },
    messageInputArea: {
      height: 120,
    },
    messageInput: {
      height: 100,
    },
    nextButtonContainer: {
      flex: 1,
      width: '100%',
      justifyContent: 'flex-end',
      marginBottom: -50,
    },
    nextButtonStyle: {
      backgroundColor: AppStylesV2.secondary_yellow,
      borderRadius: 16,
    },
  });
