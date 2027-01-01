import {Util} from 'urpay/utils';
import RNFS from 'react-native-fs';

interface AssetItem {
  name: string;
  path: string;
  size: number;
  isFile: () => boolean;
  isDirectory: () => boolean;
}

type AssetMap = Record<string, AssetItem>;

class Mem {
  private memory: Record<string, any>;
  private subscribers: Record<string, Array<(val: any) => void>>;

  constructor() {
    this.memory = {};
    this.subscribers = {};
    setImmediate(async () => {
      const map: AssetMap = {};
      const dirs = [
        {name: 'icons', prefix: ''},
        {name: 'images', prefix: 'img#'},
      ];

      for (const file of dirs) {
        let result: AssetItem[] = [];

        if (Util.Functions.IsIOS()) {
          result = await RNFS.readDir(
            `${RNFS.MainBundlePath}/assets/src/assets/${file.name}`
          );
        } else {
          result = await RNFS.readDirAssets(file.name);
        }

        if (result.length > 0) {
          result.forEach((item) => {
            const key =
              file.prefix +
              item.name.slice(0, item.name.indexOf('.')).toLowerCase();
            map[key] = item;

            if (key.includes('#')) {
              const pathKey = key.slice(key.indexOf('#') + 1);
              if (!map[pathKey]) {
                map[pathKey] = item;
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

  get = <T = any>(key: string): T | null => {
    return this.memory[key] ?? null;
  };

  set = (key: string, val: any): void => {
    this.memory[key] = val;
    const subs = this.subscribers[key];
    if (subs) {
      subs.forEach((cb) => cb(val));
    }
  };

  subscribe = (key: string, cb: (val: any) => void): (() => void) => {
    if (!this.subscribers[key]) {
      this.subscribers[key] = [];
    }
    this.subscribers[key].push(cb);
    return () => {
      this.subscribers[key] = (this.subscribers[key] || []).filter(
        (fn) => fn !== cb
      );
    };
  };
}

export default new Mem();
