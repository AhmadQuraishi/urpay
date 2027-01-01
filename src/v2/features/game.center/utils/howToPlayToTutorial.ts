import type {IHowToPlay} from '../api/types';
import type {GameTutorial} from '../types';
import languageUtil from 'urpay/utils/languageUtil';
import GameCenterConfig from './config';


export function mapHowToPlayToTutorial(howToPlay: IHowToPlay): GameTutorial {

  const rawSections: any[] =
    Array.isArray((howToPlay as any).instructions?.instructions)
      ? (howToPlay as any).instructions.instructions
      : Array.isArray((howToPlay as any).instructions)
      ? (howToPlay as any).instructions
      : [];

  const sections = rawSections.map((section: any) => ({
    sectionTitle: section?.title ?? '',
    tips: (section?.instructions ?? []).map((tip: any) => ({
      title: tip?.title ?? '',
      description: tip?.subtitle ?? '',
      iconUrl: tip?.iconUrl,
    })),
  }));

  const configInstance = GameCenterConfig.getInstance();
  const isGameStarted = configInstance.isGameStarted();

  return {
    title: howToPlay.title ?? '',
    subtitle: howToPlay.description ?? '',
    headerText: languageUtil.translate(howToPlay.header),
    backgroundImage: howToPlay.backgrundImage,
    foregroundStartedImage: howToPlay.forgroundStartedImage,
    foregroundNotStartedImage: howToPlay.forgroundNotStartedImage,
    isGameStarted,
    sections,
  };
}
