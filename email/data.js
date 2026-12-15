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
    ["ENGL 101", "English Composition"],
    ["MATH 110", "College Algebra"],
    ["BIOL 101", "Introduction to Biology"],
    ["HIST 110", "World History"],
    ["PSYC 101", "Introduction to Psychology"],
    ["COMM 101", "Public Speaking"],
    ["SOCI 101", "Introduction to Sociology"],
    ["STAT 101", "Introduction to Statistics"],
    ["ECON 101", "Principles of Economics"],
    ["PHIL 101", "Introduction to Philosophy"],
    ["ENVS 101", "Environmental Science"],
    ["ART 101", "Art Appreciation"],
  ];
  var BUILDINGS = ["Whitman Hall", "Carver Hall", "Lindgren Hall", "Harlow Building", "Ames Hall", "Teller Hall"];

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
  // from/to items: 'me' | 'p1'..'p4' | 'ta' | 'adv' | 'rm' | 'fr' | 'cl' | [displayName, localPart | full@address]
  // d: [minDaysAgo, maxDaysAgo]. u = always unread, fl = flagged, imp = high importance, oth = "Other" tab.
  // Each sign-in picks a random subset of these (see PICK in the generator).
  var T = [
    // ======================================================== INBOX: school offices
    { f: "inbox", from: ["Office of the Registrar", "registrar"], subj: "{{nterm}} registration opens {{d+9}}", d: [0, 1], u: 1, imp: 1,
      body: ["Dear {{first}},", "Registration for **{{nterm}}** is almost here. Your assigned registration appointment is:", "- **Opens:** {{d+9}} at 8:00 AM", "- **Closes for adds:** {{d+23}}", "Before your appointment, please make sure there are no holds on your account. You can review holds, your degree audit and your waitlists in [[Student Center]].", "Office of the Registrar\n{{school}}"] },
    { f: "inbox", from: ["Financial Aid Office", "finaid"], subj: "Action required: documents needed for your {{nterm}} aid package", d: [0, 2], u: 1, imp: 1, att: [["Verification_Worksheet.pdf", "184 KB"]],
      body: ["Dear {{first}},", "We are reviewing your financial aid file for **{{nterm}}** and need a few more items before your award can be finalized:", "- Signed verification worksheet (attached)", "- A copy of your household's most recent tax transcript", "Please upload both documents to [[the aid portal]] by **{{d+7}}**. Awards that are not complete by this date may be delayed.", "Financial Aid Office\nStudent ID: {{id}}"] },
    { f: "inbox", from: ["University Libraries", "library"], subj: "Reminder: 2 items are due in 2 days", d: [0, 1],
      body: ["Hi {{first}},", "The following items on your library account are due on **{{d+2}}**:", "- A Short History of the Modern World (Circulating Collection)", "- Writing Well: A Practical Guide (Course Reserve, 3-hour loan)", "You can renew eligible items from [[your library account]]. Fines for overdue reserve items are $1.00 per hour.", "University Libraries\n{{school}}"] },
    { f: "inbox", from: ["IT Service Desk", "servicedesk"], subj: "Your {{short}} password will expire in 5 days", d: [0, 2], u: 1, imp: 1,
      body: ["Hello {{name}},", "The password for your {{short}} account (**{{email}}**) will expire in **5 days**. To avoid losing access to email, the course site and campus Wi-Fi, please change it before **{{d+5}}**.", "- Go to [[the account management page]]", "- Choose \"Change password\"", "- Use at least 12 characters", "IT Service Desk\n{{school}}"] },
    { f: "inbox", from: ["Housing & Residence Life", "housing"], subj: "Maintenance request #48213 has been completed", d: [2, 6],
      body: ["Hello {{first}},", "Your maintenance request (**#48213**, \"Heating not working\") was marked complete today. If the issue is not resolved, reply to this message or submit a new request within 7 days.", "Facilities & Housing"] },
    { f: "inbox", from: ["Housing & Residence Life", "housing"], subj: "Housing application for next year opens {{d+12}}", d: [1, 5], oth: 1,
      body: ["Hi {{first}},", "The housing application for next academic year opens on **{{d+12}}**. Returning students choose rooms in order of earned credits, so check your selection time in [[the housing portal]].", "- Application fee: $50 (refundable until {{d+30}})", "- Roommate requests are due {{d+20}}", "Housing & Residence Life"] },
    { f: "inbox", from: ["Campus Dining", "dining"], subj: "Your meal plan balance is running low", d: [3, 8], oth: 1,
      body: ["Hi {{first}},", "Your Dining Dollars balance is **$42.15**. You can add funds anytime from [[your dining account]] or at any register.", "Campus Dining Services"] },
    { f: "inbox", from: ["Student Accounts", "bursar"], subj: "Your e-bill for {{term}} is now available", d: [4, 10],
      body: ["Dear {{first}},", "Your statement for **{{term}}** is ready to view. The payment due date is **{{d+14}}**. A payment plan is available if you'd like to spread payments across the term.", "[[View statement]]", "Office of Student Accounts"] },
    { f: "inbox", from: ["Student Accounts", "bursar"], subj: "Payment reminder: balance due in 3 days", d: [0, 2], imp: 1,
      body: ["Dear {{first}},", "This is a friendly reminder that your account has a balance due on **{{d+3}}**. Paying on time helps you avoid a late fee and a registration hold.", "[[Make a payment]]", "Office of Student Accounts"] },
    { f: "inbox", from: ["Academic Advising", "advising"], subj: "Time to plan your {{nterm}} classes", d: [1, 6],
      body: ["Hi {{first}},", "Registration is coming up, and advisors are booking quickly. Meeting with your advisor before you register helps make sure your schedule keeps you on track for graduation.", "[[Book an appointment]]", "Academic Advising Center"] },
    { f: "inbox", from: "adv", subj: "Your advising appointment is confirmed", d: [3, 7], u: 1,
      body: ["Hi {{first}},", "This confirms your advising appointment:", "- **When:** {{d+3}}, 2:30 PM", "- **Where:** Academic Advising Center, 2nd floor", "- **With:** {{adv}}", "Please bring a list of courses you're considering for {{nterm}}. If you need to reschedule, reply to this message.", "{{adv}}\nAcademic Advisor, {{school}}"] },
    { f: "inbox", from: ["Student Health Services", "health"], subj: "Reminder: immunization record needed", d: [2, 7],
      body: ["Dear {{first}},", "We haven't received your immunization record yet, and a hold may be placed on your account on **{{d+10}}**. Upload your records through [[the patient portal]] — it takes about five minutes.", "Student Health Services"] },
    { f: "inbox", from: ["Student Health Services", "health"], subj: "Wellness Wednesday: small habits for better sleep", d: [2, 9], oth: 1,
      body: ["Hi {{first}},", "Finals season can wreck your sleep schedule. This week's tips:", "- Keep a consistent bedtime, even on weekends", "- Put your phone across the room 30 minutes before bed", "- Skip caffeine after 2 PM", "Free tea and stress-relief activities are available in the Wellness Lounge all week.", "Student Health Services"] },
    { f: "inbox", from: ["Scholarships Office", "scholarships"], subj: "You may be eligible: Alumni Association Scholarship", d: [6, 14], oth: 1,
      body: ["Dear {{first}},", "Based on your academic record, you may be eligible for the **{{short}} Alumni Association Scholarship** ($2,500). The application takes about 15 minutes and closes {{d+20}}.", "[[Start your application]]"] },
    { f: "inbox", from: ["Tutoring Center", "tutoring"], subj: "Free drop-in tutoring this week", d: [1, 6], oth: 1,
      body: ["Hi {{first}},", "Peer tutors are available for writing, math and study skills, no appointment needed:", "- **Mon–Thu:** 3–8 PM, Library 2nd floor", "- **Sunday:** 6–9 PM, Student Union", "Bring your assignment and any questions.", "Tutoring Center"] },
    { f: "inbox", from: ["Writing Center", "writing"], subj: "Your writing appointment is confirmed", d: [1, 5],
      body: ["Hi {{first}},", "Your appointment is set for **{{d+2}} at 4:00 PM** in the Writing Center (Library, Room 114). Bring a printed or digital copy of your draft and the assignment prompt.", "If you can't make it, please cancel at least two hours ahead so someone else can use the slot.", "Writing Center"] },
    { f: "inbox", from: ["Student Employment", "employment"], subj: "Work-study positions available on campus", d: [3, 9], oth: 1,
      body: ["Hi {{first}},", "New on-campus jobs have been posted, including positions at the library, the rec center, the front desk of your residence hall and the admissions office.", "[[Browse openings]]", "Student Employment Office"] },
    { f: "inbox", from: ["Career Center", "careers"], subj: "Spring Career Fair — register by {{d+6}}", d: [2, 6], oth: 1,
      body: ["Hi {{first}},", "The **Spring Career & Internship Fair** is coming up and over 90 employers will be on campus. Students who register ahead of time get early entry and a free resume review.", "[[Read our checklist]] or book a 20-minute appointment with a career coach.", "Career Center\n{{school}}"] },
    { f: "inbox", from: ["Course Hub", "noreply"], subj: "Course evaluations are now open", d: [0, 3],
      body: ["Hi {{first}},", "Course evaluations for **{{term}}** are open until {{d+7}}. Your feedback is anonymous and helps instructors improve their courses.", "[[Complete your evaluations]]"] },

    // ======================================================== INBOX: instructors & class updates
    { f: "inbox", from: "p1", subj: "RE: Question about Assignment 4", d: [1, 2], quote: { ref: "s_ps4" },
      body: ["Hi {{first}},", "Good question. You don't need to cite a separate source for the opening paragraph — the reading from Tuesday covers it. Just make sure your thesis is clear by the end of the first page.", "If you'd like me to look at an outline, come by office hours ({{room}}, Wed 2–4 PM).", "Best,\n{{p1}}"] },
    { f: "inbox", from: "p2", to: [["{{c2}} Students", "{{c2l}}-students"]], subj: "[{{c2}}] Midterm room change", d: [1, 3], u: 1, imp: 1,
      body: ["Hello everyone,", "Due to a scheduling conflict, the **{{c2}} midterm** will now be held in **{{room2}}** instead of our usual classroom. The date and time are unchanged.", "Please bring your student ID and a pencil. The exam covers everything through chapter 6.", "Good luck!\n{{p2}}"] },
    { f: "inbox", from: "p1", to: [["{{c1}} Students", "{{c1l}}-students"]], subj: "[{{c1}}] Class canceled tomorrow", d: [0, 1], u: 1, imp: 1,
      body: ["Hi everyone,", "I'm feeling under the weather, so **class is canceled tomorrow**. Please complete the assigned reading on the course site and come ready to discuss it next time.", "Thanks for understanding,\n{{p1}}"] },
    { f: "inbox", from: "p2", subj: "Reading for next week", d: [1, 4],
      body: ["Hello {{c2}} students,", "For next week, please read **chapters 7 and 8** and write a short reflection (about 300 words) to post on the discussion board before class on {{d+4}}.", "As always, reach out if anything is unclear.\n{{p2}}"] },
    { f: "inbox", from: "p3", to: [["{{c3}} Students", "{{c3l}}-students"]], subj: "Extra credit opportunity", d: [2, 6],
      body: ["Hi all,", "There's a public lecture on campus on **{{d+5}} at 6:30 PM** that connects directly to what we've been covering. Attend and submit a one-paragraph summary for **5 points of extra credit**.", "Details are on the course site.\n{{p3}}"] },
    { f: "inbox", from: "p3", to: [["{{c3}} Students", "{{c3l}}-students"]], subj: "Group project: sign-up sheet", d: [1, 4],
      body: ["Hello everyone,", "Please add your name to a group on the shared sign-up sheet by **Friday at 5 PM**. Groups should have 3–4 people. Anyone who hasn't chosen a group by then will be assigned one.", "The project proposal is due {{d+14}}.\n{{p3}}"] },
    { f: "inbox", from: "p1", subj: "Exam review session Thursday", d: [1, 3], u: 1,
      body: ["Hi {{c1}} students,", "I'll hold an optional review session **Thursday at 5:00 PM in {{room}}**. Bring your questions and your notes. I'll also post a practice exam on the course site tonight.", "See you there,\n{{p1}}"] },
    { f: "inbox", from: "p2", subj: "Midterm grades have been posted", d: [2, 6],
      body: ["Hi {{first}},", "Midterm grades are now in the gradebook. If you'd like to discuss your exam, I'm available during office hours this week. Regrade requests must be submitted in writing within one week.", "{{p2}}"] },
    { f: "inbox", from: "p4", subj: "Syllabus update: revised schedule", d: [3, 8], att: [["Revised_Syllabus.pdf", "212 KB"]],
      body: ["Dear students,", "Because of the recent closure, I've adjusted the schedule for the rest of the term. The paper is now due **{{d+10}}** and the final presentation date is unchanged. The updated syllabus is attached.", "{{p4}}"] },
    { f: "inbox", from: "p4", subj: "Feedback on your draft", d: [5, 11], att: [["Draft_Comments.docx", "46 KB"]],
      body: ["Hi {{first}},", "I've read through your draft and left comments in the attached file. Your argument in section 2 is strong; I'd like to see a clearer thesis in the introduction and more evidence in the last two paragraphs.", "Let me know if you want to talk it through.", "{{p4}}"] },
    { f: "inbox", from: "p3", subj: "RE: Letter of recommendation", d: [2, 7], quote: { who: "me", ago: 1, subj: "Letter of recommendation", lines: ["Hi {{p3t}},", "Would you be willing to write me a letter of recommendation for a scholarship? The deadline is in three weeks.", "Thank you,\n{{name}}"] },
      body: ["Hi {{first}},", "I'd be happy to. Please send me your resume, a short paragraph about the scholarship, and the submission instructions at least **two weeks** before the deadline.", "Best,\n{{p3}}"] },
    { f: "inbox", from: "p4", subj: "RE: Your question about the final paper", d: [1, 3], quote: { who: "me", ago: 0.6, subj: "Question about the final paper", lines: ["Hi {{p4t}},", "Is it okay to use a source we haven't read in class for the final paper?", "Thanks,\n{{first}}"] },
      body: ["Hi {{first}},", "Yes, outside sources are welcome as long as they're credible and cited. Please run anything unusual by me first.", "{{p4}}"] },
    { f: "inbox", from: "ta", subj: "{{c1}} office hours moved to Wednesday", d: [2, 4],
      body: ["Hi all,", "My office hours this week are moving to **Wednesday 4–6 PM** in {{room}}. I'll be going over the assignment and answering exam questions.", "— {{ta}}\nTeaching Assistant, {{c1}}"] },
    { f: "inbox", from: ["Course Hub", "noreply"], subj: "New grade posted in {{c3}}", d: [0, 1], u: 1,
      body: ["A new grade has been posted for **Quiz 6** in {{c3}}: {{c3t}}.", "[[View your grade]]", "You are receiving this notification because of your notification settings. [[Manage settings]]"] },
    { f: "inbox", from: ["Course Hub", "noreply"], subj: "Reminder: Assignment 5 is due {{d+2}}", d: [0, 1], u: 1,
      body: ["This is a reminder that **Assignment 5** in {{c1}} is due on {{d+2}} at 11:59 PM.", "[[Open assignment]]"] },
    { f: "inbox", from: ["Course Hub", "noreply"], subj: "Reminder: {{c2}} quiz tomorrow", d: [0, 1],
      body: ["Don't forget — you have a quiz in **{{c2}}** tomorrow. It covers the last two weeks of material and is open for 30 minutes starting at 9:00 AM.", "[[View quiz details]]"] },
    { f: "inbox", from: ["Course Hub", "noreply"], subj: "{{p3}} posted a new announcement in {{c3}}", d: [0, 2],
      body: ["{{p3}} posted a new announcement:", "\"Please remember to bring your laptop to class on Thursday. We'll be working on the project proposals together.\"", "[[View announcement]]"] },

    // ======================================================== INBOX: clubs
    { f: "inbox", from: ["Hiking & Outdoors Club", "hiking"], subj: "Saturday trail day — carpools leave at 8 AM", d: [0, 3], oth: 1,
      body: ["Hey {{first}}!", "We're hitting the trails this Saturday. Meet at the Student Union parking lot at **8:00 AM**. Bring water, snacks and sturdy shoes.", "- Easy 4-mile loop, all levels welcome", "- Carpool sign-up: [[reserve a seat]]", "See you out there!\nHiking & Outdoors Club"] },
    { f: "inbox", from: ["Student Government", "sga"], subj: "Campus elections open {{d+2}} — your vote matters", d: [1, 5], oth: 1,
      body: ["Hello {{first}},", "Voting for student government positions opens on **{{d+2}}** and closes {{d+4}}. Read the candidates' statements and cast your ballot at [[the voting page]].", "Student Government Association"] },
    { f: "inbox", from: ["Film Society", "films"], subj: "Movie night Thursday — free popcorn", d: [0, 4], oth: 1,
      body: ["Hi {{first}},", "Join us **Thursday at 8 PM in Room 120** for a classic double feature. Free popcorn and drinks while supplies last. Come early for a good seat!", "Film Society"] },
    { f: "inbox", from: ["Volunteer Corps", "volunteer"], subj: "Volunteers needed for Saturday's food drive", d: [1, 6], oth: 1,
      body: ["Hi {{first}},", "We still need help for the campus food drive this Saturday from 10 AM to 2 PM. Shifts are two hours and no experience is needed.", "[[Sign up for a shift]]", "Every hour counts toward your service record.\nVolunteer Corps"] },
    { f: "inbox", from: ["Intramural Sports", "intramurals"], subj: "Your game is Tuesday at 7 PM — Court 2", d: [0, 3],
      body: ["Hi {{first}},", "Your team's next game:", "- **When:** Tuesday, 7:00 PM", "- **Where:** Recreation Center, Court 2", "- **Opponent:** Team Blue", "Please arrive 10 minutes early to check in. Teams without enough players forfeit after 10 minutes.", "Intramural Sports"] },
    { f: "inbox", from: ["Board Game & Chess Club", "boardgames"], subj: "Weekly meeting + beginner tournament sign-up", d: [2, 7], oth: 1,
      body: ["Hello {{first}},", "We meet **Mondays at 6 PM in the Student Union, Room B**. This month we're running a beginner-friendly tournament — no experience needed.", "[[Sign up]]"] },
    { f: "inbox", from: ["Photography Club", "photoclub"], subj: "Photo walk this weekend + exhibit submissions", d: [2, 8], oth: 1,
      body: ["Hi {{first}},", "We're doing a golden-hour photo walk across campus on Sunday at 4 PM. Bring any camera — phones are welcome!", "Also, the end-of-term exhibit is accepting submissions until {{d+10}}. Each member can submit up to 3 photos.", "Photography Club"] },
    { f: "inbox", from: ["Public Speaking & Debate Club", "debate"], subj: "Practice round Wednesday — all levels welcome", d: [1, 6], oth: 1,
      body: ["Hey {{first}},", "Join us Wednesday at 7 PM for a casual practice round. We'll cover quick tips for thinking on your feet, then split into small groups. Great for building confidence before presentations.", "Public Speaking & Debate Club"] },
    { f: "inbox", from: ["Campus Radio", "radio"], subj: "DJ applications are open for next term", d: [3, 9], oth: 1,
      body: ["Hi {{first}},", "Want your own show? Applications for **{{nterm}}** DJ slots are open until {{d+14}}. No experience necessary — we'll train you.", "[[Apply here]]", "Campus Radio"] },
    { f: "inbox", from: ["Cultural Association", "culture"], subj: "Cultural Night: performers and volunteers wanted", d: [2, 8], oth: 1,
      body: ["Hello {{first}},", "Cultural Night is coming on **{{d+16}}**! We're looking for performers (music, dance, poetry) and volunteers for setup and food. Everyone is welcome to attend.", "[[Sign up to perform or volunteer]]", "Cultural Association"] },
    { f: "inbox", from: ["Student Involvement", "involvement"], subj: "This week on campus: trivia night, free food, and a ski trip", d: [1, 3], oth: 1,
      body: ["Hey {{first}}!", "Here's what's happening around campus this week:", "- **Trivia Night** — Thursday, 7 PM, Student Union. Teams of up to 5.", "- **Club Fair** — Friday on the quad, 40+ organizations.", "- **Winter Ski Trip** — $85 includes lift ticket and transportation. [[Sign up here]]", "See you out there,\nThe Student Involvement team"] },

    // ======================================================== INBOX: newsletters
    { f: "inbox", from: ["The {{short}} Weekly", "weekly"], subj: "The Weekly: what's happening this week at {{short}}", d: [0, 4], oth: 1,
      body: ["Good morning, {{first}}!", "**Top stories this week**", "- New study spaces open in the library annex", "- Women's basketball opens its home season Friday", "- Student art show returns to the Union gallery", "**Coming up:** Winter Festival, club fair, and extended library hours during finals.", "[[Read the full newsletter]]"] },
    { f: "inbox", from: ["University Libraries", "library"], subj: "Library news: extended hours and new study rooms", d: [3, 10], oth: 1,
      body: ["Hello {{first}},", "Starting next week, the main library will stay open until 2 AM Sunday through Thursday. You can now reserve group study rooms online up to a week in advance.", "[[Reserve a room]]", "University Libraries"] },
    { f: "inbox", from: ["Office of Sustainability", "sustainability"], subj: "Green Campus update: composting expands to every dining hall", d: [4, 12], oth: 1,
      body: ["Hi {{first}},", "Great news: compost bins are now available in every dining hall, thanks to a student-led proposal. Last month, the campus diverted over **4 tons** of food waste.", "Want to get involved? The Green Team meets Fridays at noon.", "Office of Sustainability"] },
    { f: "inbox", from: ["Campus Dining", "dining"], subj: "This week's menu highlights", d: [0, 5], oth: 1,
      body: ["Hungry, {{first}}?", "**This week:** build-your-own taco bar Monday, soup & grilled cheese Wednesday, and a pasta night Friday with vegetarian and gluten-free options.", "[[See the full menu]]", "Campus Dining Services"] },
    { f: "inbox", from: ["Career Center", "careers"], subj: "Career Corner: 5 tips for landing your first internship", d: [3, 11], oth: 1,
      body: ["Hi {{first}},", "Looking for an internship? Here are five quick tips:", "- Start with your resume and keep it to one page", "- Use the alumni network — people want to help", "- Apply early, even if the posting seems far off", "- Prepare two or three stories for interviews", "- Follow up with a short thank-you note", "[[Book a coaching appointment]]"] },
    { f: "inbox", from: ["Office of the President", "president"], subj: "A message from the President: closing out the term", d: [7, 13], oth: 1,
      body: ["Dear students,", "As we approach the end of the term, I want to thank you for your hard work, curiosity and care for one another. Whatever your plans for the break, I hope you find time to rest.", "Warm regards,\nOffice of the President\n{{school}}"] },

    // ======================================================== INBOX: announcements
    { f: "inbox", from: ["Parking & Transportation", "parking"], subj: "Lot C closed for resurfacing {{d+3}}–{{d+5}}", d: [0, 3], imp: 1,
      body: ["Attention drivers,", "Lot C will be closed for resurfacing from **{{d+3}} through {{d+5}}**. Please use Lot D or the east garage during this time. The campus shuttle will run an additional route.", "Parking & Transportation Services"] },
    { f: "inbox", from: ["IT Service Desk", "servicedesk"], subj: "Planned maintenance: campus Wi-Fi Saturday 2–5 AM", d: [1, 5], oth: 1,
      body: ["Hello,", "Campus Wi-Fi and the course site will be unavailable on **Saturday from 2:00 to 5:00 AM** for scheduled maintenance. Please save your work and plan accordingly.", "IT Service Desk"] },
    { f: "inbox", from: ["Office of the Registrar", "registrar"], subj: "Reminder: last day to withdraw from a course is {{d+10}}", d: [1, 4],
      body: ["Dear {{first}},", "The last day to withdraw from a course without academic penalty is **{{d+10}}**. A \"W\" will appear on your transcript. Talk with your advisor before making changes.", "Office of the Registrar"] },
    { f: "inbox", from: ["Campus Bookstore", "bookstore"], subj: "Textbook buyback week starts Monday", d: [2, 7], oth: 1,
      body: ["Hi {{first}},", "Done with your textbooks? Sell them back **Monday through Friday** at the bookstore and get cash on the spot. Bring your student ID.", "Campus Bookstore"] },
    { f: "inbox", from: ["Campus Safety", "alerts"], subj: "Weather advisory: campus will open at 10 AM tomorrow", d: [0, 1], u: 1, imp: 1,
      body: ["Due to forecasted snow and ice, campus will open at **10:00 AM tomorrow**. Classes before 10 AM are canceled. Please check your email for updates from your instructors.", "Stay safe,\nCampus Safety"] },
    { f: "inbox", from: ["Campus Safety", "alerts"], subj: "Winter break hours and safety reminders", d: [4, 9], oth: 1,
      body: ["Dear campus community,", "As the term winds down, please remember:", "- Residence halls close at noon on {{d+9}}", "- Safe-ride service runs until 2 AM through finals", "- Report suspicious activity to Campus Safety at any time", "Department of Campus Safety"] },
    { f: "inbox", from: ["Office of the Registrar", "registrar"], subj: "Apply to graduate by {{d+30}}", d: [3, 9],
      body: ["Dear {{first}},", "If you plan to graduate this academic year, submit your graduation application by **{{d+30}}**. Your advisor can confirm that you're on track.", "[[Start your application]]", "Office of the Registrar"] },
    { f: "inbox", from: ["Student Involvement", "involvement"], subj: "Winter Festival this Friday on the quad", d: [0, 3], oth: 1,
      body: ["Hi {{first}},", "Winter Festival is this **Friday from 4 to 8 PM** on the main quad: hot cocoa, live music, a lantern walk and games. Free for all students.", "Student Involvement"] },

    // ======================================================== INBOX: personal
    { f: "inbox", from: "rm", subj: "grocery run?", d: [0, 1], u: 1,
      body: ["hey, i'm heading to the store after my 4pm. need anything? we're out of milk and the good coffee", "also the heater got fixed finally"] },
    { f: "inbox", from: "rm", subj: "trash night", d: [0, 3],
      body: ["not to be that person but it's your turn to take out the trash this week lol", "i'll do the dishes tonight tho"] },
    { f: "inbox", from: "fr", subj: "RE: {{c1}} study group Thursday", d: [1, 2], fl: 1, quote: { who: "me", ago: 0.4, subj: "{{c1}} study group Thursday", lines: ["Are we still meeting Thursday? I can do the library 3rd floor around 6.", "- {{first}}"] },
      body: ["yes! 6 works. i'll book the room by the windows. bring your notes from last week, i missed Tuesday's lecture", "— {{frf}}"] },
    { f: "inbox", from: "fr", subj: "dinner tonight?", d: [0, 1], u: 1,
      body: ["want to grab dinner at the dining hall around 6:30? a few people from the floor are going", "— {{frf}}"] },
    { f: "inbox", from: "cl", subj: "notes from yesterday?", d: [0, 2], u: 1,
      body: ["hey, it's {{clf}} from {{c2}}. i had to leave early yesterday — any chance you could send me your notes from the last 20 minutes? totally understand if not!", "thanks — {{clf}}"] },
    { f: "inbox", from: "cl", subj: "group project: when can you meet?", d: [1, 4],
      body: ["hi {{first}}, i'm in your {{c3}} group. are you free thursday after class or saturday afternoon to start on the proposal? we could use the library room", "— {{clf}}"] },

    // ======================================================== SENT
    { f: "sent", id: "s_ps4", from: "me", to: ["p1"], subj: "Question about Assignment 4", d: [3, 4],
      body: ["Hi {{p1t}},", "I'm working on Assignment 4 for {{c1}} and I have a question about the format. Do we need a separate source for the opening paragraph, or does the reading cover it?", "Thanks so much,\n{{name}}"] },
    { f: "sent", from: "me", to: ["adv"], subj: "Advising appointment request", d: [9, 12],
      body: ["Hi {{adv}},", "I'd like to schedule an appointment to talk about my course plan for {{nterm}}. I'm free most afternoons next week.", "Thank you,\n{{name}}"] },
    { f: "sent", from: "me", to: [["Financial Aid Office", "finaid"]], subj: "Question about my aid package", d: [12, 16],
      body: ["Hello,", "I received my award notification and have a question about the work-study portion. Could someone let me know how to find available positions?", "Thank you,\n{{name}} ({{id}})"] },
    { f: "sent", from: "me", to: [["Career Center", "careers"]], subj: "Resume review", d: [5, 9], att: [["Resume_{{first}}_{{last}}.pdf", "98 KB"]],
      body: ["Hello,", "I'd like feedback on my resume before the career fair. It's attached — I'm mostly applying for summer internships.", "Thanks,\n{{name}}"] },
    { f: "sent", from: "me", to: ["rm"], subj: "RE: cleaning schedule", d: [3, 7],
      body: ["works for me. i'll do the bathroom this week and you can take the kitchen?"] },
    { f: "sent", from: "me", to: ["p3"], subj: "Extension request for {{c3}} assignment", d: [10, 14],
      body: ["Dear {{p3t}},", "I've been dealing with a family matter this week and am writing to ask if I could have a two-day extension on the {{c3}} assignment. I understand if that isn't possible.", "Thank you for your consideration,\n{{name}}"] },
    { f: "sent", from: "me", to: ["cl"], subj: "RE: notes from Tuesday", d: [6, 10], att: [["Notes_Week_9.pdf", "1.2 MB"]],
      body: ["no problem! notes attached. let me know if anything is hard to read"] },
    { f: "sent", from: "me", to: [["Hiking & Outdoors Club", "hiking"]], subj: "Joining the club", d: [8, 13],
      body: ["Hi,", "I'd like to join the Hiking & Outdoors Club. Do I need to sign up anywhere before the next trip?", "Thanks,\n{{name}}"] },
    { f: "sent", from: "me", to: [["Housing & Residence Life", "housing"]], subj: "Maintenance question", d: [10, 15],
      body: ["Hello,", "Could someone check the radiator in my room? It's been making a loud noise at night. My room number is in the original request.", "Thank you,\n{{name}}"] },

    // ======================================================== DRAFTS
    { f: "drafts", from: "me", to: ["p3"], subj: "Regarding my final project proposal", d: [0, 2],
      body: ["Dear {{p3t}},", "I wanted to run my final project idea by you before submitting the proposal. I'm thinking of"] },
    { f: "drafts", from: "me", to: ["fr"], subj: "winter break plans?", d: [4, 10],
      body: ["are you around over break? thinking we could"] },
    { f: "drafts", from: "me", to: ["p2"], subj: "Missing class on Friday", d: [1, 3],
      body: ["Hi {{p2t}},", "I wanted to let you know that I'll need to miss class this Friday because of"] },

    // ======================================================== ARCHIVE
    { f: "archive", from: ["New Student Programs", "orientation"], subj: "Welcome to {{school}}! Your orientation checklist", d: [22, 30],
      body: ["Welcome, {{first}}!", "We're thrilled you're joining the {{short}} community. Before orientation, please complete:", "- Activate your account", "- Submit immunization records", "- Pick your orientation session", "[[Start your checklist]]"] },
    { f: "archive", from: ["Parking & Transportation", "parking"], subj: "Receipt: student permit purchase", d: [18, 27], att: [["Permit_Receipt.pdf", "52 KB"]],
      body: ["Thank you for your purchase.", "- **Permit:** Student Commuter, Lot C", "- **Amount:** $184.00", "Your permit is valid through the end of the academic year.", "Parking & Transportation Services"] },
    { f: "archive", from: ["Office of the Registrar", "registrar"], subj: "Your class schedule for {{term}}", d: [20, 29], att: [["Schedule_{{term}}.pdf", "88 KB"]],
      body: ["Dear {{first}},", "Your schedule for **{{term}}** is attached for your records. Please review it and contact the Registrar if anything looks wrong.", "Office of the Registrar"] },
    { f: "archive", from: ["Financial Aid Office", "finaid"], subj: "Your scholarship award notification", d: [15, 23], att: [["Award_Letter.pdf", "121 KB"]],
      body: ["Dear {{first}},", "Congratulations! You have been awarded the **{{short}} Merit Scholarship**. Your award letter is attached. Please accept or decline it in the aid portal within 14 days.", "Financial Aid Office"] },
    { f: "archive", from: ["ID Card Office", "idcards"], subj: "Your new student ID card is ready", d: [24, 30],
      body: ["Hi {{first}},", "Your student ID card is ready for pickup at the ID Card Office (Student Services Building, Room 105). Bring a photo ID.", "ID Card Office"] },
    { f: "archive", from: "p2", subj: "Welcome to {{c2}}", d: [24, 30], att: [["Syllabus_{{c2l}}.pdf", "164 KB"]],
      body: ["Hello everyone,", "Welcome to **{{c2}}: {{c2t}}**! The syllabus is attached. Please read it before our first meeting and bring any questions.", "{{p2}}"] },
    { f: "archive", from: ["Student Health Services", "health"], subj: "We received your immunization record", d: [16, 26],
      body: ["Dear {{first}},", "Thank you — we have received your immunization record and cleared the hold on your account.", "Student Health Services"] },

    // ======================================================== DELETED
    { f: "deleted", from: ["Campus Bookstore", "bookstore"], subj: "Last chance: 20% off school apparel", d: [3, 8],
      body: ["Show your student ID in store or online for 20% off all school apparel this weekend.", "[[Shop now]]"] },
    { f: "deleted", from: ["Graduate Admissions", "gradadmissions"], subj: "Webinar reminder: graduate school info session", d: [10, 16],
      body: ["Join us Thursday at noon for an info session on graduate programs, funding, and applications.", "[[Add to calendar]]"] },
    { f: "deleted", from: "fr", subj: "RE: lunch?", d: [12, 19],
      body: ["sure, noon at the union?"] },
    { f: "deleted", from: ["Alumni Relations", "alumni"], subj: "{{short}} Magazine: winter issue is here", d: [8, 17],
      body: ["The new issue of the alumni magazine features stories on student research, campus traditions and alumni making a difference.", "[[Read online]]"] },
    { f: "deleted", from: ["Office of Institutional Research", "survey"], subj: "Take our 5-minute student survey", d: [6, 14],
      body: ["Hi {{first}},", "Share your thoughts about campus life and enter a drawing for a $50 gift card.", "[[Start the survey]]"] },
    { f: "deleted", from: ["Student Involvement", "involvement"], subj: "Reminder: Club Fair this Friday", d: [4, 10],
      body: ["Stop by the quad on Friday to meet representatives from over 40 student organizations.", "Student Involvement"] },

    // ======================================================== JUNK
    { f: "junk", from: ["Rewards Center", "claim@prize-rewards-now.biz"], subj: "Congratulations!! You've been selected for a $750 gift card", d: [1, 6], u: 1,
      body: ["You are one of today's lucky winners! Claim your reward before it expires.", "[[Claim now]]"] },
    { f: "junk", from: ["BookDeals", "sales@cheap-textz.shop"], subj: "Textbooks up to 90% OFF — ships today", d: [4, 10], u: 1,
      body: ["Why pay more? Get every textbook for less. Limited stock!", "[[Browse deals]]"] },
    { f: "junk", from: ["Remote Jobs Today", "hr@wfh-careers.top"], subj: "Earn $$$ working from home between classes", d: [6, 13],
      body: ["No experience needed. Flexible hours. Get paid weekly.", "[[Apply now]]"] },
    { f: "junk", from: ["Social Boost", "team@growfast-social.xyz"], subj: "Gain 10,000 followers instantly", d: [10, 21],
      body: ["Grow your audience overnight with our premium plans.", "[[See plans]]"] },
    { f: "junk", from: ["Pizza Palace", "deals@pizza-promos.info"], subj: "FREE pizza for a year? Open now!", d: [2, 9], u: 1,
      body: ["You may already be a winner! Open to find out.", "[[Reveal my prize]]"] },
    { f: "junk", from: ["Final Notice", "notice@unclaimed-funds.click"], subj: "FINAL NOTICE: unclaimed funds waiting", d: [5, 14],
      body: ["We have been trying to reach you about funds in your name.", "[[Check eligibility]]"] },
    { f: "junk", from: ["FitFast", "offers@fitfast-now.shop"], subj: "Lose 10 lbs in 10 days?!", d: [8, 18],
      body: ["Doctors HATE this one trick. Order today and get a free gift.", "[[Order now]]"] },
  ];

  // How many emails of each folder to show per sign-in: [min, max]
  var PICK = { inbox: [18, 24], sent: [4, 6], drafts: [1, 2], archive: [3, 4], deleted: [2, 4], junk: [3, 5] };

  // ------------------------------------------------------------- generator
  function startOfDay(ms) { var d = new Date(ms); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); }
  function shortDay(ms) { return new Date(ms).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }); }
  function termInfo(now) {
    var d = new Date(now), m = d.getMonth(), y = d.getFullYear();
    if (m <= 4) return { term: "Spring " + y, nterm: "Fall " + y, pterm: "Fall " + (y - 1) };
    if (m <= 7) return { term: "Summer " + y, nterm: "Fall " + y, pterm: "Spring " + y };
    return { term: "Fall " + y, nterm: "Spring " + (y + 1), pterm: "Spring " + y };
  }

  function generateMailbox(email, schoolOverride, nowMs, seed) {
    var now = nowMs || Date.now();
    var info = parseEmail(email, schoolOverride);
    var rnd = mulberry32(hash(email.toLowerCase() + "|" + info.school + "|" + (seed || 0)));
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
    ["ta", "adv", "rm", "fr", "cl"].forEach(function (k) {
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

    // ---- pick a random subset of each folder's templates
    var chosen = [], inChosen = {};
    function add(i) { if (!inChosen[i]) { inChosen[i] = 1; chosen.push(i); } }
    Object.keys(PICK).forEach(function (f) {
      var idxs = []; T.forEach(function (t, i) { if (t.f === f) idxs.push(i); });
      var n = Math.min(idxs.length, int(PICK[f][0], PICK[f][1])), sh = shuffle(idxs), out;
      if (f === "inbox") { // always include a few recent messages so the top of the inbox feels live
        var fresh = sh.filter(function (i) { return T[i].d[1] <= 1; }).slice(0, 4);
        out = fresh.concat(sh.filter(function (i) { return fresh.indexOf(i) < 0; })).slice(0, n);
      } else out = sh.slice(0, n);
      out.forEach(add);
    });
    chosen.slice().forEach(function (i) { // a reply needs the message it quotes
      var q = T[i].quote; if (q && q.ref) T.forEach(function (t, j) { if (t.id === q.ref) add(j); });
    });
    chosen.sort(function (a, b) { return a - b; });

    var emails = [], byId = {}, made = [];
    chosen.forEach(function (idx) {
      var t = T[idx];
      var day = int(t.d[0], t.d[1]), hr = int(7, 21), mn = int(0, 59);
      var base = new Date(now); var dt = new Date(base.getFullYear(), base.getMonth(), base.getDate() - day, hr, mn).getTime();
      if (dt > now) dt = now - int(15, 240) * 6e4;
      var unread = t.f === "inbox" ? (t.u || (day <= 1 ? rnd() < 0.55 : rnd() < 0.12)) : t.f === "junk" ? t.u : false;
      var e = {
        id: "m" + (idx + 1), folder: t.f, from: resolve(t.from),
        to: (t.to || ["me"]).map(resolve), cc: [],
        subj: fill(t.subj), body: t.body.map(fill),
        att: (t.att || []).map(function (a) { return { name: fill(a[0]), size: a[1] }; }),
        date: dt, read: !unread, flag: !!t.fl, imp: !!t.imp, other: !!t.oth, user: false,
      };
      emails.push(e); made.push(t); if (t.id) byId[t.id] = e;
    });
    // quoted history
    made.forEach(function (t, k) {
      if (!t.quote) return; var e = emails[k], q = t.quote;
      if (q.ref) { var r = byId[q.ref]; e.quote = { from: r.from, to: r.to, subj: r.subj, date: r.date, body: r.body }; }
      else e.quote = { from: resolve(q.who), to: [people.me], subj: fill(q.subj), date: e.date - Math.round(q.ago * DAY), body: q.lines.map(fill) };
    });
    emails.forEach(function (e) {
      e.ago = now - e.date; if (e.quote) e.quote.ago = now - e.quote.date; // lets the app re-anchor dates to each load
      var para = e.body.filter(function (p) { return !/,$/.test(p) && !/^[-—]/.test(p) && p.length > 18; })[0] || e.body[0] || "";
      e.preview = para.replace(/\*\*|\[\[|\]\]/g, "").replace(/\s+/g, " ").slice(0, 140);
    });
    return { v: 2, seed: seed || 0, email: email, name: info.name, first: info.first, school: info.school, short: info.short, domain: info.domain, base: startOfDay(now), emails: emails };
  }

  root.MM_DATA = { generateMailbox: generateMailbox, parseEmail: parseEmail, esc: esc, hash: hash, DAY: DAY, startOfDay: startOfDay };
  if (typeof module !== "undefined") module.exports = root.MM_DATA;
})(typeof window !== "undefined" ? window : globalThis);
