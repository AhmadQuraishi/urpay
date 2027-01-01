import AppContext from 'urpay/utils/AppContext';
import {getCollectionData} from '../util';
import {Util} from 'urpay/utils/index';

const fetchAppThemeCollection = async () => {
  try {
    const didFetchThemes = !!AppContext.get(
      Util.Constants.THEME.APP_THEMES,
      true
    );
    if (didFetchThemes === false) {
      const response = await getCollectionData(
        Util.Constants.THEME.APP_THEME_COLLECTION_KEY,
        false
      );
      AppContext.put(Util.Constants.THEME.APP_THEMES, response, true);
    }

    return true;
  } catch (e) {
    return false;
  }
};

export {fetchAppThemeCollection};
