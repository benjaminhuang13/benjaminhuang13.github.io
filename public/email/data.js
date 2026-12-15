/* Mock mailbox data + pure generator. Everything here is fictional. */
(function (root) {
  "use strict";
  var DAY = 864e5;

  // domain, name, short
  var SCHOOLS = [
    ["umich.edu", "University of Michigan", "U-M"],
    ["berkeley.edu", "University of California, Berkeley", "Berkeley"],
    ["ucla.edu", "University of California, Los Angeles", "UCLA"],
    ["ucsd.edu", "University of California, San Diego", "UC San Diego"],
    ["ucdavis.edu", "University of California, Davis", "UC Davis"],
    ["uci.edu", "University of California, Irvine", "UC Irvine"],
    ["ucsb.edu", "University of California, Santa Barbara", "UCSB"],
    ["ucsc.edu", "University of California, Santa Cruz", "UC Santa Cruz"],
    ["ucr.edu", "University of California, Riverside", "UCR"],
    ["stanford.edu", "Stanford University", "Stanford"],
    ["mit.edu", "Massachusetts Institute of Technology", "MIT"],
    ["harvard.edu", "Harvard University", "Harvard"],
    ["yale.edu", "Yale University", "Yale"],
    ["princeton.edu", "Princeton University", "Princeton"],
    ["columbia.edu", "Columbia University", "Columbia"],
    ["cornell.edu", "Cornell University", "Cornell"],
    ["upenn.edu", "University of Pennsylvania", "Penn"],
    ["brown.edu", "Brown University", "Brown"],
    ["dartmouth.edu", "Dartmouth College", "Dartmouth"],
    ["duke.edu", "Duke University", "Duke"],
    ["unc.edu", "University of North Carolina at Chapel Hill", "UNC"],
    ["ufl.edu", "University of Florida", "UF"],
    ["fsu.edu", "Florida State University", "FSU"],
    ["utexas.edu", "The University of Texas at Austin", "UT Austin"],
    ["tamu.edu", "Texas A&M University", "Texas A&M"],
    ["asu.edu", "Arizona State University", "ASU"],
    ["arizona.edu", "University of Arizona", "UA"],
    ["osu.edu", "The Ohio State University", "Ohio State"],
    ["psu.edu", "Pennsylvania State University", "Penn State"],
    ["purdue.edu", "Purdue University", "Purdue"],
    ["illinois.edu", "University of Illinois Urbana-Champaign", "UIUC"],
    ["wisc.edu", "University of Wisconsin–Madison", "UW–Madison"],
    ["umn.edu", "University of Minnesota", "UMN"],
    ["uw.edu", "University of Washington", "UW"],
    ["washington.edu", "University of Washington", "UW"],
    ["oregonstate.edu", "Oregon State University", "OSU"],
    ["colorado.edu", "University of Colorado Boulder", "CU Boulder"],
    ["gatech.edu", "Georgia Institute of Technology", "Georgia Tech"],
    ["vt.edu", "Virginia Tech", "Virginia Tech"],
    ["virginia.edu", "University of Virginia", "UVA"],
    ["nyu.edu", "New York University", "NYU"],
    ["bu.edu", "Boston University", "BU"],
    ["northeastern.edu", "Northeastern University", "Northeastern"],
    ["usc.edu", "University of Southern California", "USC"],
    ["sdsu.edu", "San Diego State University", "SDSU"],
    ["sjsu.edu", "San José State University", "SJSU"],
    ["csulb.edu", "California State University, Long Beach", "CSULB"],
    ["csun.edu", "California State University, Northridge", "CSUN"],
    ["fullerton.edu", "California State University, Fullerton", "CSUF"],
    ["calpoly.edu", "California Polytechnic State University", "Cal Poly"],
  ];

  var FIRST = ["Hannah", "Marcus", "Priya", "Daniel", "Sofia", "Wei", "Amara", "Lucas", "Elena", "Omar", "Grace", "Tomas", "Mei", "Isaiah", "Nadia", "Caleb", "Yuki", "Fatima", "Noah", "Ingrid", "Rafael", "Chloe", "Dev", "Maya", "Jonah", "Leila", "Andre", "Tess", "Kofi", "Rosa"];
  var LAST = ["Kowalski", "Okafor", "Nair", "Whitfield", "Alvarez", "Chen", "Haddad", "Lindqvist", "Brennan", "Tanaka", "Moreau", "Castillo", "Abebe", "Rosenthal", "Park", "Delgado", "Novak", "Ibrahim", "Sullivan", "Varga", "Mbeki", "Fischer", "Reyes", "Hollis", "Sato", "Dubois", "Pereira", "Lang", "Osei", "Bishop"];
  var COURSES = [
    ["CS 2110", "Data Structures and Algorithms"],
    ["MATH 2415", "Linear Algebra"],
    ["ENGL 1102", "Writing and Rhetoric"],
    ["BIOL 1107", "General Biology"],
    ["CHEM 1210", "General Chemistry I"],
    ["PHYS 2140", "Classical Mechanics"],
    ["ECON 2010", "Principles of Microeconomics"],
    ["PSYC 1101", "Introduction to Psychology"],
    ["HIST 1020", "The Modern World"],
    ["STAT 2210", "Statistics for Data Science"],
    ["COMM 1100", "Public Speaking"],
    ["ENGR 1100", "Introduction to Engineering Design"],
  ];
  var BUILDINGS = ["Whitman Hall", "Carver Science Center", "Lindgren Hall", "Harlow Building", "Ames Engineering Hall", "Teller Hall"];

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function hash(str) { var h = 2166136261 >>> 0; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function mulberry32(a) { return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function title(s) { return s.replace(/[a-zÀ-ɏ]+/gi, function (w) { return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); }); }

  var GENERIC = ["Westbrook", "Northfield", "Springfield", "Lakeview", "Ridgemont", "Fairmont"];

  /** email -> { first, last, name, domain, school, short, isEdu } */
  function parseEmail(email, schoolOverride) {
    var at = email.lastIndexOf("@");
    var local = email.slice(0, at), dom = email.slice(at + 1).toLowerCase();
    var parts = local.split(/[._\-+\d]+/).filter(function (p) { return /^[a-zÀ-ɏ']+$/i.test(p); });
    if (!parts.length) parts = ["Student"];
    var first = title(parts[0]), last = parts.length > 1 ? title(parts[parts.length - 1]) : "";
    var school, short, domain, isEdu = /\.edu$/.test(dom);
    var hit = null;
    for (var i = 0; i < SCHOOLS.length; i++) { var d = SCHOOLS[i][0]; if (dom === d || dom.slice(-d.length - 1) === "." + d) { hit = SCHOOLS[i]; break; } }
    if (hit) { school = hit[1]; short = hit[2]; domain = hit[0]; }
    else if (isEdu) {
      var labels = dom.split(".").slice(0, -1);
      var stem = labels[labels.length - 1] || "springfield";
      school = title(stem.replace(/[-_]+/g, " ")) + " University"; short = title(stem); domain = labels.slice(-1)[0] + ".edu";
    } else {
      var g = GENERIC[hash(dom) % GENERIC.length];
      school = g + " State University"; short = g + " State"; domain = g.toLowerCase() + ".edu";
    }
    if (schoolOverride) { school = schoolOverride; short = schoolOverride.split(/\s+/).filter(function (w) { return /^[A-Z]/.test(w) && !/^(The|Of)$/.test(w); }).slice(0, 2).join(" ") || schoolOverride; }
    return { first: first, last: last, name: last ? first + " " + last : first, domain: domain, school: school, short: short, isEdu: isEdu };
  }

  // ---------------------------------------------------------------- templates
  // from/to items: 'me' | 'p1'..'p4' | 'ta' | 'adv' | 'rm' | 'fr' | [displayName, localPart | full@address]
  // d: [minDaysAgo, maxDaysAgo]. u = unread, fl = flagged, imp = high importance, oth = "Other" tab.
  var T = [
    // ------------------------------------------------------------------ INBOX
    { f: "inbox", from: ["Office of the Registrar", "registrar"], subj: "{{nterm}} registration opens {{d+9}}", d: [0, 0], u: 1, imp: 1,
      body: ["Dear {{first}},", "Registration for **{{nterm}}** is almost here. Your assigned registration appointment is:", "- **Opens:** {{d+9}} at 8:00 AM", "- **Closes for adds:** {{d+23}}", "Before your appointment, please make sure there are no holds on your account. You can review holds, your degree audit and your waitlists in [[Student Center]].", "If you have questions, visit us in the Student Services Building or reply to this message.", "Office of the Registrar\n{{school}}"] },
    { f: "inbox", from: ["Financial Aid Office", "finaid"], subj: "Action required: documents needed for your {{nterm}} aid package", d: [0, 1], u: 1, imp: 1, att: [["Verification_Worksheet.pdf", "184 KB"]],
      body: ["Dear {{first}},", "We are reviewing your financial aid file for **{{nterm}}** and need a few more items before your award can be finalized:", "- Signed verification worksheet (attached)", "- A copy of your household's most recent tax transcript", "Please upload both documents to [[the aid portal]] by **{{d+7}}**. Awards that are not complete by this date may be delayed, which could affect your ability to register.", "Thank you,\nFinancial Aid Office\nStudent ID: {{id}}"] },
    { f: "inbox", from: "p1", subj: "RE: Question about Problem Set 4", d: [1, 2], quote: { ref: "s_ps4" },
      body: ["Hi {{first}},", "Good question. For part (c) you don't need to prove the base case separately — it follows directly from the definition we used in lecture on Tuesday. Try writing out the recurrence for n = 3 and then generalize.", "If you're still stuck, come by office hours ({{room}}, Wed 2–4 PM) and we can work through it together.", "Best,\n{{p1}}"] },
    { f: "inbox", from: "p2", to: [["{{c2}} Students", "{{c2l}}-students"]], subj: "[{{c2}}] Midterm room change", d: [1, 3], u: 1, imp: 1,
      body: ["Hello everyone,", "Due to a scheduling conflict, the **{{c2}} midterm** will now be held in **{{room2}}** instead of our usual classroom. The date and time are unchanged.", "Please bring your student ID and a calculator (no phones). The exam covers chapters 1–6 and everything from the problem sets.", "Good luck!\n{{p2}}"] },
    { f: "inbox", from: ["University Libraries", "library"], subj: "Reminder: 2 items are due in 2 days", d: [0, 0],
      body: ["Hi {{first}},", "The following items on your library account are due on **{{d+2}}**:", "- Data Structures in Practice (Circulating Collection)", "- A Short History of the Modern World (Course Reserve, 3-hour loan)", "You can renew eligible items from [[your library account]]. Fines for overdue reserve items are $1.00 per hour.", "University Libraries\n{{school}}"] },
    { f: "inbox", from: ["IT Service Desk", "servicedesk"], subj: "Your {{short}} password will expire in 5 days", d: [0, 0], u: 1, imp: 1,
      body: ["Hello {{name}},", "The password for your {{short}} account (**{{email}}**) will expire in **5 days**. To avoid losing access to email, the course site and campus Wi-Fi, please change it before **{{d+5}}**.", "- Go to [[the account management page]]", "- Choose \"Change password\"", "- Use at least 12 characters", "Never share your password. IT staff will never ask for it by email.", "IT Service Desk\n{{school}}"] },
    { f: "inbox", from: ["Student Involvement", "involvement"], subj: "This week on campus: trivia night, free food, and a ski trip", d: [1, 3], oth: 1,
      body: ["Hey {{first}}!", "Here's what's happening around campus this week:", "- **Trivia Night** — Thursday, 7 PM, Student Union. Teams of up to 5.", "- **Club Fair** — Friday on the quad, 40+ organizations.", "- **Winter Ski Trip** — $85 includes lift ticket and transportation. [[Sign up here]]", "See you out there,\nThe Student Involvement team"] },
    { f: "inbox", from: ["Career Center", "careers"], subj: "Spring Career Fair — register by {{d+6}}", d: [2, 4], oth: 1,
      body: ["Hi {{first}},", "The **Spring Career & Internship Fair** is coming up and over 90 employers will be on campus. Students who register ahead of time get early entry and a free resume review.", "Not sure what to bring? [[Read our checklist]] or book a 20-minute appointment with a career coach.", "Career Center\n{{school}}"] },
    { f: "inbox", from: ["Housing & Residence Life", "housing"], subj: "Maintenance request #48213 has been completed", d: [2, 5],
      body: ["Hello {{first}},", "Your maintenance request (**#48213**, \"Heating not working — {{rm}}'s side of room\") was marked complete today. If the issue is not resolved, reply to this email or submit a new request within 7 days.", "Facilities & Housing"] },
    { f: "inbox", from: ["Campus Dining", "dining"], subj: "Your meal plan balance is running low", d: [3, 6], oth: 1,
      body: ["Hi {{first}},", "Your Dining Dollars balance is **$42.15**. You can add funds anytime from [[your dining account]] or at any register.", "Campus Dining Services"] },
    { f: "inbox", from: ["Course Hub", "noreply"], subj: "New grade posted in {{c3}}", d: [0, 1], u: 1,
      body: ["A new grade has been posted for **Quiz 6** in {{c3}}: {{c3t}}.", "[[View your grade]]", "You are receiving this notification because of your notification settings. [[Manage settings]]"] },
    { f: "inbox", from: ["Course Hub", "noreply"], subj: "Reminder: Problem Set 5 is due {{d+2}}", d: [0, 0], u: 1,
      body: ["This is a reminder that **Problem Set 5** in {{c1}} is due on {{d+2}} at 11:59 PM.", "[[Open assignment]]"] },
    { f: "inbox", from: ["Student Accounts", "bursar"], subj: "Your e-bill for {{term}} is now available", d: [5, 9],
      body: ["Dear {{first}},", "Your statement for **{{term}}** is ready to view. The payment due date is **{{d+14}}**. A payment plan is available if you'd like to spread payments across the term.", "[[View statement]]", "Office of Student Accounts"] },
    { f: "inbox", from: "rm", subj: "grocery run?", d: [0, 0], u: 1,
      body: ["hey, i'm heading to the store after my 4pm. need anything? we're out of milk and the good coffee", "also the heater got fixed finally"] },
    { f: "inbox", from: "fr", subj: "RE: {{c1}} study group Thursday", d: [1, 2], fl: 1, quote: { who: "me", ago: 0.4, subj: "{{c1}} study group Thursday", lines: ["Are we still meeting Thursday? I can do the library 3rd floor around 6.", "- {{first}}"] },
      body: ["yes! 6 works. i'll book the room by the windows. bring your notes from week 7, i missed Tuesday's lecture", "— {{frf}}"] },
    { f: "inbox", from: ["Campus Safety", "alerts"], subj: "Winter break hours and safety reminders", d: [4, 8], oth: 1,
      body: ["Dear campus community,", "As the term winds down, please remember:", "- Residence halls close at noon on {{d+9}}", "- Safe-ride service runs until 2 AM through finals", "- Report suspicious activity to Campus Safety at any time", "Stay safe and good luck on your exams.\nDepartment of Campus Safety"] },
    { f: "inbox", from: "ta", subj: "{{c1}} office hours moved to Wednesday", d: [2, 4],
      body: ["Hi all,", "My office hours this week are moving to **Wednesday 4–6 PM** in {{room}}. I'll be going over Problem Set 5 and answering exam questions.", "— {{ta}}\nTeaching Assistant, {{c1}}"] },
    { f: "inbox", from: "adv", subj: "Your advising appointment is confirmed", d: [4, 7], u: 1,
      body: ["Hi {{first}},", "This confirms your advising appointment:", "- **When:** {{d+3}}, 2:30 PM", "- **Where:** Academic Advising Center, 2nd floor", "- **With:** {{adv}}", "Please bring a list of courses you're considering for {{nterm}}. If you need to reschedule, reply to this message.", "{{adv}}\nAcademic Advisor, {{school}}"] },
    { f: "inbox", from: ["Office of the President", "president"], subj: "A message from the President: closing out the term", d: [8, 12], oth: 1,
      body: ["Dear students,", "As we approach the end of the term, I want to thank you for your hard work, curiosity and care for one another. Whatever your plans for the break, I hope you find time to rest.", "Warm regards,\nOffice of the President\n{{school}}"] },
    { f: "inbox", from: "p4", subj: "Feedback on your draft", d: [7, 11], att: [["Draft_Comments.docx", "46 KB"]],
      body: ["Hi {{first}},", "I've read through your draft and left comments in the attached file. Your argument in section 2 is strong; I'd like to see a clearer thesis in the introduction and more evidence in the last two paragraphs.", "Let me know if you want to talk it through.", "{{p4}}"] },
    { f: "inbox", from: ["Scholarships Office", "scholarships"], subj: "You may be eligible: Alumni Association Scholarship", d: [9, 14], oth: 1,
      body: ["Dear {{first}},", "Based on your academic record, you may be eligible for the **{{short}} Alumni Association Scholarship** ($2,500). The application takes about 15 minutes and closes {{d+20}}.", "[[Start your application]]"] },

    // ------------------------------------------------------------------- SENT
    { f: "sent", id: "s_ps4", from: "me", to: ["p1"], subj: "Question about Problem Set 4", d: [3, 4],
      body: ["Hi {{p1t}},", "I'm working on Problem Set 4 for {{c1}} and I'm a little stuck on part (c). Do we need to prove the base case separately, or does it follow from the definition?", "Thanks so much,\n{{name}}"] },
    { f: "sent", from: "me", to: ["adv"], subj: "Advising appointment request", d: [9, 11],
      body: ["Hi {{adv}},", "I'd like to schedule an appointment to talk about my course plan for {{nterm}}. I'm free most afternoons next week.", "Thank you,\n{{name}}"] },
    { f: "sent", from: "me", to: [["Financial Aid Office", "finaid"]], subj: "Question about my aid package", d: [12, 15],
      body: ["Hello,", "I received my award notification and have a question about the work-study portion. Could someone let me know how to find available positions?", "Thank you,\n{{name}} ({{id}})"] },
    { f: "sent", from: "me", to: [["Career Center", "careers"]], subj: "Resume review", d: [5, 8], att: [["Resume_{{first}}_{{last}}.pdf", "98 KB"]],
      body: ["Hello,", "I'd like feedback on my resume before the career fair. It's attached — I'm mostly applying for summer internships.", "Thanks,\n{{name}}"] },
    { f: "sent", from: "me", to: ["rm"], subj: "RE: cleaning schedule", d: [3, 6],
      body: ["works for me. i'll do the bathroom this week and you can take the kitchen?"] },
    { f: "sent", from: "me", to: ["p3"], subj: "Extension request for {{c3}} assignment", d: [10, 13],
      body: ["Dear {{p3t}},", "I've been dealing with a family matter this week and am writing to ask if I could have a two-day extension on the {{c3}} lab report. I understand if that isn't possible.", "Thank you for your consideration,\n{{name}}"] },

    // ----------------------------------------------------------------- DRAFTS
    { f: "drafts", from: "me", to: ["p3"], subj: "Regarding my final project proposal", d: [0, 1],
      body: ["Dear {{p3t}},", "I wanted to run my final project idea by you before submitting the proposal. I'm thinking of"] },
    { f: "drafts", from: "me", to: ["fr"], subj: "winter break plans?", d: [5, 9],
      body: ["are you around over break? thinking we could"] },

    // ---------------------------------------------------------------- ARCHIVE
    { f: "archive", from: ["New Student Programs", "orientation"], subj: "Welcome to {{school}}! Your orientation checklist", d: [24, 30],
      body: ["Welcome, {{first}}!", "We're thrilled you're joining the {{short}} community. Before orientation, please complete:", "- Activate your account", "- Submit immunization records", "- Pick your orientation session", "[[Start your checklist]]"] },
    { f: "archive", from: ["Parking & Transportation", "parking"], subj: "Receipt: student permit purchase", d: [18, 26], att: [["Permit_Receipt.pdf", "52 KB"]],
      body: ["Thank you for your purchase.", "- **Permit:** Student Commuter, Lot C", "- **Amount:** $184.00", "Your permit is valid through the end of the academic year.", "Parking & Transportation Services"] },
    { f: "archive", from: ["Office of the Registrar", "registrar"], subj: "Your final grades are now available", d: [20, 28],
      body: ["Dear {{first}},", "Your final grades are now available in [[Student Center]].", "Office of the Registrar"] },
    { f: "archive", from: ["Financial Aid Office", "finaid"], subj: "Your scholarship award notification", d: [15, 22], att: [["Award_Letter.pdf", "121 KB"]],
      body: ["Dear {{first}},", "Congratulations! You have been awarded the **{{short}} Merit Scholarship**. Your award letter is attached. Please accept or decline it in the aid portal within 14 days.", "Financial Aid Office"] },

    // ---------------------------------------------------------------- DELETED
    { f: "deleted", from: ["Campus Bookstore", "bookstore"], subj: "Last chance: 20% off school apparel", d: [3, 7],
      body: ["Show your student ID in store or online for 20% off all school apparel this weekend.", "[[Shop now]]"] },
    { f: "deleted", from: ["Graduate Admissions", "gradadmissions"], subj: "Webinar reminder: graduate school info session", d: [10, 15],
      body: ["Join us Thursday at noon for an info session on graduate programs, funding, and applications.", "[[Add to calendar]]"] },
    { f: "deleted", from: "fr", subj: "RE: lunch?", d: [12, 18],
      body: ["sure, noon at the union?"] },

    // ------------------------------------------------------------------- JUNK
    { f: "junk", from: ["Rewards Center", "claim@prize-rewards-now.biz"], subj: "Congratulations!! You've been selected for a $750 gift card", d: [1, 5], u: 1,
      body: ["You are one of today's lucky winners! Claim your reward before it expires.", "[[Claim now]]"] },
    { f: "junk", from: ["BookDeals", "sales@cheap-textz.shop"], subj: "Textbooks up to 90% OFF — ships today", d: [4, 9], u: 1,
      body: ["Why pay more? Get every textbook for less. Limited stock!", "[[Browse deals]]"] },
    { f: "junk", from: ["Remote Jobs Today", "hr@wfh-careers.top"], subj: "Earn $$$ working from home between classes", d: [6, 12],
      body: ["No experience needed. Flexible hours. Get paid weekly.", "[[Apply now]]"] },
    { f: "junk", from: ["Social Boost", "team@growfast-social.xyz"], subj: "Gain 10,000 followers instantly", d: [10, 20],
      body: ["Grow your audience overnight with our premium plans.", "[[See plans]]"] },
  ];

  // ------------------------------------------------------------- generator
  function startOfDay(ms) { var d = new Date(ms); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); }
  function shortDay(ms) { return new Date(ms).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }); }
  function termInfo(now) {
    var d = new Date(now), m = d.getMonth(), y = d.getFullYear();
    if (m <= 4) return { term: "Spring " + y, nterm: "Fall " + y, pterm: "Fall " + (y - 1) };
    if (m <= 7) return { term: "Summer " + y, nterm: "Fall " + y, pterm: "Spring " + y };
    return { term: "Fall " + y, nterm: "Spring " + (y + 1), pterm: "Spring " + y };
  }

  function generateMailbox(email, schoolOverride, nowMs) {
    var now = nowMs || Date.now();
    var info = parseEmail(email, schoolOverride);
    var rnd = mulberry32(hash(email.toLowerCase() + "|" + info.school));
    var pick = function (a) { return a[Math.floor(rnd() * a.length)]; };
    var int = function (a, b) { return a + Math.floor(rnd() * (b - a + 1)); };
    var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };

    var used = {}; used[info.first.toLowerCase()] = 1;
    function person() { var f, l; do { f = pick(FIRST); l = pick(LAST); } while (used[f] || used[l]); used[f] = used[l] = 1; return { f: f, l: l }; }
    var courses = shuffle(COURSES).slice(0, 4);
    var ctx = { first: info.first, last: info.last, name: info.name, email: email, school: info.school, short: info.short, domain: info.domain, id: String(int(10000000, 99999999)) };
    var people = {};
    for (var i = 1; i <= 4; i++) {
      var p = person(), ti = rnd() < 0.6 ? "Dr." : "Prof.";
      ctx["p" + i] = ti + " " + p.f + " " + p.l; ctx["p" + i + "t"] = ti + " " + p.l; ctx["p" + i + "f"] = p.f;
      ctx["c" + i] = courses[i - 1][0]; ctx["c" + i + "t"] = courses[i - 1][1]; ctx["c" + i + "l"] = courses[i - 1][0].toLowerCase().replace(/\s+/g, "");
      people["p" + i] = { name: ti + " " + p.f + " " + p.l, email: (p.f[0] + p.l).toLowerCase() + "@" + info.domain };
    }
    ["ta", "adv", "rm", "fr"].forEach(function (k) {
      var p = person(), nm = p.f + " " + p.l;
      ctx[k] = nm; ctx[k + "f"] = p.f;
      people[k] = { name: nm, email: (k === "adv" ? p.f[0] + p.l : p.f + "." + p.l).toLowerCase() + "@" + info.domain };
    });
    people.me = { name: info.name, email: email };
    ctx.room = pick(BUILDINGS) + " " + int(101, 412); ctx.room2 = pick(BUILDINGS) + " " + int(101, 412);
    var ti = termInfo(now); ctx.term = ti.term; ctx.nterm = ti.nterm; ctx.pterm = ti.pterm;

    function fill(s) {
      return String(s).replace(/\{\{(d[+-]\d+|\w+)\}\}/g, function (m, k) {
        if (/^d[+-]\d+$/.test(k)) return shortDay(startOfDay(now) + parseInt(k.slice(1), 10) * DAY + 12 * 36e5);
        return ctx[k] == null ? "" : ctx[k];
      });
    }
    function resolve(w) {
      if (typeof w === "string") return { name: people[w].name, email: people[w].email };
      var nm = fill(w[0]), a = fill(w[1]);
      return { name: nm, email: a.indexOf("@") > -1 ? a : a.toLowerCase() + "@" + info.domain };
    }

    var emails = [], byId = {};
    T.forEach(function (t, idx) {
      var day = int(t.d[0], t.d[1]), hr = int(7, 21), mn = int(0, 59);
      var base = new Date(now); var dt = new Date(base.getFullYear(), base.getMonth(), base.getDate() - day, hr, mn).getTime();
      if (dt > now) dt = now - int(15, 240) * 6e4;
      var e = {
        id: "m" + (idx + 1), folder: t.f, from: resolve(t.from),
        to: (t.to || ["me"]).map(resolve), cc: [],
        subj: fill(t.subj), body: t.body.map(fill),
        att: (t.att || []).map(function (a) { return { name: fill(a[0]), size: a[1] }; }),
        date: dt, read: !t.u, flag: !!t.fl, imp: !!t.imp, other: !!t.oth, user: false,
      };
      if (t.f === "drafts") e.read = true;
      if (e.folder === "inbox" && t.from === "p2") e.cc = [];
      emails.push(e); if (t.id) byId[t.id] = e;
    });
    // quoted history
    T.forEach(function (t, idx) {
      if (!t.quote) return; var e = emails[idx], q = t.quote;
      if (q.ref) { var r = byId[q.ref]; e.quote = { from: r.from, to: r.to, subj: r.subj, date: r.date, body: r.body }; }
      else e.quote = { from: resolve(q.who), to: [people.me], subj: fill(q.subj), date: e.date - Math.round(q.ago * DAY), body: q.lines.map(fill) };
    });
    emails.forEach(function (e) {
      e.ago = now - e.date; if (e.quote) e.quote.ago = now - e.quote.date; // lets the app re-anchor dates to each load
      var para = e.body.filter(function (p) { return !/,$/.test(p) && !/^[-—]/.test(p) && p.length > 18; })[0] || e.body[0] || "";
      e.preview = para.replace(/\*\*|\[\[|\]\]/g, "").replace(/\s+/g, " ").slice(0, 140);
    });
    return { v: 2, email: email, name: info.name, first: info.first, school: info.school, short: info.short, domain: info.domain, base: startOfDay(now), emails: emails };
  }

  root.MM_DATA = { generateMailbox: generateMailbox, parseEmail: parseEmail, esc: esc, hash: hash, DAY: DAY, startOfDay: startOfDay };
  if (typeof module !== "undefined") module.exports = root.MM_DATA;
})(typeof window !== "undefined" ? window : globalThis);
