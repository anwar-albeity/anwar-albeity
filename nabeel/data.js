/* ==========================================================
   Nabeel's words and pictures. Edit this file; nothing else needs to change.
   Every fact and line here comes from Nabeel's 2026 CV.
   ========================================================== */
window.ME = {
  name: 'Nabeel Shatri',
  fullName: 'Nabeel Ahmed Ali Shatri',
  location: 'Mombasa, Kenya',
  roles: 'Sales & Marketing, store clerk and cashier.',
  tagline: 'Sales & Marketing at Crown Paints Kenya PLC', // under the name, top left
  email: 'nabeelgt@hotmail.com',
  whatsapp: '254726330853',                        // international format, digits only
  greeting: 'Hi Nabeel, I found your portfolio and would like to talk.',
  socials: [
    // { label: 'LinkedIn', url: 'https://linkedin.com/in/yourname' },
  ],
  cv: 'cv/nabeel-shatri-cv.pdf',                   // the CV the Info and Record pages offer for download
  now: 'Sales & Marketing, Crown Paints Kenya PLC',

  // the flipbook of Nabeel: frames played like footage inside the bubbles
  portrait: { frames: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => `images/me-${n}.webp`), fps: 8 },

  // What each bubble on the front page plays. No picture appears in two bubbles at once.
  islands: {
    info: [1, 2, 3, 4, 5, 6].map((n) => `images/me-${n}.webp`),
    work: ['images/crown-paints-hero.webp', 'images/maize-millers-hero.webp', 'images/trans-africa-hero.webp', 'images/an-issak-hero.webp', 'images/island-breeze-hero.webp'],
    record: ['images/crown-paints-2.webp', 'images/maize-millers-2.webp', 'images/trans-africa-2.webp', 'images/an-issak-2.webp', 'images/island-breeze-2.webp'],
    // the small job bubbles (wide screens), in the same order as `work` below
    projects: [
      ['images/crown-paints-cover.webp', 'images/crown-paints-1.webp'],
      ['images/maize-millers-cover.webp', 'images/maize-millers-1.webp'],
      ['images/trans-africa-cover.webp', 'images/trans-africa-1.webp'],
      ['images/an-issak-cover.webp', 'images/an-issak-1.webp'],
    ],
  },

  // from the CV's career objective
  lede: 'Seeking a position in an organization where his education and skills can be used in a team work environment. He has excellent communication, computer, interpersonal and organization skills.',
  story: [
    'His ambition is to work in an organization where he can contribute his expertise and <em>grow with the company,</em> making it more productive and efficient.',
    'His greatest strength is to always complete any assignment he undertakes in a <em>satisfactory way,</em> acceptable by both clients and organization.',
  ],
  pullquote: 'Complete every assignment in a way both clients and the organization accept.',
  signoff: 'Mombasa, Kenya',

  // Experience, one page per job (#p-<slug>). Its chapters each show one picture in the bubble:
  // frames[0] at the top, frames[1] for "Duties", frames[2] for "When", frames[3] at the end.
  work: [
    { slug: 'crown-paints', title: 'Crown Paints', year: '2026–now', kind: 'Sales & Marketing', line: 'Meeting daily targets and submitting sales reports.',
      employer: 'Crown Paints Kenya PLC', where: 'Mombasa', status: 'Current role', period: 'March 2026 to date',
      scope: ['Customers', 'Product displays', 'Presentations', 'Sales reports'],
      frames: ['images/crown-paints-cover.webp', 'images/crown-paints-1.webp', 'images/crown-paints-2.webp', 'images/crown-paints-hero.webp'],
      about: 'Listening to what customers want and helping them find the perfect product for their needs.',
      does: [
        ['Listening to what customers want and helping them find the perfect product for their needs.', ''],
        ['Constantly building product knowledge and delivering this knowledge in engaging ways.', ''],
        ['Setting up attractive product displays and promotional booths.', ''],
        ['Delivering presentations and demonstrations to customers and other stakeholders.', ''],
        ['Engaging in meaningful interactions and building good relationships with customers.', ''],
        ['Distributing samples and providing feedback for improvement to the management team.', ''],
        ['Following up with customers and providing guidance on product selection.', ''],
        ['Meeting daily targets and submitting sales reports.', ''],
        ['Networking with relevant stakeholders.', ''],
        ['Searching for new business opportunities.', ''],
      ] },
    { slug: 'maize-millers', title: 'Mombasa Maize Millers', year: '2022–24', kind: 'Store Clerk', line: 'Counting and recording inventory.',
      employer: 'Mombasa Maize Millers Limited', where: 'Mombasa', status: 'Completed', period: 'September 2022 to June 2024',
      scope: ['Requisitions', 'Inventory', 'Cycle counts', 'Purchase orders'],
      frames: ['images/maize-millers-cover.webp', 'images/maize-millers-1.webp', 'images/maize-millers-2.webp', 'images/maize-millers-hero.webp'],
      about: 'Responsible for receipt, recording and stocking of parts for use in the facility, and continuing verification of the accuracy of the inventory values.',
      does: [
        ['Removes items from stock to fill orders from authorized requisitions.', ''],
        ['Delivers and picks up stock or other items to the departments or offices concerned.', ''],
        ['Assists in counting and recording inventory.', ''],
        ['Keeps the stockroom, warehouse and loading area clean and orderly.', ''],
        ['Completes cycle counting reports and supports better accuracy.', ''],
        ['Interacts with maintenance and production associates and their supervisors.', ''],
        ['Keeps store room parts and supplies at the right inventory levels and tells the Purchasing Clerk what to re-order.', ''],
        ['Generates purchase orders and places orders for parts and supplies as needed.', ''],
        ['Works with Microsoft Office (Excel, Word, Outlook) and the company system software.', ''],
        ['Puts safety first and corrects or reports unsafe conditions.', ''],
      ] },
    { slug: 'trans-africa', title: 'Trans Africa Motors', year: '2018–20', kind: 'Material Handling & System Coordinator', line: 'Reduce delay and damages.',
      employer: 'Trans Africa Motors Ltd', where: 'Jomvu, Mombasa', status: 'Completed', period: 'June 2018 to August 2020',
      scope: ['Material handling', 'Product quality', 'Productivity'],
      frames: ['images/trans-africa-cover.webp', 'images/trans-africa-1.webp', 'images/trans-africa-2.webp', 'images/trans-africa-hero.webp'],
      about: 'Material handling and system co-ordination at Trans Africa Motors Ltd.',
      does: [
        ['Reduce delay and damages.', ''],
        ['Maintain product quality.', ''],
        ['Move more material at a time.', ''],
        ['Increase productivity.', ''],
      ] },
    { slug: 'an-issak', title: 'A.N. Issak Hardwares', year: '2015–18', kind: 'Clerk', line: 'Utilize product knowledge to promote sales.',
      employer: 'A.N. Issak Hardwares Ltd', where: 'Mombasa', status: 'Completed', period: 'July 2015 to June 2018',
      scope: ['Customers', 'Sales', 'Stocking', 'Register'],
      frames: ['images/an-issak-cover.webp', 'images/an-issak-1.webp', 'images/an-issak-2.webp', 'images/an-issak-hero.webp'],
      about: 'Promote sales by assisting customers and offering suggestions.',
      does: [
        ['Promote sales by assisting customers and offering suggestions.', ''],
        ['Communicate professionally in person and by phone.', ''],
        ['Stock shelves, counters and tables with merchandise.', ''],
        ['Provide prompt and courteous service to all customers.', ''],
        ['Utilize product knowledge to promote sales.', ''],
        ['Keep the store clean and presentable at all times.', ''],
        ['Enter register transactions accurately.', ''],
        ['Stay informed of store policies, procedures and promotions.', ''],
      ] },
    { slug: 'island-breeze', title: 'Island Breeze Dishes', year: '2014–15', kind: 'Cashier', line: 'Balance all transactions at the end of the day.',
      employer: 'Island Breeze Dishes', where: 'Mombasa', status: 'Completed', period: 'February 2014 to February 2015 (junior cashier, then cashier)',
      scope: ['Customers', 'Cash register', 'Reconciliation', 'Deposits'],
      frames: ['images/island-breeze-cover.webp', 'images/island-breeze-1.webp', 'images/island-breeze-2.webp', 'images/island-breeze-hero.webp'],
      about: 'Junior cashier from February to August 2014, then cashier until February 2015.',
      does: [
        ['Greet customers as they arrive and direct them to what they need.', ''],
        ['Assist customers with buying decisions when required.', ''],
        ['Operate the cash register and adding machine to manage cash for sold items.', ''],
        ['Calculate discounts as appropriate.', ''],
        ['Tag items for price and expiry date.', ''],
        ['Balance all transactions at the end of the day for cash reconciliation.', ''],
        ['As junior cashier: managed deposits, balanced accounts receivable checks, recorded received transactions and maintained electronic remit programs.', ''],
      ] },
  ],

  crafts: [
    ['Skills', 'Communication, computer, interpersonal and organization'],
    ['Computer', 'Microsoft Office (Excel, Word, Outlook) and company system software'],
  ],
  experience: [
    ['Mar 2026–now', 'Sales & Marketing, Crown Paints Kenya PLC'],
    ['Sep 2022–Jun 2024', 'Store clerk, Mombasa Maize Millers Ltd'],
    ['Jun 2018–Aug 2020', 'Material handling & system coordinator, Trans Africa Motors Ltd'],
    ['Jul 2015–Jun 2018', 'Clerk, A.N. Issak Hardwares Ltd'],
    ['Aug 2014–Feb 2015', 'Cashier, Island Breeze Dishes'],
    ['Feb 2014–Aug 2014', 'Junior cashier, Island Breeze Dishes'],
  ],
  education: [
    ['2013–2014', 'Diploma in Business Studies & Administration, Mombasa Aviation'],
    ['2011', 'KCSE, Tudor Academy, Mombasa'],
    ['2004', 'KCPE, Ziwani Primary School'],
  ],
  certificates: ['Driving licence, class BCE'],
  languages: ['English', 'Swahili', 'Arabic'],
  strengths: ['Ability to work as part of a team', 'Good communication and interpersonal skills', 'Ability to work under pressure and minimal supervision'],
  interests: ['Networking', 'Engaging in voluntary work', 'Socializing', 'Soccer'],
};
