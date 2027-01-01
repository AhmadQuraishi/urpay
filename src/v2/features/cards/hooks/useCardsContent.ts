import { useMemo } from 'react';
import { useCardsContext } from 'src/v2/features/cards/context';
import { CARD_CODE } from 'src/v2/features/cards/util/constants';

const bracelet = {
  INFO: {
    header: { key: 'BraceletInfo.Header' },
    pan: { key: 'Cards.BraceProd.Label1' },
    name: { key: 'Cards.BraceProd.Label2' },
    passcodeDes: 'Cards.EnterPINI.Des1',
    success1: { key: 'Cards.BracIfo.SuccessMsg1' },
    success2: { key: 'Cards.BracIfo.SuccessMsg2' },
    success3: { key: 'Cards.BracIfo.SuccessMsg3' },
    success4: { key: 'Cards.BracIfo.SuccessMsg4' },
  },
  CITY: {
    header: { key: 'neopCards.BraceDelivery.Title' },
    description: { key: 'neopCards.BraceDelivery.Description' },
  },
  LOCK: {
    lockTitle: { key: 'LockBracelet.Toggle' },
    lockDes: { key: 'neopC&P.BraceLock.Description' },
    lockBtn: { key: 'LockBracelet.Toggle' },
    lockMessage: { key: 'Cards.LockBrac.SuccessMsg1' },

    unlockTitle: { key: 'Cards.UnlockBrace.Title1' },
    unlockDes: { key: 'Cards.UnlockBrace.Description1' },
    unlockBtn: { key: 'UnlockBracelet.Button' },
    unlockMessage: { key: 'Cards.LockBrac.SuccessMsg2' },
  },
  SETTINGS: {
    header: { key: 'neopC&P.BraceSettings.Header' },
    changePin: { key: 'neopC&P.BraceSettings.Label3' },
    replacePhysical: { key: 'neopC&P.BraceSettings.Label4' },
    replace: { key: 'neopC&P.BraceSettings.Label4' },
    cancel: { key: 'neopC&P.BraceSettings.Label5' },
    section1: { key: 'neopC&P.BraceSettings.Section1' },
    section2: { key: 'neopC&P.BraceSettings.Section2' },
    replaceIcon: 'bracelet',
    cancelIcon: 'braceletCancel',
  },
  REASONS: {
    reasonLost: { key: 'neopC&P.BraceTerminate.Label1' },
    reasonStolen: { key: 'neopC&P.BraceTerminate.Label2' },
    reasonDamaged: { key: 'neopC&P.BraceTerminate.Label3' },
    replace: { key: 'neopC&P.BraceReplace.Header' },
    cancel: { key: 'neopC&P.BraceTerminate.Header' },
  },
  REPLACEMENT: {
    header: { key: 'neopCards.Replacement.Title1' },
    subtitle: { key: 'neopCards.Replacement.Des1' },
    success: { key: 'neopC&P.Delivery.Des' },
  },
  CONFIRMATION: {
    price: { key: 'neopC&P.BraceAmount.Label3' },
    section1: { key: 'neopC&P.BraceAmount.Section1' },
    holderName: { key: 'neopC&P.BraceAmount.Label2' },
  },
  CANCEL: {
    header: { key: 'neopC&P.BraceTerminate.Header' },
    success: { key: 'Cards.CanceleBrac.SuccessMsg' },
  },
  PIN: {
    setNewDes: { key: 'neopC&P.BraceNePIN.Des' },
    confirmDes: { key: 'neopC&P.BraceConfPIN.Des' },
  },
  BENEFITS: {
    title: { key: 'neopC&P.BracetBenefit.Section' },
  },
};

const card = {
  INFO: {
    header: { key: 'CardInfo.Header' },
    pan: { key: 'CardInfo.Label1' },
    name: { key: 'CardInfo.Label2' },
    passcodeDes: 'Card.Passcode.Description',
    success1: { key: 'neopCards.popSuc.SuccessMsg1' },
    success2: { key: 'neopCards.popSuc.SuccessMsg2' },
    success3: { key: 'neopCards.popSuc.SuccessMsg4' },
    success4: { key: 'neopCards.popSuc.SuccessMsg3' },
  },
  CITY: {
    header: { key: 'neopCrads.CardDelivery.Title' },
    description: { key: 'neopCrads.CardDelivery.Des' },
  },
  LOCK: {
    lockTitle: { key: 'neopCards.CardLock.Title1' },
    lockDes: {
      key: 'neopCards.CardLock.Title2',
      interpolationMap: { value: 2 },
    },
    lockBtn: { key: 'LockCard.Button' },
    lockMessage: { key: 'cards.messages.43' },

    unlockTitle: { key: 'Cards.LockedTrans.Title2' },
    unlockDes: { key: 'neopCards.CardUnLock.Des1' },
    unlockBtn: { key: 'UnlockCard.Button' },
    unlockMessage: { key: 'cards.messages.61' },
  },
  SETTINGS: {
    header: { key: 'accounts.cardSettingsTitle' },
    changePin: { key: 'neopCards.CardsSetting.Label2' },
    replacePhysical: { key: 'neopCards.CardsSetting.Label3' },
    replace: { key: 'neopCards.CardsSetting.Label5' },
    cancel: { key: 'neopCards.CardsSetting.Label6' },
    section1: { key: 'neopCards.CardsSetting.Section1' },
    section2: { key: 'neopCards.CardsSetting.Section2' },
    replaceIcon: 'replaceCard',
    cancelIcon: 'cardX',
  },
  REASONS: {
    reasonLost: { key: 'neopCards.Replacement.Label1' },
    reasonStolen: { key: 'neopCards.Replacement.Label2' },
    reasonDamaged: { key: 'neopCards.Replacement.Label3' },
    replace: { key: 'neopCards.CardsSetting.Label5' },
    cancel: { key: 'neopCards.CardsSetting.Label6' },
  },
  REPLACEMENT: {
    header: { key: 'neopCards.Replacement.Title1' },
    subtitle: { key: 'neopCards.Replacement.Des1' },
    success: { key: 'neoC&P.CRQ.SuccessMsg.Des' },
  },
  CONFIRMATION: {
    price: { key: 'neopCards.MadaConf.Label3' },
    section1: { key: 'neopCards.MadaConf.Section1' },
    holderName: { key: 'neopCards.MadaConf.Label2' },
  },
  CANCEL: {
    header: { key: 'neopCards.Terminate.Title1' },
    success: { key: 'cards.messages.62' },
  },
  PIN: {
    setNewDes: { key: 'SetPINCode.Des' },
    confirmDes: { key: 'ConfirmPinCode.Des' },
  },
  BENEFITS: {
    title: { key: 'neopCards.SigView.Title2' },
  },
};

type ContentMap = typeof bracelet;
type Keys = keyof ContentMap;

export function useCardsContent<K extends Keys>(key: K): ContentMap[K] {
  const { currentCard } = useCardsContext();

  return useMemo(() => {
    const data = currentCard?.code === CARD_CODE.BRACELET ? bracelet : card;
    return data[key];
  }, [currentCard, key]);
}
