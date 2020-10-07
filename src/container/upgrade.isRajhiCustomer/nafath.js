// @flow
import * as React from 'react';
import {View} from 'react-native';
import {WebView} from "react-native-webview";
import JWTDecode from 'jwt-decode';
import {AppHeader} from "../../components/AppHeader";


type Props = {
    url: string | null,
    close: ()=>void,
};
export const Nafath = (props: Props) => {

    const _onLoad = React.useCallback((state) => {
        console.log(state);

        if (state && state.url && state.url === "https://iambeta.elm.sa/authservice/authorize/callback" || state.url.includes("https://aowuat.alrajhibank.com.sa/nafazintegration/callBackMobileURL")) {
            const data = JWTDecode(`eyJhbGciOiJSUzI1NiJ9.eyJzdWIiOiIxMDIwMTkxMzU3IiwiZW5nbGlzaE5hbWUiOiJNaXNoYXJpIE1vaGFtbWVkIE11YXRoIEtoYWxpZCIsImFyYWJpY0ZhdGhlck5hbWUiOiLZhdit2YXYryIsImVuZ2xpc2hGYXRoZXJOYW1lIjoiTW9oYW1tZWQiLCJnZW5kZXIiOiJNYWxlIiwiaXNzIjoiaHR0cHM6XC9cL3d3dy5pYW0uZ292LnNhXC91c2VyYXV0aCIsImNhcmRJc3N1ZURhdGVHcmVnb3JpYW4iOiJUaHUgTm92IDE2IDAwOjAwOjAwIEFTVCAyMDE3IiwiZW5nbGlzaEdyYW5kRmF0aGVyTmFtZSI6Ik11YXRoIiwidXNlcmlkIjoiMTAyMDE5MTM1NyIsImlkVmVyc2lvbk5vIjoiNCIsImFyYWJpY05hdGlvbmFsaXR5Ijoi2KfZhNi52LHYqNmK2Kkg2KfZhNiz2LnZiNiv2YrYqSIsImFyYWJpY05hbWUiOiLZhdi02KfYsdmKINmF2K3ZhdivINmF2LnYp9iwINiu2KfZhNivIiwiYXJhYmljRmlyc3ROYW1lIjoi2YXYtNin2LHZiiIsIm5hdGlvbmFsaXR5Q29kZSI6IjExMyIsImlxYW1hRXhwaXJ5RGF0ZUhpanJpIjoiMTQ0OFwvMDlcLzExIiwiZXhwIjoxNjAyMDkwNTc1LCJsYW5nIjoiZW4iLCJpYXQiOjE2MDIwOTA0MjUsImp0aSI6Imh0dHBzOlwvXC9pYW1iZXRhLmVsbS5zYSw5NGRhMTM4Yy0wOGJmLTExZWItYjRjMi0wYTBiMjI2YjAwMDAiLCJpcWFtYUV4cGlyeURhdGVHcmVnb3JpYW4iOiJUaHUgRmViIDE4IDAwOjAwOjAwIEFTVCAyMDI3IiwiaWRFeHBpcnlEYXRlR3JlZ29yaWFuIjoiVGh1IEZlYiAxOCAwMDowMDowMCBBU1QgMjAyNyIsImlzc3VlTG9jYXRpb25BciI6IiIsImRvYkhpanJpIjoiMTQwMlwvMDFcLzAxIiwiY2FyZElzc3VlRGF0ZUhpanJpIjoiMTQzOVwvMDJcLzI3IiwiZW5nbGlzaEZpcnN0TmFtZSI6Ik1pc2hhcmkiLCJpc3N1ZUxvY2F0aW9uRW4iOiIiLCJhcmFiaWNHcmFuZEZhdGhlck5hbWUiOiLZhdi52KfYsCIsImF1ZCI6Imh0dHBzOlwvXC9hb3d1YXQuYWxyYWpoaWJhbmsuY29tLnNhIiwibmJmIjoxNjAyMDkwMjc1LCJuYXRpb25hbGl0eSI6IlNhdWRpIEFyYWJpYSIsImRvYiI6IldlZCBPY3QgMjggMDA6MDA6MDAgQVNUIDE5ODEiLCJlbmdsaXNoRmFtaWx5TmFtZSI6IktoYWxpZCIsImlkRXhwaXJ5RGF0ZUhpanJpIjoiMTQ0OFwvMDlcLzExIiwiYXNzdXJhbmNlX2xldmVsIjoiIiwiYXJhYmljRmFtaWx5TmFtZSI6Itiu2KfZhNivIn0.SlHs1j6888Lu3PhpgrhrkL3-_QrRmmxBpNX6L0h8FTvLhn_nuMtluoHOjxQLY25njlHsIkM09gfMBBPcCACwD4IS-GsP7TzcGUv2DAdJ05lsLSwOnZBla6tXBA_sWwq50DKYVBygySGtUA6FgR2nXpFvIIqJdSI98FMde9hRQQ6pp7em3TcVfVpDeYRH0Glgx-QYxhcqLEI8A3Nr0nVDM8S8rr8FN__heGN1mn2fuXRDlhLFZL_D7hFdwul2uJZ_wZ2t0cUfpyFpaydlDs4UI-S_W5UUSrY9hqpvtIxmbbvs8PrZUbNjfWKHcbMB-SmkFnTTH221-Ux6C4FixprMCg`);
            props.close(true, data);
        }
    }, []);

    return (
        <View style={{flex: 1}}>
            <AppHeader headerText={'Nafath'} leftIcon={{icon: 'Cancel', action: props.close}}/>
            {props.url !== null &&
            <WebView source={{uri: props.url}} onNavigationStateChange={_onLoad} bounces={false}/>}
        </View>
    )
}
