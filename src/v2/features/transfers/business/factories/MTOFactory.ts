/**
 * MTO Factory
 *
 * Simple factory that only returns MTO adapters.
 * All orchestration logic has been moved to hooks/utils/controllers.
 *
 * This factory provides:
 * - Adapter retrieval via getAdapter()
 * - Basic MTO utilities (normalize, map, check)
 *
 * For orchestration logic (validation, estimation, execution), use:
 * - Hooks: useTransferValidation, useTransferExecution, useMTOsWithEstimates
 * - Utils: transferOrchestration, mtoEstimation
 */

import {MTO} from '../types';
import {IMTOAdapter} from '../adapters/base/IMTOAdapter';
import {WUAdapter} from '../adapters/WUAdapter';
import {H2HAdapter} from '../adapters/H2HAdapter';
import {TransFastAdapter} from '../adapters/TransFastAdapter';
import {MoneyGramAdapter} from '../adapters/MoneyGramAdapter';
import {RiaAdapter} from '../adapters/RiaAdapter';
import {WUService} from '../services/mto/WUService';
import {H2HService} from '../services/mto/H2HService';
import {TransFastService} from '../services/mto/TransFastService';
import {MoneyGramService} from '../services/mto/MoneyGramService';
import {RiaService} from '../services/mto/RiaService';

const SUPPORTED_MTOS: MTO[] = [
  MTO.WesternUnion,
  MTO.MoneyGram,
  MTO.H2H,
  MTO.TransFast,
  MTO.Ria,
];

/**
 * MTO Factory
 *
 * Manages and returns MTO adapters.
 * All business orchestration logic is in hooks/utils.
 */
export class MTOFactory {
  private adapters: Map<MTO, IMTOAdapter> = new Map();

  /**
   * Get MTO adapter for the given MTO ID
   * This is the primary method - use adapters directly for all operations
   */
  getAdapter(mtoId: string): IMTOAdapter {
    const mto = this.mapMtoIdToEnum(mtoId);
    return this.getAdapterByEnum(mto);
  }

  /**
   * Get adapter by MTO enum (internal use)
   */
  private getAdapterByEnum(mto: MTO): IMTOAdapter {
    if (this.adapters.has(mto)) {
      return this.adapters.get(mto)!;
    }

    try {
      const adapter = this.createAdapter(mto);
      this.adapters.set(mto, adapter);
      return adapter;
    } catch (error) {
      console.error(`Failed to create adapter for MTO: ${mto}`, error);
      throw error;
    }
  }

  /**
   * Map MTO constant (string) to MTO enum
   * Utility method for type conversion
   */
  mapMtoConstantToEnum(mtoId: string | undefined): MTO {
    return this.mapMtoIdToEnum(mtoId);
  }

  /**
   * Map MTO ID string to MTO enum
   * Iterates all supported adapters using their recognizeMTOId (backed by getMTOKeys).
   */
  private mapMtoIdToEnum(mtoId: string | undefined): MTO {
    if (!mtoId) {
      throw new Error('MTO ID is undefined or empty');
    }

    for (const supported of SUPPORTED_MTOS) {
      try {
        const adapter = this.getAdapterByEnum(supported);
        if (adapter.recognizeMTOId(mtoId)) {
          return adapter.getMTOEnum();
        }
      } catch (error) {
        console.warn(`Failed to create adapter for ${supported}:`, error);
        continue;
      }
    }

    throw new Error(`Unknown MTO: ${mtoId}`);
  }

  /**
   * Normalize MTO ID to standard format
   * Utility method for ID normalization
   * Uses direct string matching to avoid adapter creation during initialization
   */
  normalizeMtoId(mtoId: string | undefined): string {
    if (!mtoId) {
      return '';
    }
    try {
      return String(this.mapMtoIdToEnum(mtoId));
    } catch {
      return String(mtoId).trim();
    }
  }

  /**
   * Check if MTO ID is Western Union
   * Utility method for MTO identification
   */
  isWesternUnionMTO(mtoId: string | undefined): boolean {
    if (!mtoId) {
      return false;
    }
    try {
      const adapter = this.getAdapterByEnum(MTO.WesternUnion);
      return adapter.recognizeMTOId(mtoId);
    } catch (error) {
      console.error('Error checking Western Union MTO:', error);
      return false;
    }
  }

  /**
   * Create adapter instance with error handling
   */
  private createAdapter(mto: MTO): IMTOAdapter {
    try {
      switch (mto) {
        case MTO.WesternUnion:
          return new WUAdapter(new WUService());
        case MTO.TransFast:
          return new TransFastAdapter(new TransFastService());
        case MTO.H2H:
          return new H2HAdapter(new H2HService());
        case MTO.MoneyGram:
          return new MoneyGramAdapter(new MoneyGramService());
        case MTO.Ria:
          return new RiaAdapter(new RiaService());
        default:
          throw new Error(`Unsupported MTO: ${mto}`);
      }
    } catch (error) {
      console.error(`Error creating adapter for ${mto}:`, error);
      throw error;
    }
  }

  /**
   * Clear cached adapters
   * Useful for testing or resetting state
   */
  clear(): void {
    this.adapters.clear();
  }
}

/**
 * Singleton instance of MTOFactory
 * Use this instance throughout the application
 */
export const mtoFactory = new MTOFactory();
