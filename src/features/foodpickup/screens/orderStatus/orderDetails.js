// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { View } from 'react-native';
import { Util } from 'urpay/utils';
import { AppStylesV2 } from 'src/AppV2.style';
import { useTranslation } from 'react-i18next';
import TextV2 from 'src/components/TextV2';
import { Avatar } from 'src/components/Avatar';
import { AmountCurrency } from 'src/components/AmountCurrency';

type Props = {};
export const OrderDetails = (props: Props): React.Node => {
  const { t, i18n } = useTranslation();

  return (
    <>
      <View
        {...getTestId('View.7347c689-ac75-4a17-b95e-6765e2eb7fbd')}
        style={[
          {
            paddingHorizontal: 20,
            paddingVertical: 24,
          },
        ]}
      >
        <TextV2
          {...getTestId('TextV2.13631b59-aa00-4d50-98ae-78fb2e909f82')}
          size={'24'}
          weight={'regular'}
          align={'left'}
          color={AppStylesV2.content_heading}
          style={{
            paddingBottom: 16,
          }}
        >
          {t('foodPickup.orderDetails')}
        </TextV2>
        {props?.orderDetails?.map((elm, index) => {
          let itemPriceBefore = Util.Functions.MoneyFormat(
            elm?.priceBeforeWithAddons
          );
          let itemPriceAfter = Util.Functions.MoneyFormat(
            elm?.priceAfterWithAddons
          );

          return (
            <>
              <View
                {...getTestId(
                  'View.f2aa2180-966c-4634-a305-4bb0dc744674.' + index
                )}
                key={index + 'orderDetails'}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: 5,
                  marginBottom: 1,
                  width: '100%',
                }}
              >
                <Avatar
                  name={elm.menuImg}
                  type={'img'}
                  size={42}
                  handleError={true}
                  style={{}}
                />
                <View
                  {...getTestId(
                    'View.d3d9129c-2d47-4209-a97e-088abd972ada.' + index
                  )}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '85%',
                  }}
                >
                  <View
                    {...getTestId(
                      'View.0f43323b-77f6-406e-af6e-3b22d3b13257.' + index
                    )}
                    style={{ marginLeft: 8 }}
                  >
                    <TextV2
                      {...getTestId(
                        'TextV2.f7f46fc6-3e9c-449a-983d-a128b89cf776.' + index
                      )}
                      size={'16'}
                      weight={'regular'}
                      color={AppStylesV2.content_heading}
                      style={{
                        flexWrap: 'wrap',
                        width: 140,
                      }}
                    >
                      {i18n.language === 'ar' ? elm?.menuNameAr : elm?.menuName}
                    </TextV2>
                  </View>
                  <View
                    {...getTestId(
                      'View.8dd5e360-2df8-4fef-a069-b7d613ae5bf4.' + index
                    )}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: AppStylesV2.primary,
                      width: 25,
                      height: 25,
                      borderRadius: 25,
                      paddingHorizontal: 8,
                    }}
                  >
                    <TextV2
                      {...getTestId(
                        'TextV2.792cf646-92b1-411e-891f-478c96e64f1f.' + index
                      )}
                      color={AppStylesV2.content_inverted}
                      size={'12'}
                      weight={'regular'}
                      style={{
                        textAlign: 'center',
                      }}
                    >
                      {elm?.menuQuantity}
                    </TextV2>
                  </View>
                  <View
                    {...getTestId(
                      'View.7cfeb0db-616e-4819-ba84-a441fe9017ec.' + index
                    )}
                  >
                    <AmountCurrency
                      index={index}
                      {...getTestId(
                        'AmountCurrency.e707fbc6-bb34-407a-aa96-877088d65f22'
                      )}
                      amount={itemPriceAfter}
                      amountColor={AppStylesV2.content_heading}
                      currencyColor={AppStylesV2.content_heading}
                      currency={t('general.sar')}
                      currencySize={'14'}
                      currencyStyle={{
                        marginBottom: 2,
                      }}
                    />
                    {itemPriceBefore !== itemPriceAfter ? (
                      <AmountCurrency
                        index={index}
                        {...getTestId(
                          'AmountCurrency.6da16405-7f6b-46f5-beea-39cec454a349'
                        )}
                        currency={t('general.sar')}
                        amount={itemPriceBefore}
                        amountStyle={{
                          textDecorationLine: 'line-through',
                          textDecorationStyle: 'solid',
                        }}
                        currencyStyle={{
                          textDecorationLine: 'line-through',
                          textDecorationStyle: 'solid',
                          marginBottom: 2,
                        }}
                        amountColor={AppStylesV2.content_paragraph}
                        currencyColor={AppStylesV2.content_paragraph}
                        amountSize={14}
                        currencySize={10}
                      />
                    ) : null}
                  </View>
                </View>
              </View>
              <View
                {...getTestId(
                  'View.3a081057-b348-48e8-9216-94dbf3fbbca2.' + index
                )}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  width: '100%',
                }}
              >
                <View
                  {...getTestId(
                    'View.fa534ed2-8f18-445d-be67-d918769cb416.' + index
                  )}
                  style={{
                    width: '85%',
                  }}
                >
                  {elm?.menuAddons?.length > 0 && (
                    <View
                      {...getTestId(
                        'View.b231702b-a90e-456d-b93d-076f3615c5e7.' + index
                      )}
                    >
                      <TextV2
                        {...getTestId(
                          'TextV2.aeaf6415-0628-49ab-a701-df8fe57aed1c.' + index
                        )}
                        size={'12'}
                        weight={'regular'}
                        color={AppStylesV2.content_paragraph}
                        style={{
                          flexWrap: 'wrap',
                        }}
                      >
                        {elm?.menuAddons
                          ?.map((outerAddon, outerIndex) => {
                            const addonName =
                              i18n.language === 'en'
                                ? outerAddon?.name_en
                                : outerAddon?.name_ar;
                            const isLastAddon =
                              elm?.menuAddons?.length === outerIndex + 1;
                            return isLastAddon ? addonName : addonName + ', ';
                          })
                          .join('')}
                      </TextV2>
                    </View>
                  )}
                  <View
                    {...getTestId(
                      'View.2fb969ee-6374-4ef6-95b5-0cafa38e7ca6.' + index
                    )}
                    style={{
                      borderBottomColor: AppStylesV2.border_default,
                      borderBottomWidth: 1,
                      paddingBottom: 16,
                      marginBottom: 20,
                    }}
                  />
                </View>
              </View>
            </>
          );
        })}
      </View>
    </>
  );
};
