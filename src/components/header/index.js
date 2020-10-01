import React from 'react'
import {StatusBar, View, TouchableWithoutFeedback} from 'react-native'
import style from './style.scss'
import Icon from '../Icons'
import Heading from '../Typogrphy/Headeing'

type PageHeaderProps = {
    headerText: String,
    TextStyle: Object,
    iconList: Array<{ name: string, color: string, size: Number, action: ()=>void }>,
    isTransparent: Boolean,
    height?: Number,
    backgroundColor?: String,
};


const PageHeader = (props: PageHeaderProps) => {
    const {headerText, textStyle, iconList, isTransparent, backgroundColor, barStyle} = props
    return (

        <View style={[isTransparent ? style.transparent : {backgroundColor: backgroundColor}, style.structure]}>
            <StatusBar backgroundColor={backgroundColor} barStyle={barStyle}/>
            {headerText ? <Heading style={[style.HeaderText, textStyle]} text={headerText}/> : null}
            <View style={style.iconWrapper}>
                {iconList.map((icon) => {
                    return (<TouchableWithoutFeedback onPress={icon.action}><View style={style.icon}>
                        <Icon name={icon.name} width={icon.size} height={icon.size}
                              fill={icon.color}/></View></TouchableWithoutFeedback>)
                })}
            </View>
        </View>
    )

}
PageHeader.defaultProps = {
    headerText: '',
    iconList: [{name: '', color: '#000', size: 20}],
    isTransparent: true,
    textStyle: {color: 'black', fontSize: 30},
}


export default PageHeader
