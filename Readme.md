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
last-action-time | string | time for the last time user click on the app
poiNumber | string | POI number
poiNumber | string | POI number
mobile | string | mobile Number
notificationData | Object | actionable notification



#Change for applePay lib react-native-payments

#Change on applePay
``` 
- (void)handleUserAccept:(PKPayment *_Nonnull)payment
  paymentToken:(NSString *_Nullable)token
  {
  NSString *transactionId = payment.token.transactionIdentifier;
  NSString *paymentData = [[NSString alloc] initWithData:payment.token.paymentData encoding:NSUTF8StringEncoding];

  NSString *cardDisplayName; +++
  NSString *cardType; +++
  NSString *cardNetwork; +++
  if (@available(iOS 9.0, *)) {+++
  cardDisplayName =  payment.token.paymentMethod.displayName;+++
  cardType =  [NSString stringWithFormat:@"%lu", (unsigned long)payment.token.paymentMethod.type];+++
  cardNetwork =  payment.token.paymentMethod.network;+++
  }+++


    NSMutableDictionary *paymentResponse = [[NSMutableDictionary alloc]initWithCapacity:5];
    [paymentResponse setObject:transactionId forKey:@"transactionIdentifier"];
    [paymentResponse setObject:paymentData forKey:@"paymentData"];
    [paymentResponse setObject:cardDisplayName forKey:@"cardDisplayName"];+++
    [paymentResponse setObject:cardType forKey:@"cardType"];+++
    [paymentResponse setObject:cardNetwork forKey:@"cardNetwork"];+++

    if (token) {
        [paymentResponse setObject:token forKey:@"paymentToken"];
    }
    

    if (payment.billingContact) {
        paymentResponse[@"billingContact"] = [self contactToString:payment.billingContact];
    }
   
    if (payment.shippingContact) {
        paymentResponse[@"shippingContact"] = [self contactToString:payment.shippingContact];
    }
    
    if (payment.billingContact) {
        paymentResponse[@"billingContact"] = [self contactToString:payment.billingContact];
    }
   
    if (payment.shippingContact) {
        paymentResponse[@"shippingContact"] = [self contactToString:payment.shippingContact];
    }
    
    [self.bridge.eventDispatcher sendDeviceEventWithName:@"NativePayments:onuseraccept"
                                                    body:paymentResponse
     ];
}

- (void)handleGatewayError:(NSError *_Nonnull)error
  {
  [self.bridge.eventDispatcher sendDeviceEventWithName:@"NativePayments:ongatewayerror"
  body: @{
  @"error": [error localizedDescription]
  }
  ];
  }

@end
```

```
_getPlatformDetailsIOS(details: PaymentDetailsIOSRaw): PaymentDetailsIOS {
        const {
            paymentData: serializedPaymentData,
            billingContact: serializedBillingContact,
            shippingContact: serializedShippingContact,
            paymentToken,
            transactionIdentifier,
        } = details;

        const isSimulator = transactionIdentifier === 'Simulated Identifier';

        let billingContact = null;
        let shippingContact = null;

        if (serializedBillingContact && serializedBillingContact !== '') {
            try {
                billingContact = JSON.parse(serializedBillingContact);
            } catch (e) {
            }
        }

        if (serializedShippingContact && serializedShippingContact !== '') {
            try {
                shippingContact = JSON.parse(serializedShippingContact);
            } catch (e) {
            }
        }
        
        return {
            paymentData: isSimulator ? null : JSON.parse(serializedPaymentData),
            +++
            paymentMethod: {type: details.cardType, name: details.cardDisplayName, network: details.cardNetwork},
            billingContact,
            shippingContact,
            paymentToken,
            transactionIdentifier,
        };
    }
```
```
PKPaymentMethodTypeUnknown  = 0,
PKPaymentMethodTypeDebit    = 1,
PKPaymentMethodTypeCredit   = 2,
PKPaymentMethodTypePrepaid  = 3,
PKPaymentMethodTypeStore    = 4
```

# SPEED UP XCODE Build:
- build settings
- Build Options -> Enable Bitcode -> No
