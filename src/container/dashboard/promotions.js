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
    console.log("entering2")
    const promo =await axios.get("https://pwd-strapi.herokuapp.com/banners")
    const newProm= promo.data
    console.log(newProm)
    const therom =newProm.map(element=>({text_1:element.bannerText.body[0].en,text_2:element.bannerText.title[0].en,img:"https://pwd-strapi.herokuapp.com"+element.cover[0].url}))
    console.log("hgfvdjvldjjdj",therom)
    setPromo(therom)



  }
    return (
        <View>
            <Promotions promotions={promo}/>
        </View>
    );
};
