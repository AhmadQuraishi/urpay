// @flow
import React from 'react';
import Side from '../../assets/icons/8-menuicon-01.svg';


type Props = {
    name: string,
    width: number,
    height: number,
    fill: string,
    style: Object
}


function Icon(props: Props) {
    const {width, height, fill, style} = props;
    switch (props.name) {
        case 'side-menu':
            return (<Side width={width} height={height} fill={fill}/>)
        default:
            return null;
    }
}


export default Icon;
