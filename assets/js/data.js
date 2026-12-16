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
    images: ['assets/img/work/inanam-taipan-ibis/hd/01.jpg', 'assets/img/work/inanam-taipan-ibis/hd/02.jpg', 'assets/img/work/inanam-taipan-ibis/hd/03.jpg', 'assets/img/work/inanam-taipan-ibis/hd/04.jpg', 'assets/img/work/inanam-taipan-ibis/hd/05.jpg', 'assets/img/work/inanam-taipan-ibis/hd/06.jpg', 'assets/img/work/inanam-taipan-ibis/hd/07.jpg', 'assets/img/work/inanam-taipan-ibis/hd/08.jpg', 'assets/img/work/inanam-taipan-ibis/hd/09.jpg', 'assets/img/work/inanam-taipan-ibis/hd/10.jpg', 'assets/img/work/inanam-taipan-ibis/hd/11.jpg', 'assets/img/work/inanam-taipan-ibis/hd/12.jpg', 'assets/img/work/inanam-taipan-ibis/hd/13.jpg', 'assets/img/work/inanam-taipan-ibis/hd/14.jpg', 'assets/img/work/inanam-taipan-ibis/hd/15.jpg'] },
  { slug: 'inanam-sesb-warehouse', story: 'Under construction now: a warehouse and office for Sabah Electricity, designed and built by one team from the ground up.', name: 'Sabah Electricity Warehouse', sector: 'industrial', flagship: true, ongoing: true,
    client: 'Sabah Electricity Sdn Bhd', location: 'Inanam, Kota Kinabalu', year: '2025', value: 'RM32 million', scope: 'Warehouse & office design and build',
    images: ['assets/img/work/inanam-sesb-warehouse/hd/01.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/02.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/03.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/04.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/05.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/06.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/07.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/08.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/09.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/10.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/11.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/12.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/13.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/14.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/15.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/16.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/17.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/18.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/19.jpg', 'assets/img/work/inanam-sesb-warehouse/hd/20.jpg'] },
  { slug: 'conocophillips-office', story: 'Under construction now: an international energy company’s Sabah office, built to a global standard by a local team.', name: 'ConocoPhillips Office', sector: 'corporate', flagship: true, ongoing: true,
    client: 'ConocoPhillips', location: 'Sabah', year: '2026', value: 'RM23 million', scope: 'Office fit-out (design by SLG)',
    images: ['assets/img/work/conocophillips-office/hd/01.jpg', 'assets/img/work/conocophillips-office/hd/02.jpg', 'assets/img/work/conocophillips-office/hd/03.jpg', 'assets/img/work/conocophillips-office/hd/04.jpg', 'assets/img/work/conocophillips-office/hd/05.jpg', 'assets/img/work/conocophillips-office/hd/06.jpg', 'assets/img/work/conocophillips-office/hd/07.jpg'] },
  { slug: 'qhazanah-sabah-ppns', story: 'A corporate office for the state’s investment arm, calm, precise and made to last.', name: 'Qhazanah Sabah PPNS', sector: 'corporate', flagship: true,
    client: 'Qhazanah Sabah Berhad', location: 'Kota Kinabalu', year: '2023', value: 'RM6.95 million', scope: 'Corporate office fit-out',
    images: ['assets/img/work/qhazanah/19.jpg', 'assets/img/work/qhazanah/08.jpg', 'assets/img/work/qhazanah/13.jpg', 'assets/img/work/qhazanah/11.jpg', 'assets/img/work/qhazanah/01.jpg', 'assets/img/work/qhazanah/05.jpg', 'assets/img/work/qhazanah/07.jpg', 'assets/img/work/qhazanah/03.jpg', 'assets/img/work/qhazanah/14.jpg', 'assets/img/work/qhazanah/21.jpg', 'assets/img/work/qhazanah/10.jpg', 'assets/img/work/qhazanah/04.jpg', 'assets/img/work/qhazanah/12.jpg', 'assets/img/work/qhazanah/26.jpg', 'assets/img/work/qhazanah/15.jpg', 'assets/img/work/qhazanah/09.jpg'] },
  { slug: 'kundasang-golf-villa', story: 'Villas in the cool highlands below Mount Kinabalu, shaped around the mountain view.', name: 'Kundasang Golf Villa', sector: 'hotels', label: 'Resort',
    client: null, location: 'Kundasang', year: '2016', value: null, scope: 'Resort villa design & build',
    images: ['assets/img/work/kundasang-golf-villa/hd/01.jpg', 'assets/img/work/kundasang-golf-villa/hd/02.jpg', 'assets/img/work/kundasang-golf-villa/hd/03.jpg', 'assets/img/work/kundasang-golf-villa/hd/04.jpg', 'assets/img/work/kundasang-golf-villa/hd/05.jpg', 'assets/img/work/kundasang-golf-villa/hd/06.jpg', 'assets/img/work/kundasang-golf-villa/hd/07.jpg', 'assets/img/work/kundasang-golf-villa/hd/09.jpg', 'assets/img/work/kundasang-golf-villa/hd/10.jpg', 'assets/img/work/kundasang-golf-villa/hd/11.jpg', 'assets/img/work/kundasang-golf-villa/hd/12.jpg', 'assets/img/work/kundasang-golf-villa/hd/13.jpg', 'assets/img/work/kundasang-golf-villa/hd/14.jpg', 'assets/img/work/kundasang-golf-villa/hd/15.jpg', 'assets/img/work/kundasang-golf-villa/hd/16.jpg'] },
  { slug: 'suria-capital-jq', story: 'A workplace for Suria Capital at JQ Central, where every detail was considered from first plan to final touch.', name: 'Suria Capital JQ Central', sector: 'corporate', flagship: true,
    client: 'Suria Capital Holdings Berhad', location: 'Kota Kinabalu', year: '2023', value: 'RM4 million', scope: 'Corporate office fit-out',
    images: ['assets/img/work/suria/01.jpg', 'assets/img/work/suria/02.jpg', 'assets/img/work/suria/12.jpg', 'assets/img/work/suria/05.jpg', 'assets/img/work/suria/06.jpg', 'assets/img/work/suria/11.jpg', 'assets/img/work/suria/16.jpg', 'assets/img/work/suria/13.jpg', 'assets/img/work/suria/08.jpg', 'assets/img/work/suria/04.jpg', 'assets/img/work/suria/09.jpg', 'assets/img/work/suria/03.jpg', 'assets/img/work/suria/14.jpg', 'assets/img/work/suria/17.jpg', 'assets/img/work/suria/10.jpg', 'assets/img/work/suria/07.jpg'] },
  { slug: 'putatan-proton', name: 'Proton Putatan 3S', sector: 'commercial', label: 'Showroom',
    client: 'Proton', location: 'Putatan', year: '2019', value: 'RM5 million', scope: '3S centre design & build',
    images: ['assets/img/work/putatan-proton/hd/01.jpg', 'assets/img/work/putatan-proton/hd/02.jpg', 'commercial/putatan-proton/IMG_7548-Fq38XaMROtWL1GPCOWKdI2bHlifnhy.jpg', 'commercial/putatan-proton/IMG_7573-JAerOoESDtjjAlfnADeD9H9muuBuyl.jpg', 'commercial/putatan-proton/IMG_7591-YHw3p4uadGzc3HvXjRImMv9gJDUX4J.jpg'] },
  { slug: 'sesb-keningau', name: 'SESB Keningau', sector: 'corporate',
    client: 'Sabah Electricity Sdn Bhd', location: 'Keningau', year: null, value: null, scope: 'Regional office fit-out',
    images: ['assets/img/work/sesb-keningau/01.jpg', 'assets/img/work/sesb-keningau/02.jpg', 'assets/img/work/sesb-keningau/03.jpg', 'assets/img/work/sesb-keningau/04.jpg', 'assets/img/work/sesb-keningau/05.jpg', 'assets/img/work/sesb-keningau/06.jpg', 'assets/img/work/sesb-keningau/07.jpg', 'assets/img/work/sesb-keningau/08.jpg', 'assets/img/work/sesb-keningau/09.jpg', 'assets/img/work/sesb-keningau/10.jpg', 'assets/img/work/sesb-keningau/11.jpg', 'assets/img/work/sesb-keningau/12.jpg', 'assets/img/work/sesb-keningau/13.jpg', 'assets/img/work/sesb-keningau/14.jpg'] },

  // ---- Government
  { slug: 'jkr-sk-kuala-namadan', name: 'JKR SK Kuala Namadan', sector: 'government',
    client: 'Jabatan Kerja Raya', location: 'Sabah', year: null, value: null, scope: 'Public school works',
    images: ['government/jkr-sk-kuala-namadan/Enscape_2025-08-01-15-57-39_Enscape%20scene%201-SUwEmoBIUyRlpLBUHyjtxCEKniKJzH.jpg', 'government/jkr-sk-kuala-namadan/Enscape_2025-08-01-15-57-39_Scene%202-YxmujzBbmJN2tMOcIw3CuBA9MNj7Lr.jpg', 'government/jkr-sk-kuala-namadan/Enscape_2025-08-01-15-57-39_Scene%203-wbsUiI6sAj9OzbVZ97agFeUO2hhG7O.jpg'] },
  { slug: 'jkr-klinik-mansiat', name: 'JKR Klinik Mansiat', sector: 'government',
    client: 'Jabatan Kerja Raya', location: 'Sabah', year: null, value: null, scope: 'Public healthcare facility',
    images: ['government/jkr-klinik-mansiat/WhatsApp%20Image%202026-05-11%20at%201.38.37%20PM%20%281%29-OC4BqNjNocOqtt8akfH4rObWPPe1Yf.jpg', 'government/jkr-klinik-mansiat/WhatsApp%20Image%202026-05-11%20at%201.38.37%20PM%20%282%29-eCFJzjpIW2WanV4p5sLvpm8tBsYGTY.jpg', 'government/jkr-klinik-mansiat/WhatsApp%20Image%202026-05-11%20at%201.38.37%20PM%20%283%29-4NmYhLElR8TXOGKoDZFJXk6v1MWiYI.jpg', 'government/jkr-klinik-mansiat/WhatsApp%20Image%202026-05-11%20at%201.38.37%20PM-6fq5sdib7HOL6Et5kmGqOLT8SV5vEB.jpg'] },

  // ---- Hotels & resorts
  { slug: 'kk-hyatt', name: 'KK Hyatt', sector: 'hotels',
    client: 'Hyatt Regency', location: 'Kota Kinabalu', year: null, value: null, scope: 'Hospitality fit-out',
    images: ['hospitality/kk-hyatt/2.1-V9FQg4HPEJ5mqmUCwjE66HN8F2pwB0.jpg', 'hospitality/kk-hyatt/2%20new-N3UUKrFITcRlYQiCNyUH9NZRPAdF3z.jpg', 'hospitality/kk-hyatt/6-rdlGZQMmo7q8K02Ow11ZMXQxyuQHxh.jpg', 'hospitality/kk-hyatt/7-BGuP3SdYWGbFW4Sv5zL1HEDSNPcBO3.jpg'] },

  // ---- Corporate offices
  { slug: 'vts-group-sutera', name: 'VTS Group Sutera', sector: 'corporate',
    client: 'VTS Group', location: 'Kota Kinabalu', year: '2023', value: 'RM3 million', scope: 'Corporate HQ & show gallery',
    images: ['offices/vts-group-sutera/VTS%201.1-bEGj4eIdoW5E4yvXGNFcYDbvtn3Q2Y.jpg', 'offices/vts-group-sutera/VTS%201.2-seuF8lo89zEzO0JWIjWzPMOJW1aKG6.jpg', 'offices/vts-group-sutera/VTS%201.3-6GaACy27JLwacWr6obazFsgv8Hp9zI.jpg'] },
  { slug: 'jsk-group-far-east', name: 'JSK Group Far East', sector: 'corporate',
    client: 'JSK Group', location: 'Kota Kinabalu', year: '2022', value: 'RM1 million', scope: 'Corporate office fit-out',
    images: ['assets/img/work/jsk/03.jpg', 'assets/img/work/jsk/02.jpg', 'assets/img/work/jsk/01.jpg', 'assets/img/work/jsk/04.jpg', 'assets/img/work/jsk/05.jpg', 'assets/img/work/jsk/06.jpg', 'assets/img/work/jsk/07.jpg', 'assets/img/work/jsk/08.jpg'] },
  { slug: 'urban-space-co-working', name: 'VTS Coworking Space', sector: 'corporate',
    client: 'VTS Group', location: 'Kota Kinabalu', year: '2021', value: 'RM1 million', scope: 'Coworking space fit-out',
    images: ['assets/img/work/urban-space/01.jpg', 'assets/img/work/urban-space/02.jpg', 'assets/img/work/urban-space/03.jpg', 'assets/img/work/urban-space/04.jpg', 'assets/img/work/urban-space/05.jpg', 'assets/img/work/urban-space/09.jpg', 'assets/img/work/urban-space/06.jpg', 'assets/img/work/urban-space/07.jpg', 'assets/img/work/urban-space/08.jpg'] },
  { slug: 'forest-solution-riverson', name: 'Forest Solution Riverson', sector: 'corporate',
    client: 'Forest Solutions', location: 'Kota Kinabalu', year: null, value: null, scope: 'Corporate office fit-out',
    images: ['offices/forest-solution-riverson/1-jr9KSycMSuhvQt6TFJoftiBE0UWbIj.jpg', 'offices/forest-solution-riverson/10-JnbqgjYUSn7OulB6Ukdw2rYMD6tLk3.jpg', 'offices/forest-solution-riverson/2-vj7LrtrlUlo941tZctf0VAeB99k6cd.jpg'] },
  { slug: 'jwa-group-plaza-yly', name: 'JWA Headquarters', sector: 'corporate',
    client: 'JWA Group', location: 'Inanam, Kota Kinabalu', year: null, value: null, scope: 'Headquarters fit-out',
    images: ['offices/jwa-group-plaza-yly/IMG_1632-VpOGBlAzdvgul5wuNFXgVFSv10EcOu.jpg', 'offices/jwa-group-plaza-yly/IMG_1320-etxorBODe52Npn9IvPIaQWIGRQ7Khr.jpg', 'offices/jwa-group-plaza-yly/IMG_1617-5jPtdQ32mnAH7kZ0WzGyM4MgK3WLZz.jpg', 'offices/jwa-group-plaza-yly/IMG_E2423-2Q843AJWb7rFAuRghuTMuSaear9oAM.jpg'] },

  // ---- Commercial & showrooms
  { slug: 'putatan-toyota', name: 'Putatan Toyota', sector: 'commercial', label: 'Showroom',
    client: 'Toyota', location: 'Putatan', year: null, value: null, scope: '3S centre design & build',
    images: ['assets/img/work/putatan-toyota/hd/01.jpg', 'assets/img/work/putatan-toyota/hd/02.jpg', 'commercial/putatan-toyota/01-lR1NwTSNO8zCrXwWDBWczQxdGjqPkV.jpg', 'commercial/putatan-toyota/02-kcXTEcexBtGXflf7QpyoaXrAvH9srp.jpg', 'commercial/putatan-toyota/03-0jepEsO4TLMqnCvFPBe15jYOfIXsEK.jpg', 'commercial/putatan-toyota/04-fZLcbMstUqyqnOYKhN4BCJQVZbFMNY.jpg'] },
  { slug: 'ranau-one-superstore', name: 'Ranau One Superstore', sector: 'commercial',
    client: null, location: 'Ranau', year: null, value: null, scope: 'Retail fit-out',
    images: ['commercial/ranau-one-superstore/IMG_0243-m1HVszaiV3j7CKc5Al8T43Hfhy9Trd.jpg', 'commercial/ranau-one-superstore/IMG_0248-6FqJUvWg9MMb9oXcpPv3FceusHe8nv.jpg', 'commercial/ranau-one-superstore/IMG_0251-FnalCvzJCoOtn4LKOK61lgxq6ZvSkP.jpg'] },
  { slug: 'k-avenue-lido', name: 'K Avenue Lido', sector: 'commercial',
    client: null, location: 'Kota Kinabalu', year: null, value: null, scope: 'Commercial development',
    images: ['commercial/k-avenue-lido/C1-W13aaxxap45V0t9eEifAPgcK7x2aGu.jpg', 'commercial/k-avenue-lido/C2-MQxqfqshBRpQ1etA0l06GlLxKjU5cn.jpg', 'commercial/k-avenue-lido/C3-2eFrZ0lz4yxtLH1gtyQ1ZHkt6yRblI.jpg'] },

  // ---- Restaurants, bars & cafes (company profile, Sept 2026)
  { slug: 'dragon-palace-suria', name: 'Dragon Palace', sector: 'fnb', label: 'Restaurant',
    client: 'Dragon Palace', location: 'Kota Kinabalu', year: '2018', value: 'RM2 million', scope: 'Restaurant design & fit-out',
    images: ['fnb/dragon-palace-suria/IMG_1551-QCEvRjyUjKUVqrEYZS2sIolLNMJQ60.jpg', 'fnb/dragon-palace-suria/IMG_1560-9hRbqy8jIWeEddIFva1Z8IMaMWLXUy.jpg', 'fnb/dragon-palace-suria/IMG_1569-GdM7lOSciyxcz6owhgtG4Xmzp8vQTZ.jpg', 'fnb/dragon-palace-suria/IMG_1582-WfA1ggcyNTzjKjZxAk0e9waMtsD9oS.jpg'] },
  { slug: 'brown-fox-cafe', name: 'Brown Fox Cafe', sector: 'fnb', label: 'Bars & Cafes',
    client: 'Brown Fox Cafe', location: 'Kota Kinabalu', year: '2020', value: 'Under RM1 million', scope: 'Cafe design & fit-out',
    images: ['assets/img/projects/brown-fox-cafe-1.jpg', 'assets/img/projects/brown-fox-cafe-2.jpg', 'assets/img/projects/brown-fox-cafe-3.jpg'] },
  { slug: 'kudat-golf-marina', name: 'Kudat Golf & Marina Resort', sector: 'fnb', label: 'Bars & Cafes',
    client: 'Kudat Golf & Marina Resort', location: 'Kudat', year: '2016', value: 'Under RM1 million', scope: 'Bar & cafe design & fit-out',
    images: ['assets/img/projects/kudat-golf-marina-1.jpg', 'assets/img/projects/kudat-golf-marina-2.jpg', 'assets/img/projects/kudat-golf-marina-3.jpg'] },

  // ---- Residential (kept at the back; list follows the company profile)
  { slug: 'jtt-condo', name: 'JTT Condominium', sector: 'residential',
    client: 'Private client', location: 'Kota Kinabalu', year: '2025', value: 'RM1 million', scope: 'Residential interior',
    images: ['assets/img/work/jtt-condo/01.jpg', 'residential/jtt-condo/6089413858314797363-uL2PeKCpSXkixCeerCsSJTCZc36dPr.jpg', 'residential/jtt-condo/6089413858314797368-UnAvp9Iw78UiswXmIqkik78NOgS2vy.jpg'] },
  { slug: 'taman-emas', name: 'Taman Emas Residence', sector: 'residential',
    client: 'Private client', location: 'Kota Kinabalu', year: '2023', value: 'RM3 million', scope: 'Residential design & build',
    images: ['assets/img/work/taman-emas/hd/01.jpg', 'residential/taman-emas-bungalow/Taman%20Emas%20Exeterior%20%282%29-5ZR3WLAY5ubI6YGzGdmUG66MsodEXQ.jpg', 'residential/taman-emas-bungalow/Taman%20Emas%20Exeterior%20%284%29-33r8LzsX17XYOeAcsOeksAhREyLJ86.jpg'] },
  { slug: 'prima-jaya', name: 'Prima Jaya Residence', sector: 'residential',
    client: 'Private client', location: 'Kota Kinabalu', year: '2022', value: 'RM2 million', scope: 'Residential design & build',
    images: ['assets/img/work/prima-jaya/01.jpg', 'residential/taman-prima-jaya/IMG_20210204_134031-5QrR2xWyXohWBIPxjfQtsgBmxy6j8v.jpg', 'residential/taman-prima-jaya/IMG_20210204_134321-kkOqBVnxlihY2Fy4h2CCj5eMI5P0Ln.jpg'] },
  { slug: 'alamesra', name: 'Alamesra Residence', sector: 'residential',
    client: 'Private client', location: 'Kota Kinabalu', year: '2019', value: 'RM2 million', scope: 'Residential design & build',
    images: ['assets/img/projects/alamesra-1.jpg', 'assets/img/projects/alamesra-2.jpg', 'assets/img/projects/alamesra-3.jpg'] },
  { slug: 'element-utara', name: 'Elemen Utara KK', sector: 'residential', label: 'Residential Interior',
    client: 'Elemen Utara KK', location: 'Kota Kinabalu', year: '2018', value: 'Under RM1 million', scope: 'Residential interior',
    images: ['commercial/element-utara/IMG_4709-OXCC48BvJYK68oNLW9D1rEiqgjNFbb.jpg', 'commercial/element-utara/IMG_4714-vdo55vYte8H8ibQFHCERfTecIhDPSU.jpg', 'commercial/element-utara/IMG_4727-CnyYxAykf1vrN3pUdW22iziYh5wZZh.jpg'] }
];

PROJECTS.forEach(p => {
  p.images = p.images.map(src => (src.startsWith('assets/') ? src : BLOB + src));
  p.sectorLabel = p.label || (SECTORS.find(s => s.key === p.sector) || {}).label || '';
});

/* Order per JWA feedback 10/12/26: SESB > ConocoPhillips > Qhazanah > Suria > VTS > JSK > ibis > Proton first,
   then the rest grouped by category (as displayed) and newest year first. */
(function () {
  const first = ['sesb-kwsp-hq', 'conocophillips-office', 'qhazanah-sabah-ppns', 'suria-capital-jq', 'vts-group-sutera', 'jsk-group-far-east', 'inanam-taipan-ibis', 'putatan-proton'];
  const sec = k => SECTORS.findIndex(s => s.key === k);
  const head = first.map(sl => PROJECTS.find(p => p.slug === sl)).filter(Boolean);
  const rest = PROJECTS.filter(p => !first.includes(p.slug)).sort((a, b) => (sec(a.sector) - sec(b.sector)) || ((+b.year || 0) - (+a.year || 0)));
  PROJECTS.splice(0, PROJECTS.length, ...head, ...rest);
})();
