import {getCases} from 'src/database/firestore/managers/helpAndSupport';
import {ACTION_TYPE, HELP_CENTER_ROUTES} from '../constants';

export const getNextRoute = async (selectedCase, checkCases = true) => {
  console.log('🚀 ~ getNextRoute ~ selectedCase:', selectedCase);
  if (checkCases) {
    const docRef = selectedCase?.documentRef;
    const data = await getCases(docRef);
    console.log('🚀 ~ getNextRoute ~ data:', data);
    if (data.length > 0) {
      return {
        screen: HELP_CENTER_ROUTES.CATEGORY_SELECTION,
        params: {category: selectedCase},
      };
    }
  }

  if (selectedCase?.action?.type === ACTION_TYPE.ROUTE) {
    const {
      parentScreen,
      screen,
      params: remoteParams = {},
    } = selectedCase.action.route;
    const params = {...remoteParams, code: selectedCase?.code};
    return {
      screen: parentScreen ?? screen,
      params: parentScreen ? {...params, screen} : params,
    };
  } else if (selectedCase?.action?.type === ACTION_TYPE.MARKDOWN) {
    return {
      screen: HELP_CENTER_ROUTES.markdown,
      params: {
        content: selectedCase?.action?.markdown,
        title: selectedCase?.action?.title,
      },
    };
  }

  return {
    screen: HELP_CENTER_ROUTES.createTicket,
    params: {
      code: selectedCase?.code,
    },
  };
};
