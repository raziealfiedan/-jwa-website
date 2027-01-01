/* ------------------------------------------------------------------
   JWA Design & Build — project data
   Order and labels follow the revision deck (p.49–52): GLC and
   government flagships first. Values are rounded to the nearest
   million (JWA review, Oct 2026). `client` or `year` left as null shows
   a TBC tag on the card until JWA confirms it.
   Images under assets/ are stored on this site; the rest still load
   from the staging site's storage until local copies are supplied.
------------------------------------------------------------------- */
const BLOB = 'https://ljlmhlwco3ezbrys.public.blob.vercel-storage.com/projects/';

const SECTORS = [
  { key: 'all', label: 'All projects' },
  { key: 'corporate', label: 'Corporate Offices' },
  { key: 'government', label: 'Government' },
  { key: 'hotels', label: 'Hotels & Resorts' },
  { key: 'commercial', label: 'Commercial' },
  { key: 'industrial', label: 'Industrial' },
  { key: 'fnb', label: 'Restaurants & Cafes' },
  { key: 'residential', label: 'Residential' }
];

const PROJECTS = [
  // ---- Flagships and ongoing work (company profile, Sept 2026)
  { slug: 'sesb-kwsp-hq', story: 'A new home for Sabah’s power utility: a headquarters that turns a working building into a place people are proud to arrive at every morning.', name: 'Sabah Electricity Headquarters', sector: 'corporate', flagship: true,
    client: 'Sabah Electricity Sdn Bhd', location: 'Kota Kinabalu', year: '2025', value: 'RM42 million', scope: 'Design & build office fit-out',
    images: ['assets/img/work/sesb-hq/07.jpg', 'assets/img/work/sesb-hq/11.jpg', 'assets/img/work/sesb-hq/06.jpg', 'assets/img/work/sesb-hq/17.jpg', 'assets/img/work/sesb-hq/02.jpg', 'assets/img/work/sesb-hq/22.jpg', 'assets/img/work/sesb-hq/12.jpg', 'assets/img/work/sesb-hq/10.jpg', 'assets/img/work/sesb-hq/15.jpg', 'assets/img/work/sesb-hq/24.jpg', 'assets/img/work/sesb-hq/01.jpg', 'assets/img/work/sesb-hq/09.jpg', 'assets/img/work/sesb-hq/14.jpg', 'assets/img/work/sesb-hq/26.jpg', 'assets/img/work/sesb-hq/25.jpg', 'assets/img/work/sesb-hq/28.jpg', 'assets/img/work/sesb-phase2/03.jpg', 'assets/img/work/sesb-phase2/01.jpg', 'assets/img/work/sesb-phase2/02.jpg', 'assets/img/work/sesb-phase2/05.jpg', 'assets/img/work/sesb-phase2/06.jpg', 'assets/img/work/sesb-phase1/03.jpg', 'assets/img/work/sesb-phase1/06.jpg', 'assets/img/work/sesb-phase1/01.jpg'] },
  { slug: 'inanam-taipan-ibis', story: 'A hotel that lights up Inanam at dusk, designed and built from the ground up by JWA.', name: 'ibis Styles Kota Kinabalu Inanam', sector: 'hotels',
    client: null, location: 'Inanam, Kota Kinabalu', year: '2018', value: 'RM3 million', scope: 'Hotel design & build',
    images: ['assets/img/work/inanam-taipan-ibis/hd/e01.jpg', 'assets/img/work/inanam-taipan-ibis/hd/e02.jpg', 'assets/img/work/inanam-taipan-ibis/hd/03.jpg', 'assets/img/work/inanam-taipan-ibis/hd/e04.jpg', 'assets/img/work/inanam-taipan-ibis/hd/e05.jpg', 'assets/img/work/inanam-taipan-ibis/hd/06.jpg', 'assets/img/work/inanam-taipan-ibis/hd/07.jpg', 'assets/img/work/inanam-taipan-ibis/hd/08.jpg', 'assets/img/work/inanam-taipan-ibis/hd/09.jpg', 'assets/img/work/inanam-taipan-ibis/hd/10.jpg', 'assets/img/work/inanam-taipan-ibis/hd/e11.jpg', 'assets/img/work/inanam-taipan-ibis/hd/e12.jpg', 'assets/img/work/inanam-taipan-ibis/hd/13.jpg', 'assets/img/work/inanam-taipan-ibis/hd/14.jpg', 'assets/img/work/inanam-taipan-ibis/hd/e15.jpg', 'assets/img/work/inanam-taipan-ibis/hd/16.jpg', 'assets/img/work/inanam-taipan-ibis/hd/17.jpg', 'assets/img/work/inanam-taipan-ibis/hd/18.jpg', 'assets/img/work/inanam-taipan-ibis/hd/19.jpg', 'assets/img/work/inanam-taipan-ibis/hd/20.jpg', 'assets/img/work/inanam-taipan-ibis/hd/21.jpg'] },
  { slug: 'inanam-sesb-warehouse', story: 'Under construction now: a warehouse and office for Sabah Electricity, designed and built by one team from the ground up.', name: 'Sabah Electricity Warehouse', sector: 'industrial', flagship: true, ongoing: true,
    client: 'Sabah Electricity Sdn Bhd', location: 'Inanam, Kota Kinabalu', year: '2025', value: 'RM32 million', scope: 'Warehouse & office design and build',
    images: ['assets/img/work/inanam-sesb-warehouse/hd/01.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/02.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/03.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/04.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/05.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/06.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/07.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/08.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/09.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/10.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/11.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/12.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/13.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/14.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/15.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/16.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/17.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/18.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/19.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/20.jpg'] },
  { slug: 'conocophillips-office', story: 'Under construction now: an international energy company’s Sabah office, built to a global standard by a local team.', name: 'ConocoPhillips Office', sector: 'corporate', flagship: true, ongoing: true,
    client: 'ConocoPhillips', location: 'Sabah', year: '2026', value: 'RM23 million', scope: 'Office fit-out (design by SLG)',
    images: ['assets/img/work/conocophillips-office/hd/01.jpg', 'assets/img/work/conocophillips-office/hd/02.jpg', 'assets/img/work/conocophillips-office/hd/03.jpg', 'assets/img/work/conocophillips-office/hd/04.jpg', 'assets/img/work/conocophillips-office/hd/05.jpg', 'assets/img/work/conocophillips-office/hd/06.jpg', 'assets/img/work/conocophillips-office/hd/07.jpg'] },
  { slug: 'qhazanah-sabah-ppns', story: 'A corporate office for the state’s investment arm, calm, precise and made to last.', name: 'Qhazanah Sabah PPNS', sector: 'corporate', flagship: true,
    client: 'Qhazanah Sabah Berhad', location: 'Kota Kinabalu', year: '2023', value: 'RM6.95 million', scope: 'Corporate office fit-out',
    images: ['assets/img/work/qhazanah/19.jpg', 'assets/img/work/qhazanah/08.jpg', 'assets/img/work/qhazanah/13.jpg', 'assets/img/work/qhazanah/11.jpg', 'assets/img/work/qhazanah/01.jpg', 'assets/img/work/qhazanah/05.jpg', 'assets/img/work/qhazanah/07.jpg', 'assets/img/work/qhazanah/03.jpg', 'assets/img/work/qhazanah/14.jpg', 'assets/img/work/qhazanah/21.jpg', 'assets/img/work/qhazanah/10.jpg', 'assets/img/work/qhazanah/04.jpg', 'assets/img/work/qhazanah/12.jpg', 'assets/img/work/qhazanah/26.jpg', 'assets/img/work/qhazanah/15.jpg', 'assets/img/work/qhazanah/09.jpg'] },
  { slug: 'kundasang-golf-villa', story: 'Villas in the cool highlands below Mount Kinabalu, shaped around the mountain view.', name: 'Kundasang Golf Villa', sector: 'hotels',
    client: null, location: 'Kundasang', year: '2016', value: null, scope: 'Resort villa design & build',
    images: ['assets/img/work/kundasang-golf-villa/hd/01.jpg', 'assets/img/work/kundasang-golf-villa/hd/e02.jpg', 'assets/img/work/kundasang-golf-villa/hd/04.jpg', 'assets/img/work/kundasang-golf-villa/hd/06.jpg', 'assets/img/work/kundasang-golf-villa/hd/07.jpg', 'assets/img/work/kundasang-golf-villa/hd/09.jpg', 'assets/img/work/kundasang-golf-villa/hd/10.jpg', 'assets/img/work/kundasang-golf-villa/hd/11.jpg', 'assets/img/work/kundasang-golf-villa/hd/12.jpg', 'assets/img/work/kundasang-golf-villa/hd/13.jpg', 'assets/img/work/kundasang-golf-villa/hd/14.jpg', 'assets/img/work/kundasang-golf-villa/hd/15.jpg', 'assets/img/work/kundasang-golf-villa/hd/16.jpg'] },
  { slug: 'suria-capital-jq', story: 'A workplace for Suria Capital at JQ Central, where every detail was considered from first plan to final touch.', name: 'Suria Capital JQ Central', sector: 'corporate', flagship: true,
    client: 'Suria Capital Holdings Berhad', location: 'Kota Kinabalu', year: '2023', value: 'RM4 million', scope: 'Corporate office fit-out',
    images: ['assets/img/work/suria/01.jpg', 'assets/img/work/suria/02.jpg', 'assets/img/work/suria/12.jpg', 'assets/img/work/suria/05.jpg', 'assets/img/work/suria/06.jpg', 'assets/img/work/suria/11.jpg', 'assets/img/work/suria/16.jpg', 'assets/img/work/suria/13.jpg', 'assets/img/work/suria/08.jpg', 'assets/img/work/suria/04.jpg', 'assets/img/work/suria/09.jpg', 'assets/img/work/suria/03.jpg', 'assets/img/work/suria/14.jpg', 'assets/img/work/suria/17.jpg', 'assets/img/work/suria/10.jpg', 'assets/img/work/suria/07.jpg'] },
  { slug: 'putatan-proton', name: 'Proton Putatan 3S', sector: 'commercial', label: 'Showroom',
    client: 'Proton', location: 'Putatan', year: '2019', value: 'RM5 million', scope: '3S centre design & build',
    images: ['assets/img/work/putatan-proton/hd/01.jpg', 'assets/img/work/putatan-proton/hd/02.jpg', 'assets/img/work/putatan-proton/hd/r1.jpg', 'assets/img/work/putatan-proton/hd/r2.jpg', 'assets/img/work/putatan-proton/hd/r3.jpg'] },
  { slug: 'sesb-keningau', name: 'SESB Keningau', sector: 'corporate',
    client: 'Sabah Electricity Sdn Bhd', location: 'Keningau', year: null, value: null, scope: 'Regional office fit-out',
    images: ['assets/img/work/sesb-keningau/01.jpg', 'assets/img/work/sesb-keningau/02.jpg', 'assets/img/work/sesb-keningau/03.jpg', 'assets/img/work/sesb-keningau/04.jpg', 'assets/img/work/sesb-keningau/05.jpg', 'assets/img/work/sesb-keningau/06.jpg', 'assets/img/work/sesb-keningau/07.jpg', 'assets/img/work/sesb-keningau/08.jpg', 'assets/img/work/sesb-keningau/09.jpg', 'assets/img/work/sesb-keningau/10.jpg', 'assets/img/work/sesb-keningau/11.jpg', 'assets/img/work/sesb-keningau/12.jpg', 'assets/img/work/sesb-keningau/13.jpg', 'assets/img/work/sesb-keningau/14.jpg'] },

  // ---- Government
  { slug: 'jkr-sk-kuala-namadan', name: 'JKR SK Kuala Namadan', sector: 'government',
    client: 'Jabatan Kerja Raya', location: 'Sabah', year: null, value: null, scope: 'Public school works',
    images: ['assets/img/work/jkr-sk-kuala-namadan/hd/r1.jpg', 'assets/img/work/jkr-sk-kuala-namadan/hd/r2.jpg', 'assets/img/work/jkr-sk-kuala-namadan/hd/r3.jpg'] },
  { slug: 'jkr-klinik-mansiat', name: 'JKR Klinik Mansiat', sector: 'government',
    client: 'Jabatan Kerja Raya', location: 'Sabah', year: null, value: null, scope: 'Public healthcare facility',
    images: ['assets/img/work/jkr-klinik-mansiat/hd/r1.jpg', 'assets/img/work/jkr-klinik-mansiat/hd/r2.jpg', 'assets/img/work/jkr-klinik-mansiat/hd/r3.jpg', 'assets/img/work/jkr-klinik-mansiat/hd/r4.jpg'] },

  // ---- Hotels & resorts
  { slug: 'kk-hyatt', name: 'KK Hyatt', sector: 'hotels',
    client: 'Hyatt Regency', location: 'Kota Kinabalu', year: null, value: null, scope: 'Hospitality fit-out',
    images: ['assets/img/work/kk-hyatt/hd/r1.jpg', 'assets/img/work/kk-hyatt/hd/r2.jpg', 'assets/img/work/kk-hyatt/hd/r3.jpg', 'assets/img/work/kk-hyatt/hd/r4.jpg'] },

  // ---- Corporate offices
  { slug: 'vts-group-sutera', name: 'VTS Group Sutera', sector: 'corporate',
    client: 'VTS Group', location: 'Kota Kinabalu', year: '2023', value: 'RM3 million', scope: 'Corporate HQ & show gallery',
    images: ['assets/img/work/vts-group-sutera/hd/r1.jpg', 'assets/img/work/vts-group-sutera/hd/r2.jpg', 'assets/img/work/vts-group-sutera/hd/r3.jpg'] },
  { slug: 'jsk-group-far-east', name: 'JSK Group Far East', sector: 'corporate',
    client: 'JSK Group', location: 'Kota Kinabalu', year: '2022', value: 'RM1 million', scope: 'Corporate office fit-out',
    images: ['assets/img/work/jsk/03.jpg', 'assets/img/work/jsk/02.jpg', 'assets/img/work/jsk/01.jpg', 'assets/img/work/jsk/04.jpg', 'assets/img/work/jsk/05.jpg', 'assets/img/work/jsk/06.jpg', 'assets/img/work/jsk/07.jpg', 'assets/img/work/jsk/08.jpg'] },
  { slug: 'urban-space-co-working', name: 'VTS Coworking Space', sector: 'corporate',
    client: 'VTS Group', location: 'Kota Kinabalu', year: '2021', value: 'RM1 million', scope: 'Coworking space fit-out',
    images: ['assets/img/work/urban-space/01.jpg', 'assets/img/work/urban-space/02.jpg', 'assets/img/work/urban-space/03.jpg', 'assets/img/work/urban-space/04.jpg', 'assets/img/work/urban-space/05.jpg', 'assets/img/work/urban-space/09.jpg', 'assets/img/work/urban-space/06.jpg', 'assets/img/work/urban-space/07.jpg', 'assets/img/work/urban-space/08.jpg'] },
  { slug: 'forest-solution-riverson', name: 'Forest Solution Riverson', sector: 'corporate',
    client: 'Forest Solutions', location: 'Kota Kinabalu', year: null, value: null, scope: 'Corporate office fit-out',
    images: ['assets/img/work/forest-solution-riverson/hd/e01.jpg', 'assets/img/work/forest-solution-riverson/hd/r2.jpg', 'assets/img/work/forest-solution-riverson/hd/r3.jpg'] },
  { slug: 'jwa-group-plaza-yly', name: 'JWA Headquarters', sector: 'corporate',
    client: 'JWA Group', location: 'Inanam, Kota Kinabalu', year: null, value: null, scope: 'Headquarters fit-out',
    images: ['assets/img/work/jwa-group-plaza-yly/hd/r1.jpg', 'assets/img/work/jwa-group-plaza-yly/hd/r2.jpg', 'assets/img/work/jwa-group-plaza-yly/hd/r3.jpg', 'assets/img/work/jwa-group-plaza-yly/hd/r4.jpg'] },

  // ---- Commercial & showrooms
  { slug: 'putatan-toyota', name: 'Putatan Toyota', sector: 'commercial', label: 'Showroom',
    client: 'Toyota', location: 'Putatan', year: null, value: null, scope: '3S centre design & build',
    images: ['assets/img/work/putatan-toyota/hd/01.jpg', 'assets/img/work/putatan-toyota/hd/02.jpg', 'assets/img/work/putatan-toyota/hd/r1.jpg', 'assets/img/work/putatan-toyota/hd/r2.jpg', 'assets/img/work/putatan-toyota/hd/r3.jpg', 'assets/img/work/putatan-toyota/hd/r4.jpg'] },
  { slug: 'ranau-one-superstore', name: 'Ranau One Superstore', sector: 'commercial',
    client: null, location: 'Ranau', year: null, value: null, scope: 'Retail fit-out',
    images: ['assets/img/work/ranau-one-superstore/hd/e02.jpg', 'assets/img/work/ranau-one-superstore/hd/e06.jpg', 'assets/img/work/ranau-one-superstore/hd/e07.jpg'] },
  { slug: 'k-avenue-lido', name: 'K Avenue Lido', sector: 'commercial',
    client: null, location: 'Kota Kinabalu', year: null, value: null, scope: 'Commercial development',
    images: ['assets/img/work/k-avenue-lido/hd/r1.jpg', 'assets/img/work/k-avenue-lido/hd/r2.jpg', 'assets/img/work/k-avenue-lido/hd/r3.jpg'] },

  // ---- Restaurants, bars & cafes (company profile, Sept 2026)
  { slug: 'dragon-palace-suria', name: 'Dragon Palace', sector: 'fnb', label: 'Restaurant',
    client: 'Dragon Palace', location: 'Kota Kinabalu', year: '2018', value: 'RM2 million', scope: 'Restaurant design & fit-out',
    images: ['assets/img/work/dragon-palace-suria/hd/r1.jpg', 'assets/img/work/dragon-palace-suria/hd/r2.jpg', 'assets/img/work/dragon-palace-suria/hd/r3.jpg', 'assets/img/work/dragon-palace-suria/hd/r4.jpg'] },
  { slug: 'brown-fox-cafe', name: 'Brown Fox Cafe', sector: 'fnb', label: 'Bars & Cafes',
    client: 'Brown Fox Cafe', location: 'Kota Kinabalu', year: '2020', value: 'Under RM1 million', scope: 'Cafe design & fit-out',
    images: ['assets/img/projects/brown-fox-cafe-1.jpg', 'assets/img/projects/brown-fox-cafe-2.jpg', 'assets/img/projects/brown-fox-cafe-3.jpg'] },
  { slug: 'kudat-golf-marina', name: 'Kudat Golf & Marina Resort', sector: 'fnb', label: 'Bars & Cafes',
    client: 'Kudat Golf & Marina Resort', location: 'Kudat', year: '2016', value: 'Under RM1 million', scope: 'Bar & cafe design & fit-out',
    images: ['assets/img/projects/kudat-golf-marina-1.jpg', 'assets/img/projects/kudat-golf-marina-2.jpg', 'assets/img/projects/kudat-golf-marina-3.jpg'] },

  // ---- Residential (kept at the back; list follows the company profile)
  { slug: 'jtt-condo', name: 'JTT Condominium', sector: 'residential',
    client: 'Private client', location: 'Kota Kinabalu', year: '2025', value: 'RM1 million', scope: 'Residential interior',
    images: ['assets/img/work/jtt-condo/01.jpg', 'assets/img/work/jtt-condo/hd/r1.jpg', 'assets/img/work/jtt-condo/hd/r2.jpg'] },
  { slug: 'taman-emas', name: 'Taman Emas Residence', sector: 'residential',
    client: 'Private client', location: 'Kota Kinabalu', year: '2023', value: 'RM3 million', scope: 'Residential design & build',
    images: ['assets/img/work/taman-emas/hd/e01.jpg', 'assets/img/work/taman-emas/hd/r1.jpg', 'assets/img/work/taman-emas/hd/r2.jpg'] },
  { slug: 'prima-jaya', name: 'Prima Jaya Residence', sector: 'residential',
    client: 'Private client', location: 'Kota Kinabalu', year: '2022', value: 'RM2 million', scope: 'Residential design & build',
    images: ['assets/img/work/prima-jaya/01.jpg', 'assets/img/work/prima-jaya/hd/r1.jpg', 'assets/img/work/prima-jaya/hd/r2.jpg'] },
  { slug: 'alamesra', name: 'Alamesra Residence', sector: 'residential',
    client: 'Private client', location: 'Kota Kinabalu', year: '2019', value: 'RM2 million', scope: 'Residential design & build',
    images: ['assets/img/projects/alamesra-1.jpg', 'assets/img/projects/alamesra-2.jpg', 'assets/img/projects/alamesra-3.jpg'] },
  { slug: 'element-utara', name: 'Elemen Utara KK', sector: 'residential',
    client: 'Elemen Utara KK', location: 'Kota Kinabalu', year: '2018', value: 'Under RM1 million', scope: 'Residential interior',
    images: ['assets/img/work/element-utara/hd/r1.jpg', 'assets/img/work/element-utara/hd/r2.jpg', 'assets/img/work/element-utara/hd/r3.jpg'] }
];

PROJECTS.forEach(p => {
  p.images = p.images.map(src => (src.startsWith('assets/') ? src : BLOB + src));
  p.sectorLabel = p.label || (SECTORS.find(s => s.key === p.sector) || {}).label || '';
});

/* Order per JWA feedback 01/01/27 */
(function () {
  const O = ['inanam-sesb-warehouse', 'sesb-kwsp-hq', 'sesb-keningau', 'conocophillips-office', 'qhazanah-sabah-ppns', 'suria-capital-jq', 'vts-group-sutera', 'jsk-group-far-east', 'inanam-taipan-ibis', 'putatan-proton',
    'jwa-group-plaza-yly', 'urban-space-co-working', 'forest-solution-riverson', 'jkr-sk-kuala-namadan', 'jkr-klinik-mansiat', 'putatan-toyota', 'kk-hyatt', 'kundasang-golf-villa', 'ranau-one-superstore', 'k-avenue-lido',
    'dragon-palace-suria', 'brown-fox-cafe', 'kudat-golf-marina', 'jtt-condo', 'taman-emas', 'prima-jaya', 'alamesra', 'element-utara'];
  const at = p => { const i = O.indexOf(p.slug); return i < 0 ? O.length : i; };
  PROJECTS.sort((a, b) => at(a) - at(b));
})();

/* v93 · small thumbnails for cards and gallery grids; full photos open in the lightbox */
/* v97 · extra photos from JWA (Newly added for Website) */
(function () { const X = {
 "ranau-one-superstore": [
  "assets/img/work/ranau-one-superstore/hd/n1.jpg",
  "assets/img/work/ranau-one-superstore/hd/n2.jpg",
  "assets/img/work/ranau-one-superstore/hd/n3.jpg",
  "assets/img/work/ranau-one-superstore/hd/n4.jpg",
  "assets/img/work/ranau-one-superstore/hd/n5.jpg",
  "assets/img/work/ranau-one-superstore/hd/e05.jpg",
  "assets/img/work/ranau-one-superstore/hd/n7.jpg",
  "assets/img/work/ranau-one-superstore/hd/e03.jpg",
  "assets/img/work/ranau-one-superstore/hd/n9.jpg",
  "assets/img/work/ranau-one-superstore/hd/n10.jpg",
  "assets/img/work/ranau-one-superstore/hd/n11.jpg"
 ],
 "kk-hyatt": [
  "assets/img/work/kk-hyatt/hd/n1.jpg",
  "assets/img/work/kk-hyatt/hd/n2.jpg",
  "assets/img/work/kk-hyatt/hd/n3.jpg",
  "assets/img/work/kk-hyatt/hd/n4.jpg"
 ],
 "k-avenue-lido": [
  "assets/img/work/k-avenue-lido/hd/n1.jpg",
  "assets/img/work/k-avenue-lido/hd/n2.jpg",
  "assets/img/work/k-avenue-lido/hd/n3.jpg",
  "assets/img/work/k-avenue-lido/hd/n4.jpg",
  "assets/img/work/k-avenue-lido/hd/n5.jpg",
  "assets/img/work/k-avenue-lido/hd/n6.jpg",
  "assets/img/work/k-avenue-lido/hd/n7.jpg",
  "assets/img/work/k-avenue-lido/hd/n8.jpg",
  "assets/img/work/k-avenue-lido/hd/n9.jpg",
  "assets/img/work/k-avenue-lido/hd/n10.jpg",
  "assets/img/work/k-avenue-lido/hd/n11.jpg",
  "assets/img/work/k-avenue-lido/hd/n12.jpg"
 ],
 "forest-solution-riverson": [
  "assets/img/work/forest-solution-riverson/hd/n1.jpg",
  "assets/img/work/forest-solution-riverson/hd/n2.jpg",
  "assets/img/work/forest-solution-riverson/hd/n3.jpg",
  "assets/img/work/forest-solution-riverson/hd/n4.jpg",
  "assets/img/work/forest-solution-riverson/hd/n5.jpg",
  "assets/img/work/forest-solution-riverson/hd/n6.jpg",
  "assets/img/work/forest-solution-riverson/hd/n7.jpg",
  "assets/img/work/forest-solution-riverson/hd/n8.jpg",
  "assets/img/work/forest-solution-riverson/hd/n9.jpg",
  "assets/img/work/forest-solution-riverson/hd/n10.jpg",
  "assets/img/work/forest-solution-riverson/hd/n11.jpg"
 ],
 "inanam-taipan-ibis": [
  "assets/img/work/inanam-taipan-ibis/hd/22.jpg",
  "assets/img/work/inanam-taipan-ibis/hd/23.jpg",
  "assets/img/work/inanam-taipan-ibis/hd/24.jpg",
  "assets/img/work/inanam-taipan-ibis/hd/25.jpg"
 ]
};
  PROJECTS.forEach(p => { if (X[p.slug]) p.images = p.images.concat(X[p.slug]); }); })();
/* v98: photos from JWA, 29/12/26 */
;(() => { const add = {
 "inanam-taipan-ibis": [
  "assets/img/work/inanam-taipan-ibis/hd/e30.jpg",
  "assets/img/work/inanam-taipan-ibis/hd/e31.jpg",
  "assets/img/work/inanam-taipan-ibis/hd/e32.jpg",
  "assets/img/work/inanam-taipan-ibis/hd/e33.jpg",
  "assets/img/work/inanam-taipan-ibis/hd/e34.jpg",
  "assets/img/work/inanam-taipan-ibis/hd/e35.jpg",
  "assets/img/work/inanam-taipan-ibis/hd/e36.jpg",
  "assets/img/work/inanam-taipan-ibis/hd/e37.jpg",
  "assets/img/work/inanam-taipan-ibis/hd/e38.jpg"
 ],
 "ranau-one-superstore": [
  "assets/img/work/ranau-one-superstore/hd/e04.jpg",
  "assets/img/work/ranau-one-superstore/hd/e01.jpg"
 ],
 "qhazanah-sabah-ppns": [
  "assets/img/work/qhazanah-sabah-ppns/hd/e01.jpg",
  "assets/img/work/qhazanah-sabah-ppns/hd/e02.jpg",
  "assets/img/work/qhazanah-sabah-ppns/hd/e03.jpg",
  "assets/img/work/qhazanah-sabah-ppns/hd/e04.jpg",
  "assets/img/work/qhazanah-sabah-ppns/hd/e05.jpg",
  "assets/img/work/qhazanah-sabah-ppns/hd/e06.jpg",
  "assets/img/work/qhazanah-sabah-ppns/hd/e07.jpg"
 ],
 "conocophillips-office": [
  "assets/img/work/conocophillips-office/hd/w03.jpg",
  "assets/img/work/conocophillips-office/hd/w08.jpg",
  "assets/img/work/conocophillips-office/hd/w05.jpg",
  "assets/img/work/conocophillips-office/hd/w09.jpg",
  "assets/img/work/conocophillips-office/hd/w10.jpg",
  "assets/img/work/conocophillips-office/hd/w01.jpg",
  "assets/img/work/conocophillips-office/hd/w04.jpg",
  "assets/img/work/conocophillips-office/hd/w07.jpg"
 ],
 "putatan-proton": [
  "assets/img/work/putatan-proton/hd/p03.jpg",
  "assets/img/work/putatan-proton/hd/p04.jpg",
  "assets/img/work/putatan-proton/hd/p10.jpg",
  "assets/img/work/putatan-proton/hd/p02.jpg",
  "assets/img/work/putatan-proton/hd/p09.jpg",
  "assets/img/work/putatan-proton/hd/p05.jpg",
  "assets/img/work/putatan-proton/hd/p06.jpg",
  "assets/img/work/putatan-proton/hd/p01.jpg",
  "assets/img/work/putatan-proton/hd/p11.jpg",
  "assets/img/work/putatan-proton/hd/p12.jpg"
 ],
 "element-utara": [
  "assets/img/work/element-utara/hd/i4753.jpg",
  "assets/img/work/element-utara/hd/i4740.jpg",
  "assets/img/work/element-utara/hd/i4795.jpg",
  "assets/img/work/element-utara/hd/i4782.jpg",
  "assets/img/work/element-utara/hd/i4813.jpg",
  "assets/img/work/element-utara/hd/i4827.jpg",
  "assets/img/work/element-utara/hd/i4944.jpg",
  "assets/img/work/element-utara/hd/i4766.jpg"
 ],
 "jsk-group-far-east": [
  "assets/img/work/jsk-group-far-east/hd/f39.jpg",
  "assets/img/work/jsk-group-far-east/hd/f98.jpg"
 ]
};
  const front = {"taman-emas": [1, "assets/img/work/taman-emas/hd/e02.jpg"], "kundasang-golf-villa": [0, "assets/img/work/kundasang-golf-villa/hd/e02.jpg"], "sesb-keningau": [0, "assets/img/work/sesb-keningau/hd/e00.jpg"]};
  PROJECTS.forEach(p => {
    if (add[p.slug]) { const at = p.slug === 'qhazanah-sabah-ppns' ? 1 : p.images.length; p.images = [...p.images.slice(0, at), ...add[p.slug], ...p.images.slice(at)]; }
    if (front[p.slug]) { const [i, src] = front[p.slug]; p.images = p.images.filter(x => x !== src); p.images.splice(i, 0, src); }
  });
})();
/* v98: Brown Fox extension renders */
;(() => { const p = PROJECTS.find(x => x.slug === 'brown-fox-cafe'); p.images = p.images.concat(['assets/img/work/brown-fox-cafe/hd/d1.jpg', 'assets/img/work/brown-fox-cafe/hd/d2.jpg', 'assets/img/work/brown-fox-cafe/hd/d3.jpg']); })();
// v99: ConocoPhillips stamps cropped, client swaps, 15-30 photos per project
(() => {
  const G = {"k-avenue-lido":["assets/img/work/k-avenue-lido/hd/r1.jpg","assets/img/work/k-avenue-lido/hd/r2.jpg","assets/img/work/k-avenue-lido/hd/r3.jpg","assets/img/work/k-avenue-lido/hd/n1.jpg","assets/img/work/k-avenue-lido/hd/n2.jpg","assets/img/work/k-avenue-lido/hd/n3.jpg","assets/img/work/k-avenue-lido/hd/n4.jpg","assets/img/work/k-avenue-lido/hd/x01.jpg","assets/img/work/k-avenue-lido/hd/n6.jpg","assets/img/work/k-avenue-lido/hd/n7.jpg","assets/img/work/k-avenue-lido/hd/n8.jpg","assets/img/work/k-avenue-lido/hd/n9.jpg","assets/img/work/k-avenue-lido/hd/n10.jpg","assets/img/work/k-avenue-lido/hd/n11.jpg","assets/img/work/k-avenue-lido/hd/n12.jpg","assets/img/work/k-avenue-lido/hd/x02.jpg"],"element-utara":["assets/img/work/element-utara/hd/r1.jpg","assets/img/work/element-utara/hd/r2.jpg","assets/img/work/element-utara/hd/r3.jpg","assets/img/work/element-utara/hd/i4753.jpg","assets/img/work/element-utara/hd/i4740.jpg","assets/img/work/element-utara/hd/i4795.jpg","assets/img/work/element-utara/hd/i4782.jpg","assets/img/work/element-utara/hd/i4813.jpg","assets/img/work/element-utara/hd/i4827.jpg","assets/img/work/element-utara/hd/x01.jpg","assets/img/work/element-utara/hd/x02.jpg","assets/img/work/element-utara/hd/x03.jpg","assets/img/work/element-utara/hd/x04.jpg","assets/img/work/element-utara/hd/x05.jpg","assets/img/work/element-utara/hd/x06.jpg","assets/img/work/element-utara/hd/x07.jpg","assets/img/work/element-utara/hd/x08.jpg","assets/img/work/element-utara/hd/x09.jpg","assets/img/work/element-utara/hd/x10.jpg","assets/img/work/element-utara/hd/x11.jpg","assets/img/work/element-utara/hd/x12.jpg","assets/img/work/element-utara/hd/x13.jpg"],"taman-emas":["assets/img/work/taman-emas/hd/e01.jpg","assets/img/work/taman-emas/hd/r1.jpg","assets/img/work/taman-emas/hd/r2.jpg","assets/img/work/taman-emas/hd/x01.jpg","assets/img/work/taman-emas/hd/x02.jpg","assets/img/work/taman-emas/hd/x03.jpg","assets/img/work/taman-emas/hd/x04.jpg","assets/img/work/taman-emas/hd/x05.jpg","assets/img/work/taman-emas/hd/x06.jpg","assets/img/work/taman-emas/hd/x07.jpg","assets/img/work/taman-emas/hd/x08.jpg","assets/img/work/taman-emas/hd/x10.jpg","assets/img/work/taman-emas/hd/x11.jpg","assets/img/work/taman-emas/hd/x12.jpg","assets/img/work/taman-emas/hd/x13.jpg","assets/img/work/taman-emas/hd/x14.jpg","assets/img/work/taman-emas/hd/x15.jpg","assets/img/work/taman-emas/hd/x16.jpg","assets/img/work/taman-emas/hd/x17.jpg","assets/img/work/taman-emas/hd/x18.jpg","assets/img/work/taman-emas/hd/x19.jpg"],"vts-group-sutera":["assets/img/work/vts-group-sutera/hd/r1.jpg","assets/img/work/vts-group-sutera/hd/r2.jpg","assets/img/work/vts-group-sutera/hd/r3.jpg","assets/img/work/vts-group-sutera/hd/x01.jpg","assets/img/work/vts-group-sutera/hd/x02.jpg","assets/img/work/vts-group-sutera/hd/x03.jpg","assets/img/work/vts-group-sutera/hd/x04.jpg","assets/img/work/vts-group-sutera/hd/x05.jpg","assets/img/work/vts-group-sutera/hd/x06.jpg","assets/img/work/vts-group-sutera/hd/x07.jpg","assets/img/work/vts-group-sutera/hd/x08.jpg","assets/img/work/vts-group-sutera/hd/x09.jpg","assets/img/work/vts-group-sutera/hd/x10.jpg","assets/img/work/vts-group-sutera/hd/x11.jpg","assets/img/work/vts-group-sutera/hd/x12.jpg","assets/img/work/vts-group-sutera/hd/x13.jpg","assets/img/work/vts-group-sutera/hd/x14.jpg","assets/img/work/vts-group-sutera/hd/x15.jpg","assets/img/work/vts-group-sutera/hd/x16.jpg","assets/img/work/vts-group-sutera/hd/x17.jpg"],"dragon-palace-suria":["assets/img/work/dragon-palace-suria/hd/r1.jpg","assets/img/work/dragon-palace-suria/hd/r2.jpg","assets/img/work/dragon-palace-suria/hd/r3.jpg","assets/img/work/dragon-palace-suria/hd/r4.jpg","assets/img/work/dragon-palace-suria/hd/x01.jpg","assets/img/work/dragon-palace-suria/hd/x02.jpg","assets/img/work/dragon-palace-suria/hd/x03.jpg","assets/img/work/dragon-palace-suria/hd/x04.jpg","assets/img/work/dragon-palace-suria/hd/x05.jpg","assets/img/work/dragon-palace-suria/hd/x06.jpg","assets/img/work/dragon-palace-suria/hd/x07.jpg","assets/img/work/dragon-palace-suria/hd/x08.jpg","assets/img/work/dragon-palace-suria/hd/x09.jpg","assets/img/work/dragon-palace-suria/hd/x10.jpg","assets/img/work/dragon-palace-suria/hd/x11.jpg","assets/img/work/dragon-palace-suria/hd/x12.jpg","assets/img/work/dragon-palace-suria/hd/x13.jpg"],"kudat-golf-marina":["assets/img/projects/kudat-golf-marina-1.jpg","assets/img/projects/kudat-golf-marina-2.jpg","assets/img/projects/kudat-golf-marina-3.jpg","assets/img/work/kudat-golf-marina/hd/x01.jpg","assets/img/work/kudat-golf-marina/hd/x02.jpg","assets/img/work/kudat-golf-marina/hd/x03.jpg","assets/img/work/kudat-golf-marina/hd/x04.jpg","assets/img/work/kudat-golf-marina/hd/x05.jpg","assets/img/work/kudat-golf-marina/hd/x06.jpg","assets/img/work/kudat-golf-marina/hd/x07.jpg","assets/img/work/kudat-golf-marina/hd/x08.jpg","assets/img/work/kudat-golf-marina/hd/x09.jpg","assets/img/work/kudat-golf-marina/hd/x10.jpg"],"jtt-condo":["assets/img/work/jtt-condo/01.jpg","assets/img/work/jtt-condo/hd/r1.jpg","assets/img/work/jtt-condo/hd/r2.jpg","assets/img/work/jtt-condo/hd/x01.jpg","assets/img/work/jtt-condo/hd/x02.jpg","assets/img/work/jtt-condo/hd/x03.jpg","assets/img/work/jtt-condo/hd/x04.jpg","assets/img/work/jtt-condo/hd/x05.jpg","assets/img/work/jtt-condo/hd/x06.jpg","assets/img/work/jtt-condo/hd/x07.jpg","assets/img/work/jtt-condo/hd/x08.jpg","assets/img/work/jtt-condo/hd/x09.jpg","assets/img/work/jtt-condo/hd/x10.jpg","assets/img/work/jtt-condo/hd/x11.jpg","assets/img/work/jtt-condo/hd/x12.jpg","assets/img/work/jtt-condo/hd/x13.jpg","assets/img/work/jtt-condo/hd/x14.jpg","assets/img/work/jtt-condo/hd/x15.jpg","assets/img/work/jtt-condo/hd/x16.jpg","assets/img/work/jtt-condo/hd/x17.jpg","assets/img/work/jtt-condo/hd/x18.jpg","assets/img/work/jtt-condo/hd/x19.jpg","assets/img/work/jtt-condo/hd/x20.jpg","assets/img/work/jtt-condo/hd/x21.jpg"],"prima-jaya":["assets/img/work/prima-jaya/01.jpg","assets/img/work/prima-jaya/hd/r1.jpg","assets/img/work/prima-jaya/hd/r2.jpg","assets/img/work/prima-jaya/hd/x01.jpg","assets/img/work/prima-jaya/hd/x02.jpg","assets/img/work/prima-jaya/hd/x03.jpg","assets/img/work/prima-jaya/hd/x04.jpg","assets/img/work/prima-jaya/hd/x05.jpg","assets/img/work/prima-jaya/hd/x06.jpg","assets/img/work/prima-jaya/hd/x07.jpg","assets/img/work/prima-jaya/hd/x08.jpg","assets/img/work/prima-jaya/hd/x09.jpg","assets/img/work/prima-jaya/hd/x10.jpg","assets/img/work/prima-jaya/hd/x11.jpg","assets/img/work/prima-jaya/hd/x12.jpg","assets/img/work/prima-jaya/hd/x13.jpg","assets/img/work/prima-jaya/hd/x14.jpg","assets/img/work/prima-jaya/hd/x15.jpg","assets/img/work/prima-jaya/hd/x16.jpg","assets/img/work/prima-jaya/hd/x17.jpg","assets/img/work/prima-jaya/hd/x18.jpg","assets/img/work/prima-jaya/hd/x19.jpg"],"alamesra":["assets/img/projects/alamesra-1.jpg","assets/img/projects/alamesra-2.jpg","assets/img/projects/alamesra-3.jpg","assets/img/work/alamesra/hd/x01.jpg","assets/img/work/alamesra/hd/x02.jpg","assets/img/work/alamesra/hd/x03.jpg","assets/img/work/alamesra/hd/x04.jpg","assets/img/work/alamesra/hd/x05.jpg","assets/img/work/alamesra/hd/x06.jpg","assets/img/work/alamesra/hd/x07.jpg","assets/img/work/alamesra/hd/x08.jpg","assets/img/work/alamesra/hd/x09.jpg","assets/img/work/alamesra/hd/x10.jpg","assets/img/work/alamesra/hd/x11.jpg","assets/img/work/alamesra/hd/x12.jpg","assets/img/work/alamesra/hd/x13.jpg","assets/img/work/alamesra/hd/x14.jpg","assets/img/work/alamesra/hd/x15.jpg","assets/img/work/alamesra/hd/x16.jpg"],"jwa-group-plaza-yly":["assets/img/work/jwa-group-plaza-yly/hd/r1.jpg","assets/img/work/jwa-group-plaza-yly/hd/r2.jpg","assets/img/work/jwa-group-plaza-yly/hd/r3.jpg","assets/img/work/jwa-group-plaza-yly/hd/r4.jpg","assets/img/work/jwa-group-plaza-yly/hd/x01.jpg","assets/img/work/jwa-group-plaza-yly/hd/x02.jpg","assets/img/work/jwa-group-plaza-yly/hd/x03.jpg","assets/img/work/jwa-group-plaza-yly/hd/x04.jpg","assets/img/work/jwa-group-plaza-yly/hd/x05.jpg","assets/img/work/jwa-group-plaza-yly/hd/x06.jpg","assets/img/work/jwa-group-plaza-yly/hd/x07.jpg","assets/img/work/jwa-group-plaza-yly/hd/x08.jpg","assets/img/work/jwa-group-plaza-yly/hd/x09.jpg","assets/img/work/jwa-group-plaza-yly/hd/x10.jpg","assets/img/work/jwa-group-plaza-yly/hd/x11.jpg","assets/img/work/jwa-group-plaza-yly/hd/x12.jpg","assets/img/work/jwa-group-plaza-yly/hd/x13.jpg","assets/img/work/jwa-group-plaza-yly/hd/x14.jpg","assets/img/work/jwa-group-plaza-yly/hd/x15.jpg","assets/img/work/jwa-group-plaza-yly/hd/x16.jpg","assets/img/work/jwa-group-plaza-yly/hd/x17.jpg"],"jsk-group-far-east":["assets/img/work/jsk/03.jpg","assets/img/work/jsk/02.jpg","assets/img/work/jsk/01.jpg","assets/img/work/jsk/04.jpg","assets/img/work/jsk/05.jpg","assets/img/work/jsk/06.jpg","assets/img/work/jsk/07.jpg","assets/img/work/jsk/08.jpg","assets/img/work/jsk-group-far-east/hd/f39.jpg","assets/img/work/jsk-group-far-east/hd/f98.jpg","assets/img/work/jsk-group-far-east/hd/x01.jpg","assets/img/work/jsk-group-far-east/hd/x02.jpg","assets/img/work/jsk-group-far-east/hd/x03.jpg","assets/img/work/jsk-group-far-east/hd/x04.jpg","assets/img/work/jsk-group-far-east/hd/x05.jpg","assets/img/work/jsk-group-far-east/hd/x06.jpg","assets/img/work/jsk-group-far-east/hd/x07.jpg","assets/img/work/jsk-group-far-east/hd/x08.jpg","assets/img/work/jsk-group-far-east/hd/x09.jpg","assets/img/work/jsk-group-far-east/hd/x10.jpg","assets/img/work/jsk-group-far-east/hd/x11.jpg","assets/img/work/jsk-group-far-east/hd/x12.jpg","assets/img/work/jsk-group-far-east/hd/x13.jpg","assets/img/work/jsk-group-far-east/hd/x14.jpg"],"kk-hyatt":["assets/img/work/kk-hyatt/hd/r1.jpg","assets/img/work/kk-hyatt/hd/r2.jpg","assets/img/work/kk-hyatt/hd/r3.jpg","assets/img/work/kk-hyatt/hd/r4.jpg","assets/img/work/kk-hyatt/hd/n1.jpg","assets/img/work/kk-hyatt/hd/n2.jpg","assets/img/work/kk-hyatt/hd/n3.jpg","assets/img/work/kk-hyatt/hd/n4.jpg","assets/img/work/kk-hyatt/hd/x01.jpg","assets/img/work/kk-hyatt/hd/x02.jpg","assets/img/work/kk-hyatt/hd/x03.jpg","assets/img/work/kk-hyatt/hd/x04.jpg","assets/img/work/kk-hyatt/hd/x05.jpg","assets/img/work/kk-hyatt/hd/x06.jpg","assets/img/work/kk-hyatt/hd/x07.jpg","assets/img/work/kk-hyatt/hd/x08.jpg"],"putatan-toyota":["assets/img/work/putatan-toyota/hd/01.jpg","assets/img/work/putatan-toyota/hd/02.jpg","assets/img/work/putatan-toyota/hd/r1.jpg","assets/img/work/putatan-toyota/hd/r2.jpg","assets/img/work/putatan-toyota/hd/r3.jpg","assets/img/work/putatan-toyota/hd/r4.jpg","assets/img/work/putatan-toyota/hd/x01.jpg","assets/img/work/putatan-toyota/hd/x02.jpg","assets/img/work/putatan-toyota/hd/x03.jpg","assets/img/work/putatan-toyota/hd/x04.jpg","assets/img/work/putatan-toyota/hd/x05.jpg","assets/img/work/putatan-toyota/hd/x06.jpg","assets/img/work/putatan-toyota/hd/x07.jpg","assets/img/work/putatan-toyota/hd/x08.jpg","assets/img/work/putatan-toyota/hd/x09.jpg"],"forest-solution-riverson":["assets/img/work/forest-solution-riverson/hd/e01.jpg","assets/img/work/forest-solution-riverson/hd/r2.jpg","assets/img/work/forest-solution-riverson/hd/r3.jpg","assets/img/work/forest-solution-riverson/hd/n1.jpg","assets/img/work/forest-solution-riverson/hd/n2.jpg","assets/img/work/forest-solution-riverson/hd/n3.jpg","assets/img/work/forest-solution-riverson/hd/n4.jpg","assets/img/work/forest-solution-riverson/hd/n5.jpg","assets/img/work/forest-solution-riverson/hd/n6.jpg","assets/img/work/forest-solution-riverson/hd/n7.jpg","assets/img/work/forest-solution-riverson/hd/n8.jpg","assets/img/work/forest-solution-riverson/hd/n9.jpg","assets/img/work/forest-solution-riverson/hd/n10.jpg","assets/img/work/forest-solution-riverson/hd/n11.jpg","assets/img/work/forest-solution-riverson/hd/x01.jpg","assets/img/work/forest-solution-riverson/hd/x02.jpg","assets/img/work/forest-solution-riverson/hd/x03.jpg","assets/img/work/forest-solution-riverson/hd/x04.jpg","assets/img/work/forest-solution-riverson/hd/x05.jpg"],"kundasang-golf-villa":["assets/img/work/kundasang-golf-villa/hd/e02.jpg","assets/img/work/kundasang-golf-villa/hd/01.jpg","assets/img/work/kundasang-golf-villa/hd/04.jpg","assets/img/work/kundasang-golf-villa/hd/06.jpg","assets/img/work/kundasang-golf-villa/hd/07.jpg","assets/img/work/kundasang-golf-villa/hd/09.jpg","assets/img/work/kundasang-golf-villa/hd/10.jpg","assets/img/work/kundasang-golf-villa/hd/11.jpg","assets/img/work/kundasang-golf-villa/hd/12.jpg","assets/img/work/kundasang-golf-villa/hd/13.jpg","assets/img/work/kundasang-golf-villa/hd/14.jpg","assets/img/work/kundasang-golf-villa/hd/15.jpg","assets/img/work/kundasang-golf-villa/hd/16.jpg","assets/img/work/kundasang-golf-villa/hd/x01.jpg","assets/img/work/kundasang-golf-villa/hd/x02.jpg","assets/img/work/kundasang-golf-villa/hd/x03.jpg"],"conocophillips-office":["assets/img/work/conocophillips-office/hd/01.jpg","assets/img/work/conocophillips-office/hd/02.jpg","assets/img/work/conocophillips-office/hd/03.jpg","assets/img/work/conocophillips-office/hd/04.jpg","assets/img/work/conocophillips-office/hd/05.jpg","assets/img/work/conocophillips-office/hd/06.jpg","assets/img/work/conocophillips-office/hd/07.jpg","assets/img/work/conocophillips-office/hd/c03.jpg","assets/img/work/conocophillips-office/hd/c01.jpg","assets/img/work/conocophillips-office/hd/c04.jpg","assets/img/work/conocophillips-office/hd/c02.jpg","assets/img/work/conocophillips-office/hd/c05.jpg","assets/img/work/conocophillips-office/hd/c08.jpg","assets/img/work/conocophillips-office/hd/c07.jpg","assets/img/work/conocophillips-office/hd/c09.jpg","assets/img/work/conocophillips-office/hd/c10.jpg","assets/img/work/conocophillips-office/hd/c11.jpg","assets/img/work/conocophillips-office/hd/c06.jpg"],"brown-fox-cafe":["assets/img/projects/brown-fox-cafe-1.jpg","assets/img/projects/brown-fox-cafe-2.jpg","assets/img/projects/brown-fox-cafe-3.jpg","assets/img/work/brown-fox-cafe/hd/d1.jpg","assets/img/work/brown-fox-cafe/hd/d2.jpg","assets/img/work/brown-fox-cafe/hd/d3.jpg","assets/img/work/brown-fox-cafe/hd/x01.jpg","assets/img/work/brown-fox-cafe/hd/x02.jpg","assets/img/work/brown-fox-cafe/hd/x03.jpg","assets/img/work/brown-fox-cafe/hd/x04.jpg","assets/img/work/brown-fox-cafe/hd/x05.jpg"],"inanam-taipan-ibis":["assets/img/work/inanam-taipan-ibis/hd/e01.jpg","assets/img/work/inanam-taipan-ibis/hd/e02.jpg","assets/img/work/inanam-taipan-ibis/hd/e04.jpg","assets/img/work/inanam-taipan-ibis/hd/e05.jpg","assets/img/work/inanam-taipan-ibis/hd/06.jpg","assets/img/work/inanam-taipan-ibis/hd/07.jpg","assets/img/work/inanam-taipan-ibis/hd/08.jpg","assets/img/work/inanam-taipan-ibis/hd/09.jpg","assets/img/work/inanam-taipan-ibis/hd/10.jpg","assets/img/work/inanam-taipan-ibis/hd/e11.jpg","assets/img/work/inanam-taipan-ibis/hd/e12.jpg","assets/img/work/inanam-taipan-ibis/hd/14.jpg","assets/img/work/inanam-taipan-ibis/hd/e15.jpg","assets/img/work/inanam-taipan-ibis/hd/16.jpg","assets/img/work/inanam-taipan-ibis/hd/17.jpg","assets/img/work/inanam-taipan-ibis/hd/18.jpg","assets/img/work/inanam-taipan-ibis/hd/19.jpg","assets/img/work/inanam-taipan-ibis/hd/20.jpg","assets/img/work/inanam-taipan-ibis/hd/21.jpg","assets/img/work/inanam-taipan-ibis/hd/22.jpg","assets/img/work/inanam-taipan-ibis/hd/23.jpg","assets/img/work/inanam-taipan-ibis/hd/24.jpg","assets/img/work/inanam-taipan-ibis/hd/25.jpg","assets/img/work/inanam-taipan-ibis/hd/e30.jpg","assets/img/work/inanam-taipan-ibis/hd/e31.jpg","assets/img/work/inanam-taipan-ibis/hd/e32.jpg","assets/img/work/inanam-taipan-ibis/hd/e33.jpg","assets/img/work/inanam-taipan-ibis/hd/e34.jpg","assets/img/work/inanam-taipan-ibis/hd/e35.jpg","assets/img/work/inanam-taipan-ibis/hd/e36.jpg"]};
  PROJECTS.forEach(p => { if (G[p.slug]) p.images = G[p.slug]; });
})();
// v100: photos removed per JWA feedback and repeated shots
(() => {
  const G = {"vts-group-sutera": ["x05", "x06", "x07", "x12", "x16", "x17"], "jsk-group-far-east": ["01", "x09", "x11", "x05", "x14", "x02", "x06"], "conocophillips-office": ["c01"], "inanam-taipan-ibis": ["23"], "forest-solution-riverson": ["r3", "x01", "n9"], "kk-hyatt": ["x03"], "dragon-palace-suria": ["x01", "x12", "x13"], "prima-jaya": ["x05"], "alamesra": ["x05", "x14"], "element-utara": ["x02"], "jtt-condo": ["x02"]};
  PROJECTS.forEach(p => { if (G[p.slug]) p.images = p.images.filter(s => !G[p.slug].includes(s.split('/').pop().replace(/\.jpg$/, ''))); });
})();
const thumbOf = s => s.startsWith('assets/img/') ? 'assets/thumbs/' + s.slice(11).replace(/\//g, '-').replace(/\.(jpe?g|png)$/i, '.webp') : s;
PROJECTS.forEach(p => { p.thumbs = p.images.map(thumbOf); });

/* v95 · project information from JWA (PROJECT INFO 17.12.2026) */
(function () {
  const I = {
    'sesb-kwsp-hq':          { type: 'Corporate offices', scope: 'Interior Design & Build', value: 'RM41.8 million' },
    'qhazanah-sabah-ppns':   { type: 'Corporate offices', scope: 'Interior Design & Build', value: 'RM6.2 million' },
    'suria-capital-jq':      { type: 'Corporate offices', scope: 'Interior Design & Build', value: 'RM3.9 million' },
    'vts-group-sutera':      { type: 'Corporate offices', scope: 'Interior Design & Build', value: 'RM3.4 million' },
    'urban-space-co-working':{ type: 'Corporate offices', scope: 'Interior Design & Build', value: 'RM916k' },
    'jsk-group-far-east':    { type: 'Corporate offices', scope: 'Interior Design & Build', value: 'RM1.1 million' },
    'conocophillips-office': { type: 'Corporate offices', scope: 'Interior Fit-Out & Renovation' },
    'inanam-taipan-ibis':    { client: 'ibis Styles', type: 'Hotel', scope: 'Design & Build', value: 'RM3.17 million' },
    'putatan-proton':        { type: 'Showroom', scope: 'Design & Build', value: 'RM4.6 million' },
    'sesb-keningau':         { type: 'Corporate offices', scope: 'Design & Build', year: '2025', value: 'RM1.8 million' },
    'jwa-group-plaza-yly':   { type: 'Corporate offices', scope: 'Design & Build', year: '2022', hideValue: true },
    'forest-solution-riverson': { type: 'Corporate offices', scope: 'Interior Design & Build', year: '2020', value: 'RM686k' },
    'jkr-sk-kuala-namadan':  { type: 'Government', scope: 'Architectural consultancy', year: 'On-going', status: 'On-going', hideValue: true },
    'jkr-klinik-mansiat':    { type: 'Government', scope: 'Architectural consultancy', year: 'On-going', status: 'On-going', hideValue: true },
    'kundasang-golf-villa':  { client: 'JC Alliance Property Sdn Bhd', type: 'Hotels & Resorts', scope: 'Architecture & Interior Design Services', value: 'RM120k' },
    'kk-hyatt':              { type: 'Hotel', scope: 'Interior Design Consultancy', year: '2023', value: 'RM50k' },
    'putatan-toyota':        { client: 'Harapan Menang Sdn Bhd', type: 'Showroom', scope: 'Architectural Design & Technical Advisory', year: '2020', value: 'RM80k' },
    'ranau-one-superstore':  { client: 'One Superstore Sdn Bhd', type: 'Commercial', scope: 'Design & Build', year: '2021', value: 'RM2.09 million' },
    'k-avenue-lido':         { client: 'Mega City Avenue Sdn Bhd', type: 'Show Unit', scope: 'Interior Design & Build', year: '2018', value: 'RM309k' },
    'inanam-sesb-warehouse': { type: 'Warehouse', scope: 'Design & Build', value: 'RM31.88 million' },
    'brown-fox-cafe':        { type: 'Bars & Cafes', scope: 'Design & Build', value: 'RM143k' },
    'dragon-palace-suria':   { type: 'Restaurant', scope: 'Interior Design & Build', value: 'RM2.2 million' },
    'kudat-golf-marina':     { type: 'Bars & Cafes', scope: 'Design & Build', value: 'RM500k' },
    'jtt-condo':             { type: 'Residential', scope: 'Interior Design & Build', value: 'RM690k' },
    'taman-emas':            { type: 'Residential', scope: 'Design & Build', value: 'RM2.62 million' },
    'prima-jaya':            { type: 'Residential', scope: 'Design & Build', value: 'RM1.63 million' },
    'alamesra':              { type: 'Residential', scope: 'Design & Build', value: 'RM2.35 million' },
    'element-utara':         { type: 'Residential', scope: 'Interior Design & Build', value: 'RM388k' }
  };
  PROJECTS.forEach(p => { if (I[p.slug]) Object.assign(p, I[p.slug]); });
})();
