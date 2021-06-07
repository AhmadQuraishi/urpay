//@flow
import style from './style';
import {Text, View} from 'react-native';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {Util} from '../../util';

type Props = {
  cardDetails: {earned: number, renewedOn: string},
};

export const CardDetails = (props) => {
  const {t} = useTranslation();
  const [renewOn, setRenewOn] = React.useState('');

  //   React.useEffect(() => {
  //     date(props.cardDetails.renewedOn)
  // }, []);
  //
  //
  //
  //
  //   const date=(date)=>{
  //     let a=new Date(date)
  //     console.log(a)
  //     console.log("_______________________________")
  //     setRenewOn(a)
  //   }

  const cardStatus = (cards) => {
    let l;
    let status = Util.Constants.CARDS_STATUS.forEach((elm) => {
      if (elm.value === cards) {
        l = elm.label;
      }
    });
    return l;
  };

  return (
    <View style={style.rowContainer}>
      <View style={style.columnOne}>
        <Text style={style.title}>{t('cards.cardStatus')}</Text>
        <Text style={style.title2}>
          {cardStatus(props.cardDetails.cardStatus)}
        </Text>
      </View>
      <View style={style.columnLine}></View>
      <View style={style.columnTwo}>
        <Text style={style.title}>{t('general.renewsOn')}</Text>

        <Text style={style.title2}>
          {new Date(props.cardDetails.renewedOn).toString().slice(4, 16)}
        </Text>
      </View>
    </View>
  );
};
