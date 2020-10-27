// @flow

export type OTPComponentType = {
    title: string,
    message: string,
    submitting: boolean,
    onSubmit: (otp: string)=>Promise<{}>,
    route: any,
    navigation: any,
    animationStart: 'bottom' | 'right',
    close: ()=>void,
}

export type PasscodeInputFieldsType = {
    count: number,
    animateOnClear: boolean,
    onSubmit: (value: string)=>Promise<*>
}

export type PasscodeType = {
    title: string,
    message: string,
    submitting: boolean,
    onSubmit: (code: string)=>void,
    route: any,
    navigation: any,
    otpRef: any,
    close: ()=>void,
}

export type PageContainerType = {
    style?: *,
    children: *,
}
