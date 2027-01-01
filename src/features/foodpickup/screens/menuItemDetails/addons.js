// @flow

import getTestId from 'urpay/utils/getTestId';
import _ from 'lodash';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {TouchableOpacity, StyleSheet, View} from 'react-native';
import {useDispatch} from 'react-redux';
import {AppStylesV2} from 'src/AppV2.style';
import Button from 'src/components/ButtonV2';
import Icon from 'src/components/IconsV2';
import Quantity from 'src/components/InputFieldsV2/Quantity';
import Tags from 'src/components/TagsV2';
import TextV2 from 'src/components/TextV2';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils';
import languageUtil from 'urpay/utils/languageUtil';
type Props = {};

const Addons = (props: Props, ref): React.Node => {
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const [dataFlow, setDataFlow] = React.useState([props.items.addons_group]); // {[parentId]:{[itemId]:{qty:number,name_en:string, name_ar:string, price:number}}]

  const [selectedDataFromFlow, setSelectedDataFromFlow] = React.useState({});
  const [isInitial, setIsInitial] = React.useState(true);
  const validationMsg = React.useRef({});
  React.useEffect(() => {
    //this to get the total price for all the addons pass it beck to the parent to add this
    //with item price
    const itemTotalPrice = _.sumBy(
      Object.values(selectedDataFromFlow || {}),
      (x) => {
        const total = _.sumBy(Object.values(x || {}), (y) => y.price * y.qty);

        return total;
      }
    );

    props.getAddonsPrice(itemTotalPrice);
  }, [selectedDataFromFlow]);
  React.useEffect(() => {
    //this was used to make sure when updating an item the addons render correctly
    if (!props.cart) {
      setIsInitial(false);
      return;
    } //this Update to look if there's anything already selected for the item

    const selectedItem = _.find(props.cart.items, {
      cartItemId: props.cartItemId,
    });

    if (!selectedItem) {
      setIsInitial(false);
      return;
    } //used from the update to set the selected addons and to render all the addons

    setSelectedDataFromFlow(selectedItem.localAddons);
    setDataFlow(selectedItem.localDataFlow);
    setIsInitial(false);
  }, [props.cart, isInitial]);

  const qtyValidation = (addons_group, item, newQt) => {
    const parentId = addons_group.id;
    const addonsMaxQty = addons_group.max;
    const addonsMinQty = addons_group.min; //check if we are trying to change the value for an existing item(parent item)

    if (item.addons_group?.length > 0) {
      return true;
    }

    const currentSelectedItems = selectedDataFromFlow[parentId];
    const itemsTotalQty = _.sumBy(
      Object.values(currentSelectedItems || {}),
      (selectedItem) => {
        return item.id === selectedItem.id ? 0 : selectedItem.qty; //Do not count self because it is counted via newQt
      }
    ); //this to allow changeing if the max group is 1 which mean you can only select one

    if (addonsMaxQty === 1) {
      return true;
    } // for addons we have max and min for the whole group and also per item
    // that means unlimited
    //means the selected aaddons is greater than the addons group max so reached the max

    if (addonsMaxQty !== 0 && itemsTotalQty + newQt > addonsMaxQty) {
      dispatch(SetToast(t('foodPickup.reachedMaxNumber'), 'danger'));
      return false;
    } //means the selected aaddons is greater than the max for this item so reached the max

    if (
      item.max !== 0 &&
      currentSelectedItems &&
      currentSelectedItems[item.id] + newQt > item.max
    ) {
      dispatch(SetToast(t('foodPickup.reachedMaxNumber'), 'danger'));
      return false;
    }

    return true;
  };

  const onSelect = (item, addons_group, qt, rowIndex) => {
    const parentId = addons_group.id; //add new section to the array(represent a new addons_group)
    //this will not affect any of the final values. just for showing.

    if (item.addons_group?.length) {
      setDataFlow((prev) => {
        if (rowIndex !== undefined && dataFlow[rowIndex + 1] !== undefined) {
          prev[rowIndex + 1] = item.addons_group;
          return prev;
        } else {
          return [...prev, item.addons_group];
        }
      });
    }

    if (qtyValidation(addons_group, item, qt) === false && qt !== null) {
      return false;
    } //here to set the selected Data flow which is only the selected addons

    if (qt !== null) {
      setSelectedDataFromFlow((prev) => {
        if (prev[parentId]) {
          //remove item from the selected Data flow
          if (qt === 0) {
            delete prev[parentId][item.id];
            return {...prev, [parentId]: {...prev[parentId]}};
          }

          if (item.max === 1) {
            //if the item max is one and the user select on it again will be able to remove it
            if (item.id === selectedDataFromFlow[parentId][item?.id]?.id) {
              delete prev[parentId][item.id];
              return {...prev};
            }
          } //this means it's allow you to select only one in the whole group so
          //it allow you to changes between the item and also another condition
          //to de select the selected one or select another one and deselect the first one

          if (addons_group.max === 1) {
            if (item.id === selectedDataFromFlow[parentId][item?.id]?.id) {
              delete prev[parentId][item.id];
              return {...prev, [parentId]: {...prev[parentId]}};
            }

            delete prev[parentId][Object.keys(prev[parentId])[0]];
            return {
              ...prev,
              [parentId]: {
                ...prev[parentId],
                [item.id]: {
                  qty: qt,
                  name_en: item.name_en,
                  name_ar: item.name_ar,
                  price: item.price,
                  id: item.id,
                  index: rowIndex,
                  parentId: parentId,
                },
              },
            };
          } //check if we are trying to update the current selected value

          if (item.addons_group?.length > 0) {
            const keyToDelete = Object.keys(prev[parentId])[0];
            delete prev[parentId][keyToDelete];
          } //add the new item by id to parent object
          // qtyValidation(addons_group,item,qt)

          return {
            ...prev,
            [parentId]: {
              ...prev[parentId],
              [item.id]: {
                qty: qt,
                name_en: item.name_en,
                name_ar: item.name_ar,
                price: item.price,
                id: item.id,
                index: rowIndex,
                parentId: parentId,
              },
            },
          };
        } else {
          //add parent ID & item id to the object
          return {
            ...prev,
            [parentId]: {
              [item.id]: {
                qty: qt,
                name_en: item.name_en,
                name_ar: item.name_ar,
                price: item.price,
                id: item.id,
                index: rowIndex,
                parentId: parentId,
              },
            },
          };
        }
      });
    }
  };

  const validation = (groupDetails, parentId, rowIndex) => {
    //this is to validate if the user didn't select anything
    const selectedDt = selectedDataFromFlow[groupDetails.id]; //mandatory selection only one

    if (!selectedDt) {
      if (groupDetails.min > 0) {
        validationMsg.current = {
          ...validationMsg.current,
          [groupDetails.id]: t('foodPickup.pleaseSelectOneOfTheOption'),
        };
      } else {
        validationMsg.current = {
          ...validationMsg.current,
          [groupDetails.id]: '',
        };
      }
    } //this is if the min of group is more than 1
    else {
      const currentSelectedItems = selectedDataFromFlow[groupDetails.id];

      const itemsTotalQty = _.sumBy(
        Object.values(currentSelectedItems || {}),
        'qty'
      );

      if (groupDetails.min > itemsTotalQty) {
        validationMsg.current = {
          ...validationMsg.current,
          [groupDetails.id]: `${t('foodPickup.pleaseSelectAtLeast')} ${
            groupDetails.min
          }`,
        };
      } else {
        validationMsg.current = {
          ...validationMsg.current,
          [groupDetails.id]: '',
        };
      }
    }
  };

  const renderItemController = (
    item,
    addons_group,
    rowIndex,
    itemIndex,
    addonsGroupIndex
  ) => {
    const parentId = addons_group?.id;
    let qtyInitialVal = 0;

    if (selectedDataFromFlow[parentId]) {
      qtyInitialVal = selectedDataFromFlow[parentId][item.id]?.qty || 0;
    }

    const firstText = i18n.language === 'ar' ? item.name_ar : item.name_en;

    const showQuantity =
      selectedDataFromFlow[parentId] &&
      selectedDataFromFlow[parentId][item.id]?.qty >= 1;

    validation(addons_group, parentId, rowIndex); // render the addons will be first a radio button if the max of item more than one
    //will be changed to - + item
    if (item.addons_group?.length > 0) {
      //this is the main item(the header)
      const showHighlighted =
        selectedDataFromFlow[parentId] &&
        selectedDataFromFlow[parentId][item.id]?.qty === 1;
      return (
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.fa497963-75d9-415a-b62b-d0af0d697d10.' +
              rowIndex +
              '.' +
              itemIndex +
              '.' +
              addonsGroupIndex
          )}
          activeOpacity={1.0}
          onPress={onSelect.bind(this, item, addons_group, 1, rowIndex)}
          style={[
            styles.addonButton,
            {
              backgroundColor: showHighlighted
                ? AppStylesV2.primary
                : AppStylesV2.background_light,
            },
          ]}>
          <View
            {...getTestId(
              'View.767a7e0d-8b7d-48b3-b716-4271bf0e1391.' +
                rowIndex +
                '.' +
                itemIndex +
                '.' +
                addonsGroupIndex
            )}
            style={styles.addonText}>
            <TextV2
              {...getTestId(
                'TextV2.ffb277c9-89de-46e0-acee-153c29ff283b.' +
                  rowIndex +
                  '.' +
                  itemIndex +
                  '.' +
                  addonsGroupIndex
              )}
              color={
                showHighlighted
                  ? AppStylesV2.content_inverted
                  : AppStylesV2.content_heading
              }
              size={14}
              weight={510}>
              {i18n.language === 'ar' ? item.name_ar : item.name_en}
            </TextV2>
            {item.price ? (
              <TextV2
                {...getTestId(
                  'TextV2.2a62b56f-bd59-4a0b-bc37-e53fd4abebdd.' +
                    rowIndex +
                    '.' +
                    itemIndex +
                    '.' +
                    addonsGroupIndex
                )}
                style={styles.addonPrice}
                color={
                  showHighlighted ? '#ffffffca' : AppStylesV2.content_paragraph
                }
                size={14}
                weight={510}>{`+${Util.Functions.MoneyFormat(item.price)} ${t(
                'general.sar'
              )}`}</TextV2>
            ) : null}
          </View>

          <Icon
            {...getTestId(
              'Icon.b005145f-a0c5-4cc9-a2fd-958eb080c665.' +
                rowIndex +
                '.' +
                itemIndex +
                '.' +
                addonsGroupIndex
            )}
            width={20}
            height={20}
            name={
              showHighlighted
                ? 'RestaurantRadioFilled'
                : 'RestaurantRadioUnFilled'
            }
          />
        </TouchableOpacity>
      );
    } else if (addons_group.max === 1) {
      if (addons_group.min === 1) {
        const showHighlighted =
          selectedDataFromFlow[parentId] &&
          selectedDataFromFlow[parentId][item.id]?.id === item.id;
        return (
          <TouchableOpacity
            {...getTestId(
              'TouchableOpacity.2b587c7d-12ba-480d-933a-44850be66851.' +
                rowIndex +
                '.' +
                itemIndex +
                '.' +
                addonsGroupIndex
            )}
            activeOpacity={1.0}
            onPress={onSelect.bind(this, item, addons_group, 1, rowIndex)}
            style={[
              styles.addonButton2,
              {
                backgroundColor: showHighlighted
                  ? AppStylesV2.primary
                  : AppStylesV2.background_light,
              },
            ]}>
            <View
              {...getTestId(
                'View.cf181950-1ed7-4989-a5c2-8c3e11797540.' +
                  rowIndex +
                  '.' +
                  itemIndex +
                  '.' +
                  addonsGroupIndex
              )}
              style={styles.addonText2}>
              <TextV2
                {...getTestId(
                  'TextV2.baf89756-288c-438f-a9dd-0f834cd1a749.' +
                    rowIndex +
                    '.' +
                    itemIndex +
                    '.' +
                    addonsGroupIndex
                )}
                color={
                  showHighlighted
                    ? AppStylesV2.content_inverted
                    : AppStylesV2.content_heading
                }
                size={14}
                weight={510}>
                {firstText}
                <>
                  {item?.price_before > item?.price && (
                    <TextV2
                      {...getTestId(
                        'TextV2.c05b38a3-3d32-4116-8cce-8677b2c055cb.' +
                          rowIndex +
                          '.' +
                          itemIndex +
                          '.' +
                          addonsGroupIndex
                      )}
                      style={{
                        textDecorationLine: 'line-through',
                        textDecorationStyle: 'solid',
                      }}
                      color={AppStylesV2.content_paragraph}
                      size={11}
                      weight={510}>
                      {` +${Util.Functions.MoneyFormat(item.price_before)} ${t(
                        'general.sar'
                      )}`}
                    </TextV2>
                  )}
                  {item?.price !== 0 && (
                    <TextV2
                      {...getTestId(
                        'TextV2.fca8cd5c-7efa-44b2-8706-6b706ab78127.' +
                          rowIndex +
                          '.' +
                          itemIndex +
                          '.' +
                          addonsGroupIndex
                      )}
                      color={AppStylesV2.content_paragraph}
                      size={14}
                      weight={510}>
                      {` +${Util.Functions.MoneyFormat(item.price)} ${t(
                        'general.sar'
                      )}`}
                    </TextV2>
                  )}
                </>
              </TextV2>
            </View>

            <Icon
              {...getTestId(
                'Icon.07e78474-549c-4862-94d7-e13a77fd96ae.' +
                  rowIndex +
                  '.' +
                  itemIndex +
                  '.' +
                  addonsGroupIndex
              )}
              width={20}
              height={20}
              name={
                showHighlighted
                  ? 'RestaurantRadioFilled'
                  : 'RestaurantRadioUnFilled'
              }
            />
          </TouchableOpacity>
        );
      } else {
        //if the max of item is 1 will always be a radio button
        const showHighlighted =
          selectedDataFromFlow[parentId] &&
          selectedDataFromFlow[parentId][item.id]?.id === item.id;
        return (
          <TouchableOpacity
            {...getTestId(
              'TouchableOpacity.8295250a-3d13-46fe-960c-15722b7ef358.' +
                rowIndex +
                '.' +
                itemIndex +
                '.' +
                addonsGroupIndex
            )}
            activeOpacity={1}
            onPress={onSelect.bind(this, item, addons_group, 1, rowIndex)}
            style={styles.addonButton4}>
            <Icon
              {...getTestId(
                'Icon.f709c86c-9a15-4124-afc9-b805f02d8a9b.' +
                  rowIndex +
                  '.' +
                  itemIndex +
                  '.' +
                  addonsGroupIndex
              )}
              width={20}
              height={20}
              name={showHighlighted ? 'CheckBoxChecked' : 'CheckBoxUnchecked'}
            />
            <TextV2
              {...getTestId(
                'TextV2.8755571a-5564-43e4-98af-c42aa4b912b3.' +
                  rowIndex +
                  '.' +
                  itemIndex +
                  '.' +
                  addonsGroupIndex
              )}
              color={AppStylesV2.content_heading}
              size={14}
              weight={510}
              style={styles.addonName4}>
              {i18n.language === 'ar' ? item.name_ar : item.name_en}
            </TextV2>
            {item.price ? (
              <TextV2
                {...getTestId(
                  'TextV2.20110ecb-9e78-41ad-801d-69f70df7619e.' +
                    rowIndex +
                    '.' +
                    itemIndex +
                    '.' +
                    addonsGroupIndex
                )}
                color={AppStylesV2.content_paragraph}
                size={14}
                weight={510}>{`+${Util.Functions.MoneyFormat(item.price)} ${t(
                'general.sar'
              )}`}</TextV2>
            ) : null}
          </TouchableOpacity>
        );
      }
    } else if ((item.max === 0 && item.min === 0) || item.max > 1) {
      //that means unlimited so will be changed from - +
      const showHighlighted =
        selectedDataFromFlow[parentId] &&
        selectedDataFromFlow[parentId][item.id]?.qty >= 1;
      return (
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.94a167f8-25b8-44fe-a311-b6cb5b3b38fa.' +
              rowIndex +
              '.' +
              itemIndex +
              '.' +
              addonsGroupIndex
          )}
          activeOpacity={1}
          onPress={
            showHighlighted
              ? onSelect.bind(this, item, addons_group, 0, rowIndex)
              : onSelect.bind(this, item, addons_group, 1, rowIndex)
          }
          style={styles.addonButton3}>
          <Icon
            {...getTestId(
              'Icon.886eac36-b7b1-49b8-b945-fff7de163f49.' +
                rowIndex +
                '.' +
                itemIndex +
                '.' +
                addonsGroupIndex
            )}
            width={20}
            height={20}
            name={showHighlighted ? 'CheckBoxChecked' : 'CheckBoxUnchecked'}
          />

          <View
            {...getTestId(
              'View.deb02af9-ef4b-4320-90ed-0edcb63bf411.' +
                rowIndex +
                '.' +
                itemIndex +
                '.' +
                addonsGroupIndex
            )}
            style={styles.textWrap}>
            <TextV2
              {...getTestId(
                'TextV2.d75768b1-af55-4200-93af-75726608c714.' +
                  rowIndex +
                  '.' +
                  itemIndex +
                  '.' +
                  addonsGroupIndex
              )}
              color={AppStylesV2.content_heading}
              size={14}
              weight={510}
              style={[styles.addonName, {alignSelf: 'flex-start'}]}>
              {firstText}
              <>
                {item?.price_before > item?.price && (
                  <TextV2
                    {...getTestId(
                      'TextV2.11df4a83-ef64-4744-b3f0-abc38d6a6766.' +
                        rowIndex +
                        '.' +
                        itemIndex +
                        '.' +
                        addonsGroupIndex
                    )}
                    style={{
                      textDecorationLine: 'line-through',
                      textDecorationStyle: 'solid',
                    }}
                    color={AppStylesV2.content_paragraph}
                    size={11}
                    weight={510}>
                    {` +${Util.Functions.MoneyFormat(item.price_before)} ${t(
                      'general.sar'
                    )}`}
                  </TextV2>
                )}
                {item?.price !== 0 && (
                  <TextV2
                    {...getTestId(
                      'TextV2.e29a6100-5991-404d-801d-5b7e477ba2e7.' +
                        rowIndex +
                        '.' +
                        itemIndex +
                        '.' +
                        addonsGroupIndex
                    )}
                    color={AppStylesV2.content_paragraph}
                    size={14}
                    weight={510}>
                    {` +${Util.Functions.MoneyFormat(item.price)} ${t(
                      'general.sar'
                    )}`}
                  </TextV2>
                )}
              </>
            </TextV2>
          </View>

          {showQuantity ? (
            <>
              <View
                {...getTestId(
                  'View.535e9048-7452-4927-ad19-9d00b49f5fc2.' +
                    rowIndex +
                    '.' +
                    itemIndex +
                    '.' +
                    addonsGroupIndex
                )}
                style={styles.addonQuantity}>
                <Quantity
                  itemIndex={`${rowIndex}_${itemIndex}_${addonsGroupIndex}`}
                  {...getTestId(
                    'Quantity.9feec1c0-c6d7-4b76-acb0-b3e2d3213772.' +
                      rowIndex +
                      '.' +
                      itemIndex +
                      '.' +
                      addonsGroupIndex
                  )}
                  showLeftBtn
                  showMinusIconOnly
                  qty={qtyInitialVal}
                  incrementItem={() => {
                    onSelect(item, addons_group, qtyInitialVal + 1);
                  }}
                  decrementItem={() => {
                    onSelect(item, addons_group, qtyInitialVal - 1);
                  }}
                  circleViewStyle={styles.circleViewStyle}
                  style={styles.quantityContainerStyle}
                  textSize={16}
                />
              </View>
            </>
          ) : null}
        </TouchableOpacity>
      );
    } else if (item.max === 1) {
      //if the max of item is 1 will always be a radio button
      const showHighlighted =
        selectedDataFromFlow[parentId] &&
        selectedDataFromFlow[parentId][item.id]?.qty === 1;
      return (
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.833c289d-d28c-4658-b3ee-ad9238341eee.' +
              rowIndex +
              '.' +
              itemIndex +
              '.' +
              addonsGroupIndex
          )}
          activeOpacity={1}
          onPress={
            showHighlighted
              ? onSelect.bind(this, item, addons_group, 0, rowIndex)
              : onSelect.bind(this, item, addons_group, 1, rowIndex)
          }
          style={styles.addonButton4}>
          <Icon
            {...getTestId(
              'Icon.a07adabe-63f7-4338-880c-6c26465fc0dd.' +
                rowIndex +
                '.' +
                itemIndex +
                '.' +
                addonsGroupIndex
            )}
            width={20}
            height={20}
            name={showHighlighted ? 'CheckBoxChecked' : 'CheckBoxUnchecked'}
          />
          <TextV2
            {...getTestId(
              'TextV2.c3a85f9c-0807-4548-8ebf-e0b1749b74a3.' +
                rowIndex +
                '.' +
                itemIndex +
                '.' +
                addonsGroupIndex
            )}
            color={AppStylesV2.content_heading}
            size={14}
            weight={510}
            style={[styles.addonName4, {alignSelf: 'flex-start'}]}>
            {firstText}
            <>
              {item?.price_before > item?.price && (
                <TextV2
                  {...getTestId(
                    'TextV2.e0409628-6477-4649-ad5f-4b77246173cb.' +
                      rowIndex +
                      '.' +
                      itemIndex +
                      '.' +
                      addonsGroupIndex
                  )}
                  style={{
                    textDecorationLine: 'line-through',
                    textDecorationStyle: 'solid',
                  }}
                  color={AppStylesV2.content_paragraph}
                  size={11}
                  weight={510}>
                  {` +${Util.Functions.MoneyFormat(item.price_before)} ${t(
                    'general.sar'
                  )}`}
                </TextV2>
              )}
              {item?.price !== 0 && (
                <TextV2
                  {...getTestId(
                    'TextV2.d2fcfd58-9089-4ff6-9e84-398baf0102a1.' +
                      rowIndex +
                      '.' +
                      itemIndex +
                      '.' +
                      addonsGroupIndex
                  )}
                  color={AppStylesV2.content_paragraph}
                  size={14}
                  weight={510}>
                  {` +${Util.Functions.MoneyFormat(item.price)} ${t(
                    'general.sar'
                  )}`}
                </TextV2>
              )}
            </>
          </TextV2>
        </TouchableOpacity>
      );
    } else {
      return (
        <Button
          index={rowIndex}
          label={item.name_en}
          action={onSelect.bind(this, item, addons_group, null)}
          style={styles.addonButton55}
        />
      );
    }
  }; // send the ref to the parent to add these to cart
  //first one to add the addons to the item
  //second one used only for update to save all the addons to the cart and call
  //it again to render the addons in the update
  //third one to show the message when the user didn't select anything from addons
  //and tried to add item to the cart

  React.useImperativeHandle(ref, () => ({
    addonsData: selectedDataFromFlow,
    addonsFlow: dataFlow,
    validationMsg: validationMsg.current,
  }));

  const getMinMaxTag = (addons_group, addonsGroupIndex) => {
    const currentSelectedItems = selectedDataFromFlow[addons_group.id];

    const itemsTotalQty = _.sumBy(
      Object.values(currentSelectedItems || {}),
      'qty'
    );

    let tagString = '';

    if (addons_group.min === 1 && addons_group.max === 1) {
      tagString = `${t('FoodPickup.Cart.Required')}`;
    } else if (addons_group.min === 1 && addons_group.max > 1) {
      tagString = `${t('FoodPickup.Cart.Required')} (${t('foodPickup.max')} ${
        addons_group.max
      })`;
    } else if (addons_group.min > 1 && addons_group.max > 1) {
      tagString = `${t('FoodPickup.Cart.Required')} ${itemsTotalQty}/${
        addons_group.max
      }`;
    } else if (addons_group.min === 0 && addons_group.max === 0) {
      tagString = `${t('FoodPickup.Cart.Optional')}`;
    } else if (addons_group.min === 0) {
      tagString = `${t('FoodPickup.Cart.Optional')} (${t('foodPickup.max')} ${
        addons_group.max
      })`;
    }

    return (
      <Tags
        key={`${addons_group.id}_${addonsGroupIndex}`}
        index={addonsGroupIndex}
        {...getTestId('Tags.a0e1a0b0-611a-4c03-a536-750efaddbeea')}
        text={tagString}
        textColor={AppStylesV2.primary}
        bgColor={AppStylesV2.background_light}
        textSize="12"
      />
    );
  }; //looping the addons by each addon group

  return (
    <View {...getTestId('View.5c018ce6-5a6b-458f-822d-62b7420327ed')}>
      {dataFlow.map((row, rowIndex) =>
        row.map((addons_group, addonsGroupIndex) => {
          return (
            <View
              {...getTestId(
                'View.b590d799-88f1-4f0b-97f7-236fc7bb24c1.' + addonsGroupIndex
              )}
              key={`${rowIndex}_${addons_group.id}`}
              style={styles.dataFlowContent}>
              {/*title*/}
              <View
                {...getTestId(
                  'View.6062636c-05b6-4c38-b0d1-19890826a40c.' +
                    addonsGroupIndex
                )}
                style={styles.dataFlowTexts}>
                <TextV2
                  {...getTestId(
                    'TextV2.98977dc7-4188-47e7-8e44-74b90d5568ab.' +
                      addonsGroupIndex
                  )}
                  size={24}
                  weight={510}
                  color={AppStylesV2.content_heading}
                  style={styles.dataFlowName}
                  numberOfLines={2}>
                  {languageUtil.translate({
                    ar: addons_group.name_ar,
                    en: addons_group.name_en,
                  })}
                </TextV2>
                <View
                  {...getTestId(
                    'View.526d2be9-038b-471d-b9e4-28aee3d899c1.' +
                      addonsGroupIndex
                  )}>
                  {getMinMaxTag(addons_group, addonsGroupIndex)}
                </View>
              </View>
              {addons_group.items.map((item, itemIndex) => {
                return (
                  <View
                    {...getTestId(
                      'View.5c5bdaed-e6b5-42aa-ae3e-0bb42233a160.' + itemIndex
                    )}
                    key={`${rowIndex}_${addonsGroupIndex}_${item.id}_${itemIndex}`}
                    style={styles.dataFlowRowContents}>
                    {isInitial === false &&
                      renderItemController(
                        item,
                        addons_group,
                        rowIndex,
                        itemIndex,
                        addonsGroupIndex
                      )}
                  </View>
                );
              })}
            </View>
          );
        })
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  addonButton: {
    width: '100%',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
    display: 'flex',
    justifyContent: 'space-between',
    flex: 1,
    flexDirection: 'row',
    marginBottom: 12,
  },
  addonText: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  addonPrice: {
    marginLeft: 8,
  },
  addonButton2: {
    width: '100%',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
    display: 'flex',
    justifyContent: 'space-between',
    flex: 1,
    flexDirection: 'row',
    marginBottom: 12,
  },
  addonText2: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  addonPrice2: {
    marginLeft: 8,
  },
  addonButton3: {
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  textWrap: {
    flex: 1,
    marginLeft: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  addonName: {
    lineHeight: 24,
  },
  addonQuantity: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  circleViewStyle: {padding: 2},
  quantityContainerStyle: {
    height: 24,
  },
  addonButton4: {
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  addonName4: {
    marginHorizontal: 8,
  },
  addonButton55: {
    width: 50,
    height: 20,
  },
  dataFlowContent: {
    marginTop: 32,
  },
  dataFlowTexts: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flex: 1,
    marginBottom: 24,
  },
  dataFlowName: {
    flex: 1,
  },
  dataFlowRowContents: {
    flexDirection: 'row',
  },
});

export default React.forwardRef(Addons);
