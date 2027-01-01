import { mmkvStorage } from 'urpay/hooks';
import { DeviceEventEmitter, EmitterSubscription } from 'react-native';
import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

const INVITE_STATUS_KEY = 'invite_status_';
const HOURS = 24 * 60 * 60 * 1000;

type InviteStatus = {
  invited: boolean;
  canInviteAgain: boolean;
};

type InviteContextType = {
  getInviteStatus: (userId: string) => InviteStatus;
  markInvited: (userId: string) => void;
  resetInviteStatus: (userId: string) => void;
  canInvite: (userId: string) => boolean;
  refreshKey: number; // Add this to force re-renders
};

const InviteContext = createContext<InviteContextType | undefined>(undefined);

class InviteManager {
  // Store timeout IDs to prevent memory leaks and race conditions
  private static timeouts: Map<string, NodeJS.Timeout> = new Map();

  static getInviteStatus(userId: string): InviteStatus {
    try {
      const statusString = mmkvStorage.getString(INVITE_STATUS_KEY + userId);
      if (statusString) {
        return JSON.parse(statusString);
      }
    } catch (error) {
      console.error('Error getting invite status from storage', error);
    }
    return { invited: false, canInviteAgain: true };
  }

  static markInvited(userId: string) {
    try {
      // Clear any existing timeout for this user to prevent race conditions
      const existingTimeout = InviteManager.timeouts.get(userId);
      if (existingTimeout) {
        clearTimeout(existingTimeout);
      }

      const status = { invited: true, canInviteAgain: false };
      mmkvStorage.set(INVITE_STATUS_KEY + userId, JSON.stringify(status));

      DeviceEventEmitter.emit('inviteStatusChanged', userId, status);

      // Create and store new timeout
      const timeoutId = setTimeout(() => {
        InviteManager.resetInviteStatus(userId);
        InviteManager.timeouts.delete(userId);
      }, HOURS);
      
      InviteManager.timeouts.set(userId, timeoutId);
    } catch (error) {
      console.error('Error marking user as invited', error);
    }
  }

  static resetInviteStatus(userId: string) {
    try {
      const status = { invited: false, canInviteAgain: true };
      mmkvStorage.set(INVITE_STATUS_KEY + userId, JSON.stringify(status));

      DeviceEventEmitter.emit('inviteStatusChanged', userId, status);
    } catch (error) {
      console.error('Error resetting invite status', error);
    }
  }

  static canInvite(userId: string): boolean {
    const status = InviteManager.getInviteStatus(userId);
    return status.canInviteAgain;  
  }

  // Cleanup method to clear all timeouts (called on unmount)
  static clearAllTimeouts() {
    InviteManager.timeouts.forEach((timeoutId) => {
      clearTimeout(timeoutId);
    });
    InviteManager.timeouts.clear();
  }
}

export const InviteProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [statusChangeCounter, setStatusChangeCounter] = useState(0);

  useEffect(() => {
    const subscription: EmitterSubscription = DeviceEventEmitter.addListener(
      'inviteStatusChanged',
      () => {
        // Force re-render of components using this context
        setStatusChangeCounter((prev) => prev + 1);
      }
    );

    return () => {
      subscription.remove();
      // Clear all pending timeouts when provider unmounts
      InviteManager.clearAllTimeouts();
    };
  }, []);

  const getInviteStatus = useCallback((userId: string) => {
    return InviteManager.getInviteStatus(userId);
  }, [statusChangeCounter]);

  const markInvited = useCallback((userId: string) => {
    InviteManager.markInvited(userId);
  }, []);

  const resetInviteStatus = useCallback((userId: string) => {
    InviteManager.resetInviteStatus(userId);
  }, []);

  const canInvite = useCallback((userId: string) => {
    return InviteManager.canInvite(userId);
  }, [statusChangeCounter]);

  return (
    <InviteContext.Provider value={{ getInviteStatus, markInvited, resetInviteStatus, canInvite, refreshKey: statusChangeCounter }}>
      {children}
    </InviteContext.Provider>
  );
};

export const useInviteContext = () => {
  const context = useContext(InviteContext);
  if (!context) {
    throw new Error('useInviteContext must be used within an InviteProvider');
  }
  return context;
};

// Keep backward compatibility by exporting InviteManager
export default InviteManager;

