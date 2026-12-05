/* Study Hub -- "This Week" data. GENERATED, whole-file replace.
   Source: projects/GHS/week-view.md (CC regenerates on each Classroom pull).
   Do not hand-edit; do not fold into lessons.js (different lifecycles).

   Shape (two weeks at a glance, then further out):
     window.STUDY_WEEK = {
       updated: "YYYY-MM-DD",        // panel hides itself if > 7 days old
       label: "Sep 28 – Oct 2",      // THIS WEEK range
       items: [ ROW ],               // this week
       nextLabel: "Oct 5 – Oct 9",   // NEXT WEEK range
       next:  [ ROW ],               // next week
       ahead: [ { date:"YYYY-MM-DD" or free text, subject?, subjectName, what } ],
       ask:   [ { q, subject?, subjectName } ]  // "Quick questions" for Kelly
     }
   ask = the sweep report's "What to ask Kelly", forward-looking only (dates,
   tests, scope -- never "did you turn in"). The hub adds one standing
   question ("anything announced in class?") itself. Answers post to Greg's
   Google Form "Study Hub - Notes from Kelly" -> its response Sheet.
     ROW = { day, date:"YYYY-MM-DD", subject:<id from lessons.js or null>,
             subjectName, what, help?, helpFile? }
   Rows/ahead items whose date has fully passed drop out on the page by
   themselves. Keep ahead to ~4-5 short lines (one line each).
   Tone rule: forward-looking help only. No "missing"/"late" items ever --
   that list stays in Greg's week-view, not here. */
window.STUDY_WEEK = {
  updated: "2026-12-04",
  /* 2026-12-04 Fri after school (short sweep): English For Monday = timed Q3 on Boorstin's dissent vs. disagreement; Algebra test row notes the 12/2 + 12/4 notes and the paper Unit Review; Anatomy Concussion TED Talk is a Classroom form due Sun 12/6; ask list drops the past French quiz question, Algebra asks for a photo of the Unit Review */
  /* 2026-12-03 Thu after school: WH Aztecs DBQ (20 pts) due tonight 11:59 PM + Fri quiz is 10 questions with a Blooket review; English For Friday = first timed Q2 essay on the Spencer eulogy; Anatomy Brain Hat (30 pts, Fri 8 AM) + the Unit 5 Exam Review posted (Nervous System Exam row says so); Cocoa & Cram Tue 12/15 into ahead; ask list: the Anatomy review question narrowed to the exam format */
  /* 2026-12-01 Tue evening: Algebra worksheet row (WS3.6a, graded Wed) with its help chip -- the new Dividing Polynomials worksheet help page (traced 12/1) */
  /* 2026-12-01 Tue after school: Algebra homework worksheet graded at the start of class Wed + today's long-division notes; Anatomy Mouse Party (25 pts) due Wed; WH all seven Empires decks posted, Unit 2 recovery assignment details (handwritten, due start of class Fri 12/11), OpenStax 12.3 before the Unit 3 exam; French Edpuzzle on superlatives; finals blocks from the school calendar (periods 1-4 Wed 12/16, 5-7 Thu 12/17); ask list drops the "which empire" question and the which-day finals questions */
  /* 2026-11-30 Mon after school: French QUIZ Fri 12/4 on the cinema vocab notes (Chapitre 9) + Gimkit practice Tue; English tropes chart on the Diana eulogy for Thu block day; Psych Sock Baby Project (35 pts, due Fri 12/11); ask list swaps the Baby Book question for the sock-baby start date */
  /* 2026-11-30 Mon: WH schedule post (Aztec DBQ in class Wed 12/2, quiz Fri 12/4 confirmed, open-note reading assessment + Unit 2 recovery Fri 12/11, UNIT 3 EXAM Dec 16/17 all MC no notes); Algebra QUIZ Wed 12/2 block + UNIT TEST Tue 12/8; Anatomy calendar edited (Mouse Party Tue, Brain Diagram due Fri 12/4); English last day for any work Mon 12/7 before class; ask list refreshed */
  /* 2026-11-29 Sun late (2): finals days are Wed 12/16 + Thu 12/17 (Greg); ahead line + finals questions say so */
  /* 2026-11-29 Sun late: ask list adds one finals question per class (finals week Dec 14-18; Greg: finals swept daily) */
  /* 2026-11-29 Sun night: ask list adds the Anatomy exam review + format question (GH-20 Pass 2 waits on the review) */
  /* 2026-11-29 Sun evening: Fri 12/4 WH open-note quiz row gets its help chip (Empires quiz prep page, traced 11/29; GH-22) */
  /* 2026-11-29 Sun: nothing new in any source; window rolled to Nov 30-Dec 4 / Dec 7-11 (the Anatomy Dec 7-11 items, the Nervous System Exam among them, move from ahead into next week; Psych AMSCO 3.5-3.6 due 12/8 from the lecture agenda slide); ask list unchanged (no answers) */
  /* 2026-11-26 Thu (Thanksgiving): window rolled to Nov 23-27 / Nov 30-Dec 4; English break work for Mon 11/30 (Dave Barry "Turkeys in the Kitchen" + a timed Q3); WH presentations Tue + OPEN-NOTE QUIZ Fri move from ahead into next week; Anatomy labs from the Unit 5 Calendar; Psych Week 15 Development study materials (posted 11/24); ask list adds the Psych test date + the Baby Book */
  /* 2026-11-20 Fri midday: WH presentations continue Tue 12/1 (Kelly's group presents then), review activity Mon 11/30, OPEN-NOTE QUIZ ~Dec 4 on the presentations; Anatomy Candy Neuron is a Classroom item due today; ask list narrows the Empires question to which empire */
  /* 2026-11-19 Thu after school: English Friday essay row adds the hand-in (REPLY with its own Google Doc; read aloud to your Constitution) and Thursday's notes; ask list drops the essay question (answered by the email) */
  /* 2026-11-18 Wed night: Psych test scope from Greg -- 2.2 through 2.8, all multiple choice; row says which prep-page sections; scope question dropped from the ask list */
  /* 2026-11-18 Wed evening: Psych Cognition test moved to THU 11/19 (from Greg); help chip to the new Cognition test prep page; ask list says Thursday */
  /* 2026-11-18 Wed midday: French Wed row (finish the week's work by end of class; Mr. Keirns back Thu for DA and Fri for class, retakes; Padlet reminder); ask list unchanged (no answers) */
  /* 2026-11-17 Tue evening: Psych Cognition test Fri 11/20 (from Greg, not in Classroom); WH Empires project is class work, not homework; ask list asks the Psych test scope */
  /* 2026-11-17 Tue after school: English For Thursday ("What is funny?", three layers of humor notes); French video project (40 pts, Fri); Anatomy Unit 5 Nervous System opened (Neuron Diagram Thu; exam Fri 12/11, final Wed 12/16 into ahead); ask list drops the French presentation question, adds the Psych jail field trip date */
  /* 2026-11-16 Mon after school: English For Tuesday (Mairs + Sontag, two academic paragraphs); ask list drops the calculator question (settled, GH-15) */
  /* 2026-11-16 Mon: French sub week (Mr. Keirns out: Edpuzzle tonight, pronunciation practice Tue, presentation instructions Tue); Psych Larry P podcast worksheet (today) + Unit 2 Progress Check (Wed 1:30 PM, 3 pts back on the test); WH Empires Presentation Project (25 pts, Fri); ask list refreshed */
  /* 2026-11-15 Sun late: Monday's English row's help chip now points to the Sontag method guide (was the Terms Library) */
  /* 2026-11-15 Sun night: ask list adds the Algebra calculator question (GHS ledger GH-15) */
  /* 2026-11-15 Sun evening: Algebra test row's help chip now points to the problem-by-problem review page */
  /* 2026-11-15 Sun: nothing new in any source; ask list unchanged (no answers) */
  /* 2026-11-14 Sat: nothing new in any source; window rolled to Nov 16-20 / Nov 23-27 (Thanksgiving Break moves from ahead into next); ask list unchanged (no answers) */
  /* 2026-11-13 Fri after school: English For Monday (Sontag on beauty) + the Fri 11/20 definition essay; Psych memory items (Loftus TED, Memory Types); French Padlet + weekly form; WH Trade Routes compare/contrast; Anatomy late-work-before-Monday; ask list refreshed */
  /* 2026-11-12 Thu after school: English For Friday (Gilb "Pride", argument of definition of "Time"); French Wayground practice due date moved to Thu 11/19 2:30 PM; ask list adds the English definitional essay */
  /* 2026-11-11 Wed after school: Anatomy quiz (22 pts) + Ambient Temperature Lab (30 pts, Classroom due today vs calendar 11/17); WH State of the World 820 question sheet + Silk Roads exit ticket; ask list refreshed */
  /* 2026-11-10 Tue evening: Body Muscle Flashcards help chip added to Wednesday's Anatomy quiz row */
  /* 2026-11-10 Tue after school: Algebra Unit 3 test Mon 11/16 (postponed) + review sheet; French Wayground practice (Wed 11 AM); English For Thursday ("What is time?" + Zadeh); Psych AMSCO pp. 361-381 (Mon 11/16); ask list drops the Algebra question */
  /* 2026-11-09 Mon after school: English For Tuesday ("What is money?" three F/O/E charts); Psych 2.7-2.8 quiz; WH Commerce & Culture notes; Anatomy Exam Study Helper app added to the exam row */
  /* 2026-11-08 Sun: Anatomy "Body Muscle Quizzer" study app (posted Sat) added to Wednesday's quiz row */
  /* 2026-11-07 Sat: window rolled to Nov 9-13 / Nov 16-20; English For Monday ("What is a city?" argument of definition); Anatomy exam moves from ahead into next week */
  /* 2026-11-06 Fri midday: French Weekly Engagement Reflection (12 pts, today); WH "The World in 820 Readings" + self assessment form; ask list swaps the past debate question for the 820 readings */
  /* 2026-11-05 Thu after school: English For Friday (Haile "Going It Alone", developed response + reverse outline); ask list drops "today" from the debate question */
  /* 2026-11-04 Wed after school: WH "Universal Museums Debate" (100 pts, Thu 11:59 PM); ask list adds the exit ticket/debate question */
  /* 2026-11-04 Wed midday: French sub-day work (Edpuzzle 100 pts tonight, PC vs Imparfait 10 pts today); Anatomy quiz 20 pts; Psych Cognition Study Materials posted; ask list adds the Cognition test date */
  /* 2026-11-03 Tue after school: English For Thursday (Staples, five developed responses); French extra credit Wed 5-7 PM; ask list refreshed */
  /* 2026-11-02 Mon after school: English For Tuesday (Chau, line of reasoning); Psych S&P study guide + Cognition reading (11/9); Anatomy muscle list; Body Muscles Quiz moved to Wed 11/11 (calendar re-read) */
  /* 2026-11-02 Mon morning: window rolled to Nov 2-6 / Nov 9-13; French "Rejoindre les 2 Padlets" (5 pts, today); WH test-day reminders; Anatomy Wed quiz = Head & Neck Muscle Quiz */
  /* 2026-10-30 Fri after school: Anatomy "Facial Expression Lab" (25 pts, Classroom due Sun 11/1) + Innerbody muscle guide; English For Monday Q3 creativity paragraphs */
  /* 2026-10-29 Thu after school: Psych "Depth Perception Scavenger Hunt" (15 pts, Fri); English For Friday "The Creativity Crisis" */
  /* 2026-10-28 Wed after school: WH "Religions Research" (100 pts, Fri 11:59 PM) + Blooket review link */
  /* 2026-10-28 Wed: WH Unit 2 study guide posted (test details); Anatomy Unit 4 Exam Review + Chicken Limb Dissection (Thu); French Halloween vocab to study */
  label: "Nov 30 – Dec 4",
  items: [
    {
      day: "Mon", date: "2026-11-30",
      subject: "ap-english", subjectName: "AP English",
      what: "DUE BEFORE CLASS, both as a REPLY to \"For Monday (11/30)\". PART 1 (one sitting): make your own copy of the \"Turkeys in the Kitchen\" document; read Dave Barry's essay; take the 6-question multiple-choice quiz in 10 minutes; then write THREE fully developed academic paragraphs joining Barry with George Meredith (who is the butt of the joke?) and Henri Bergson twice (\"an animal which laughs\" or \"is laughed at\"; comedy as a \"momentary anesthesia of the heart\"). Precis first sentence, direct evidence from each voice, the Rogerian move, your own voice; analysis, not summary. Optional extra credit: your own satirical \"In the Kitchen\" piece. Reply with your document LINK. PART 2 (one 50-minute sitting): 10 minutes reviewing his skills list (precis, argument continuum, Rogerian, They Say / I Say, accurate verbs, evidence + explanation, line of reasoning), then a 40-minute timed Q3 on Alain de Botton's claim that humorists serve a vital role by saying what is dangerous to say directly -- defend, challenge or qualify. Typed in a Google Doc. No personal experience as evidence, no outside research, no direct quotes needed: at least three class voices around yours. PART 3: keep your reading chart / library up to date."
    },
    {
      day: "Mon", date: "2026-11-30",
      subject: "world-history", subjectName: "World History",
      what: "Review activity in class, so everyone remembers the presentations before the rest are given Tuesday."
    },
    {
      day: "Mon", date: "2026-11-30",
      subject: "human-anatomy", subjectName: "Human Anatomy",
      what: "Lab 17 due (Unit 5 Calendar)."
    },
    {
      day: "Tue", date: "2026-12-01",
      subject: "world-history", subjectName: "World History",
      what: "Empires presentations continue: YOUR GROUP presents today. Mr. Angelopulos will post all the decks once every group has presented -- take notes on the ones you missed for Friday's open-note quiz."
    },
    {
      day: "Tue", date: "2026-12-01",
      subject: "human-anatomy", subjectName: "Human Anatomy",
      what: "Lab 18 due. In class: finish Lab 19, Mouse Party (Unit 5 Calendar)."
    },
    {
      day: "Tue", date: "2026-12-01",
      subject: "ap-french", subjectName: "Français",
      what: "Practice the \"Gimkit to Practice\" game in Classroom today (live if you can work out how) -- it's practice for Friday's cinema vocab quiz."
    },
    {
      day: "Wed", date: "2026-12-02",
      subject: "world-history", subjectName: "World History",
      what: "Aztec DBQ, written in class (Mr. Angelopulos: \"December 2/3. Must be completed in class\"). Also posted Tuesday: the Unit 2 Test recovery assignment (due Fri Dec 11 -- see next week)."
    },
    {
      day: "Wed", date: "2026-12-02",
      subject: "algebra-2", subjectName: "Algebra 2",
      what: "Homework due: finish the \"WS3.6a dividing polys\" worksheet -- Mrs. Howard grades it at the BEGINNING of class. Stuck on one, or want to check your answers yourself? The help page shows the method on different problems.",
      help: "Dividing polynomials: worksheet help + practice",
      helpFile: "lessons/algebra-2-dividing-polynomials-worksheet-help.html"
    },
    {
      day: "Wed", date: "2026-12-02",
      subject: "algebra-2", subjectName: "Algebra 2",
      what: "ALGEBRA QUIZ on the block day (Mrs. Howard: \"Block Day, December 2nd or 3rd\" -- Algebra meets Wednesday). Unit 4 Polynomials -- your class notes are in the stream under \"Unit 4 Class Notes\" (Tuesday's are there: dividing with a remainder, long division, and a full \"analyzing functions\" example). For dividing, also use the worksheet help page in the row above.",
      help: "Unit 4 prep: notes, worked examples, practice",
      helpFile: "lessons/algebra-2-unit-4-polynomials-prep.html"
    },
    {
      day: "Wed", date: "2026-12-02",
      subject: "human-anatomy", subjectName: "Human Anatomy",
      what: "\"Mouse Party\" due (25 points, in Classroom): three drugs from the Mouse Party simulation, plus the two Analysis questions at the end (tolerance and withdrawal). In class: Brain notes, Brain Hat; Brain Diagram starts (now due Fri 12/4) (Unit 5 Calendar, Wednesday block)."
    },
    {
      day: "Thu", date: "2026-12-03",
      subject: "ap-english", subjectName: "AP English",
      what: "DUE BEFORE CLASS (block day), as a REPLY to \"For Tuesday (12/1) - Obituary to Princess Diana\": your own copy of the tropes chart on Earl Spencer's eulogy for Princess Diana. For each trope: what it is (use your copy of his Figures of Speech handout), a DIRECT quote from the eulogy, and its effect \"in order to ___\" for this audience and occasion. 14 tropes: 6 developed = C, 8 = B, 10 = A, more = extra points. Watch the eulogy video (starts at 1:30) as you read the transcript, and check the effect/affect link."
    },
    {
      day: "Thu", date: "2026-12-03",
      subject: "world-history", subjectName: "World History",
      what: "\"Aztecs DBQ\" due tonight, 11:59 PM (20 points, in Classroom): your essay in your copy of \"The Fall of the Aztecs DBQ\" -- are the Aztecs to blame for the fall of their empire? Evidence from the documents, including synthesized evidence, and analysis, in an organized multi-paragraph essay. Mr. Angelopulos grades it with the \"CE History Argumentative Writing Rubric\" attached to the assignment (thesis, evidence, analysis and argumentation, organization, language and conventions) -- check your draft against it."
    },
    {
      day: "Fri", date: "2026-12-04",
      subject: "world-history", subjectName: "World History",
      what: "OPEN-NOTE QUIZ on the Empires presentations: 10 multiple-choice questions (Mr. Angelopulos's 11/30 and 12/2 posts). It comes from the information on the presentations, so bring notes on every group's slides. He posted a Blooket in Classroom (\"Blooket Quiz Review - Empire Student Presentations\") to review with. All seven decks are now in Classroom under \"Student Presentation Slides\": Byzantine, Islamic Caliphates, Mongol, West African Empire, Aztec (yours), Inca and Song China.",
      help: "Quiz prep: the posted decks + a notes plan + practice quiz",
      helpFile: "lessons/empires-open-note-quiz-prep.html"
    },
    {
      day: "Fri", date: "2026-12-04",
      subject: "human-anatomy", subjectName: "Human Anatomy",
      what: "\"Brain Hat\" due 8:00 AM (30 points, in Classroom): color and label each lobe and cortex on the hat template with its processing functions (the color for each lobe is in the \"Brain Hat Instructions\" doc), cut, tape, and wear it all day. Lab 19 due. The Brain Diagram (15 points) shows \"due Wed 12/2\" in Classroom; the Unit 5 Calendar says Fri 12/4. In class: Glial Cell notes and diagram; Concussion TED Talk (due Mon 12/7)."
    },
    {
      day: "Fri", date: "2026-12-04",
      subject: "ap-english", subjectName: "AP English",
      what: "DUE BEFORE CLASS, as a REPLY to \"For Friday (12/4) - Earl Spencer Q2\": your first Q2 essay (rhetorical analysis), typed in a Google Doc, 40-45 minutes. Prompt: how Earl Spencer uses his eulogy for Diana as a multi-tiered criticism (the press, and separating her from the Royal Family). Aim for THREE rhetorical choices, each with what it does \"in order to\" -- for this audience and occasion. Use your tropes chart. Also learn apostrophe: his note walks through Spencer's shift from talking TO Diana (\"you\") to talking ABOUT her.",
      help: "Terms Library (juxtaposition, hypophora ...)",
      helpFile: "lessons/ap-lang-terms-library.html"
    },
    {
      day: "Fri", date: "2026-12-04",
      subject: "ap-french", subjectName: "Français",
      what: "FRENCH QUIZ on the cinema vocabulary -- \"Notes - cinéma\" (Chapitre 9, Vocabulaire 1: film and book types, opinions, asking what a movie is about). Study the notes sheet M. Keirns handed out today (also in Classroom).",
      help: "Cinéma vocab: flashcards + practice",
      helpFile: "lessons/cinema-vocab-quiz-prep.html"
    }
  ],
  nextLabel: "Dec 7 – Dec 11",
  next: [
    {
      day: "Mon", date: "2026-12-07",
      subject: "ap-english", subjectName: "AP English",
      what: "LAST DAY to turn in any English work: before class today (Mr. Evans, 11/30: \"No Zero December\")."
    },
    {
      day: "Mon", date: "2026-12-07",
      subject: "ap-english", subjectName: "AP English",
      what: "DUE BEFORE CLASS, as a REPLY to \"For Monday (12/7) - Dissent Q3\" with a Google Doc: a TIMED Q3 essay -- one hour total, no more (about 15-20 minutes to read and think, 40 to write). First define for yourself the difference between DISSENT and DISAGREEMENT (he says don't skip this). Read the four Atlantic summaries in the email (Appelbaum, Garber, Serwer, Ferguson) -- stay in the email. Then write a QUALIFIED argument on Daniel Boorstin's distinction between dissent and disagreement: how far you agree and how far you don't, without sitting in the middle. At least three voices; you explain every piece of evidence; personal stories only for intro, conclusion or transitions. Bring in what Friday's color-marking showed you was missing.",
      help: "Terms Library (qualify, line of reasoning ...)",
      helpFile: "lessons/ap-lang-terms-library.html"
    },
    {
      day: "Mon", date: "2026-12-07",
      subject: "human-anatomy", subjectName: "Human Anatomy",
      what: "Concussion TED Talk: now in Classroom as a Google Form, due Sun 12/6 (the Unit 5 Calendar said Mon 12/7). Lab 21 starts (due Mon 12/14)."
    },
    {
      day: "Tue", date: "2026-12-08",
      subject: "algebra-2", subjectName: "Algebra 2",
      what: "ALGEBRA UNIT TEST -- Unit 4 Polynomials (Mrs. Howard's 11/30 post; class notes in the stream under \"Unit 4 Class Notes\"). New in the notes folder Friday: Wednesday's block-day notes (analyzing a factored polynomial, dividing by 2x + 3) and Friday's SYNTHETIC DIVISION notes (dividing by x - k, using a known zero to find a factor and the remaining zeros). Mrs. Howard's quiz slide said \"Work on Unit Review when you are done\" -- the Unit Review is your checklist. The prep page covers the notes through 11/30; this week's get added.",
      help: "Unit 4 prep: notes, worked examples, practice",
      helpFile: "lessons/algebra-2-unit-4-polynomials-prep.html"
    },
    {
      day: "Tue", date: "2026-12-08",
      subject: "ap-psychology", subjectName: "AP Psychology",
      what: "AMSCO 3.5 and 3.6 due 12/8, and all late work due 12/8 -- from Mrs. Aschwanden's Development lecture agenda slides, not yet a Classroom item."
    },
    {
      day: "Tue", date: "2026-12-08",
      subject: "human-anatomy", subjectName: "Human Anatomy",
      what: "Disorders notes; Peripheral Nervous System Hyperdoc starts (due Fri 12/11)."
    },
    {
      day: "Wed", date: "2026-12-09",
      subject: "human-anatomy", subjectName: "Human Anatomy",
      what: "Brain Dissection (Wednesday block; due Fri 12/11)."
    },
    {
      day: "Fri", date: "2026-12-11",
      subject: "human-anatomy", subjectName: "Human Anatomy",
      what: "NERVOUS SYSTEM EXAM (Unit 5 Calendar). Mrs. Kalec posted the \"Exam Review\" in Classroom Thursday 12/3 (the Unit 5 Exam Review doc: 23 things to know, from neurons and neurotransmitters to the brain, cranial nerves, glial cells, concussions and disorders) -- use it as your checklist. Hyperdoc and Brain Dissection due the same day."
    },
    {
      day: "Fri", date: "2026-12-11",
      subject: "ap-psychology", subjectName: "AP Psychology",
      what: "Sock Baby Project due (35 points). Carry your sock baby everywhere (safe, open carrier; Mrs. Aschwanden checks daily; log any babysitting), and fill in your copy of the 47-slide Baby Project deck: reflexes, motor development, Piaget and Erikson stage by stage, toys, parenting styles and attachment -- each slide names its AMSCO pages."
    },
    {
      day: "Fri", date: "2026-12-11",
      subject: "world-history", subjectName: "World History",
      what: "COMMON ASSESSMENT (reading comprehension), open note, from the one reading Mr. Angelopulos handed out -- don't lose it. As you read it, highlight the main argument (at the beginning and the end), the significant details and the sources used as evidence; for the primary source, think about how it fits or pushes back on the secondary source. ALSO DUE at the start of class: the Unit 2 Test recovery assignment (\"Extra Credit/Recovery Assignment\" in Classroom) -- 10 questions, HANDWRITTEN in your own words, using only the reading linked in the document; synthesis, analysis and evidence from the text, not just recall. Worth up to 50% back on your Unit 2 test. No late work."
    }
  ],
  ahead: [
    { date: "2026-12-16", subject: "world-history", subjectName: "World History", what: "World History UNIT 3 EXAM, Dec 16 or 17: all multiple choice, no notes. Read OpenStax 12.3 (Border States: Sogdiana, Korea, and Japan) before it" },
    { date: "2026-12-16", subject: "human-anatomy", subjectName: "Human Anatomy", what: "Anatomy FINAL EXAM (Wednesday block, Unit 5 Calendar)" },
    { date: "2026-12-15", subjectName: "School", what: "Cocoa & Cram, Tue Dec 15, 3:15-4:15 PM (school calendar) -- the day before finals" },
    { date: "2026-12-16", subjectName: "School", what: "FINALS (school calendar): Wed Dec 16 = Blocks 1-4; Thu Dec 17 = Blocks 5-7, 8:15 AM to 1:45 PM; Fri Dec 18 = make-ups. Winter break starts Dec 21" },
    { date: "2027-04-14", subjectName: "SAT + AP", what: "School-day SAT ~Apr 14; AP World May 6, English Lang May 12, Psych May 14" }
  ],
  ask: [
    { q: "\"Trade Routes Compare and Contrast\": which of the 8 groups are you answering, and when is it due?", subject: "world-history", subjectName: "World History" },
    { q: "The \"State of the World 820\" question sheet (5 regions) is in Classroom. When is it due, and is it for a grade?", subject: "world-history", subjectName: "World History" },
    { q: "Mrs. Aschwanden posted meeting times for the field trip to the jail. Are you going, and what day is it?", subject: "ap-psychology", subjectName: "AP Psychology" },
    { q: "Mrs. Aschwanden posted \"Development and Learning Study Materials\". When is the Development (and Learning) test, and is it multiple choice, an AAQ, or both?", subject: "ap-psychology", subjectName: "AP Psychology" },
    { q: "Sock Baby Project (due Fri Dec 11): when do you start carrying the baby -- and are the 7 \"days\" one per school day?", subject: "ap-psychology", subjectName: "AP Psychology" },
    { q: "Nervous System Exam (Fri Dec 11): the Exam Review is posted -- is the exam multiple choice, labeling, FRQs, or a mix?", subject: "human-anatomy", subjectName: "Human Anatomy" },
    { q: "Anatomy final (Wed Dec 16): what does it cover -- the whole semester or mostly Unit 5 -- and is there a review sheet?", subject: "human-anatomy", subjectName: "Human Anatomy" },
    { q: "World History Unit 3 Exam (all MC, no notes): besides OpenStax 12.3, which chapters or topics does it cover? Is there a study guide?", subject: "world-history", subjectName: "World History" },
    { q: "World History Common Assessment (Fri Dec 11): what is the one reading he handed out? Could you photograph it?", subject: "world-history", subjectName: "World History" },
    { q: "Algebra: the quiz slide says \"Work on Unit Review\" -- could you photograph the Unit Review for the Tue Dec 8 test?", subject: "algebra-2", subjectName: "Algebra 2" },
    { q: "Algebra 2 final: what units does it cover, and is there a review packet?", subject: "algebra-2", subjectName: "Algebra 2" },
    { q: "AP Psych: when is the Development test? And the final -- what does it cover?", subject: "ap-psychology", subjectName: "AP Psychology" },
    { q: "AP English: Mr. Evans keeps pointing to an upcoming writing (\"keep this in mind\"). When is it, and is it the final?", subject: "ap-english", subjectName: "AP English" },
    { q: "French: the superlatives Edpuzzle -- when is it due? And the final: written, oral, or both?", subject: "ap-french", subjectName: "Français" }
  ]
};
