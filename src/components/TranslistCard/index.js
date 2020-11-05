import React from 'react'
import {View, StyleSheet} from 'react-native'
import Card from '../Card/index'
import Icon from '../Icons'
import Title from '../Typogrphy/Title'
import RText from '../Typogrphy/RText'
import LText from '../Typogrphy/LText'
import {AppStyles} from '../../App.style'
import Text from "../Text";

type props = {
    firstRow: { left: string, right: String },
    secRow: String,
}

const BasicCard2 = (props) => {
    const {firstRow, secRow} = props
    ///const currency = secRow.rightValue.slice(secRow.rightValue.length - 3);
    //const amount = secRow.rightValue.slice(0, -3);

    return (
        <Card style={styles.basicCard}>
            <View style={styles.border}>
                <View style={styles.sameLine}>
                    <Text type={'subtitle'}>{firstRow.leftValue}</Text>
                    <Text type={'subtext'}>{firstRow.rightValue}</Text>
                </View>
            </View>
            <View style={styles.sameLine}>
                <View>
                    <Text type={'subtext'} style={{color:AppStyles.content_heading_color_3}}>{secRow.leftLabel}</Text>
                    <Text type={'subtext'}>{secRow.leftValue}</Text>
                </View>
                <Text type={'h3-r'}>{secRow.rightValue}</Text>
            </View>

        </Card>)
}

const styles = StyleSheet.create({
    basicCard: {
        width: '100%',
        alignSelf: 'center',
        paddingLeft: 20,
        paddingTop: 12,
        paddingBottom: 12,
        paddingRight: 18,
        marginBottom: 5,
    }
    ,
    blacktxt: {
        color: '#000',
    },
    graytxt: {
        color: AppStyles.font_light,
    },
    sameLine: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 3,
        alignItems: 'center',
    },
    border: {
        borderBottomWidth: 0.5,
        borderBottomColor: 'gray',
    },
    sameLineNoSpace: {
        flexDirection: 'row',
        flex: 1,
    },
    sameLineWithSpace: {
        flexDirection: 'row',
        flex: 1,
        justifyContent: 'space-around'
    }
})

export default BasicCard2
