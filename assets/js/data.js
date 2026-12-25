/* FarmConnect — static reference data + deterministic demo seed.
   Everything here is FICTIONAL demonstration content. No random numbers are used,
   so every browser starts with identical data. */
(function (FC) {
  'use strict';

  FC.CATEGORIES = [
    { id: 'tractor', name: 'Tractor' }, { id: 'harvester', name: 'Harvester' },
    { id: 'rotavator', name: 'Rotavator' }, { id: 'cultivator', name: 'Cultivator' },
    { id: 'seed-drill', name: 'Seed drill' }, { id: 'plough', name: 'Plough' },
    { id: 'sprayer', name: 'Sprayer' }, { id: 'thresher', name: 'Thresher' },
    { id: 'trailer', name: 'Trailer' }, { id: 'tiller', name: 'Power tiller' },
    { id: 'baler', name: 'Baler' }, { id: 'drone', name: 'Agri drone' }
  ];
  FC.UNITS = { acre: 'acre', hour: 'hour', day: 'day' };
  FC.SERVICE_TYPES = ['Land preparation', 'Sowing', 'Spraying', 'Harvesting', 'Threshing', 'Transport'];
  FC.TIME_SLOTS = ['06:00 – 09:00', '09:00 – 12:00', '12:00 – 15:00', '15:00 – 18:00'];
  FC.PLATFORM_FEE_RATE = 0.02; // demo service fee shown in the cost breakdown
  FC.STORE_KEY = 'farmconnect.demo.v2';
  FC.SESSION_KEY = 'farmconnect.session.v2';
  FC.PREF_KEY = 'farmconnect.prefs.v2';

  /** Add n days to today (local) and return YYYY-MM-DD. Used to keep seed bookings relative to "now". */
  FC.dayOffset = function (n) {
    const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };

  FC.buildSeed = function () {
    const loc = (village, district, state) => ({ village, district, state });
    const L = {
      ana: loc('Anakapalle', 'Visakhapatnam', 'Andhra Pradesh'), gud: loc('Gudivada', 'Krishna', 'Andhra Pradesh'),
      kar: loc('Karimnagar', 'Karimnagar', 'Telangana'), man: loc('Mancherial', 'Mancherial', 'Telangana'),
      erd: loc('Erode', 'Erode', 'Tamil Nadu'), san: loc('Sangli', 'Sangli', 'Maharashtra'), lud: loc('Ludhiana', 'Ludhiana', 'Punjab')
    };
    const users = [
      { id: 'f1', role: 'farmer', name: 'Ravi Teja (demo)', email: 'ravi.demo@example.com', phone: '', location: L.ana, farmSize: 6, crops: 'Rice, Sugarcane' },
      { id: 'f2', role: 'farmer', name: 'Lakshmi Devi (demo)', email: 'lakshmi.demo@example.com', phone: '', location: L.gud, farmSize: 4, crops: 'Chilli, Maize' },
      { id: 'f3', role: 'farmer', name: 'Harpreet Singh (demo)', email: 'harpreet.demo@example.com', phone: '', location: L.lud, farmSize: 12, crops: 'Wheat, Paddy' },
      { id: 'o1', role: 'owner', name: 'Suresh Naidu (demo)', email: 'suresh.demo@example.com', phone: '', location: L.ana, businessName: 'Naidu Agri Rentals', verified: true },
      { id: 'o2', role: 'owner', name: 'Padma Rao (demo)', email: 'padma.demo@example.com', phone: '', location: L.kar, businessName: 'Rao Farm Equipment', verified: true },
      { id: 'o3', role: 'owner', name: 'Kiran Patil (demo)', email: 'kiran.demo@example.com', phone: '', location: L.san, businessName: 'Patil Machinery Hub', verified: false },
      { id: 'o4', role: 'owner', name: 'Gurdeep Gill (demo)', email: 'gurdeep.demo@example.com', phone: '', location: L.lud, businessName: 'Gill Harvest Services', verified: true },
      { id: 'p1', role: 'operator', name: 'Venkatesh Kumar (demo)', email: 'venkat.demo@example.com', phone: '', location: L.ana, experience: 11, skills: ['Tractor', 'Rotavator', 'Plough'], radius: 30, dailyRate: 600, available: true, bio: 'Experienced tractor and tillage operator. Demo profile.' },
      { id: 'p2', role: 'operator', name: 'Anitha Reddy (demo)', email: 'anitha.demo@example.com', phone: '', location: L.kar, experience: 6, skills: ['Sprayer', 'Agri drone', 'Seed drill'], radius: 40, dailyRate: 700, available: true, bio: 'Certified drone pilot and sprayer operator. Demo profile.' },
      { id: 'p3', role: 'operator', name: 'Balwinder Kaur (demo)', email: 'balwinder.demo@example.com', phone: '', location: L.lud, experience: 14, skills: ['Harvester', 'Thresher', 'Baler'], radius: 50, dailyRate: 900, available: false, bio: 'Combine harvester specialist. Demo profile.' },
      { id: 'a1', role: 'admin', name: 'Demo Admin', email: 'admin.demo@example.com', phone: '', location: L.ana }
    ];

    // helper to build a machine
    const M = (id, cat, name, brand, year, hp, fuel, cond, owner, l, price, unit, opFee, transport, services, opAvail, extra) => ({
      id, category: cat, name, brand, year, hp, fuel, condition: cond, ownerId: owner, location: l,
      price, unit, operatorFee: opFee, transportFee: transport, serviceTypes: services,
      operatorAvailable: opAvail, status: 'available', unavailableDates: [], images: [], customImage: '',
      description: (extra && extra.d) || (name + ' maintained for regular seasonal work. Demo listing — not a real machine.'),
      specs: (extra && extra.s) || {}, demo: true, createdAt: FC.dayOffset(-60)
    });
    const machines = [
      M('m1', 'tractor', 'Mahindra 575 DI Tractor', 'Mahindra', 2021, 45, 'Diesel', 'Excellent', 'o1', L.ana, 650, 'hour', 150, 400, ['Land preparation', 'Transport'], true, { s: { 'Engine': '45 HP, 4-cylinder', 'Drive': '2WD', 'Lift capacity': '1500 kg', 'Last service': '3 months ago' } }),
      M('m2', 'tractor', 'John Deere 5050 D', 'John Deere', 2019, 50, 'Diesel', 'Good', 'o2', L.kar, 700, 'hour', 150, 450, ['Land preparation', 'Transport'], true, { s: { 'Engine': '50 HP', 'Drive': '2WD', 'Lift capacity': '1600 kg' } }),
      M('m3', 'harvester', 'Preet 987 Combine Harvester', 'Preet', 2020, 101, 'Diesel', 'Good', 'o4', L.lud, 1900, 'acre', 0, 1500, ['Harvesting'], false, { s: { 'Cutter bar': '14 ft', 'Grain tank': '2.2 m³', 'Crops': 'Wheat, paddy' } }),
      M('m4', 'harvester', 'New Holland TC5.30', 'New Holland', 2022, 110, 'Diesel', 'Excellent', 'o1', L.gud, 2100, 'acre', 0, 1800, ['Harvesting'], false, { s: { 'Cutter bar': '14 ft', 'Grain tank': '2.5 m³', 'Crops': 'Paddy, wheat, soybean' } }),
      M('m5', 'rotavator', 'Shaktiman 7-ft Rotavator', 'Shaktiman', 2022, 0, 'Tractor-mounted', 'Excellent', 'o1', L.ana, 750, 'acre', 120, 300, ['Land preparation'], true, { s: { 'Working width': '7 ft', 'Blades': '42', 'Needs tractor': '45 HP or more' } }),
      M('m6', 'rotavator', 'Fieldking 6-ft Rotavator', 'Fieldking', 2018, 0, 'Tractor-mounted', 'Good', 'o3', L.san, 650, 'acre', 100, 300, ['Land preparation'], false, { s: { 'Working width': '6 ft', 'Blades': '36', 'Needs tractor': '40 HP or more' } }),
      M('m7', 'cultivator', 'Khedut 9-Tyne Cultivator', 'Khedut', 2020, 0, 'Tractor-mounted', 'Good', 'o2', L.man, 350, 'acre', 80, 250, ['Land preparation'], false),
      M('m8', 'seed-drill', 'Amar 11-Row Seed Drill', 'Amar', 2021, 0, 'Tractor-mounted', 'Excellent', 'o2', L.kar, 450, 'acre', 90, 250, ['Sowing'], true, { s: { 'Rows': '11', 'Seed box': '60 L', 'Crops': 'Wheat, soybean, gram' } }),
      M('m9', 'plough', 'Lemken 3-Bottom Plough', 'Lemken', 2019, 0, 'Tractor-mounted', 'Good', 'o4', L.lud, 500, 'acre', 90, 300, ['Land preparation'], false),
      M('m10', 'sprayer', 'Aspee 400 L Boom Sprayer', 'Aspee', 2021, 0, 'Tractor-mounted', 'Excellent', 'o3', L.san, 250, 'acre', 80, 250, ['Spraying'], true, { s: { 'Tank': '400 L', 'Boom': '12 m', 'Pump': 'Triplex piston' } }),
      M('m11', 'sprayer', 'Neptune Power Sprayer', 'Neptune', 2020, 5, 'Petrol', 'Good', 'o2', L.man, 180, 'acre', 70, 150, ['Spraying'], true),
      M('m12', 'thresher', 'Dashmesh Paddy Thresher', 'Dashmesh', 2018, 25, 'Tractor PTO', 'Fair', 'o4', L.lud, 900, 'day', 300, 600, ['Threshing'], true),
      M('m13', 'trailer', 'Balwaan 4-Ton Tipping Trailer', 'Balwaan', 2020, 0, 'Tractor-drawn', 'Good', 'o1', L.ana, 1200, 'day', 0, 0, ['Transport'], false, { s: { 'Capacity': '4 tonnes', 'Tipping': 'Hydraulic', 'Axle': 'Single' } }),
      M('m14', 'tiller', 'Kubota Power Tiller', 'Kubota', 2022, 12, 'Diesel', 'Excellent', 'o2', L.erd, 600, 'day', 250, 300, ['Land preparation'], true),
      M('m15', 'baler', 'New Holland Round Baler', 'New Holland', 2021, 0, 'Tractor PTO', 'Good', 'o4', L.lud, 3500, 'day', 600, 1200, ['Harvesting'], true),
      M('m16', 'drone', 'Garuda Kisan Spraying Drone', 'Garuda', 2023, 0, 'Battery', 'Excellent', 'o2', L.kar, 450, 'acre', 0, 200, ['Spraying'], true, { s: { 'Tank': '10 L', 'Coverage': '≈ 1 acre per 10 minutes', 'Flight crew': 'Licensed pilot included' }, d: 'Drone spraying with a licensed pilot included. Demo listing — not a real machine.' }),
      M('m17', 'tractor', 'Swaraj 744 FE', 'Swaraj', 2020, 48, 'Diesel', 'Good', 'o3', L.san, 600, 'hour', 140, 400, ['Land preparation', 'Transport'], true),
      M('m18', 'tractor', 'Massey Ferguson 241 DI', 'Massey Ferguson', 2017, 42, 'Diesel', 'Fair', 'o4', L.erd, 520, 'hour', 130, 350, ['Land preparation', 'Transport'], false),
      M('m19', 'rotavator', 'Maschio 8-ft Rotavator', 'Maschio', 2023, 0, 'Tractor-mounted', 'Excellent', 'o4', L.lud, 850, 'acre', 120, 350, ['Land preparation'], true),
      M('m20', 'seed-drill', 'Dasmesh Zero-Till Drill', 'Dasmesh', 2020, 0, 'Tractor-mounted', 'Good', 'o3', L.san, 500, 'acre', 90, 250, ['Sowing'], false),
      M('m21', 'sprayer', 'Aspee Orchard Mist Blower', 'Aspee', 2022, 0, 'Tractor PTO', 'Excellent', 'o1', L.gud, 300, 'acre', 80, 200, ['Spraying'], true),
      M('m22', 'tiller', 'VST Shakti Power Tiller', 'VST', 2019, 9, 'Diesel', 'Good', 'o1', L.ana, 500, 'day', 220, 250, ['Land preparation'], true),
      M('m23', 'trailer', 'Standard 2-Ton Farm Trailer', 'Standard', 2018, 0, 'Tractor-drawn', 'Fair', 'o3', L.san, 800, 'day', 0, 0, ['Transport'], false),
      M('m24', 'plough', 'Fieldking MB Plough', 'Fieldking', 2021, 0, 'Tractor-mounted', 'Excellent', 'o2', L.man, 450, 'acre', 90, 250, ['Land preparation'], false)
    ];
    machines[2].status = 'unavailable'; // m3 is under maintenance in the demo
    machines[2].statusNote = 'Under maintenance (demo)';
    machines[0].unavailableDates = [FC.dayOffset(12), FC.dayOffset(13)];

    const mk = (id, mid, fid, off, time, farm, qty, op, tr, status, hist) => ({ id, machineId: mid, farmerId: fid, date: FC.dayOffset(off), time, farmLocation: farm, quantity: qty, withOperator: op, withTransport: tr, status, notes: '', createdAt: FC.dayOffset(off < 0 ? off - 5 : -1), history: hist || [], demo: true });
    const bookings = [
      mk('b1', 'm1', 'f1', 6, FC.TIME_SLOTS[0], 'Plot 14, Anakapalle', 6, true, true, 'confirmed', [{ s: 'pending', at: FC.dayOffset(-2) }, { s: 'confirmed', at: FC.dayOffset(-1) }]),
      mk('b2', 'm5', 'f1', 20, FC.TIME_SLOTS[1], 'Plot 14, Anakapalle', 5, false, false, 'pending', [{ s: 'pending', at: FC.dayOffset(-1) }]),
      mk('b3', 'm10', 'f1', -20, FC.TIME_SLOTS[1], 'Plot 14, Anakapalle', 6, true, false, 'completed', [{ s: 'pending', at: FC.dayOffset(-26) }, { s: 'confirmed', at: FC.dayOffset(-25) }, { s: 'completed', at: FC.dayOffset(-20) }]),
      mk('b4', 'm8', 'f2', 9, FC.TIME_SLOTS[2], 'Near canal road, Gudivada', 4, false, true, 'pending', [{ s: 'pending', at: FC.dayOffset(-1) }]),
      mk('b5', 'm16', 'f2', -9, FC.TIME_SLOTS[0], 'Near canal road, Gudivada', 4, false, false, 'completed', [{ s: 'pending', at: FC.dayOffset(-14) }, { s: 'confirmed', at: FC.dayOffset(-13) }, { s: 'completed', at: FC.dayOffset(-9) }]),
      mk('b6', 'm4', 'f3', 30, FC.TIME_SLOTS[1], 'Village Jagraon road, Ludhiana', 12, false, true, 'pending', [{ s: 'pending', at: FC.dayOffset(-1) }]),
      mk('b7', 'm15', 'f3', -35, FC.TIME_SLOTS[1], 'Village Jagraon road, Ludhiana', 2, true, false, 'cancelled', [{ s: 'pending', at: FC.dayOffset(-40) }, { s: 'cancelled', at: FC.dayOffset(-38) }]),
      mk('b9', 'm5', 'f2', -1, FC.TIME_SLOTS[1], 'Near canal road, Gudivada', 4, false, false, 'confirmed', [{ s: 'pending', at: FC.dayOffset(-8) }, { s: 'confirmed', at: FC.dayOffset(-7) }]),
      mk('b8', 'm2', 'f1', -45, FC.TIME_SLOTS[0], 'Plot 14, Anakapalle', 8, false, false, 'completed', [{ s: 'pending', at: FC.dayOffset(-50) }, { s: 'confirmed', at: FC.dayOffset(-49) }, { s: 'completed', at: FC.dayOffset(-45) }])
    ];
    bookings.forEach(b => {
      const m = machines.find(x => x.id === b.machineId); b.ownerId = m.ownerId;
      b.operatorId = b.withOperator ? (m.category === 'sprayer' || m.category === 'drone' ? 'p2' : 'p1') : null;
      b.operatorStatus = b.operatorId ? (b.status === 'pending' ? 'requested' : 'accepted') : '';
      b.reference = 'FC-DEMO-' + b.id.replace('b', '').padStart(4, '0');
      b.pricing = FC.calcPricing(m, b.quantity, b.withOperator, b.withTransport);
    });
    const reviews = [
      { id: 'r1', machineId: 'm10', bookingId: 'b3', farmerId: 'f1', rating: 5, comment: 'Even spray coverage and the operator was on time. (Demo review)', date: FC.dayOffset(-19), demo: true },
      { id: 'r2', machineId: 'm16', bookingId: 'b5', farmerId: 'f2', rating: 4, comment: 'Quick job. Needed clearer instructions about the field boundary. (Demo review)', date: FC.dayOffset(-8), demo: true },
      { id: 'r3', machineId: 'm2', bookingId: 'b8', farmerId: 'f1', rating: 4, comment: 'Reliable tractor, good fuel economy. (Demo review)', date: FC.dayOffset(-44), demo: true },
      { id: 'r4', machineId: 'm1', bookingId: null, farmerId: 'f2', rating: 5, comment: 'Smooth ploughing and well maintained. (Demo review)', date: FC.dayOffset(-70), demo: true },
      { id: 'r5', machineId: 'm4', bookingId: null, farmerId: 'f3', rating: 5, comment: 'Clean harvest with very little grain loss. (Demo review)', date: FC.dayOffset(-90), demo: true },
      { id: 'r6', machineId: 'm5', bookingId: null, farmerId: 'f1', rating: 4, comment: 'Fine tilth after one pass. (Demo review)', date: FC.dayOffset(-80), demo: true },
      { id: 'r7', machineId: 'm15', bookingId: null, farmerId: 'f3', rating: 3, comment: 'Good bales but arrived two hours late. (Demo review)', date: FC.dayOffset(-100), demo: true }
    ];
    const notifications = [
      { id: 'n1', userId: 'f1', title: 'Booking confirmed (demo)', body: 'Suresh Naidu accepted your Mahindra 575 DI request.', read: false, at: FC.dayOffset(-1), link: '#/farmer/bookings' },
      { id: 'n2', userId: 'f1', title: 'Welcome to the FarmConnect demo', body: 'Everything here is simulated. No real owners are contacted.', read: true, at: FC.dayOffset(-30), link: '#/help' },
      { id: 'n3', userId: 'o1', title: 'New booking request (demo)', body: 'Ravi Teja requested a Shaktiman Rotavator.', read: false, at: FC.dayOffset(-1), link: '#/owner/requests' },
      { id: 'n4', userId: 'p1', title: 'New job request (demo)', body: 'Mahindra 575 DI job in Anakapalle.', read: false, at: FC.dayOffset(-1), link: '#/operator/jobs' }
    ];
    const conversations = [
      { id: 'c1', machineId: 'm1', participants: ['f1', 'o1'] },
      { id: 'c2', machineId: 'm4', participants: ['f3', 'o1'] }
    ];
    const messages = [
      { id: 'g1', convId: 'c1', from: 'f1', text: 'Is the tractor free on the 6th? (demo message)', at: FC.dayOffset(-2) + 'T09:10:00' },
      { id: 'g2', convId: 'c1', from: 'o1', text: 'Yes, it is. I will confirm your request today. (demo message)', at: FC.dayOffset(-2) + 'T09:40:00' },
      { id: 'g3', convId: 'c2', from: 'f3', text: 'Can the harvester reach Jagraon road? (demo message)', at: FC.dayOffset(-3) + 'T16:00:00' }
    ];
    return {
      version: 2, users, machines, bookings, reviews, notifications, conversations, messages,
      favorites: { f1: ['m5', 'm16'] }, recent: {}, contacts: [], seq: { booking: 10, machine: 25, user: 100, review: 8, msg: 4, notif: 5 }
    };
  };

  /** Single pricing function used everywhere (booking form, dashboards, seed). */
  FC.calcPricing = function (m, qty, withOperator, withTransport) {
    qty = Number(qty) || 0;
    const subtotal = Math.round(m.price * qty);
    const operator = withOperator && m.operatorAvailable ? Math.round(m.operatorFee * qty) : 0;
    const transport = withTransport ? m.transportFee : 0;
    const fee = Math.round((subtotal + operator) * FC.PLATFORM_FEE_RATE);
    return { subtotal, operator, transport, fee, total: subtotal + operator + transport + fee };
  };
})(window.FC = window.FC || {});
