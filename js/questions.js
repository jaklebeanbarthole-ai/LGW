/* =====================================================================
   EXAM CONTENT: this is the ONLY file that changes for a new exam.
   Unit 6/12 – Principles of Management · Stone Stylists Ltd
   ===================================================================== */
window.EXAM = {
  id: "unit6-12-stone-stylists",            // progress is saved per id, so a new exam starts fresh
  title: "Business Practice",
  subtitle: "Unit 6/12 · Principles of Management · Stone Stylists Ltd",

  categories: [
    { id: "goals",  name: "Exam & Goals",                  desc: "Format, marks, audience, the three goals" },
    { id: "figs",   name: "The Figures",                   desc: "2022–2024 numbers, margins, gaps" },
    { id: "a1",     name: "Activity 1: Management",        desc: "James, motivation, sales targets" },
    { id: "a2",     name: "Activity 2: HR",                desc: "Performance, training, planning" },
    { id: "theory", name: "Theories & Terms",              desc: "Herzberg, Taylor, TNA, HR planning" },
    { id: "recs",   name: "Recommendations & Drawbacks",   desc: "Fixes, Leeds examples, trade-offs" },
    { id: "tech",   name: "Exam Technique",                desc: "Structure, evidence, application" },
    { id: "fake",   name: "Spot the Fake",                 desc: "Find the tampered statement" }
  ],

  /* ---------- FIGURES TABLE (questions are generated automatically) ----------
     pre/suf = prefix/suffix, dec = decimals, step = size of invented wrong answers,
     max = cap (100 for percentages), key = one of the "memorise these" figures */
  table: {
    years: [2022, 2023, 2024],
    rows: [
      { id: "emp",  label: "number of employees",        vals: [80, 79, 70],                    step: 3,      },
      { id: "abs",  label: "absenteeism",                vals: [4, 11, 16],                     suf: "%", step: 3, max: 100, key: true },
      { id: "esat", label: "employee satisfaction",      vals: [100, 90, 72],                   suf: "%", step: 4, max: 100, key: true },
      { id: "rev",  label: "revenue",                    vals: [2.2, 2.1, 1.5],                 pre: "£", suf: " million", dec: 1, step: 0.2, key: true },
      { id: "prof", label: "net profit",                 vals: [240000, 207000, 123000],        pre: "£", step: 15000, key: true },
      { id: "csat", label: "client satisfaction",        vals: [98, 90, 75],                    suf: "%", step: 4, max: 100 },
      { id: "ret",  label: "client retention",           vals: [92, 82, 68],                    suf: "%", step: 4, max: 100, key: true }
    ]
  },

  /* ---------- MULTIPLE CHOICE: [question, correct, [3 wrong], explanation, hint, level 1–4] ---------- */
  mcq: {
    goals: [
      ["How long is the exam?", "3 hours", ["2 hours", "90 minutes", "4 hours"], "Three hours, 88 marks, two activities.", "Longer than two hours, shorter than four.", 1],
      ["How many marks is the whole exam worth?", "88", ["44", "80", "100"], "Two activities at 44 marks each.", "Double the marks of one activity.", 1],
      ["How many marks is each activity worth?", "44", ["22", "40", "88"], "44 + 44 = 88.", "Half of the total.", 1],
      ["What do you produce for Activity 1?", "A business report about management and leadership", ["A presentation about HR management", "An essay about retail management", "A sales spreadsheet"], "Activity 1 is a report; Activity 2 is a presentation.", "It is a written document, not slides.", 1],
      ["What do you produce for Activity 2?", "A presentation with speaker notes about human resource management", ["A business report about management", "A one-page memo about sales", "A poster about the Leeds competitor"], "Detailed explanation goes in the speaker notes.", "It has slides and notes.", 1],
      ["Who is the Activity 1 report ultimately for?", "Lisa Stone (via your manager)", ["James Stone", "The Leeds competitor", "Stone Stylists’ customers"], "You write it for your manager to give to Lisa.", "Think of the owner.", 2],
      ["Who is the Activity 2 presentation for?", "Lisa", ["James", "The employees", "The Leeds salon chain"], "Present to Lisa, with speaker notes.", "The same person who receives the report.", 1],
      ["Which of these is one of Stone Stylists’ three business goals?", "Become the number one hair salon and barbershop in Sheffield", ["Open a second salon in Leeds", "Achieve a 15% net profit margin", "Return to 80 employees"], "Goals: number one in Sheffield, 10% net profit margin, 90% client retention.", "It is about being the best in its own city.", 1],
      ["Which of these is NOT one of the three business goals?", "Open on Sundays", ["Number one salon in Sheffield", "10% net profit margin", "90% client retention"], "Sunday opening is a possible recommendation, not a goal.", "One option is a way of reaching a goal, not a goal.", 2],
      ["What net profit margin is Stone Stylists aiming for?", "10%", ["8.2%", "15%", "90%"], "The 2024 margin was about 8.2%, so it is missing the target.", "A round number below 15.", 1],
      ["What client retention is Stone Stylists aiming for?", "90%", ["68%", "82%", "98%"], "2024 retention was 68%, a 22-point gap.", "Close to the 92% of 2022, but not the same.", 1],
      ["Who did Lisa appoint as Operations Manager in 2023?", "Her son, James", ["An experienced stylist", "A manager from Leeds", "A retail consultant"], "He had no hairdressing industry experience.", "A family member.", 1],
      ["How many slides does your teacher recommend for Activity 2?", "5", ["3", "7", "10"], "Introduction, three HR issues, conclusion.", "1 + 3 + 1.", 1],
      ["Which slides should cover the three HR issues?", "Slides 2, 3 and 4", ["Slides 1, 2 and 3", "Slides 3, 4 and 5", "Slide 2 only"], "Slide 1 = introduction, slide 5 = conclusion.", "They sit between the intro and conclusion.", 1],
      ["Where do the detailed explanations belong in Activity 2?", "In the speaker notes", ["Crowded onto the slides", "In an appendix slide", "Only in the introduction slide"], "Keep the slides clean; the speaker notes carry the detail.", "Not on the slides.", 1],
      ["How many main issues does the Activity 1 report examine?", "3", ["2", "4", "5"], "Each gets problem, theory, application, impact, recommendation and drawback.", "The same number as the business goals.", 1],
      ["What should everything you write relate to?", "Stone Stylists: its employees, customers, figures and three goals", ["Any business in the hair industry", "General management theory", "The Leeds competitor"], "It is not a general business essay.", "It is a case study exam.", 1],
      ["What should the Activity 1 conclusion do?", "Summarise the three recommendations and say which changes matter most", ["Introduce a fourth issue", "Repeat the case study word for word", "Only list the theories"], "End by linking the changes to the three business goals.", "Summarise, then prioritise.", 2]
    ],

    figs: [
      ["What was the approximate 2024 net profit margin?", "8.2%", ["10%", "6.5%", "12.3%"], "£123,000 ÷ £1.5 million ≈ 8.2%, below the 10% target.", "Net profit divided by revenue.", 1],
      ["Is Stone Stylists meeting its profit margin target in 2024?", "No: about 8.2% against a 10% target", ["Yes: about 12% against 10%", "Yes: exactly 10%", "No: about 2% against 10%"], "The business is missing its profitability target.", "Compare 8.2% with 10%.", 1],
      ["How far is 2024 client retention from the 90% target?", "22 percentage points", ["12 percentage points", "18 percentage points", "24 percentage points"], "90 − 68 = 22.", "Subtract 68 from 90.", 1],
      ["By how many percentage points did client retention fall between 2022 and 2024?", "24", ["14", "22", "10"], "92% → 68%. (22 is the gap to the target, not the fall.)", "Start from 92, not from 90.", 2],
      ["By how many percentage points did employee satisfaction fall from 2022 to 2024?", "28", ["10", "18", "72"], "100% → 72%.", "Start from a perfect score.", 2],
      ["By how many percentage points did absenteeism rise from 2022 to 2024?", "12", ["7", "16", "4"], "4% → 16%.", "Subtract the 2022 figure from the 2024 figure.", 2],
      ["How many fewer employees were there in 2024 than in 2022?", "10", ["1", "9", "20"], "80 → 70.", "Compare the first and last years.", 2],
      ["By how much did revenue fall between 2022 and 2024?", "£0.7 million", ["£0.1 million", "£0.5 million", "£1.5 million"], "£2.2 million → £1.5 million.", "2.2 minus 1.5.", 2],
      ["By how much did net profit fall between 2022 and 2024?", "£117,000", ["£33,000", "£84,000", "£240,000"], "£240,000 − £123,000 = £117,000.", "Subtract 123 from 240.", 3],
      ["Roughly what was the 2022 net profit margin (calculated)?", "About 10.9% (above the 10% target)", ["About 8.2% (below target)", "Exactly 10%", "About 12.5%"], "£240,000 ÷ £2.2 million ≈ 10.9%. This is a calculation, not a figure given in the case study.", "Net profit ÷ revenue, then compare with 10%.", 3],
      ["Which pair of 2024 figures best shows employees becoming dissatisfied and less reliable?", "72% satisfaction and 16% absenteeism", ["98% satisfaction and 4% absenteeism", "90% satisfaction and 11% absenteeism", "68% satisfaction and 22% absenteeism"], "Learn these two together.", "The two worst, most recent employee figures.", 1],
      ["Which 2024 figures show customers leaving?", "Client retention 68% and client satisfaction 75%", ["Client retention 92% and satisfaction 98%", "Client retention 82% and satisfaction 90%", "Client retention 90% and satisfaction 72%"], "Both are down from 92% / 98% in 2022.", "The most recent customer figures.", 2]
    ],

    a1: [
      ["In which year did Lisa appoint James as Operations Manager?", "2023", ["2022", "2024", "2021"], "He had no hairdressing industry experience.", "The year employee satisfaction first dropped to 90%.", 1],
      ["What was James’s background before the appointment?", "Retail management", ["Hairdressing", "Barbering", "Human resources consulting"], "He wanted to bring his retail management methods into the salons.", "He had no hairdressing experience.", 1],
      ["Why might the appointment have reduced motivation?", "Experienced employees would have welcomed the promotion", ["Employees disliked Lisa", "James paid staff less", "James closed a salon"], "It created conflict and potentially reduced employee motivation.", "Think about who might have wanted the job.", 2],
      ["Which leadership style is Lisa described as having?", "Charismatic", ["Autocratic", "Laissez-faire", "Transactional"], "She knows employees personally, develops them individually and communicates the goals.", "Leading through personal appeal.", 1],
      ["What is wrong with James’s daily meetings?", "They can last an hour, often produce no decisions and may need another meeting", ["They are too short", "They only involve Lisa", "They are held weekly"], "The problem is ineffective communication, not communication itself.", "Length without results.", 1],
      ["According to the script, what is the real problem with James’s meetings?", "Ineffective communication, not communication itself", ["Too much communication", "No communication at all", "Lisa not attending"], "He was right to want communication; the execution is the issue.", "He communicates, but badly.", 2],
      ["What is the Issue 1 recommendation for James?", "Structured democratic management: clear agendas, specific decisions, allocated responsibilities", ["Remove all meetings", "Make every decision himself", "Hand all decisions to Lisa"], "Also: develop industry knowledge and involve experienced stylists in decisions.", "Democratic, but with structure.", 1],
      ["Besides running meetings better, what else should James do in Issue 1?", "Develop his hairdressing industry knowledge and involve experienced stylists in decisions", ["Hire a new Operations Manager", "Copy Lisa’s personal style exactly", "Stop setting targets"], "This tackles both his inexperience and the resentment of experienced staff.", "Two things: knowledge and involvement.", 2],
      ["What is the drawback of structured democratic management?", "Consulting employees takes time", ["It reduces sales", "It breaks Herzberg’s theory", "It causes more absenteeism"], "But it should improve decisions, employee support and efficiency.", "Asking people takes longer than telling them.", 1],
      ["Why does James refuse to discipline employees?", "He believes in a culture of family, loyalty and lifetime commitment", ["He does not know the rules", "Lisa told him not to", "He is afraid of the union"], "That belief lets poor behaviour continue.", "A ‘family’ culture.", 1],
      ["Which behaviours go unpunished at Stone Stylists?", "Leaving shifts early, personal calls on the salon floor and absence without notice", ["Stealing stock", "Refusing to sell products", "Arriving early"], "They damage productivity and the business’s reputation.", "Three poor behaviours of time and attention.", 1],
      ["What does the unpunished behaviour damage?", "Productivity and the reputation of the business", ["Only James’s authority", "Only the Leeds competitor", "Only stock levels"], "It threatens customer satisfaction and retention.", "Two things.", 2],
      ["What should James introduce to improve performance (Issue 2)?", "Regular monitoring, constructive feedback and fair disciplinary procedures", ["Daily sales prizes only", "Longer daily meetings", "Pay cuts"], "He should also recognise good performance, not rely on punishment alone.", "Expectations plus fairness.", 1],
      ["Why should James recognise good performance as well as discipline?", "Employees must know what is expected and also feel valued", ["Discipline is illegal", "Recognition replaces pay", "It removes the need for targets"], "Herzberg: motivators such as recognition drive motivation.", "Think of both ‘expected’ and ‘valued’.", 2],
      ["What is the drawback of stricter management in Issue 2?", "It could initially damage relationships with staff used to Lisa’s personal leadership", ["It always reduces sales", "It makes meetings longer", "It lowers client satisfaction immediately"], "Staff are accustomed to a more personal style.", "A short-term people problem.", 2],
      ["What did James introduce as part of his sales approach (Issue 3)?", "Daily sales targets, scripted conversations, a weekly top-seller noticeboard and prizes", ["Weekly customer surveys", "A staff suggestion box", "Flexible shifts"], "This resembles Taylor’s Scientific Management.", "Targets, scripts, league table, prizes.", 1],
      ["Why are experienced stylists uncomfortable with James’s selling approach?", "They believe excellent customer service should come first", ["They want lower targets only", "They dislike noticeboards", "They are paid less"], "Several customers have complained.", "Service versus selling.", 1],
      ["Which two goals does the aggressive-selling issue threaten most?", "Being Sheffield’s number one salon and 90% client retention", ["10% profit margin and opening on Sundays", "Reducing absenteeism and hiring more staff", "Lower costs and higher prices"], "Complaints damage reputation and loyalty.", "Reputation and loyalty.", 2],
      ["What is the Issue 3 recommendation?", "A balanced system measuring customer satisfaction, service quality and appropriate product sales", ["Raise the daily targets", "Remove all targets and rewards", "Reward only the highest sales figures"], "Support it with Herzberg: recognition and responsibility.", "Balanced, not just sales.", 1],
      ["What is the drawback of the balanced performance system?", "Sales may increase more slowly at first", ["Customers will leave", "Staff will refuse all targets", "It breaks Taylor’s theory"], "Customer loyalty should provide longer-term benefits.", "Short-term versus long-term.", 1],
      ["What should the Activity 1 conclusion say James must improve?", "Communication, performance management and the way he motivates employees", ["Only sales targets", "Only meeting length", "Only the Sheffield location"], "These should improve satisfaction, customer experience and profitability.", "Three areas, matching the three issues.", 2]
    ],

    a2: [
      ["What happened to employee satisfaction from 2022 to 2024?", "100% → 90% → 72%", ["72% → 90% → 100%", "98% → 90% → 75%", "92% → 82% → 68%"], "The falling trend is the evidence for the performance management issue.", "A steady decline from a perfect score.", 1],
      ["What happened to absenteeism from 2022 to 2024?", "4% → 11% → 16%", ["16% → 11% → 4%", "11% → 4% → 16%", "4% → 16% → 11%"], "A steady increase.", "Rising every year.", 1],
      ["What is the Activity 2 Issue 1 recommendation?", "Quarterly performance monitoring and annual performance reviews", ["Weekly disciplinary hearings", "Daily sales targets", "Monthly pay rises"], "Following the example of the Leeds salon chain.", "Regular checks plus a yearly review.", 1],
      ["What should employees receive under the performance management recommendation?", "Constructive feedback, individual targets and appropriate rewards", ["Only warnings", "Only bonuses", "Only a noticeboard ranking"], "This helps identify problems earlier, improve motivation and reduce absenteeism.", "Three elements.", 2],
      ["What did James introduce without making sure staff had the skills?", "Hair extensions and beauty treatments", ["Sunday opening", "An IT staffing system", "A new loyalty scheme"], "Some employees cannot deliver them, and departures made it worse.", "New services.", 1],
      ["What is the problem with James’s new services?", "The business advertises services it cannot always deliver with qualified staff", ["The services are too cheap", "No customers want them", "Competitors copied them"], "That harms satisfaction and retention.", "Promising what you cannot provide.", 1],
      ["What is the Activity 2 Issue 2 recommendation?", "Conduct a Training Needs Analysis and provide appropriate training", ["Fire employees who lack skills", "Stop offering extensions", "Hire only from Leeds"], "On-the-job and/or off-the-job training; consider an academy partnership.", "Find the gap, then fill it.", 1],
      ["What does the Leeds competitor already have that Stone Stylists could copy for training?", "Links with a local hairdressing and beauty academy", ["A free training van", "A franchise agreement", "An apprenticeship levy"], "Stone Stylists should consider a similar partnership.", "A partnership with a college-type body.", 1],
      ["What are the benefits of training more employees?", "More appointment availability, revenue and customer satisfaction", ["Fewer customers", "Lower wages", "Less need for planning"], "More staff can deliver extensions and beauty treatments.", "Three benefits.", 2],
      ["What is the drawback of training?", "It costs money and staff are unavailable while training", ["It reduces satisfaction permanently", "It breaks Herzberg’s theory", "It increases absenteeism by law"], "It is an investment in the future workforce.", "Money and time.", 1],
      ["What went wrong with holiday management before Christmas?", "James approved several holidays in the week before Christmas without checking cover", ["James banned all holidays", "Staff worked double shifts", "The salon closed for a week"], "Result: cancelled appointments and unhappy customers.", "Approved without checking.", 1],
      ["Why have some customers moved to competitors?", "Competitors open on Sundays and later on weekdays", ["Competitors are cheaper", "Competitors offer free treatments", "Stone Stylists closed a salon"], "Stone Stylists does not offer suitable opening times.", "Opening hours.", 1],
      ["What problem has James had with shift patterns?", "He has been unable to agree new shift patterns with employees", ["He has not tried to change them", "He changed them without telling anyone", "Lisa blocked all changes"], "That prevents longer or Sunday opening.", "Agreement is the issue.", 2],
      ["What is the Activity 2 Issue 3 recommendation?", "Proper HR planning: an IT staffing system and negotiated flexible shift patterns", ["Close on Sundays permanently", "Ban holiday requests", "Raise prices"], "Possibly voluntary Sunday and evening shifts.", "Plan staffing, then negotiate flexibility.", 1],
      ["What would the IT staffing system monitor?", "Holiday requests, absences and staffing requirements", ["Customer complaints only", "Product sales only", "Salon rent"], "Similar to the system the Leeds competitor uses.", "Everything about who is available.", 2],
      ["What are the drawbacks of the HR planning recommendation?", "Employees may resist changing patterns and extra staffing costs could affect profit", ["It would reduce opening hours", "It would increase cancelled appointments", "It would reduce retention"], "Better hours and fewer cancellations should improve satisfaction and retention.", "Resistance and cost.", 2]
    ],

    theory: [
      ["Which Herzberg factors prevent dissatisfaction?", "Hygiene factors", ["Motivators", "Taylor factors", "Charismatic factors"], "Hygiene factors prevent dissatisfaction but do not motivate by themselves.", "The name suggests keeping things clean.", 1],
      ["Which of these is a Herzberg motivator?", "Recognition", ["Working conditions", "Job security", "Company policy"], "Motivators: recognition, responsibility, achievement.", "Something that makes people feel valued.", 1],
      ["Which of these is NOT a Herzberg motivator?", "Working conditions", ["Recognition", "Responsibility", "Achievement"], "Working conditions are a hygiene factor.", "It is about the environment, not growth.", 2],
      ["Which theory places importance on financial rewards and productivity?", "Taylor’s Scientific Management", ["Herzberg’s Two-Factor Theory", "Charismatic leadership", "Democratic management"], "James’s daily targets, scripts and prizes resemble it.", "A classic ‘pay for output’ approach.", 1],
      ["Which theory best explains why recognition and responsibility improve satisfaction?", "Herzberg’s Two-Factor Theory", ["Taylor’s Scientific Management", "Autocratic management", "Training Needs Analysis"], "Use it in Issues 2 and 3 of Activity 1.", "Two factors.", 1],
      ["What does a Training Needs Analysis identify?", "The gap between employees’ existing skills and the skills the business requires", ["Which employees to dismiss", "The best salon location", "How much to charge customers"], "Then provide appropriate training.", "A skills gap.", 1],
      ["What is on-the-job training?", "Employees learn while working", ["Employees attend external courses", "Employees train only at home", "Employees watch videos only"], "Compare off-the-job training.", "Learning in the workplace.", 1],
      ["What is off-the-job training?", "Employees attend external training courses", ["Employees learn while working", "Employees train managers", "Employees job-share"], "For example, via an academy partnership.", "Away from the salon.", 1],
      ["What does human resource planning mean?", "The correct number of employees, with the correct skills, available at the correct times", ["Hiring as many staff as possible", "Setting sales targets", "Controlling prices"], "Staffing, skills, timing.", "Three corrects.", 1],
      ["Which management style involves consulting employees in decisions?", "Democratic", ["Autocratic", "Laissez-faire", "Scientific"], "James should use it with clear structure.", "‘Demos’ means people.", 1],
      ["Which style describes Lisa knowing employees personally and communicating goals?", "Charismatic leadership", ["Scientific management", "Autocratic management", "Bureaucratic management"], "She develops people individually.", "Leading through personal appeal.", 1]
    ],

    recs: [
      ["Which Activity 2 recommendation follows the Leeds salon chain’s example?", "Quarterly performance monitoring and annual performance reviews", ["Daily team meetings", "Weekly sales prizes", "Mandatory Sunday shifts"], "It was described as a successful example.", "A regular review rhythm.", 2],
      ["Which tool is similar to one used by the Leeds competitor for staffing?", "An IT staffing system", ["A paper rota", "A noticeboard", "A suggestion box"], "It monitors holidays, absences and staffing needs.", "Software.", 2],
      ["Which recommendation would reduce cancelled pre-Christmas appointments?", "An IT staffing system that checks cover before approving holidays", ["More daily meetings", "Higher sales targets", "A staff noticeboard"], "It supports proper HR planning.", "Check cover before approving.", 2],
      ["Which recommendation would help Stone Stylists open on Sundays?", "Negotiating flexible shift patterns with voluntary Sunday and evening shifts", ["Banning all holidays", "Training managers in Leeds", "Reducing prices"], "Drawback: employees may resist, and costs may rise.", "Voluntary shifts.", 2],
      ["How would structured democratic management help the goals?", "Better decisions, more employee support and more efficient meetings", ["Faster promotion for James", "Lower wages", "Fewer customers"], "It improves communication, a key step towards all three goals.", "Three benefits.", 2],
      ["How would a balanced performance system help the goals?", "It protects service quality and client loyalty, supporting 90% retention", ["It maximises daily sales only", "It removes all targets", "It replaces Lisa"], "Measures customer satisfaction, service quality and appropriate product sales.", "Loyalty is long-term.", 2]
    ],

    tech: [
      ["Which is the overall answer structure to remember?", "Problem, evidence, theory, business impact, recommendation, drawback", ["Theory, problem, drawback, recommendation, impact, evidence", "Recommendation, theory, problem, evidence, drawback, impact", "Evidence, drawback, theory, problem, recommendation, impact"], "Problem. Evidence. Theory. Business impact. Recommendation. Drawback.", "It starts with the problem and ends with the drawback.", 1],
      ["What must every recommendation include?", "How it would work, why it would help and a potential drawback", ["A new theory", "A list of every employee", "A picture of the salon"], "A recommendation without a drawback is incomplete.", "Three parts.", 1],
      ["Instead of saying ‘performance has decreased’, what should you do?", "Give the exact figures and how much it decreased", ["Add more adjectives", "Mention the competitor", "Repeat it twice"], "Use actual figures.", "Be precise.", 1],
      ["What should you always link your explanation back to?", "One of the three business goals", ["The exam board", "A different case study", "James’s hobbies"], "That turns a general answer into a strong answer.", "Goals.", 1],
      ["What is the wrong way to use a theory?", "Describing Herzberg without applying it to Stone Stylists", ["Linking Herzberg to recognition and feedback", "Applying Herzberg to staff satisfaction", "Using Herzberg to support a recommendation"], "Apply it: how recognition, feedback and responsibility could improve satisfaction.", "Theory alone gains few marks.", 1],
      ["What is the first piece of exam technique in the script?", "Read every word of the case study", ["Write the conclusion first", "Memorise only the figures", "Ignore the competitor"], "Details about employees, customers, decisions and the competitor all matter.", "Start with reading.", 1],
      ["Which sentence is the strongest exam sentence?", "Client retention fell from 92% in 2022 to 68% in 2024, 22 points below the 90% target", ["Client retention has gone down a lot", "Customers are leaving more", "Retention is bad because James is bad"], "Specific figures, a comparison and a link to a goal.", "Look for numbers and the target.", 2],
      ["How many key pieces of technique does the script list?", "5", ["3", "4", "7"], "Read everything, use figures, link to goals, explain recommendations fully, apply theories.", "Count the ‘first… second…’.", 2],
      ["Which should be the focus of Activity 2?", "Performance management, training and workforce planning", ["Leadership styles and sales targets", "Pricing and marketing", "Premises and equipment"], "Activity 1 = management and leadership; Activity 2 = HR.", "HR topics.", 1],
      ["Which should be the focus of Activity 1?", "Management and leadership", ["Training and planning only", "Marketing campaigns", "Finance and tax"], "James’s leadership, motivation and sales targets.", "The style of managing.", 1]
    ]
  },

  /* ---------- TRUE / FALSE: [statement, true?, explanation, hint, level] ---------- */
  tf: {
    goals: [
      ["The exam asks for a general business essay about management.", false, "Everything must relate to Stone Stylists."],
      ["Activity 1 is worth the same number of marks as Activity 2.", true, "44 marks each."],
      ["Stone Stylists’ target net profit margin is 10%.", true, "2024 actual was about 8.2%."],
      ["Stone Stylists’ target client retention is 95%.", false, "It is 90%."],
      ["In Activity 2, the detailed explanations go on the slides.", false, "They belong in the speaker notes."]
    ],
    figs: [
      ["Net profit in 2024 was £123,000.", true, "Down from £240,000 in 2022."],
      ["Revenue in 2024 was £2.1 million.", false, "£1.5 million; £2.1 million was 2023."],
      ["Client retention in 2024 was 68%.", true, "A 22-point gap to the 90% target."],
      ["Absenteeism fell between 2022 and 2024.", false, "It rose from 4% to 16%."],
      ["The 2024 profit margin is above the 10% target.", false, "It is about 8.2%."],
      ["Employee satisfaction in 2024 was 72%.", true, "Down from 100% in 2022."],
      ["The number of employees rose between 2022 and 2024.", false, "80 → 79 → 70."],
      ["Client satisfaction in 2023 was 90%.", true, "98% → 90% → 75%."]
    ],
    a1: [
      ["James had hairdressing industry experience when appointed.", false, "He came from retail management."],
      ["James’s daily meetings often produced no decisions.", true, "They could last an hour."],
      ["Lisa is described as a charismatic leader.", true, "She knows staff personally and communicates the goals."],
      ["James disciplines employees strictly.", false, "He refuses to discipline them."],
      ["James’s sales approach resembles Taylor’s Scientific Management.", true, "Financial rewards and productivity."],
      ["Experienced stylists support aggressive selling.", false, "They think service should come first."],
      ["The Issue 3 recommendation is to reward only the highest sales figures.", false, "Use a balanced system including customer satisfaction and service quality."],
      ["The Issue 1 recommendation is democratic management with clear agendas.", true, "Plus specific decisions and allocated responsibilities."]
    ],
    a2: [
      ["Stone Stylists can deliver hair extensions with all current staff.", false, "Some employees cannot provide them."],
      ["The Leeds competitor has a link with a local academy.", true, "Stone Stylists should consider something similar."],
      ["Several holidays were approved in the week before Christmas.", true, "It caused cancelled appointments."],
      ["Competitors open on Sundays and later on weekdays.", true, "Some customers have moved to them."],
      ["Quarterly monitoring and annual reviews are recommended for performance management.", true, "Following the Leeds salon chain."],
      ["Training has no drawbacks.", false, "It costs money and staff are unavailable."],
      ["HR planning means the correct number of staff, with the correct skills, at the correct times.", true, "The three ‘corrects’."]
    ],
    theory: [
      ["Herzberg says hygiene factors prevent dissatisfaction.", true, "Motivators encourage motivation."],
      ["Recognition and responsibility are Herzberg motivators.", true, "So is achievement."],
      ["Taylor’s theory focuses on recognition and responsibility.", false, "Taylor focuses on financial rewards and productivity."],
      ["Off-the-job training means learning while working.", false, "That is on-the-job training."],
      ["A Training Needs Analysis finds the gap between existing and required skills.", true, "TNA."]
    ],
    tech: [
      ["You can score well by describing theories without applying them.", false, "Apply them to Stone Stylists."],
      ["Every recommendation needs a drawback.", true, "Plus how it works and why it helps."],
      ["You should use actual figures rather than just saying things decreased.", true, "Say exactly how much."],
      ["You only need to link to the business goals in the conclusion.", false, "Link throughout."]
    ]
  },

  /* ---------- MATCHING GROUPS (auto-made into both directions) ---------- */
  pairs: [
    { cat: "a1", ask: "Which Activity 1 issue is this?", back: "Which description matches <b>{name}</b>?",
      items: [
        ["Issue 1: James’s leadership and appointment", "Lisa’s son, made Operations Manager in 2023 with no hairdressing experience, running hour-long meetings that decide nothing", "Recommend structured democratic management.", "Think of who was promoted and how he runs meetings."],
        ["Issue 2: Poor employee performance and motivation", "Staff leave early, take personal calls on the floor and are absent without notice, but James will not discipline anyone", "Apply Herzberg; recommend monitoring, feedback, fair discipline and recognition.", "Behaviour that goes unchallenged."],
        ["Issue 3: Sales targets and business decisions", "Daily targets, scripted conversations, a weekly top-seller noticeboard and prizes, followed by customer complaints", "Apply Taylor; recommend a balanced performance system.", "Pressure to sell."]
      ] },
    { cat: "a2", ask: "Which Activity 2 HR issue is this?", back: "Which description matches <b>{name}</b>?",
      items: [
        ["Performance management", "Early leavers, personal calls and absence without notice, with satisfaction down to 72% and absenteeism up to 16%", "Recommend quarterly monitoring and annual reviews.", "The figures prove it."],
        ["Training and development", "Hair extensions and beauty treatments launched without enough qualified staff", "Recommend a TNA and appropriate training.", "A skills gap."],
        ["HR planning and flexibility", "Holidays approved without checking cover, cancelled pre-Christmas appointments, and rivals open Sundays and later", "Recommend HR planning, an IT staffing system and flexible shifts.", "Right people, right time."]
      ] },
    { cat: "theory", ask: "Which theory or style does this describe?", back: "Which description matches <b>{name}</b>?",
      items: [
        ["Charismatic leadership (Lisa)", "Knows employees personally, develops them individually and communicates the business goals", "Lisa’s style.", "Personal appeal."],
        ["Democratic management (recommended for James)", "Structured consultation with clear agendas, specific decisions and allocated responsibilities, involving experienced stylists", "The Issue 1 recommendation.", "Involving people in decisions."],
        ["Taylor’s Scientific Management", "Importance placed on financial rewards and productivity, like daily targets, scripts and prizes for top sellers", "Resembles James’s sales system.", "Pay and output."],
        ["Herzberg’s Two-Factor Theory", "Hygiene factors prevent dissatisfaction; motivators such as recognition, responsibility and achievement drive motivation", "Use in Issues 2 and 3.", "Two kinds of factor."]
      ] },
    { cat: "theory", ask: "Which HR term is this?", back: "Which definition matches <b>{name}</b>?",
      items: [
        ["Training Needs Analysis (TNA)", "Identifies the gap between employees’ existing skills and the skills the business needs", "Do this before training.", "Skills gap."],
        ["On-the-job training", "Employees learn while working", "", "Learning at work."],
        ["Off-the-job training", "Employees attend external training courses", "", "Learning elsewhere."],
        ["Human resource planning", "Making sure the business has the right number of employees, with the right skills, available at the right times", "", "Three rights."],
        ["Flexible shift patterns", "Negotiated working patterns such as voluntary Sunday and evening shifts", "", "Adjusting hours."]
      ] },
    { cat: "recs", ask: "Which recommendation has this drawback?", back: "What is the drawback of <b>{name}</b>?",
      items: [
        ["Structured democratic management (Activity 1)", "Consulting employees takes time, though it should improve decisions, support and efficiency", "", "Time."],
        ["Monitoring, feedback and fair discipline (Activity 1)", "Stricter management could initially damage relationships with staff used to Lisa’s personal leadership", "", "Relationships."],
        ["A balanced performance system (Activity 1)", "Sales may grow more slowly at first, but customer loyalty brings longer-term benefits", "", "Short-term versus long-term."],
        ["Training Needs Analysis and training (Activity 2)", "Training costs money and staff are unavailable while training, but it is an investment in the future workforce", "", "Money and availability."],
        ["HR planning, IT staffing system and flexible shifts (Activity 2)", "Staff may resist new patterns and extra staffing costs could hurt profit, but better hours and fewer cancellations should lift satisfaction and retention", "", "Resistance and cost."]
      ] },
    { cat: "recs", ask: "Which Leeds-inspired recommendation solves this problem?", back: "Which problem does <b>{name}</b> solve?",
      items: [
        ["Quarterly monitoring and annual performance reviews", "Ineffective performance management: early leavers and absence without discipline", "Leeds salon chain’s example.", "Performance."],
        ["A partnership with a local hairdressing and beauty academy", "A skills gap: services advertised without qualified staff", "Leeds competitor already has one.", "Training."],
        ["An IT staffing system", "Holidays approved without checking cover, leading to cancelled appointments", "Similar to the Leeds competitor.", "Planning."]
      ] }
  ],

  /* ---------- SPOT THE FAKE ---------- */
  fake: [
    { topic: "Stone Stylists’ business goals",
      true: ["Become the number one hair salon and barbershop in Sheffield", "Achieve a 10% net profit margin", "Improve client retention to 90%"],
      false: ["Achieve a 15% net profit margin", "Improve client retention to 95%", "Become the number one salon in Leeds", "Open on Sundays"] },
    { topic: "James and his appointment",
      true: ["He was appointed Operations Manager in 2023", "He had no hairdressing industry experience", "He previously worked in retail management", "His daily meetings can last an hour"],
      false: ["He was appointed Operations Manager in 2021", "He had ten years of hairdressing experience", "His daily meetings were short and decisive", "He came from the Leeds salon chain"] },
    { topic: "performance and discipline",
      true: ["Staff leave shifts early", "Staff take personal calls on the salon floor", "Staff are absent without notice", "James believes in a culture of family and loyalty"],
      false: ["James disciplines staff immediately", "Staff arrive too early", "Absence is always reported in advance", "Lisa refuses to discipline anyone"] },
    { topic: "James’s sales system",
      true: ["Daily sales targets", "Scripted conversations", "A weekly noticeboard of top sellers", "Prizes for the highest sellers"],
      false: ["Prizes for the highest customer satisfaction", "A monthly customer survey", "No sales targets at all", "A weekly noticeboard of customer complaints"] },
    { topic: "Herzberg’s Two-Factor Theory",
      true: ["Hygiene factors prevent dissatisfaction", "Recognition is a motivator", "Responsibility is a motivator", "Achievement is a motivator"],
      false: ["Hygiene factors create motivation", "Financial rewards are the only motivator", "Motivators prevent dissatisfaction", "It was designed for retail only"] },
    { topic: "the 2024 figures",
      true: ["Employee satisfaction was 72%", "Absenteeism was 16%", "Client retention was 68%", "Revenue was £1.5 million", "Net profit was £123,000"],
      false: ["Absenteeism was 11%", "Client retention was 82%", "Net profit was £207,000", "Employee satisfaction was 90%", "Revenue was £2.1 million"] },
    { topic: "the 2022 figures",
      true: ["Employee satisfaction was 100%", "Absenteeism was 4%", "Client retention was 92%", "Revenue was £2.2 million", "Net profit was £240,000", "There were 80 employees"],
      false: ["Employee satisfaction was 98%", "Absenteeism was 11%", "Client retention was 82%", "Net profit was £207,000", "There were 70 employees"], lv: 3 },
    { topic: "training recommendations",
      true: ["Conduct a Training Needs Analysis", "Use on-the-job or off-the-job training", "Consider a partnership with a local academy", "Drawback: training costs money"],
      false: ["Dismiss staff who lack skills", "Stop offering beauty treatments", "Training has no drawbacks", "Avoid external courses entirely"] },
    { topic: "HR planning recommendations",
      true: ["Use an IT staffing system", "Monitor holiday requests and absences", "Negotiate flexible shift patterns", "Consider voluntary Sunday and evening shifts"],
      false: ["Ban all holiday requests", "Close on Sundays permanently", "Make Sunday shifts compulsory without discussion", "Reduce opening hours"] },
    { topic: "exam technique",
      true: ["Use actual figures", "Link back to a business goal", "Apply theories to Stone Stylists", "Give a drawback for every recommendation"],
      false: ["Only describe the theory", "Write a general business essay", "Skip the drawbacks", "Avoid using figures"] }
  ],

  /* ---------- REVISION NOTES (shown on the Notes page) ---------- */
  notes: [
    { title: "The exam", items: ["3 hours · 88 marks · two activities of 44 marks each", "Activity 1: <b>report</b> on management and leadership (for your manager to give to Lisa)", "Activity 2: <b>presentation with speaker notes</b> on HR management (for Lisa) — 5 slides: intro, 3 issues, conclusion", "Goals: #1 salon and barbershop in Sheffield · 10% net profit margin · 90% client retention"] },
    { title: "Activity 1 – three issues", items: [
      "<b>1. James’s leadership and appointment</b> – son of Lisa, no hairdressing experience, hour-long meetings with no decisions. Lisa is charismatic. → <b>Structured democratic management</b>, build industry knowledge, involve experienced stylists. Drawback: consulting takes time.",
      "<b>2. Poor performance and motivation</b> – early leaving, personal calls, absence; James won’t discipline (‘family’ culture). Theory: <b>Herzberg</b>. → monitoring, feedback, fair discipline, plus recognition. Drawback: could damage relationships at first.",
      "<b>3. Sales targets and decisions</b> – daily targets, scripts, noticeboard, prizes (<b>Taylor</b>); stylists uncomfortable; complaints. → balanced system: customer satisfaction, service quality, appropriate product sales (+ Herzberg recognition and responsibility). Drawback: sales may grow more slowly at first."] },
    { title: "Activity 2 – three HR issues", items: [
      "<b>1. Performance management</b> – satisfaction 72%, absenteeism 16%. → quarterly monitoring and annual reviews (Leeds salon chain), feedback, individual targets, rewards. <i>Suggested drawback (not in your script): needs management time and staff may feel monitored.</i>",
      "<b>2. Training and development</b> – extensions and beauty treatments without skills. → <b>TNA</b>, on/off-the-job training, academy partnership (Leeds competitor). Drawback: cost and staff unavailable.",
      "<b>3. HR planning and flexibility</b> – holidays approved before Christmas, rivals open Sundays and later, shifts not agreed. → HR planning, IT staffing system, flexible shifts (voluntary Sunday/evening). Drawback: resistance and extra costs."] },
    { title: "Answer formula", items: ["Problem → Evidence → Theory → Business impact → Recommendation → Drawback", "Use exact figures · link to a goal · apply theory to Stone Stylists · every recommendation: how it works, why it helps, drawback"] }
  ]
};
