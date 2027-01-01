import remoteConfig from "urpay/utils/remoteConfig";
import createProxyConfig, { WalkConfigType } from "./proxyConfig";


// How to use it 
// const data = Config.getInstance().getConfig();
// console.log("Hejleh --- ", data.durationInMinutes)


class Config {
    private static instance: Config;
    private proxyConfig: WalkConfigType;

    private constructor() {
        const sourceConfig: WalkConfigType = remoteConfig.getThirtyMinGameLocation();
        this.proxyConfig = createProxyConfig(sourceConfig);
    }

    public static getInstance(): Config {
        if (!Config.instance) {
            Config.instance = new Config();
        }
        return Config.instance;
    }

    public getConfig(): WalkConfigType {
        return this.proxyConfig;
    }
}


export default Config