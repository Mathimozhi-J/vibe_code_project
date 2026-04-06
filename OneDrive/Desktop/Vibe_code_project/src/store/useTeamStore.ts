import { create } from 'zustand';

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
}

interface TeamStore {
  members: TeamMember[];
  addMember: (member: Omit<TeamMember, 'id'>) => void;
}

export const useTeamStore = create<TeamStore>((set) => ({
  members: [
    { id: 'u-1', name: 'Alice Chen', email: 'alice@example.com', role: 'Engineering Lead', avatar: 'AC' },
    { id: 'u-2', name: 'Bob Martinez', email: 'bob@example.com', role: 'Frontend Developer', avatar: 'BM' },
    { id: 'u-3', name: 'Carol Singh', email: 'carol@example.com', role: 'Designer', avatar: 'CS' },
    { id: 'u-4', name: 'David Kim', email: 'david@example.com', role: 'Backend Developer', avatar: 'DK' },
    { id: 'u-5', name: 'Eva Johnson', email: 'eva@example.com', role: 'Product Manager', avatar: 'EJ' },
  ],
  addMember: (member) =>
    set((state) => ({
      members: [
        ...state.members,
        { ...member, id: 'u-' + Math.random().toString(36).substring(2, 9) },
      ],
    })),
}));
