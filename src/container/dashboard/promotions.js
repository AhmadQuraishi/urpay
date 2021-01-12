// @flow
import React from 'react';
import {View} from 'react-native';
import {Promotions} from '../../components/Promotions';
import axios from "axios"


type Props = {

};
export const Dashboard_Promotions = (props: Props) => {
  const [promo,setPromo]=React.useState([])

  React.useEffect(()=>{
    console.log("here start")
    try {
      console.log("entering")
      getPromo()
    }
    catch(e){
      console.log(e)
    }
  },[])
  const getPromo=async()=>{
    const promo =await axios.get("http://176.98.33.78/content/banners")
    const newProm= promo.data
    const therom =newProm.map(element=>({text_2:element.bannerText.body[0].en,text_1:element.bannerText.title[0].en,img:"http://176.98.33.78/content"+element.cover[0].url}))
    setPromo(therom)



  }
    return (
        <View>
            <Promotions promotions={promo}/>
        </View>
    );
};
