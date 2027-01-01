// Rewrites the static fields in env.ts with PROD values. Run from the repo root in CI.
const fs = require('fs');
const path = require('path');

const ENV_FILE = path.join(__dirname, '..', 'env.ts');

const PROD = {
  PHRASE_SECRET: 'fCuW0e2Q3b8MGxTmt0sEOQCLZ14K6KfCp2wUgYQN2gs',
  NPM_TOKEN: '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',
  X_HIVE_CLIENT_SECRETE: 'Zf8u4A8VEEMMXTkJHbujAsK9ZVkzsU9M',
  PUBLIC_KEY_HASHES: [
    'WslOhsmRhHetlmbpg3jPoyye5uffhJityIimeZY4TCw=',
    'v4TmyYh8gNXpDbFXHUva4yCoUi7ZEnPUs5OPdulDgTg=',
    '47DEQpj8HBSa+/TImW+5JCeuQeRkm5NMpJWZG3hSuFU=',
    'xKWro07EcISe56Dhcig3JL2wHRBImnrzVCrn9daRVxk=',
  ],
  environmentValue: 'PROD',
  BASE_URL_1: 'https://wallet.neoleap.com.sa/walletapp',
  BASE_URL_2: 'https://wallet.neoleap.com.sa/walletapppci',
  BASE_URL_3: 'https://apis.neoleap.com.sa/walletapp',
  BASE_URL_5: 'https://wallet.neoleap.com.sa',
  X_CLIENT_ID: 'B342F1C7DAD9E91F51374317196B2',
  X_APIC_CLIENT_ID: "3ad99ecc2c8b62080982301246141efd",
  APPLICATION_TIMOUT: 300000,
  ANDROID_STORE_APP_URL: 'https://play.google.com/store/apps/details?id=testing',
  IOS_STORE_APP_URL: 'https://play.google.com/store/apps/details?id=testing',
  CONTENT_API_MAX_LENGTH: 200,
  SCANCARD: 'AIzaSyBDYYFwVOTtWC8cfUIWc8z8prMOwBIxYUU',
  USER_LOCATION: 'AIzaSyAh5BacSQ5rIqdxI6prcm6VCYBo3GautsI',
  PHRASE_ID: '449da9a068bdb61fa11e7bdcfd559650',
  PHRASE_SECRET: 'fCuW0e2Q3b8MGxTmt0sEOQCLZ14K6KfCp2wUgYQN2gs',
  NPM_TOKEN: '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',
  X_HIVE_CLIENT_SECRETE: 'Zf8u4A8VEEMMXTkJHbujAsK9ZVkzsU9M',
  NGO_BASE_URL: 'https://mobile-urpay-bff-service-prod.n-go.co',
  MAINTENANCE_MSG_MODE: 'maintenance_mode_prod',
  MAINTENANCE_MSG_DOC: '052900',
  FIREBASE_COLLECTION: 'send-gift-types',
  FIREBASE_DOC_KEY: 'CKyXbqqS1bTsTQcGyp7Q',
  FIREBASE_FUNCTIONS_URL: 'getActiveBanners_prod',
  FIREBASE_QATTA_ICONS_COLLECTION: 'qatta_icons',
  FIREBASE_QATTA_ICONS_DOC_KEY: 'yAgZm0U8JVmAAiLc8nCB',
  FD_FIREBASE_COLLECTION: 'foundation_day_prod',
  FD_FIREBASE_DOC: 'iz55iVKMZbHpEXG5Mm5g',
  APP_THEME_FIREBASE_COLLECTION: 'app-theme',
  APP_THEME_FIREBASE_DOC: 'app-theme-v4.2',
  DMP_FB_FUNCTIONS_BANNER_URL: 'getActiveMarketBanners_prod',
  DMP_EGIFT_CARDS_FUNCTION_URL:
    'https://getDMPGiftOcassions-d54bvfrxjq-ey.a.run.app',
  BASE_URL_DMP: 'https://marketplace.apps.ocpryd.neoleap.com.sa',
  CTA_URL: 'https://getads-d54bvfrxjq-ey.a.run.app',
  BASE_FIREBASE_STORAGE_URL:
    'https://firebasestorage.googleapis.com/v0/b/urpay-np101.appspot.com/o',
  SAMSUNG_SERVICE_ID: 'acc5dd3cc8c14930977c21',
  SAMSUNG_ISSUER_NAME: 'urpay, URPay',
  FIREBASE_START_UP_MARKETING_BANNER_MODAL_DOC_ID: 'quWXQnu6XD8fOJA5Zlif',
  X_HIVE_CLIENT_ID: 'qjGFej5fvU3vyeMywFsvt2DaWS4pKVjr',
  SURVEY_BASE_URL: 'https://wallet.neoleap.com.sa/walletHIVE',
  FIREBASE_ERROR_COLLECTION: 'error_messages_prod',
  IS_VPN_AVAILABLE: true,
  BE_DB_PUBLIC_KEY:
    'U2FsdGVkX190oPkmSFWfwMVHoJsLWSWP77cLegSL+tnIzEVx9rjcSrrsKSXQYOnsWLzIdmFvDnuEg13uwk+6KAz8B1ZuBxTUYjoCVctzg/ZxtgMR97zpwfGJBRsjGi3DvHRIyg8AS64FgF/2eJE9HlLfAKI16ZgPdNBQIn+IzDEj+xHoIXMAx/3l3Vd0n9rORED2mlKtvJEGQQb+dAvzde9KrzyWibtNggN9Osq5XKFWUo+UkRg2NACSmvuWUr+OwHkoQC1fIZ3nLPCmIeNZ0zAxpfv25uwkZ4BY1Q93SuZ0G7X8gjsGjor/zUUPdqW+KHabYVaF6O6IjdhdG476ITbGS4HTVP/1SP6zMWbQBm5KYCyorkFuYfPkFN4Tc+mtSjaKVHyFsHzOLoOhJnDoDR/E9q1jM9GgJNDbRoE8giaJRoby/MBPzAvg4By+7/VFgl0lgJwN8fs+jnjYMUxcQ5hV7cEkqaPzgetlrH0M5qeKfYa8t3TE0gQ6qgnwdCCcjnLvXm6b7vYbFzWP+AEBHeGhKMeVBFtCJAxz0ojiHxGJ8xQQvNG8vrtwaD8bM3xAqv1mY32mvxxmdGa6pfdAI9oOzTWbNyfewbDsdriZHX7e8giOQKciUIPi37+SgYCk',
  CARDS_PUBLIC_KEY:
    'U2FsdGVkX18jeQlyFkpuRzQq4HVJAbJjDVWMnImQCCqtDAFFMMzJRu7Yf/tynZJj4jjxGmoPWFUEc+uYbZd9bicdflACpi4qEGxVT2qyQt9xshbyWbNtzF7f56DxadLxFKLUcDjtDHVdepJGo1LDn1NyfiZOL8/RPExCUZmsPsuLOJufuGJ9+TibU6LudrfE/bx1GEQ4KxEoORAg1ljiNBOdkV1GxYuQ81ykAMBaOgnKoIF5KG4GdIWjonh/wKPpSUTWkY+qG9C3+PmyHGqLLfNIjmmFY55GDiNR9LAa/+MPewyyIodmvreBg/LOtkA6eJHXzidsFGsHl3BreE89I3ROVlP3cOJYIr2miS6qneN99DMgHRHj+lcQGCmG/em9',
  URPAY_MMKV_ID: 'URPAY_MMKV_ID',
  URPAY_MMKV_ENCRYPTION_KEY: 'URPAY_MMKV_ENCRYPTION_KEY',
  OFFERS_URL: 'https://getfilteredoffers-d54bvfrxjq-ey.a.run.app/',
  RESPONSE_SIGNATURE_PUBLIC_KEY:
    '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAw5Tb4Xvpem6OZHyvMPuE\nS7dClMUpaEVRPSXhBS7wFWV2gfYqydB0YKGG+joDESz0xsi/zG3WCKUsR2LIKXcs\n89uzw+y51W2LwqJjfsIGmOaDaHJIDPacGxBdSU/5EXrkKVscOPGva8VoFEszTPgr\nU4gM7N7e/9815B7E2zRKZA4TIiaoEWF82ZkWKH9g8CDsi/YAsh7iGAJVvK7tUdua\nlQJ00kNmdaypbGCKE1whMPwP/Et7UIHUS6n4i/b+YiKKDFzlWwb9S7GtzpW70VTc\nHncaq5mhuDBYrAXapyrvzq4qoeMR2sIpNjyDPE4v+4reTBCpb1O7E3I8voZn4Vu/\nawIDAQAB\n-----END PUBLIC KEY-----',
};

let source = fs.readFileSync(ENV_FILE, 'utf8');

const replaceField = (name, value) => {
  const pattern = new RegExp(
    `^([ \\t]*)static ${name} =(?:\\s*\\[[\\s\\S]*?\\]|[^;]*);?`,
    'm'
  );
  if (!pattern.test(source)) {
    console.error(`Field not found in env.ts: ${name}`);
    process.exit(1);
  }
  source = source.replace(
    pattern,
    (_, indent) => `${indent}static ${name} = ${JSON.stringify(value)};`
  );
};

Object.entries(PROD).forEach(([name, value]) => replaceField(name, value));
replaceField('activeEnv', 'PROD');

fs.writeFileSync(ENV_FILE, source);
console.log('env.ts updated with PROD values');
