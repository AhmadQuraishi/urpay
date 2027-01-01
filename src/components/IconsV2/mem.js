import {Util} from 'urpay/utils';

const RNFS = require('react-native-fs');

class mem {
  constructor() {
    this.memory = [];
    setImmediate(async () => {
      let map = {};
      const dirs = [
        {name: 'icons', prefix: ''},
        {name: 'images', prefix: 'img#'},
      ];
      for (const file of dirs) {
        let result = [];
        if (Util.Functions.IsIOS()) {
          result = await RNFS.readDir(
            RNFS.MainBundlePath + `/assets/src/assets/${file.name}`
          );
        } else {
          result = await RNFS.readDirAssets(file.name);
        }

        if (result.length > 0) {
          result.forEach((item, index) => {
            const key =
              file.prefix +
              item.name.slice(0, item.name.indexOf('.')).toLocaleLowerCase();
            map[key] = item;

            if (key.includes('#')) {
              const pathKey = key.slice(key.indexOf('#') + 1);
              if (!map[pathKey]) {
                map[key.slice(key.indexOf('#') + 1)] = item;
              } else {
                console.warn(
                  'Be careful there are icons found in two folders ',
                  key,
                  pathKey
                );
              }
            }
          });
        }
      }
      this.set('NATIVE_ASSETS', map);
    });
  }

  get = (key) => this.memory[key] || null;

  set = (key, val) => {
    this.memory[key] = val;
  };
}

export default new mem();
