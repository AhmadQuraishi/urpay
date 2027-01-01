import { Platform } from 'react-native';
import RNFS from 'react-native-fs';
import { generatePDF } from 'react-native-html-to-pdf';
import Share from 'react-native-share';
import { Util } from 'src/util';
import { getLightTheme } from 'src/Theme/util';
import type { AppStylesV2Type } from 'src/AppV2.style';
import {
  buildPersonalDataStatement,
  PersonalDataStatement,
} from '../features/dataManagement/screens/personalInfo/pdf.ts';

let generationId = 0;

const readStatementAsset = (path: string, encoding: 'base64' | 'utf8') =>
  Platform.OS === 'android'
    ? RNFS.readFileAssets(path, encoding)
    : RNFS.readFile(
        `${RNFS.MainBundlePath}/assets/src/assets/${path}`,
        encoding
      );

const socialIconUri = (svg: string, color: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    svg.replace(/fill="white"/g, `fill="${color}"`)
  )}`;

const readStatementStamp = async () => {
  const path = 'images/NeoleapStamp.png';
  const exists = await (Platform.OS === 'android'
    ? RNFS.existsAssets(path)
    : RNFS.exists(`${RNFS.MainBundlePath}/assets/src/assets/${path}`));
  if (!exists) {
    Util.Functions.Logging('PERSONAL_DATA_PDF_STAMP_UNAVAILABLE', 'info');
    return undefined;
  }
  return readStatementAsset(path, 'base64');
};

export const generatePersonalDataStatement = async (
  statement: PersonalDataStatement
): Promise<string> => {
  const AppStylesV2: AppStylesV2Type = getLightTheme();
  const [logo, stamp, instagram, x] = await Promise.all([
    readStatementAsset('icons/RevampLogoWithText.svg', 'base64'),
    readStatementStamp(),
    readStatementAsset('icons/Instagram.svg', 'utf8'),
    readStatementAsset('icons/Xlogo.svg', 'utf8'),
  ]);
  const assets = {
    logo,
    stamp,
    instagram: socialIconUri(instagram, AppStylesV2.content_paragraph),
    x: socialIconUri(x, AppStylesV2.content_paragraph),
  };
  const fileName = `urpay-personal-data-${Date.now()}-${++generationId}-`;
  const directory =
    Platform.OS === 'ios'
      ? RNFS.TemporaryDirectoryPath
      : RNFS.CachesDirectoryPath;

  try {
    const options = {
      fileName,
      width: 595,
      height: 842,
      padding: 0,
      shouldPrintBackgrounds: true,
      bgColor: AppStylesV2.background_light,
    };
    for (const scale of [1, 0.9, 0.8, 0.7]) {
      const result = await generatePDF({
        ...options,
        html: buildPersonalDataStatement(statement, assets, AppStylesV2, scale),
      });
      if (!result.filePath || !(await RNFS.exists(result.filePath))) {
        throw new Error('PERSONAL_DATA_PDF_EMPTY');
      }
      const pageCount = Number(result.numberOfPages);
      if (!Number.isInteger(pageCount) || pageCount < 1) {
        throw new Error('PERSONAL_DATA_PDF_INVALID_PAGE_COUNT');
      }
      if (pageCount !== 1) {
        await removePersonalDataStatement(result.filePath);
        continue;
      }
      const file = await RNFS.stat(result.filePath);
      if (!file.isFile() || Number(file.size) <= 0) {
        throw new Error('PERSONAL_DATA_PDF_EMPTY');
      }
      return result.filePath;
    }
    throw new Error('PERSONAL_DATA_PDF_SINGLE_PAGE_REQUIRED');
  } catch (error) {
    // Android appends a random suffix; also remove partial files on failure.
    const files = await RNFS.readDir(directory);
    await Promise.all(
      files
        .filter(
          (file) =>
            file.isFile() &&
            file.name.startsWith(fileName) &&
            file.name.endsWith('.pdf')
        )
        .map((file) => RNFS.unlink(file.path))
    );
    throw error;
  }
};

export const removePersonalDataStatement = async (filePath: string) => {
  if (await RNFS.exists(filePath)) {
    await RNFS.unlink(filePath);
  }
};

export const exportPersonalDataStatement = (filePath: string) =>
  Share.open({
    url: `file://${filePath}`,
    type: 'application/pdf',
    filename: 'urpay-personal-data',
    failOnCancel: false,
    useInternalStorage: true,
    // ...(Platform.OS === 'ios' ? { saveToFiles: true } : {}),
  });
