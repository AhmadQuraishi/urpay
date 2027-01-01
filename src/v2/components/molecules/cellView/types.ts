import {CELL_TYPE} from 'src/v2/components/molecules/cellView/constants';
import {CHECKBOX_POS} from 'src/v2/components/atoms/checkView/constants';

export type CellType = (typeof CELL_TYPE)[keyof typeof CELL_TYPE];
export type ViewType = (typeof CHECKBOX_POS)[keyof typeof CHECKBOX_POS];

export type CellViewType = `${CellType}-${ViewType}`;
