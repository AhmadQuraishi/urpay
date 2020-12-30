// @flow
export const SET_COMING_SOON = 'set-coming-soon';

/**
 * Set show coming soon, this will show a modal for coming soon features.
 * @param userDetails
 *
 * @constructor
 */
function SetComingSoon(show: boolean): { type: string, payload: any } {
    return ({type: SET_COMING_SOON, payload: show});
}

export default SetComingSoon;
