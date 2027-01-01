// @flow

import {useCallback, useState} from 'react';

type UsePoliticalToggleParams = {
  initialRelated?: boolean,
  initialType?: string | null,
  isModalEntitled?: boolean,
};

type UsePoliticalToggleReturn = {
  isPoliticallyRelated: boolean,
  politicalRelationType: string | null,
  pendingPoliticalRelationType: string | null,
  showPoliticalModal: boolean,
  setPendingPoliticalRelationType: (value: string | null) => void,
  setPoliticalRelationType: (value: string | null) => void,
  openPoliticalModal: () => void,
  closePoliticalModal: () => void,
  onPoliticalToggle: () => void,
  onPoliticalCancel: () => void,
  onPoliticalSave: () => void,
};

export const usePoliticalToggle = ({
  initialRelated = false,
  initialType = null,
  isModalEntitled = true,
}: UsePoliticalToggleParams = {}): UsePoliticalToggleReturn => {
  const [isPoliticallyRelated, setIsPoliticallyRelated] =
    useState<boolean>(initialRelated);
  const [politicalRelationType, setPoliticalRelationType] =
    useState<?string>(initialType);
  const [pendingPoliticalRelationType, setPendingPoliticalRelationType] =
    useState<?string>(initialType);
  const [showPoliticalModal, setShowPoliticalModal] =
    useState<boolean>(false);

  const openPoliticalModal = useCallback((): void => {
    setPendingPoliticalRelationType(politicalRelationType);
    setShowPoliticalModal(true);
  }, [politicalRelationType]);

  const closePoliticalModal = useCallback((): void => {
    setShowPoliticalModal(false);
  }, []);

  const onPoliticalToggle = useCallback((): void => {
    if (isPoliticallyRelated) {
      setIsPoliticallyRelated(false);
      setPoliticalRelationType(null);
      setPendingPoliticalRelationType(null);
      setShowPoliticalModal(false);
      return;
    }
    if (!isModalEntitled) {
      setIsPoliticallyRelated(true);
      return;
    }
    openPoliticalModal();
  }, [isPoliticallyRelated, isModalEntitled, openPoliticalModal]);

  const onPoliticalCancel = useCallback((): void => {
    if (!politicalRelationType) {
      setIsPoliticallyRelated(false);
    }
    setPendingPoliticalRelationType(politicalRelationType);
    setShowPoliticalModal(false);
  }, [politicalRelationType]);

  const onPoliticalSave = useCallback((): void => {
    if (!pendingPoliticalRelationType) return;
    setPoliticalRelationType(pendingPoliticalRelationType);
    setIsPoliticallyRelated(true);
    setShowPoliticalModal(false);
  }, [pendingPoliticalRelationType]);

  return {
    isPoliticallyRelated,
    politicalRelationType,
    pendingPoliticalRelationType,
    showPoliticalModal,
    setPendingPoliticalRelationType,
    setPoliticalRelationType,
    openPoliticalModal,
    closePoliticalModal,
    onPoliticalToggle,
    onPoliticalCancel,
    onPoliticalSave,
  };
};

export default usePoliticalToggle;
