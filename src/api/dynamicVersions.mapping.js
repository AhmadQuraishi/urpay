import type {APIResponseStructureType} from '../util/types';
import type {
  DynamicVersionsReqType,
  DynamicVersionsResType,
} from './dynamicVersions.types';
class DynamicVersionsMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  dynamicVersionsReq(req: DynamicVersionsReqType) {
    return {
      channelId: req.channelId,
      lang: req.lang,
      localization: req.localization,
      ...(req.persona
        ? {
            persona: {
              age: req.persona.age,
              poiNumber: req.persona.poiNumber,
              lightTheme: {
                id: req.lightTheme?.id,
                version: req.lightTheme?.version,
              },
              darkTheme: {
                id: req.darkTheme?.id,
                version: req.darkTheme?.version,
              },
            },
          }
        : {}),
    };
  }

  dynamicVersionsRes(res: DynamicVersionsResType) {
    const mapTheme = (theme) => {
      if (!theme) {
        return undefined;
      }

      try {
        const mapped = {
          id: theme.id,
          version: theme.version,
          splash: theme.splash,
          header: theme.header,
          splashes: theme.splashes,
          headers: theme.headers,
          colors: {},
        };

        const colors = theme.published_colors;

        for (let i = 1; i <= 4; i++) {
          mapped.colors[`primary_color_${i}`] =
            colors.primary_colors[`color${i}`];
        }
        for (let i = 1; i <= 8; i++) {
          mapped.colors[`secondary_color_${i}`] =
            colors.secondary_colors[`color${i}`];
        }
        for (let i = 1; i <= 5; i++) {
          mapped.colors[`supporting_color_${i}`] =
            colors.support_colors[`color${i}`];
        }
        for (let i = 1; i <= 10; i++) {
          mapped.colors[`base_color_${i}`] = colors.base_colors[`color${i}`];
        }
        for (let i = 1; i <= 4; i++) {
          mapped.colors[`indication_color_${i}`] =
            colors.indication_colors[`color${i}`];
        }
        for (let i = 1; i <= 8; i++) {
          mapped.colors[`body_bg_color_${i}`] =
            colors.body_bg_colors[`color${i}`];
        }
        for (let i = 1; i <= 6; i++) {
          mapped.colors[`gradient_color_${i}`] =
            colors.gradient_colors[`color${i}`];
        }

        return mapped;
      } catch (error) {
        console.error('dynamicVersionsRes', error);
      }
    };

    return {
      localization: res.localization,
      persona: res.persona
        ? {
            id: res.persona.id,
            lightTheme: mapTheme(res.persona.light_theme),
            darkTheme: mapTheme(res.persona.dark_theme),
          }
        : {},
    };
  }
}
export default DynamicVersionsMapping;
