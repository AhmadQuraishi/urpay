import {useCallback} from 'react';
import {useSelector} from 'react-redux';
import {getUserFirstNameAndLastNameBasedOnLang} from 'urpay/redux/redux.selectors';
import i18n from 'src/i18next/i18n';
import {Util} from 'urpay/utils';

export function useShareInviteLink() {
  const consumerName = useSelector(getUserFirstNameAndLastNameBasedOnLang);

  return useCallback(async () => {
    await i18n.loadLanguages(['en', 'ar']);
    const tEn = i18n.getFixedT('en');
    const tAr = i18n.getFixedT('ar');
    Util.Functions.Share(
      `${tEn('Musaned.InvMSG.Des', {value: consumerName})}\n\n${tAr('Musaned.InvMSG.Des', {value: consumerName})}`,
    );
  }, [consumerName]);
}
