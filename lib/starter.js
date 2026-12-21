// Starter content so a new hotel isn't looking at an empty screen.
// Everything here can be edited or deleted from the app.
const { id, now } = require('./db');
const { PRODUCT, initial } = require('./brand');

function defaultSettings(hotelName) {
  return {
    hotelName: hotelName || 'My company',
    tagline: 'Everything you need to know, in one place.',
    accent: PRODUCT.accent,
    defaultLang: 'en',
    logo: initial(hotelName),
    departments: ['Front Desk', 'Housekeeping', 'Food & Beverage', 'Maintenance', 'Management'],
    shifts: ['Morning', 'Afternoon', 'Night'],
    wikiCategories: ['Getting started', 'Policies', 'How-to guides', 'Emergency'],
    threadCategories: ['General', 'Questions', 'Shift handover', 'Ideas'],
    modules: { onboarding: true, wiki: true, learning: true, threads: true, checklists: true, tours: true },
    requireAllItems: false,
    welcome: 'Welcome to the team! Start with your onboarding plan below — it shows exactly what to read, learn and practise in your first weeks.',
  };
}

const mk = (text, required = false) => ({ id: id('i'), text, required });

function starterContent(adminId) {
  const t = now();
  const wiki = [
    { id: id('w'), title: 'Welcome to the hotel', category: 'Getting started', departments: [], body:
`# Welcome!

We're glad you're here. This wiki is the **single source of truth** for how we do things.

## Your first day
1. Meet your manager at the staff entrance at the start of your shift.
2. Collect your uniform and name badge from Housekeeping.
3. Open **My onboarding** in the menu and follow the steps.

> Tip: if something here is wrong or out of date, tell your manager — managers can edit any page.`, updatedAt: t, updatedBy: adminId, requireRead: true },
    { id: id('w'), title: 'Check-in procedure', category: 'How-to guides', departments: ['Front Desk'], body:
`# Check-in procedure

1. Greet the guest within **10 seconds** of arrival, with eye contact and a smile.
2. Ask for the reservation name and a photo ID.
3. Confirm room type, number of nights and rate.
4. Take a card pre-authorisation for incidentals.
5. Explain breakfast times, Wi-Fi and checkout time (**11:00**).
6. Hand over the key card and point to the lifts.

## Common issues
- **Room not ready:** offer to store luggage and a welcome drink at the bar.
- **Overbooking:** call the Duty Manager — never walk a guest yourself.`, updatedAt: t, updatedBy: adminId, requireRead: false },
    { id: id('w'), title: 'Room cleaning standard', category: 'How-to guides', departments: ['Housekeeping'], body:
`# Room cleaning standard

Work **top to bottom, dry to wet, back to front**.

- Strip the bed and remove used towels
- Dust all surfaces, including lamp shades and headboard
- Clean the bathroom: toilet, basin, shower, mirror, floor
- Make the bed to the hotel standard (hospital corners)
- Restock amenities and the minibar
- Vacuum, last of all, working towards the door

Report any damage or lost property on the **Room inspection** checklist.`, updatedAt: t, updatedBy: adminId, requireRead: false },
    { id: id('w'), title: 'Fire & evacuation', category: 'Emergency', departments: [], body:
`# Fire & evacuation

**If you discover a fire:** raise the alarm at the nearest call point, then call reception on **0**.

- Do **not** use the lifts.
- Assembly point: **car park, by the main gate**.
- Front Desk prints the guest list and brings it to the assembly point.
- Nobody re-enters the building until the fire service says so.`, updatedAt: t, updatedBy: adminId, requireRead: true },
  ];

  const course = {
    id: id('c'), title: 'Front Desk Essentials', published: true,
    description: 'Everything a new receptionist needs to handle check-ins, check-outs and guest requests confidently.',
    departments: ['Front Desk'], createdAt: t,
    lessons: [
      { id: id('l'), title: 'The guest journey', body: '# The guest journey\n\nEvery guest goes through **five moments**: booking, arrival, stay, departure and follow-up. Front Desk owns arrival and departure — the first and last impression.\n\n- Smile and greet within 10 seconds\n- Use the guest\'s name at least twice\n- Always offer help before they ask' },
      { id: id('l'), title: 'Check-in step by step', body: '# Check-in\n\nRead the wiki page **Check-in procedure** and practise it with your buddy.\n\nKey numbers to remember:\n- Checkout time: **11:00**\n- Breakfast: **06:30 – 10:30**\n- Duty Manager: extension **200**' },
      { id: id('l'), title: 'Handling complaints', body: '# Handling complaints — L.E.A.S.T.\n\n1. **L**isten without interrupting\n2. **E**mpathise ("I understand how frustrating that is")\n3. **A**pologise sincerely\n4. **S**olve — or find someone who can\n5. **T**hank the guest for telling you' },
    ],
    exam: {
      passMark: 70,
      questions: [
        { id: id('q'), text: 'What time is checkout?', type: 'single', options: ['10:00', '11:00', '12:00', '14:00'], answer: [1] },
        { id: id('q'), text: 'A guest arrives and their room is not ready. What do you do?', type: 'single', options: ['Ask them to come back later', 'Offer luggage storage and a welcome drink', 'Give them any free room'], answer: [1] },
        { id: id('q'), text: 'Which of these are part of L.E.A.S.T.? (select all)', type: 'multi', options: ['Listen', 'Argue', 'Apologise', 'Thank'], answer: [0, 2, 3] },
        { id: id('q'), text: 'You may walk an overbooked guest to another hotel without calling the Duty Manager.', type: 'truefalse', options: ['True', 'False'], answer: [1] },
      ],
    },
  };
  const course2 = {
    id: id('c'), title: 'Fire safety (everyone)', published: true,
    description: 'Mandatory for all staff. Takes about 10 minutes.', departments: [], createdAt: t,
    lessons: [{ id: id('l'), title: 'What to do in a fire', body: 'Read the wiki page **Fire & evacuation** carefully, then take the short exam.' }],
    exam: { passMark: 100, questions: [
      { id: id('q'), text: 'Where is the assembly point?', type: 'single', options: ['Lobby', 'Car park, by the main gate', 'Restaurant terrace'], answer: [1] },
      { id: id('q'), text: 'You can use the lifts during a fire evacuation.', type: 'truefalse', options: ['True', 'False'], answer: [1] },
    ] },
  };

  const checklists = [
    { id: id('k'), title: 'Front Desk – Opening', department: 'Front Desk', shift: 'Morning', description: 'Complete at the start of every morning shift.', createdAt: t, sections: [
      { title: 'Desk & systems', items: [mk('Log in to PMS and check arrivals list', true), mk('Count float and record amount', true), mk('Test card terminal'), mk('Print arrivals & departures reports')] },
      { title: 'Lobby', items: [mk('Lobby clean and lights on'), mk('Brochures and maps stocked'), mk('Fresh water / welcome drinks ready')] },
    ] },
    { id: id('k'), title: 'Room inspection', department: 'Housekeeping', shift: '', description: 'Use for every room before releasing it to Front Desk.', createdAt: t, sections: [
      { title: 'Bedroom', items: [mk('Bed made to standard', true), mk('All surfaces dust-free'), mk('Lights, TV and AC working', true), mk('Minibar restocked')] },
      { title: 'Bathroom', items: [mk('Toilet, basin and shower clean', true), mk('Fresh towels (2 large, 2 small, 1 mat)'), mk('Amenities restocked')] },
    ] },
    { id: id('k'), title: 'Night audit handover', department: 'Front Desk', shift: 'Night', description: 'Hand over to the morning team.', createdAt: t, sections: [
      { title: '', items: [mk('Run night audit in PMS', true), mk('Cash count matches report', true), mk('No-shows processed'), mk('Fire panel checked – no faults'), mk('Doors locked / security round done')] },
    ] },
  ];

  const paths = [
    { id: id('p'), name: 'Front Desk – first 2 weeks', department: 'Front Desk', steps: [
      { id: id('s'), day: 1, type: 'wiki', refId: wiki[0].id, text: '' },
      { id: id('s'), day: 1, type: 'task', refId: '', text: 'Collect uniform and name badge' },
      { id: id('s'), day: 1, type: 'course', refId: course2.id, text: '' },
      { id: id('s'), day: 2, type: 'wiki', refId: wiki[1].id, text: '' },
      { id: id('s'), day: 3, type: 'course', refId: course.id, text: '' },
      { id: id('s'), day: 5, type: 'checklist', refId: checklists[0].id, text: '' },
      { id: id('s'), day: 10, type: 'task', refId: '', text: 'Shadow a night audit shift' },
    ] },
    { id: id('p'), name: 'Housekeeping – first week', department: 'Housekeeping', steps: [
      { id: id('s'), day: 1, type: 'wiki', refId: wiki[0].id, text: '' },
      { id: id('s'), day: 1, type: 'course', refId: course2.id, text: '' },
      { id: id('s'), day: 2, type: 'wiki', refId: wiki[2].id, text: '' },
      { id: id('s'), day: 3, type: 'checklist', refId: checklists[1].id, text: '' },
    ] },
  ];

  const tours = [
    { id: id('t'), name: 'Welcome tour', route: 'home', audience: 'all', autoStart: true, steps: [
      { selector: '', title: 'Welcome aboard', body: 'This quick tour shows you around. You can replay it any time from the ? button at the bottom of the menu.' },
      { selector: '[data-tour="nav-onboarding"]', title: 'Your onboarding plan', body: 'Day-by-day steps for your first weeks. They tick themselves off as you go.' },
      { selector: '[data-tour="nav-wiki"]', title: 'The wiki', body: 'How we do everything — procedures, policies and emergency info.' },
      { selector: '[data-tour="nav-learning"]', title: 'Training & exams', body: 'Short courses with an exam at the end. Your scores are saved.' },
      { selector: '[data-tour="nav-checklists"]', title: 'Checklists', body: 'Tick them off here, or print and fill in by hand. Sign off at the end and a PDF is saved to the history.' },
    ] },
  ];

  const threads = [
    { id: id('h'), title: 'Introduce yourself!', category: 'General', authorId: adminId, createdAt: t, pinned: true, locked: false,
      posts: [{ id: id('r'), authorId: adminId, body: 'New here? Say hi and tell us which department you\'re joining', createdAt: t }] },
  ];

  return { wiki, courses: [course, course2], checklists, paths, tours, threads };
}

module.exports = { defaultSettings, starterContent };
