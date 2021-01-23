// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {AppHeader} from '../AppHeader';
import style from './style';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import {useTranslation} from 'react-i18next';
import Icon from '../Icons';
import {ActivityIndicator} from '../ActivityIndicator';
import {GradientContainer} from '../GradientContainer';

type Props = {
    pageTitle: string,
    onGoBack: ()=>void,
    topContainerRowsData: { key1: string, value1: string, key2: string, value2: string }[],
    bottomContainerRowsData: { key1: string, value1: string, key2: string, value2: string }[],
    actionsList: { label: string, icon: string, action: ()=>void }[],
};
export const Pages_TransactionalDetails = (props: Props) => {
    const {t} = useTranslation();
    return (
        <View style={{flex: 1, backgroundColor:AppStyles.body_bg_color_4}}>
            <AppHeader headerText={props.pageTitle} leftIcon={{icon: 'Back', action: props.onGoBack}}/>
            {
                !props.topContainerRowsData ?
                    <ActivityIndicator/>
                    :
                    <>
                        <View style={style.topContainer}>
                            {
                                props.topContainerRowsData.map((item, index) => (
                                    <View
                                        style={[style.rowContainer, props.topContainerRowsData.length === index + 1 ? style.lastRow : null]}>
                                        <View style={style.columnOne}>
                                            <View style={[style.itemContainer]}>
                                                <Text size={3} weight={'regular'}
                                                      style={{color: AppStyles.base_color_10, marginBottom: 3}}>
                                                    {item?.key1}
                                                </Text>
                                                <Text size={4} weight={'bold'} style={{color: AppStyles.base_color_10}}>
                                                    {item?.value1 || '---'}
                                                </Text>
                                            </View>
                                        </View>
                                        <View style={style.columnTwo}>
                                            <View style={[style.itemContainer]}>
                                                <Text size={3} weight={'regular'}
                                                      style={{color: AppStyles.base_color_10, marginBottom: 3}}>
                                                    {item?.key2}
                                                </Text>
                                                <Text size={4} weight={'bold'} style={{color: AppStyles.base_color_10}}>
                                                    {item?.value2 || '---'}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                ))
                            }
                        </View>
                        <View style={style.actionsContainer}>
                            {
                                props.actionsList.map((action, index) => (
                                    <TouchableOpacity key={index} onPress={action.action} style={style.actionContainer}>
                                        <Icon name={action.icon} width={20} height={20} fill={AppStyles.base_color_2}/>
                                        <Text weight={'regular'} size={5}
                                              style={{
                                                  color: AppStyles.base_color_2,
                                                  marginTop: 2,
                                              }}>{action.label}</Text>
                                    </TouchableOpacity>
                                ))
                            }
                        </View>
                        <View style={style.bottomContainer}>
                            {
                                props.bottomContainerRowsData.map((item, index) => (
                                    <View
                                        style={[style.bottomRowContainer, props.bottomContainerRowsData.length === index + 1 ? style.lastRow : null]}>
                                        <View style={style.columnOne}>
                                            <View style={[style.itemContainer]}>
                                                <Text size={3} weight={'regular'}
                                                      style={{color: AppStyles.base_color_5, marginBottom: 3}}>
                                                    {item?.key1}
                                                </Text>
                                                <Text size={4} weight={'regular'}
                                                      style={{color: AppStyles.base_color_1}}>
                                                    {item?.value1 || '---'}
                                                </Text>
                                            </View>
                                        </View>
                                        <View style={style.columnTwo}>
                                            <View style={[style.itemContainer]}>
                                                <Text size={3} weight={'regular'}
                                                      style={{color: AppStyles.base_color_5, marginBottom: 3}}>
                                                    {item?.key2}
                                                </Text>
                                                <Text size={4} weight={'regular'}
                                                      style={{color: AppStyles.base_color_1}}>
                                                    {item?.value2 || '---'}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                ))
                            }
                        </View>
                    </>
            }
        </View>
    );
};
