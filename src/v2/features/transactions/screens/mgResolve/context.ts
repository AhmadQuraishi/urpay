import {createContext} from 'react';
import {IMgResolveStates} from './types';

export const MgResolveContext = createContext<IMgResolveStates | null>(null);

