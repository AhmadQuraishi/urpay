##Local Storage
###Available local storage list

key | format | description
:----:|:-----:| :-----:
deviceToken | string | this is the BE generated token
refreshDeviceToken | string | this will be used to refresh the device token
consumerID | string | consumer id
name | {en:string,ar:string} | registered user first name. we have to use JSON.parse()
img | base64 | registered user image
bio | boolean | is user enable the bio
isLoggedIn | boolean | used to know if we are going to show the camera at startup
isFirstTimeOpen | boolean | check if this is the first time the user open the application. will set this flag as false once we show the tour
lang | string | selected language
show-tour | boolean | check if we have to show the tour
urpay-contacts | Array<string> | list of all mobiles have urPay wallet


