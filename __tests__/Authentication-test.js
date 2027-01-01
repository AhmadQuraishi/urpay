/**
 * @format
 */

import 'react-native';
import axios from 'axios';
import Env from '../env';

// Prelogin Test
const header = {
  'X-App-Version': '4.1.15.405',
  'X-Client-Id': '1278490422',
  'X-Client-Secret': '64',
  'X-Content-Type': 'application/json;charset=UTF-8',
  'X-Device-Id': '84E4E4C8-CDC4-43A1-A391-1F165169DC37',
  'X-Device-Name': 'ios v17.2',
  'X-Device-Platform': 'IOS',
  'X-Device-Token':
    'eyJ4NXQiOiJNemhoWmpRNU9EQTBOek15TlRKbFptUTBaalpqTlRaak9HUXdOV0l3WlRRNVpUTXdabVkwT1RRM1pESXhOekE1TlRSaFl6QmxPR0U1TVRaalltRTRPUSIsImtpZCI6Ik16aGhaalE1T0RBME56TXlOVEpsWm1RMFpqWmpOVFpqT0dRd05XSXdaVFE1WlRNd1ptWTBPVFEzWkRJeE56QTVOVFJoWXpCbE9HRTVNVFpqWW1FNE9RX1JTMjU2IiwiYWxnIjoiUlMyNTYifQ.eyJzdWIiOiIyMTI0NTg3Nzg5IiwiYXV0IjoiQVBQTElDQVRJT05fVVNFUiIsImlzcyI6Imh0dHBzOlwvXC9zaXQuaWRhbS5hcmIuY29tOjk0NDNcL29hdXRoMlwvdG9rZW4iLCJhdWQiOiJKOHZ1ODNyREN5YXRSZkt2TDVnWndOSlNmTzhhIiwidXNlcl9yb2xlIjoiY29uc3VtZXIiLCJuYmYiOjE3MDk2Mzg5ODYsInVzZXJfaWQiOiI3NzZkZWNlNS04YTMxLTQ4YWEtOWVlNy1jYzE0YWJlNDAzNTAiLCJhenAiOiJKOHZ1ODNyREN5YXRSZkt2TDVnWndOSlNmTzhhIiwic2NvcGUiOiJjb25zdW1lcl9kZXZpY2VfcmVnIGRpZF84NEU0RTRDOC1DREM0LTQzQTEtQTM5MS0xRjE2NTE2OURDMzcgdWlkX3JvbGUiLCJwYXJ0eV9pZCI6IjE4MjUwIiwiZXhwIjoxNzEyMjMwOTg2LCJpYXQiOjE3MDk2Mzg5ODYsImp0aSI6IjY1NzM2MTU3LWZkZDEtNDVjZC05MmY0LThhOTJiZWVkZDExNiJ9.k2CtlucNH2gRs8bwAXpBtSfK59E_BMkWEqIsbNI5lRlplaOOmxScW8TseD-nRghzDwtac8dwHB2H22PSDDkekuz_mmkTDZoNsX8_4BnXe7i1hLTky5h79jXnSFV9i3H5_ovh4btgSLcOs5WYM0Uwo_WhKuaTvUYnJVuAn4CZsUfSgr-Zc31RX9ykqrjdJ7IMFA4N9Hui0kUdhD0ne7ZX_SDNInOtiXYpLSdOFY3dBAZ2ciNOWwrrzeC5XVES4P1teaHXCGFF8O6sYi6huuyN0EXUZ4oMYhU1AXNil-b4pdXxuIFjxIQk-SoSFhQyHpv0i3AZ6hOy-y3Eu3gHfwsJLA',
  'X-Latitude': 24.774265,
  'X-Longitude': 46.738586,
  'X-Principle-Type': 'consumer',
  'X-Request-Id': 'b91e8514-db91-11ee-9fa3-cd64b770bd65',
  'X-Session-Language': 'EN',
  strapi_token: '',
  'x-fp-latitude': 24.774265,
  'x-fp-longitude': 46.738586,
};

const mobileNumber = '536754813';
const mobileNumberPoi = `+966${mobileNumber}`;
const poiNumber = '2476451584';

describe('Authentication', () => {
  it('PreLogin Test ', async () => {
    try {
      const response = await axios.post(
        `${Env.base_url_1}/v1/authentication/consumers/pre-login`,
        {
          poi: {poiNumber: poiNumber, poiType: 'IQA'},
          mobileNumber: mobileNumberPoi,
        },
        {headers: header}
      );

      global.requestId = response.data?.header?.requestId;
      expect(response.data?.header?.status?.code).toBe('I000000');
    } catch (e) {
      console.log(e);
      expect(e.code).toBe('ENOTFOUND');
    }
  });

  it('Generate Code', async () => {
    try {
      const response = await axios.post(
        `${Env.base_url_1}/v1/otp/generate`,
        {
          mobileNumber: mobileNumberPoi,
          purpose: '002',
        },
        {
          headers: {
            ...header,
            'x-request-id': global.requestId,
          },
        }
      );

      global.OTPToken = response.headers['x-otp-token'];
      expect(response.data.header.status.code).toBe('I000000');
    } catch (e) {
      expect(e.response.status).toBe(401);
    }
  });

  it("Verify api ('OTP')", async () => {
    const response = await axios.post(
      `${Env.base_url_1}/v1/otp/verify`,
      {
        mobileNumber: mobileNumberPoi,
        otp: '1234',
        otpReference: 'a26436c4-c112-4fec-a0ae-fdac93464bf4',
        parameters: {},
        purpose: '002',
      },
      {
        headers: {
          ...header,
          'x-otp-token': global.OTPToken,
        },
      }
    );

    console.log(response);
    expect(response.header.status.code).toBe('I000000');
    expect(response.header.status.code).toBe('I000000');
  });
});

// curl -v -X POST 'https://walletsit.neoleap.com.sa/walletapp/v1/authentication/consumers/pre-login' -H 'Content-Type: application/json' -H 'x-device-platform: IOS' -H 'x-latitude: 24.705742' -H 'Accept: application/json, text/plain, */*' -H 'x-session-language: EN' -H 'strapi_token: ' -H 'x-fp-longitude: 46.679297' -H 'x-device-name: ios v17.2' -H 'x-fp-latitude: 24.705742' -H 'x-request-id: 25b42a23-db8d-11ee-8698-c3af794b8859' -H 'x-content-type: application/json;charset=UTF-8' -H 'x-client-id: 1278490422' -H 'x-app-version: 4.2.1.405' -H 'x-longitude: 46.679297' -H 'x-device-id: 5BE729B1-2EEB-48A0-96D3-BCCEEF0AFDC0' -H 'Cookie: TS01dd0481=01966ba99ea0d1376805110cf3fb61fa569fd36585f3cb40209b92daaefab1f86192c9d9e002bcaac20315ad0630c71f3bdf351dcb; TS01dd0481028=019eb3f5602b777e2fd4643f5779b40ad5d46d227ec7bc618c2486a5299fde0ed3e032be21f9a71d5c0c166c0b76345595e5f31fd3' -H 'x-client-secret: 64' -d '{"poi":{"poiNumber":"2476451584","poiType":"IQA"},"mobileNumber":"+966536754813"}'
