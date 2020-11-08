// @flow

//=================== COMPONENTS ======================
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


//===================================================

//===================  API ==========================
export type APIHeaderType = {
    deviceToken: string,
    lang: "EN" | "AR",
    devPlatform: "Android" | "IOS",
    appVersion: number,
    lat: number,
    long: number,
    jwt: string,
}

export type APIResponseType = {
    withError: boolean,
    errorCode?: string,
    body: *
}

export type APIResponseStructureType = {
    body: Object,
    header: Object
}

export type GetWalletDetailsResType = {
    mobile: string,
    authToken: string,
    walletNumber: string,
    walletType: string,
    iban: number,
    firstName: string,
    fatherName: string,
    grandFatherName: string,
    nickname: string,
    familyName: string,
    fullName: string,
    profImage: string,
    poiInfo: { POI: { POINum: string, POIType: string }, POIExpDt: string, POIExpDtHjr: string },
    poiNumber: string,
    balance: string,
    biometricEnabled: string,
    walletTier: string | number
}

export type ManageWalletReqType = {
    otp: string,
    isBioEnabled?: boolean,
    walletType?: "C" | "B",
    mobile?: string,
    password?: string,
    userId?: string,
    preferLang?: string,
    walletNum?: string,
    type: 'init' | 'confirm' | 'update'
}

export type ManageTierReqType = {
    cicNumber: string,
    walletNum: string,
    poiNum: string,
    expiryDate: string,
    userNameDtlsEn: {
        familyName: string,
        fatherName: string,
        firstName: string,
        grandFatherName: string,
        fullName: string,
    },
    userNameDtlsAr: {
        familyName: string,
        fatherName: string,
        firstName: string,
        grandFatherName: string,
        fullName: string,
    }
}


//===================================================
