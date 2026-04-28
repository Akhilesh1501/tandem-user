import { createMockQueryBuilder } from './mockData';

export const SupabaseOffers = {
  from: (table) => createMockQueryBuilder(table),
};
