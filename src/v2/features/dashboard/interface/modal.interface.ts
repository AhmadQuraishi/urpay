export interface IModalController {
  loadData: () => Promise<void>;
  canShow: () => boolean;
  show: () => void;
  reset?: () => void;
}
