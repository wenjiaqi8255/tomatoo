import React, { createContext, useContext, ReactNode } from 'react';
import { useGroup } from '../hooks/useGroup';
import { Group, User } from '../types';

interface GroupContextType {
  currentGroup: Group | null;
  groupMembers: User[];
  isLoading: boolean;
  error: string | null;
  joinGroup: (inviteCode: string) => Promise<void>;
  leaveGroup: (groupId: string) => Promise<void>;
  createGroup: (name: string, isPublic: boolean) => Promise<void>;
  refreshGroupStatus: () => Promise<void>;
  updateUserStatus: (status: User['currentStatus']) => void;
}

const GroupContext = createContext<GroupContextType | undefined>(undefined);

interface GroupProviderProps {
  children: ReactNode;
}

export const GroupProvider: React.FC<GroupProviderProps> = ({ children }) => {
  const group = useGroup();

  return (
    <GroupContext.Provider value={group}>
      {children}
    </GroupContext.Provider>
  );
};

export const useGroupContext = () => {
  const context = useContext(GroupContext);
  if (context === undefined) {
    throw new Error('useGroupContext must be used within a GroupProvider');
  }
  return context;
};