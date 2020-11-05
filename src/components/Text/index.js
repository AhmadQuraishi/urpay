// @flow
import React, {Component} from 'react';
import {Text as ReactText} from 'react-native';
import style from './style';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

export type textTypes =
    'header-title'
    | 'subtitle'
    | 'button'
    | 'nav-text'
    | 'subtext'
    | 'label'
    | 'des'
    | 'normal'
    | 'header-cta'
    | 'h1-r'
    | 'h1-t'
    | 'h1-b'
    | 'h2-r'
    | 'h2-t'
    | 'h2-b'
    | 'h3-r'
    | 'h3-t'
    | 'h3-b'
    | 'h4-r'
    | 'h4-t'
    | 'h4-b';

type Props = {
    type: textTypes,
    style: *,
    children: *
};

class Text extends Component<Props> {

    fontStyle(): Array<*> {
        switch (this.props.type) {
            case 'button':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_button)}, style.bold]);
            case 'des':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_desc)}]);
            case 'header-cta':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_header_cta)}]);
            case 'nav-text':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_nav)}]);
            case 'subtext':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_sub_text)}]);
            case 'subtitle':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_sub_title)}]);
            case 'header-title':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_header_title)}]);
            case 'label':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_label)}]);
            case 'normal':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_normal)}]);
            case 'h1-b':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_h1)}, style.bold]);
            case 'h1-r':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_h1)}, style.regular]);
            case 'h1-t':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_h1)}, style.light]);
            case 'h2-b':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_h2)}, style.bold]);
            case 'h2-r':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_h2)}, style.regular]);
            case 'h2-t':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_h2)}, style.light]);
            case 'h3-b':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_h3)}, style.bold]);
            case 'h3-r':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_h3)}, style.regular]);
            case 'h3-t':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_h3)}, style.light]);
            case 'h4-b':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_h4)}, style.bold]);
            case 'h4-r':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_h4)}, style.regular]);
            case 'h4-t':
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_h4)}, style.light]);
            default:
                return ([{fontSize: Util.Functions.FontSize(AppStyles.text_normal)}]);
        }
    }


    render() {
        const {style, ...rest} = this.props;
        return (
            <ReactText {...rest} style={[...this.fontStyle(), style]}>
                {this.props.children}
            </ReactText>
        );
    }
}

export default Text



