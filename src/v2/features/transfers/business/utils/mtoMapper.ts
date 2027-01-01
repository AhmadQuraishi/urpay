/**
 * MTO metadata mapping utilities
 *
 * Maps and combines MTO lists with their metadata
 */

export interface IMTO {
  id: string;
  name: string;
  code?: string;
  [key: string]: any;
}

export interface IMTOMetadata {
  mtoId?: string;
  [key: string]: any;
}

export interface IMappedMTO extends Partial<IMTO> {
  mto?: string;
  mainMetadata?: Array<Record<string, unknown>>;
  serviceDetails?: Record<string, unknown>;
  metadata?: IMTOMetadata | Array<Record<string, unknown>>;
}

/**
 * Maps MTO list with their metadata
 *
 * Combines MTO objects with corresponding metadata by matching IDs
 */
export const mapMTOMetadata = (
  mtos: Array<IMTO | string> = [],
  mtosMetadata:
    | IMTOMetadata[]
    | Record<
        string,
        Array<{
          key: string;
          valueEn?: string;
          valueAr?: string;
          isMain?: boolean;
        }>
      > = [],
): IMappedMTO[] => {
  if (!Array.isArray(mtos)) {
    return [];
  }

  // Legacy shape: mtos is string[] and metadata is keyed object.
  if (!Array.isArray(mtosMetadata)) {
    return mtos.map((mto) => {
      if (typeof mto !== 'string') {
        const metadataList =
          (mtosMetadata as Record<string, Array<any>>)[mto.id || mto.name || ''] ||
          [];
        return {
          ...mto,
          mto: mto.code || mto.id || mto.name,
          metadata: metadataList.filter((item) => item.key !== 'SERVICE_DESC'),
          mainMetadata: metadataList.filter((item) => item.isMain),
          serviceDetails: metadataList.find((item) => item.key === 'SERVICE_DESC'),
        };
      }

      const metadataList =
        (mtosMetadata as Record<string, Array<any>>)[mto] || [];
      return {
        mto,
        metadata: metadataList.filter((item) => item.key !== 'SERVICE_DESC'),
        mainMetadata: metadataList.filter((item) => item.isMain),
        serviceDetails: metadataList.find((item) => item.key === 'SERVICE_DESC'),
      };
    });
  }

  // Create metadata map for O(1) lookup
  const metadataMap = new Map<string, IMTOMetadata>();
  mtosMetadata.forEach((metadata) => {
    if (metadata?.mtoId) {
      metadataMap.set(metadata.mtoId, metadata);
    }
  });

  // Combine MTO with metadata
  return mtos.map((mto) => {
    if (typeof mto === 'string') {
      return {
        mto,
        metadata: metadataMap.get(mto),
      };
    }

    return {
      ...mto,
      mto: mto.code || mto.id || mto.name,
      metadata: metadataMap.get(mto.id) || metadataMap.get(mto.name),
    };
  });
};

