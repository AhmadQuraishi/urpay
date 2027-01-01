/**
 * Hook to get agent/recipient name from MTO adapter
 *
 * This hook uses the MTO adapter's resolveAgentName method (if implemented).
 * Works with any MTO that implements IMTOAdapter.resolveAgentName.
 * UI layer: Manages React state and effects.
 * Business logic: Handled by MTO adapter's resolveAgentName() method.
 */

import {useState, useEffect} from 'react';
import {IBeneficiaryDetailsResponse} from 'src/v2/features/transfers/business/types';
import {mtoFactory} from 'src/v2/features/transfers/business/factories';

/**
 * Hook to load agent/recipient name from MTO adapter
 *
 * @param mtoId - MTO identifier (e.g., 'MoneyGram', 'WU', etc.)
 * @param beneficiaryDetails - Beneficiary details containing MTO-specific data
 * @param agentId - Agent/recipient ID (MTO-specific, optional)
 * @returns [agentName, loading] - Agent name and loading state
 */
export const useAgentName = (
  mtoId: string | undefined,
  beneficiaryDetails?: IBeneficiaryDetailsResponse,
  agentId?: string
): [string, boolean] => {
  const [agentName, setAgentName] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!mtoId || !beneficiaryDetails || !agentId) {
      return;
    }

    // Use adapter's resolveAgentName method (if implemented)
    (async function () {
      try {
        setLoading(true);
        const adapter = mtoFactory.getAdapter(mtoId);

        // resolveAgentName is optional in IMTOAdapter interface
        if (adapter.resolveAgentName) {
          const name = await adapter.resolveAgentName(
            beneficiaryDetails,
            agentId
          );
          if (name) {
            setAgentName(name);
          }
        }
      } catch (error) {
        console.error('Failed to fetch agent name:', error);
      } finally {
        setLoading(false);
      }
    })();
  }, [mtoId, agentId, beneficiaryDetails]);

  return [agentName, loading];
};
