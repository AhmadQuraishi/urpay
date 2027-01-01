import React from 'react';
import { ScrollView } from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import View from 'src/v2/components/atoms/view';
import Icon from 'src/v2/components/atoms/media/icon';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import { CellType } from 'src/v2/components/organisms/cardDetails/constants';
import Avatar from 'src/v2/components/atoms/avatar';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import { BUTTON_TYPES, BUTTON_APPEARANCE } from 'src/v2/components/atoms/button/constants';
import { useController } from './controller';
import CountriesBottomSheet from '../../components/countriesBottomSheet';
import ShareESimQR from '../../components/shareESimQR';
import HowItWorks from '../../components/howItWorks';
import NetworkBottomSheet from '../../components/networkBottomSheet';
import styles from './styles';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import FastImage from 'react-native-fast-image';
import { getPackageDisplayName, getESimAvatarProps } from '../../utils';
import AmountLabel from 'src/v2/components/atoms/amountLabel';

const ESim2OrderDetails = () => {
    const { AppStylesV2 } = useTheme();
    const style = useStyle(styles);

    const {
        loading,
        isExpired,
        expiryDate,
        dataDetails,
        otherDetails,
        orderData,
        consumptionData,
        isSupportedEsim,
        isCountriesBottomSheetVisible,
        selectedCountries,
        handleShare,
        setIsShareTriggered,
        isShareTriggered,
        handleInstallESim,
        handleRecharge,
        handleCopy,
        handleCloseCountriesBottomSheet,
        handleHowItWorks,
        isHowItWorksVisible,
        handleCloseHowItWorks,
        isNetworkBottomSheetVisible,
        networkList,
        handleCloseNetworkBottomSheet,
    } = useController();

    const avatarProps = getESimAvatarProps(orderData || '');

    return (
        <>
            <ScreenWithScroll
                headerProps={{
                    headerLabel: { key: 'neoC&P.eSimDDP.Title1' },
                    closeIndicator: 'POP',
                }}
                contentStyle={style.contentStyle}
            >
                {/* Avatar Section */}
                <View style={style.avatarSection}>
                    <Avatar
                        iconName={avatarProps.iconName}
                        size={'medium'}
                        iconInCenter={avatarProps.iconInCenter}
                        backgroundColor={avatarProps.backgroundColor}
                        fill={avatarProps.fill}
                        skeleton={loading}
                    />
                    <View style={style.orderInfo}>
                        <Text
                            label={{ key: loading ? '.............' : orderData?.packageDescription || orderData?.packageName || '' }}
                            //label={{ key: loading ? '.............' : (getPackageDisplayName(orderData) || '') }}
                            textSize="XL"
                            weight="bold"
                            color={AppStylesV2.content_heading}
                            skeleton={loading}
                        />
                        <AmountLabel
                            amount={orderData?.packagePrice}
                            currency="SAR"
                            amountSize="XL"
                            currencySize="M"
                            decimalSize="M"
                            textColor={AppStylesV2.content_negative}
                            skeleton={loading}
                        />
                        <Text
                            label={
                                isExpired ? { key: 'Expired.Status' } : { key: 'neoC&P.eSimDDP.Hint1', interpolationMap: { value: expiryDate } }}
                            textSize="S"
                            color={isExpired ? AppStylesV2.content_negative : AppStylesV2.content_paragraph}
                            skeleton={loading}
                        />
                    </View>
                </View>

                {/* Action Buttons */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={style.buttonsContainer}
                    style={style.buttonsScrollView}
                >
                    {isSupportedEsim && (
                        <Button
                            label={{ key: 'InstalleSIM.Tab' }}
                            iconName="eSim-installEsim"
                            onPress={handleInstallESim}
                            type={BUTTON_TYPES.PRIMARY_DEFAULT}
                            appearance={BUTTON_APPEARANCE.MEDIUM}
                            style={style.actionButton}
                            skeleton={loading}
                        />
                    )}
                    <Button
                        label={{ key: 'Recharge.Tab' }}
                        iconName="esim_recharge"
                        onPress={handleRecharge}
                        type={BUTTON_TYPES.SECONDARY_DEFAULT}
                        appearance={BUTTON_APPEARANCE.MEDIUM}
                        style={style.actionButton}
                        skeleton={loading}
                    />
                    <Button
                        label={{ key: 'Howitworks.Tab' }}
                        iconName="esim_howitworks"
                        onPress={handleHowItWorks}
                        type={BUTTON_TYPES.SECONDARY_DEFAULT}
                        appearance={BUTTON_APPEARANCE.MEDIUM}
                        style={style.actionButton}
                        skeleton={loading}
                    />
                    <Button
                        label={{ key: 'Share.Tab' }}
                        iconName="offersV2_shareBtn"
                        onPress={handleShare}
                        type={BUTTON_TYPES.SECONDARY_DEFAULT}
                        appearance={BUTTON_APPEARANCE.MEDIUM}
                        style={style.actionButton}
                        skeleton={loading}
                    />
                </ScrollView>

                {/* Data Consumption Card */}
                <CardDetails
                    cellType={CellType.KEY_VAL_CELL_VIEW}
                    data={dataDetails}
                    style={style.dataCard}
                    skeleton={loading}
                />

                {/* Activation Details Section */}
                <View style={style.activationCard}>
                    <Text
                        label={{ key: 'neoC&P.eSimDDP.Section2' }}
                        textSize="L"
                        weight="bold"
                        color={AppStylesV2.content_heading}
                        style={style.sectionTitle}
                        skeleton={loading}
                    />

                    {/* QR Code */}
                    <View style={style.qrContainer}>
                        {loading ? (
                            <View skeleton style={{ width: 120, height: 120 }} />
                        ) : (
                            <FastImage
                                source={{ uri: `data:image/png;base64,${orderData?.qrCode}` }}
                                style={style.qrImage}
                                resizeMode="contain"
                            />

                        )}
                    </View>

                    {/* SMDP Address */}
                    {(orderData?.smdpAddress) && (
                        <View style={style.detailRowWithCopy}>
                            <Text
                                label={{ key: 'neoC&P.eSimDDP.Label5' }}
                                textSize="S"
                                weight="medium"
                                color={AppStylesV2.content_paragraph}
                                skeleton={loading}
                            />
                            {orderData?.smdpAddress && (
                                <View style={{ flexDirection: 'row' }}>
                                    <TouchableOpacity style={style.valueWithCopyTouchable} onPress={() => handleCopy(orderData?.smdpAddress || '', 'SMDP Address')}>
                                        <Text
                                            label={{ key:
                                                    orderData?.smdpAddress === 'smdpAddress'
                                                        ? 'neoC&P.Global.Label'
                                                        : orderData?.smdpAddress, }}
                                            textSize="S"
                                            color={AppStylesV2.button_action}
                                            numberOfLines={1}
                                            style={style.truncatedValue}
                                            skeleton={loading}
                                        />
                                        <Icon name={'CopyOutlineye_blueStroke'} width={12} height={12} />
                                    </TouchableOpacity>
                                </View>
                            )}
                        </View>
                    )}

                    {/* Activation Code */}
                    {(orderData?.activationCode) && (
                        <View style={style.detailRowWithCopy}>
                            <Text
                                label={{ key: 'neoC&P.eSimDDP.Label6' }}
                                textSize="S"
                                weight="medium"
                                color={AppStylesV2.content_paragraph}
                                skeleton={loading}
                            />
                            {orderData?.activationCode && (
                                <View style={{ flexDirection: 'row' }}>
                                    <TouchableOpacity style={style.valueWithCopyTouchable} onPress={() => handleCopy(orderData?.activationCode || '', 'Activation Code')}>
                                        <Text
                                            label={{ key: orderData?.activationCode }}
                                            textSize="S"
                                            color={AppStylesV2.button_action}
                                            numberOfLines={1}
                                            style={style.truncatedValue}
                                            skeleton={loading}
                                        />
                                        <Icon name="CopyOutlineye_blueStroke" width={12} height={12} />
                                    </TouchableOpacity>
                                </View>
                            )}
                        </View>
                    )}
                </View>


                {/* Other Details Card */}
                {(otherDetails.length > 0) && (
                    <CardDetails
                        cellType={CellType.KEY_VAL_CELL_VIEW}
                        data={otherDetails}
                        header={{
                            label: { key: 'neoC&P.eSimDDP.Section3' },
                        }}
                        style={style.otherDetailsCard}
                        skeleton={loading}
                    />
                )}
            </ScreenWithScroll>

            {/* Countries Bottom Sheet */}
            <CountriesBottomSheet
                title={{ key: getPackageDisplayName(orderData) || '' }}
                subtitle={{ key: 'neoC&P.EuropeSelect.Des1' }}
                items={selectedCountries}
                isVisible={isCountriesBottomSheetVisible}
                onClose={handleCloseCountriesBottomSheet}
                withDragHandle={false}
                closeButton={true}
            />

            {/* Share QR Code */}
            {isShareTriggered && orderData && (
                <ShareESimQR
                    qrCode={orderData.qrCode || ''}
                    packageName={getPackageDisplayName(orderData) || ''}
                    packageType={orderData.packageCategory}
                    dataAmount={consumptionData?.dataRemaining}
                    dataUnit={consumptionData?.dataUnit}
                    expiryDate={expiryDate?.toString() || ''}
                    smdpAddress={orderData.smdpAddress || ''}
                    activationCode={orderData.activationCode || ''}
                    setIsShareTriggered={setIsShareTriggered}
                />
            )}

            {/* How It Works Bottom Sheet */}
            <HowItWorks
                isVisible={isHowItWorksVisible}
                onClose={handleCloseHowItWorks}
            />

            {/* Network Bottom Sheet */}
            <NetworkBottomSheet
                title={{ key: 'neoC&P.eSimDDP.Label8' }}
                networks={networkList || []}
                isVisible={isNetworkBottomSheetVisible}
                onClose={handleCloseNetworkBottomSheet}
            />
        </>
    );
};

export default ESim2OrderDetails;
