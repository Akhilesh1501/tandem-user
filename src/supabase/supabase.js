import { MOCK_USER, MOCK_SESSION, createMockQueryBuilder } from './mockData';

let authListeners = [];

export const SupabaseEmp = {
  auth: {
    getUser: async () => ({ data: { user: { ...MOCK_USER } }, error: null }),
    getSession: async () => ({ data: { session: { ...MOCK_SESSION } }, error: null }),
    signInWithPassword: async ({ email, password }) => ({
      data: { user: { ...MOCK_USER }, session: { ...MOCK_SESSION } },
      error: null,
    }),
    signOut: async () => {
      authListeners.forEach((cb) => cb('SIGNED_OUT', null));
      return { error: null };
    },
    resetPasswordForEmail: async () => ({ error: null }),
    updateUser: async () => ({ error: null }),
    onAuthStateChange: (cb) => {
      authListeners.push(cb);
      return { data: { subscription: { unsubscribe: () => { authListeners = authListeners.filter((l) => l !== cb); } } } };
    },
  },
  from: (table) => createMockQueryBuilder(table),
};
