// @flow
import * as React from 'react';
import {View, Platform, PermissionsAndroid} from 'react-native';
import {useDispatch, useSelector} from "react-redux";
import _ from 'lodash';
import Contacts from 'react-native-contacts';
import type {ReducerTypes} from "./redux/redux.reducers";
import {SetContactsListAction} from "./redux/redux.actions/setContactsList";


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
    React.useEffect(() => {
        checkContactsPermission();
    }, []);

    /**
     * Get Contacts list and set them in the state
     */
    const checkContactsPermission = async () => {
        if (Platform.OS === 'ios') {
            const permissionResult = await Contacts.checkPermission();
            if (permissionResult === 'undefined') {
                //request permission and reload the function
                await Contacts.requestPermission();
                checkContactsPermission();
            } else if (permissionResult === 'authorized') {
                await getContactsList();
            }
        } else {
            const permissionResult: boolean = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.WRITE_CONTACTS);
            if (permissionResult === false) {
                //todo show the specific message and title
                const requestPermissionResult = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.WRITE_CONTACTS);
                if (requestPermissionResult === PermissionsAndroid.RESULTS.GRANTED) {
                    await getContactsList();
                }
            }
        }
    }

    const getContactsList = async () => {
        const finalContacts = [];
        const contactsList = await Contacts.getAll();

        for (let x = 0; x < contactsList.length; x++) {
            const contact = contactsList[x];
            if (contact.givenName === "") {
                continue;
            }
            for (let y = 0; y < contact.phoneNumbers.length; y++) {
                let phone = contact.phoneNumbers[y]
                phone.number = phone.number.replace(/\s/g,'');
                const index = y;
                const allowedMobilesReg = new RegExp("^\\+9665[0-9]*|^9665[0-9]*|^009665[0-9]*|^05[0-9]*")
                if (allowedMobilesReg.test(phone.number) === false) {
                    continue;
                }
                const middleName = contact.middleName ? contact.middleName[0] : "";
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
                    fullName: fullName.join(" "),
                    mobile: phone.number,
                    mobileLabel: phone.label,
                    email: contact.emailAddresses,
                    img: contact.thumbnailPath,
                    letterThum: letterThum,
                })
            }
        }
        //sort by full Name
        const result = _.sortBy(finalContacts, ["fullName"]);
        dispatch(SetContactsListAction(result));
    }
    return (
        props.children
    );
};