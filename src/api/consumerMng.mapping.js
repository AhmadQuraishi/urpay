// @flow
import type {APIResponseStructureType, APIResponseType, WalletTypes} from '../util/types';
import type {
    GetConsumerDetailsResType,
    GetConsumerProfileDisplayDetailsReqType,
    GetConsumerProfileDisplayDetailsResType,
    GetWalletConsumedLimitReqType,
    UpdateProfileDetailsReqType,
    UpdateProfileDetailsResType,
} from './consumerMng.types';

class ConsumerMngMapping {
    validate: (res: APIResponseStructureType)=>*;

    constructor(validateFun: any) {
        this.validate = validateFun;
    }

    getConsumerDetailsRes(res: any): { body: GetConsumerDetailsResType } & APIResponseType {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: {
                    allowPromotions: body.consumer.allowPromotionsAndAdvertisements,
                    allowQRCodePaymentBeforeLogin: body.consumer.allowQRCodePaymentBeforeLogin,
                    consumerId: body.consumer.id,
                    email: body.consumer.email,
                    incomeRange: body.consumer.incomeRange,
                    isIdExpired: body.consumer.isIdExpired,
                    isIdValidated: body.consumer.isIdValidated,
                    jobCategory: body.consumer.jobCategory,
                    kycDate: body.consumer.kycDate,
                    mobile: body.consumer.mobileNumber,
                    poiNumber: body.consumer.poiDetails.poi.poiNumber,
                    name: {ar: body.consumer.nameAr.fullName, en: body.consumer.nameEn.fullName},
                    firstName: {ar: body.consumer.nameAr.firstName, en: body.consumer.nameEn.firstName},
                    profilePic: body.consumer.profilePicture,
                    showName: body.consumer.showName,
                    showProfilePic: body.consumer.showProfilePicture,
                    status: body.consumer.status,
                    wallets: body.consumer.wallets.map(wallet => ({
                        id: wallet.id,
                        tierId: wallet.tierId,
                        WalletTypes: wallet.type,
                        walletNum: wallet.walletNumber,
                    })),
                },
            }
        );
    }

    getConsumerProfileDisplayDetailsReq(req: GetConsumerProfileDisplayDetailsReqType): any {
        return ({
            mobileNumber: req.mobile || undefined,
            walletNumber: req.walletNum || undefined,
        });
    }

    getConsumerProfileDisplayDetailsRes(res: any): { body: GetConsumerProfileDisplayDetailsResType } & APIResponseType {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: {
                    img: body.consumer.logo,
                    name: {en: body.consumer.displayNameEn, ar: body.consumer.displayNameAr},
                },
            }
        );
    }

    updateProfileDetailsReq(req: UpdateProfileDetailsReqType): any {
        return ({
            allowPromotionsAndAdvertisements: req.allowPushNotifications,
            allowQRCodePaymentBeforeLogin: req.allowQRPaymentBeforeLogin,
            profilePicture: req.profilePicture || undefined,
            preferredLanguage: req.preferredLanguage || 'EN',
            showName: req.showName,
            showProfilePicture: req.showProfilePicture,
        });
    }

    updateProfileDetailsRes(res: any): { body: UpdateProfileDetailsResType } & APIResponseType {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: {},
            }
        );
    }

    getWalletConsumedLimitReq(req: GetWalletConsumedLimitReqType) {
        return ({
            walletNumber: req.walletId,
            transactionRequestTypeId: req.transactionId,
        });
    }

    getWalletConsumedLimitRes(res: *) {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: body.consumptions.map(x => ({
                    incomingMonthlyConsumption: x.incomingMonthlyConsumption,
                    outgoingMonthlyConsumption: x.outgoingMonthlyConsumption,
                    transactionGroupId: x.transactionGroupId,
                })),
            }
        );
    }
}

export default ConsumerMngMapping;
