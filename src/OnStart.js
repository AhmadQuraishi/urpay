// @flow
import * as React from 'react';
import {View, Platform, AppState} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import messaging from '@react-native-firebase/messaging';
import _ from 'lodash';
import Contacts from 'react-native-contacts';
import type {ReducerTypes} from './redux/redux.reducers';
import {SetContactsListAction} from './redux/redux.actions/setContactsList';
import {Util} from './util';


type Props = {};
/**
 * this component will be called once the application start
 * @param props
 * @returns {JSX.Element}
 * @constructor
 */
export const OnStart = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const appState = React.useRef(AppState.currentState);

    React.useEffect(() => {
        let pushNotificationVar;
        checkContactsPermission();
        requestNotificationsUserPermission()
            .then((result) => {
                if (result === true) {
                    pushNotificationVar = readNotificationMessage();
                }
            });
        return pushNotificationVar;
    }, []);

    React.useEffect(() => {
        AppState.addListener('appStateDidChange', handleAppStateChange);
        return (() => {
            AppState.removeEventListener('appStateDidChange', handleAppStateChange);
        });
    }, []);

    /**
     * used to check if the application come from background to foreground and vise versa
     */
    const handleAppStateChange = (nextAppState) => {
        const nextState = nextAppState.app_state;
        if (
            appState.current.match(/inactive|background/) &&
            nextState === 'active'
        ) {
            console.log('App has come to the foreground!');
        }
        appState.current = nextState;
    };

    /**
     * Get Contacts list and set them in the state
     */
    const checkContactsPermission = async () => {
        const isAuthorized = await Util.Functions.CheckContactsPermission();
        if (isAuthorized === true) {
            await getContactsList();
        }
    };

    /**
     * Get Contacts List and save them in the reducer
     * @returns {Promise<void>}
     */
    const getContactsList = async () => {
        const finalContacts = [];
        const contactsList = await Contacts.getAll();

        for (let x = 0; x < contactsList.length; x++) {
            const contact = contactsList[x];
            if (contact.givenName === '') {
                continue;
            }
            for (let y = 0; y < contact.phoneNumbers.length; y++) {
                let phone = contact.phoneNumbers[y];
                phone.number = phone.number.replace(/\s/g, '');
                const index = y;
                const allowedMobilesReg = new RegExp('^\\+9665[0-9]*|^9665[0-9]*|^009665[0-9]*|^05[0-9]*');
                if (allowedMobilesReg.test(phone.number) === false) {
                    continue;
                }


                //handle all cases for mobile number to convert them to +9665 format
                if (new RegExp('^9665[0-9]*').test(phone.number)) {
                    phone.number = '+' + phone.number;
                } else if (new RegExp('^009665[0-9]*').test(phone.number)) {
                    phone.number = '+' + phone.number.substring(2);
                } else if (new RegExp('^05[0-9]*').test(phone.number)) {
                    phone.number = '+966' + phone.number.substring(1);
                }
                //========================================================================

                const middleName = contact.middleName ? contact.middleName[0] : '';
                const letterThum = `${contact.givenName[0]} ${contact.familyName[0]}`;
                const fullName = [contact.givenName];
                if (contact.middleName) {
                    fullName.push(contact.middleName);
                }
                if (contact.familyName) {
                    fullName.push(contact.familyName);
                }

                finalContacts.push({
                    id: `${contact.recordID}-${index + 1}`,
                    firstName: contact.givenName,
                    lastName: contact.familyName,
                    middleName: middleName,
                    fullName: fullName.join(' '),
                    mobile: phone.number,
                    mobileLabel: phone.label,
                    email: contact.emailAddresses,
                    img: contact.thumbnailPath,
                    letterThum: letterThum,
                });
            }
        }
        //sort by full Name
        const mobilesNumber = finalContacts.map(x => x.mobile);
        try{

        }catch (e){

        }
        const result = _.sortBy(finalContacts, ['fullName']);
        dispatch(SetContactsListAction(result));
    };


    /**
     * ask user for notification permission
     * @returns {Promise<void>}
     */
    const requestNotificationsUserPermission = async () => {
        return new Promise(async (resolve) => {
            const authStatus = await messaging().requestPermission();
            const enabled =
                authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
                authStatus === messaging.AuthorizationStatus.PROVISIONAL;

            if (enabled) {
                resolve(true);
            } else {
                resolve(false);
            }
        });
    };

    /**
     * read push notification and do some processing
     * @returns {() => void}
     */
    const readNotificationMessage = () => {
        const unsubscribe = messaging().onMessage(async remoteMessage => {
            Util.Functions.Alert('Notification', JSON.stringify(remoteMessage), '3', 'Done', 'Failed', (x, isSuccess) => {
                return true;
            });
        });

        return unsubscribe;
    };


    return (
        props.children
    );
};
