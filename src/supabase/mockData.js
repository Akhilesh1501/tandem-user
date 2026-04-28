export const MOCK_USER = {
  id: 'mock-user-001',
  email: 'employee@tandem.com',
};

export const MOCK_SESSION = { user: MOCK_USER, token: 'mock-token' };

export const MOCK_EMP_USER = {
  emp_id: 'mock-user-001',
  total_saving: 3250,
};

export const MOCK_CATEGORIES = [
  { id: 1, cate_uid: 'cat-1', cate_name: 'Food & Dining', cate_img: 'https://cdn-icons-png.flaticon.com/128/3075/3075977.png' },
  { id: 2, cate_uid: 'cat-2', cate_name: 'Fashion', cate_img: 'https://cdn-icons-png.flaticon.com/128/2097/2097969.png' },
  { id: 3, cate_uid: 'cat-3', cate_name: 'Electronics', cate_img: 'https://cdn-icons-png.flaticon.com/128/3659/3659899.png' },
  { id: 4, cate_uid: 'cat-4', cate_name: 'Travel', cate_img: 'https://cdn-icons-png.flaticon.com/128/201/201623.png' },
  { id: 5, cate_uid: 'cat-5', cate_name: 'Health & Wellness', cate_img: 'https://cdn-icons-png.flaticon.com/128/2966/2966327.png' },
  { id: 6, cate_uid: 'cat-6', cate_name: 'Entertainment', cate_img: 'https://cdn-icons-png.flaticon.com/128/1110/1110970.png' },
];

export const MOCK_OFFERS = [
  {
    id: 1, offer_uid: 'offer-1', cate_uid: 'cat-1', cate_name: 'Food & Dining',
    brand_uid: 'brand-1',
    brand_name: 'Pizza Palace',
    offer_detail: 'Get 20% off on all orders above ₹500.',
    discount: 20,
    coupon_code: 'PIZZA20',
    offer_img: 'https://cdn-icons-png.flaticon.com/128/3132/3132693.png',
    brand_img: 'https://cdn-icons-png.flaticon.com/128/4140/4140048.png',
    validity: 'till 31 Dec 2025',
    redeem_link: 'https://www.pizzapalace.com/redeem',
    video_link: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
    term_cond: 'Valid on orders above ₹500 only.\nCannot be combined with other offers.\nValid at participating outlets only.\nOffer valid till 31 Dec 2025.',
  },
  {
    id: 2, offer_uid: 'offer-2', cate_uid: 'cat-1', cate_name: 'Food & Dining',
    brand_uid: 'brand-2',
    brand_name: 'Burger Barn',
    offer_detail: 'Buy 1 Get 1 Free on weekends.',
    discount: 50,
    coupon_code: 'BOGO50',
    offer_img: 'https://cdn-icons-png.flaticon.com/128/877/877951.png',
    brand_img: 'https://cdn-icons-png.flaticon.com/128/4140/4140037.png',
    validity: 'till 30 Nov 2025',
    redeem_link: 'https://www.burgerbarn.com/redeem',
    video_link: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
    term_cond: 'Valid on weekends (Saturday & Sunday) only.\nApplicable on equal or lesser priced item.\nDine-in only.\nOffer valid till 30 Nov 2025.',
  },
  {
    id: 3, offer_uid: 'offer-3', cate_uid: 'cat-2', cate_name: 'Fashion',
    brand_uid: 'brand-3',
    brand_name: 'StyleHub',
    offer_detail: 'Flat 30% off on all clothing items.',
    discount: 30,
    coupon_code: 'STYLE30',
    offer_img: 'https://cdn-icons-png.flaticon.com/128/2097/2097969.png',
    brand_img: 'https://cdn-icons-png.flaticon.com/128/4140/4140061.png',
    validity: 'till 15 Jan 2026',
    redeem_link: 'https://www.stylehub.com/redeem',
    video_link: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
    term_cond: 'Valid on full-price items only.\nNot applicable on sale items.\nMaximum discount of ₹2000.\nOffer valid till 15 Jan 2026.',
  },
  {
    id: 4, offer_uid: 'offer-4', cate_uid: 'cat-3', cate_name: 'Electronics',
    brand_uid: 'brand-4',
    brand_name: 'TechZone',
    offer_detail: '₹1000 off on laptops and tablets.',
    discount: 10,
    coupon_code: 'TECH1000',
    offer_img: 'https://cdn-icons-png.flaticon.com/128/3659/3659899.png',
    brand_img: 'https://cdn-icons-png.flaticon.com/128/4140/4140072.png',
    validity: 'till 28 Feb 2026',
    redeem_link: 'https://www.techzone.com/redeem',
    video_link: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
    term_cond: 'Valid on laptops and tablets only.\nMinimum purchase of ₹10000.\nOne coupon per transaction.\nOffer valid till 28 Feb 2026.',
  },
  {
    id: 5, offer_uid: 'offer-5', cate_uid: 'cat-4', cate_name: 'Travel',
    brand_uid: 'brand-5',
    brand_name: 'SkyWings Airlines',
    offer_detail: 'Flat 15% off on domestic flight bookings.',
    discount: 15,
    coupon_code: 'FLY15',
    offer_img: 'https://cdn-icons-png.flaticon.com/128/201/201623.png',
    brand_img: 'https://cdn-icons-png.flaticon.com/128/4140/4140048.png',
    validity: 'till 31 Mar 2026',
    redeem_link: 'https://www.skywings.com/redeem',
    video_link: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
    term_cond: 'Valid on domestic flights only.\nNot valid on international bookings.\nMinimum booking value of ₹3000.\nOffer valid till 31 Mar 2026.',
  },
  {
    id: 6, offer_uid: 'offer-6', cate_uid: 'cat-4', cate_name: 'Travel',
    brand_uid: 'brand-6',
    brand_name: 'StayEasy Hotels',
    offer_detail: 'Up to 25% off on hotel stays of 2+ nights.',
    discount: 25,
    coupon_code: 'STAY25',
    offer_img: 'https://cdn-icons-png.flaticon.com/128/2933/2933245.png',
    brand_img: 'https://cdn-icons-png.flaticon.com/128/4140/4140061.png',
    validity: 'till 30 Apr 2026',
    redeem_link: 'https://www.stayeasy.com/redeem',
    video_link: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
    term_cond: 'Valid on stays of 2 or more nights.\nAdvance booking required (min 3 days).\nBlackout dates may apply.\nOffer valid till 30 Apr 2026.',
  },
  {
    id: 7, offer_uid: 'offer-7', cate_uid: 'cat-4', cate_name: 'Travel',
    brand_uid: 'brand-7',
    brand_name: 'RoadTrip Rentals',
    offer_detail: '20% off on car rentals for weekend trips.',
    discount: 20,
    coupon_code: 'DRIVE20',
    offer_img: 'https://cdn-icons-png.flaticon.com/128/3774/3774278.png',
    brand_img: 'https://cdn-icons-png.flaticon.com/128/4140/4140037.png',
    validity: 'till 31 May 2026',
    redeem_link: 'https://www.roadtriprentals.com/redeem',
    video_link: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
    term_cond: 'Valid on weekend rentals (Fri–Sun) only.\nMinimum rental of 1 day.\nFuel charges not included.\nOffer valid till 31 May 2026.',
  },
  {
    id: 8, offer_uid: 'offer-8', cate_uid: 'cat-5', cate_name: 'Health & Wellness',
    brand_uid: 'brand-8',
    brand_name: 'FitLife Gym',
    offer_detail: '3 months membership at the price of 2.',
    discount: 33,
    coupon_code: 'FIT3FOR2',
    offer_img: 'https://cdn-icons-png.flaticon.com/128/2966/2966327.png',
    brand_img: 'https://cdn-icons-png.flaticon.com/128/4140/4140048.png',
    validity: 'till 30 Jun 2026',
    redeem_link: 'https://www.fitlifegym.com/redeem',
    video_link: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
    term_cond: 'Valid for new members only.\nNon-transferable and non-refundable.\nMembership starts from date of activation.\nOffer valid till 30 Jun 2026.',
  },
  {
    id: 9, offer_uid: 'offer-9', cate_uid: 'cat-5', cate_name: 'Health & Wellness',
    brand_uid: 'brand-9',
    brand_name: 'MediCare Pharmacy',
    offer_detail: '10% off on all medicines and health supplements.',
    discount: 10,
    coupon_code: 'MEDI10',
    offer_img: 'https://cdn-icons-png.flaticon.com/128/2913/2913465.png',
    brand_img: 'https://cdn-icons-png.flaticon.com/128/4140/4140061.png',
    validity: 'till 31 Dec 2025',
    redeem_link: 'https://www.medicare.com/redeem',
    video_link: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
    term_cond: 'Valid on all OTC medicines and supplements.\nNot valid on prescription drugs.\nMaximum discount of ₹500 per bill.\nOffer valid till 31 Dec 2025.',
  },
  {
    id: 10, offer_uid: 'offer-10', cate_uid: 'cat-5', cate_name: 'Health & Wellness',
    brand_uid: 'brand-10',
    brand_name: 'ZenSpa',
    offer_detail: 'Flat 20% off on all spa and massage packages.',
    discount: 20,
    coupon_code: 'ZEN20',
    offer_img: 'https://cdn-icons-png.flaticon.com/128/3159/3159066.png',
    brand_img: 'https://cdn-icons-png.flaticon.com/128/4140/4140072.png',
    validity: 'till 28 Feb 2026',
    redeem_link: 'https://www.zenspa.com/redeem',
    video_link: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
    term_cond: 'Prior appointment required.\nNot valid on public holidays.\nCannot be combined with any other offer.\nOffer valid till 28 Feb 2026.',
  },
  {
    id: 11, offer_uid: 'offer-11', cate_uid: 'cat-6', cate_name: 'Entertainment',
    brand_uid: 'brand-11',
    brand_name: 'CineWorld',
    offer_detail: 'Buy 2 movie tickets, get 1 free.',
    discount: 33,
    coupon_code: 'CINE3FOR2',
    offer_img: 'https://cdn-icons-png.flaticon.com/128/1110/1110970.png',
    brand_img: 'https://cdn-icons-png.flaticon.com/128/4140/4140037.png',
    validity: 'till 31 Jan 2026',
    redeem_link: 'https://www.cineworld.com/redeem',
    video_link: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
    term_cond: 'Valid on all shows except premiere nights.\nApplicable on the lowest priced ticket.\nBooking fees not included.\nOffer valid till 31 Jan 2026.',
  },
  {
    id: 12, offer_uid: 'offer-12', cate_uid: 'cat-6', cate_name: 'Entertainment',
    brand_uid: 'brand-12',
    brand_name: 'GameZone',
    offer_detail: '25% off on all gaming sessions and memberships.',
    discount: 25,
    coupon_code: 'GAME25',
    offer_img: 'https://cdn-icons-png.flaticon.com/128/686/686589.png',
    brand_img: 'https://cdn-icons-png.flaticon.com/128/4140/4140048.png',
    validity: 'till 31 Mar 2026',
    redeem_link: 'https://www.gamezone.com/redeem',
    video_link: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
    term_cond: 'Valid on all gaming stations and VR experiences.\nNot valid during peak hours (6PM–9PM on weekdays).\nMembership discount applies to monthly plans only.\nOffer valid till 31 Mar 2026.',
  },
  {
    id: 13, offer_uid: 'offer-13', cate_uid: 'cat-6', cate_name: 'Entertainment',
    brand_uid: 'brand-13',
    brand_name: 'StreamPlus',
    offer_detail: '6 months subscription at 40% off.',
    discount: 40,
    coupon_code: 'STREAM40',
    offer_img: 'https://cdn-icons-png.flaticon.com/128/4695/4695919.png',
    brand_img: 'https://cdn-icons-png.flaticon.com/128/4140/4140061.png',
    validity: 'till 30 Apr 2026',
    redeem_link: 'https://www.streamplus.com/redeem',
    video_link: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
    term_cond: 'Valid for new subscribers only.\nAuto-renews at full price after 6 months.\nOne account per employee.\nOffer valid till 30 Apr 2026.',
  },
];

export const MOCK_SAVED = [];

export const MOCK_SAVING_HISTORY = [];

// Chainable query builder mock
export function createMockQueryBuilder(table) {
  const state = { table, filters: [], single: false, orderBy: null };

  const resolve = async () => {
    let result = [];

    if (table === 'product_cate') result = [...MOCK_CATEGORIES];
    else if (table === 'offer_detail') result = [...MOCK_OFFERS];
    else if (table === 'emp_user_db') result = [{ ...MOCK_EMP_USER }];
    else if (table === 'save_collection') result = [...MOCK_SAVED];
    else if (table === 'emp_saving_history') result = [...MOCK_SAVING_HISTORY];

    for (const { col, val } of state.filters) {
      result = result.filter((r) => r[col] == val);
    }

    if (state.single) {
      return { data: result[0] ?? null, error: null };
    }
    return { data: result, error: null };
  };

  const builder = {
    select: () => builder,
    order: () => builder,
    eq: (col, val) => { state.filters.push({ col, val }); return builder; },
    single: () => { state.single = true; return resolve(); },
    insert: async () => ({ data: [{}], error: null }),
    update: () => builder,
    delete: () => ({
      eq: (col, val) => ({
        eq: () => ({ error: null }),
        then: (r) => r({ error: null }),
      }),
      then: (r) => r({ error: null }),
    }),
    then: (resolve_fn, reject_fn) => resolve().then(resolve_fn, reject_fn),
  };

  return builder;
}
