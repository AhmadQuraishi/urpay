// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, Modal} from 'react-native';

import {ActivityIndicator} from '../ActivityIndicator';
import {useStyle} from 'src/Theme/useStyle';
import style from './style';

type Props = {
  visible: boolean;
  onModalHide?: () => void;
  showViewLoader?: boolean;
};

export const Loader = (props: Props) => {
  const styles = useStyle(style);

  return props.showViewLoader ? (
    <>
      {props.visible ? (
        <>
          <View
            {...getTestId('View.72d0e4a7-f217-4434-8b4e-d33b557dbb32')}
            style={styles.showLoaderContainerBack}>
            <View
              {...getTestId('View.a35fb7b9-ebb1-4abf-a6ab-57254e2e37d3')}
              style={styles.mainContainer}>
              <View
                {...getTestId('View.6e7280a4-f52c-4a24-ab43-fa75ad4aff73')}
                style={styles.insideContainer}>
                <ActivityIndicator
                  {...getTestId(
                    'ActivityIndicator.c0b1f7f4-f58d-43e3-9ec6-882fb6fc3652'
                  )}
                  size={'small'}
                />
              </View>
            </View>
          </View>
          <View
            {...getTestId('View.decfd8f1-974a-4dda-95a0-d150f027501f')}
            style={styles.showLoaderContainerFront}>
            <View
              {...getTestId('View.092b6405-0b2f-41f9-97f4-f813d01c0fdf')}
              style={styles.mainContainer}>
              <View
                {...getTestId('View.a315029b-55cd-448c-94f6-01b09d70305d')}
                style={styles.insideContainer}>
                <ActivityIndicator
                  {...getTestId(
                    'ActivityIndicator.82fd5927-f3cd-4583-93b5-ee343cc71add'
                  )}
                  size={'small'}
                />
              </View>
            </View>
          </View>
        </>
      ) : null}
    </>
  ) : (
    <Modal
      {...getTestId('Modal.2bd44d92-e1de-46c3-9c7b-8c02cbe652a5')}
      visible={props.visible}
      statusBarTranslucent={true}
      onModalHide={props.onModalHide ? props.onModalHide : undefined}
      transparent={props.visible}
      hardwareAccelerated={true}>
      <View
        {...getTestId('View.0f974141-6e46-44c8-b16a-da15e6cda466')}
        style={styles.mainContainer}>
        <View
          {...getTestId('View.757adb4c-5d28-4bdc-9e0a-851c0bf9bf16')}
          style={styles.insideContainer}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.6f52b864-04af-4a4a-9364-e8e5da4745db'
            )}
            size={'small'}
          />
        </View>
      </View>
    </Modal>
  );
};
