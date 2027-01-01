import AsyncStorage from '@react-native-async-storage/async-storage'
import api from '../api'
import constants from '../constants'

// AsyncStorage v3 dropped multiGet/multiSet; fall back to getMany/setMany.
const __multiGet = async (keys: string[]): Promise<any> =>
  typeof (AsyncStorage as any).multiGet === 'function'
    ? (AsyncStorage as any).multiGet(keys)
    : (async () => {
        const res = await (AsyncStorage as any).getMany(keys)
        return keys.map(k => [k, res[k] ?? null])
      })()
const __multiSet = async (pairs: [string, string][]): Promise<any> =>
  typeof (AsyncStorage as any).multiSet === 'function'
    ? (AsyncStorage as any).multiSet(pairs)
    : (AsyncStorage as any).setMany(Object.fromEntries(pairs))

export let accessToken: string | null
export let authLoading: boolean = false
export let errorMessage: string | null

export const checkAuth = async (username: string, password: string) => {
  // setAuthLoading(true)
  const result = await __multiGet([constants.Access_Token, constants.Refresh_Token, constants.Token_Expires_In])
  if (!!result && !!result[0] && !!result[0][1]) {
    const access_token = result[0]?.[1]
    // refresh_token = result[1]?.[1],
    // expires_in = result[2]?.[1]
    if (access_token) {
      // setAccessToken(access_token)
      // setAuthLoading(false)
    } else {
      await getToken(username, password)
    }
  } else {
    await getToken(username, password)
  }
}

export const getToken = (UserName: string, Password: string = '') => {
  return new Promise(async (resolve, reject) => {
    authLoading = true
    let params = {}
    if (Password.length) {
      params = {
        UserName,
        GrantType: 'password',
        Password,
      }
    } else {
      const refreshToken = await AsyncStorage.getItem(constants.Refresh_Token)
      params = {
        UserName: UserName,
        GrantType: 'refresh_token',
        refreshToken,
      }
    }
    let response: any = await api.getToken(params)
    if (response) {
      switch (response.status) {
        case 200:
          await handleGetTokenSuccess(response.data, UserName, Password)
          resolve(true)
          break
        case 400:
          // const password = await AsyncStorage.getItem(constants.Password)
          // await getToken(UserName, password ?? '')
          resolve(true)
          break
        case 403:
          handleGetTokenError(response.data)
          reject
          break
        default:
          /* Handling internal error */
          authLoading = false
          errorMessage = 'Something went wrong'
          reject
          break
      }
    } else {
      authLoading = false
      errorMessage = 'Something went wrong'
      reject
    }
  })
}

const handleGetTokenSuccess = (response: any, userName: string, password: string) => {
  return new Promise(async resolve => {
    if (!password.length) {
      password = (await AsyncStorage.getItem(constants.Password)) ?? ''
    }

    const access_token = response.access_token,
      // token_type = response.token_type,
      expires_in = response.expires_in.toString(),
      refresh_token = response.refresh_token
    await __multiSet([
      [constants.User_Name, userName],
      [constants.Password, password],
      [constants.Access_Token, access_token],
      [constants.Refresh_Token, refresh_token],
      [constants.Token_Expires_In, expires_in],
    ])
    accessToken = access_token
    authLoading = false
    errorMessage = null
    resolve(true)
  })
}

const handleGetTokenError = (response: any) => {
  console.log('handleGetTokenError', response)
  authLoading = false
  errorMessage = 'Something went wrong'
}
