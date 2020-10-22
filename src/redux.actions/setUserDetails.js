// @flow

import {Util} from "../util";

export const SET_USER_DETAILS = 'set-user-details'


type _setUserDetailsType = {
    mobile: string,
    id: string,
    idType: string
}

/**
 * Set user details, can pass all the data or partial
 * @param userDetails
 * @returns {{payload: {mobile: string, id: string}, type: string}}
 * @constructor
 */
function SetUserDetails(userDetails: _setUserDetailsType): { type: string, payload: any } {
    const newUserDetails = {...userDetails};
    if (newUserDetails.id) {
        newUserDetails.idType = Util.Functions.GetIDType(userDetails.id);
    }
    return ({type: SET_USER_DETAILS, payload: newUserDetails});
}

export default SetUserDetails
