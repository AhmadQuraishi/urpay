// @flow
import * as React from 'react';
import {IDVerification} from "../../components/IdVerificationOptions";

type Props = {
    close: ()=>void,
    pageHeaderText: string,
};
type State = {
    activeCardIndex: number,
};

class Login_IDVerification extends React.Component<Props, State> {
    render(){
        return(
            <IDVerification close={()=>{}} pageHeaderText={'Testing'}/>
        )
    }
};

export default Login_IDVerification
