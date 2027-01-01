type TitleType = {
  ar: string;
  en: string;
};

export type MarkerType = {
  latitude: number;
  longitude: number;
  title: TitleType;
};

export type WalkConfigType = {
  id: number;
  startAt: string;
  endAt: string;
  durationInMinutes: number;
  stopWalkingTimeout: number;
  locationsRequired: boolean;
  guidelines: string[];
  locations: MarkerType[];
  leaderboardLimits: number;
};

export default function createProxyConfig(config: WalkConfigType) {
  return new Proxy(config, {
    get(target, prop) {
      return target[prop];
    },
  });
}
