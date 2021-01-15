export const SET_IS_TABS_SHOW = 'set-is-tabs-show';

export const SetIsTabsShowing = (status:boolean) => {
    return ({type: SET_IS_TABS_SHOW, payload: status});
}
