class _APIErrorCodes {

    static CODES = {
        "C0001": {message: ''},
        "E430043": {message: ''},
        "E430018": {message: ''},
        "E430032": {message: ''},
        "E0030": {message: ''},
        "E0003": {message: ''},
    }

    getErrorMessage = (error: string) => {
        if(typeof _APIErrorCodes.CODES[error] !== "undefined"){
            return _APIErrorCodes.CODES[error].message;
        }else{
            return('Something Wrong');
        }
    }
}

export default _APIErrorCodes;



