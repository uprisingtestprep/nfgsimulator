const QUESTIONS = [
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "You receive signout at 7 p.m. on a patient described as \"pneumonia, on 3 liters, doing okay, nothing to do tonight.\" At 2 a.m. the nurse pages that oxygen need has doubled and you have never seen this patient. Which element would most have helped you act promptly?",
    "options": {
      "A": "A longer narrative of the hospital course including every antibiotic dose given over the last three days",
      "B": "A statement that the patient looked comfortable at 6 p.m. and had eaten dinner without difficulty",
      "C": "A contingency naming the oxygen threshold, the tests to order, and whom to call if it rose",
      "D": "A list of every home medication with doses and the pharmacy that supplies them"
    },
    "answer": "C",
    "explanation": "A long account of past antibiotic doses fills the page but does not tell you what to do when oxygen need rises. A note that the patient looked comfortable at dinner describes a moment that has already passed and gives no trigger or action. A home medication list is useful for reconciliation, yet it does not help you decide how to respond to worsening hypoxia at night.",
    "id": 1
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "At 3 a.m. a nurse asks whether to restart warfarin for a patient whose day team held it for a procedure scheduled in two days. The patient is stable and has no new symptoms. What is the best cross-cover response?",
    "options": {
      "A": "Restart warfarin at the home dose now so the patient does not fall behind",
      "B": "Give vitamin K to normalize the INR before the procedure so it cannot be delayed",
      "C": "Order a stat INR and a repeat in four hours before deciding anything further",
      "D": "Leave it held, document the plan, and flag it for the day team"
    },
    "answer": "D",
    "explanation": "Restarting an anticoagulant that was deliberately held changes a strategic plan you did not make and could force the procedure to be postponed. Giving vitamin K reverses a drug for a patient who is not bleeding and may make later anticoagulation harder to control. Stat INR testing adds blood draws and cost for a stable patient and still leaves the decision with the people who planned the procedure.",
    "id": 2
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A resident finishes a 26 hour shift without sleep and feels fine, though she yawned twice walking to the parking garage. The commute is 35 minutes. What is the safest plan?",
    "options": {
      "A": "Drink a large coffee and drive with the windows open and the radio loud",
      "B": "Drive home slowly using the right lane and stop if she feels sleepy",
      "C": "Sleep in the call room or take a ride service rather than drive",
      "D": "Eat a full meal first, since hunger rather than sleep loss causes the sensation"
    },
    "answer": "C",
    "explanation": "Caffeine takes about half an hour to act and cannot reverse the microsleeps that follow more than 24 hours awake, and loud music does not prevent them. Driving slowly in the right lane lowers speed but does not prevent a lapse of attention from ending in a crash. A meal does not treat sleep deprivation, and the visual change she noticed is a warning sign of impaired performance.",
    "id": 3
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A nurse says a patient is \"always tachycardic at night\" and asks for acetaminophen for a heart rate of 128 and a temperature of 38.4 C. The chart shows heart rates of 82 to 94 all week. What is the best next step?",
    "options": {
      "A": "Give acetaminophen and ask her to call if the heart rate is still above 128 at dawn",
      "B": "Check the charted baseline, go to the bedside, and start a sepsis workup",
      "C": "Order a stat chest film and wait for the radiology read before examining the patient",
      "D": "Order a sedative for anxiety since the recorded baseline readings were taken during the day"
    },
    "answer": "B",
    "explanation": "Giving a fever reducer and waiting until dawn accepts the nurse's label and delays recognition of possible sepsis. A chest film alone ordered before examination leaves the patient unseen and presumes a single source of infection. A sedative treats an assumed symptom, not the cause, and may mask a worsening mental status that would be an early warning of deterioration.",
    "id": 4
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "At 4 a.m. a nurse requests oxycodone for a post-operative patient complaining of belly pain. She mentions the patient seems restless and the blood pressure is 88/50 with a heart rate of 118. What should you do?",
    "options": {
      "A": "Approve the oxycodone dose and ask for a repeat blood pressure after one hour",
      "B": "Offer acetaminophen alone and review the patient at morning rounds with the surgical team",
      "C": "Order an abdominal film and approve pain medicine once the result is available",
      "D": "Go to the bedside now, since this PRN request may signal bleeding or shock"
    },
    "answer": "D",
    "explanation": "Approving an opioid for a patient with low pressure and fast heart rate may worsen hypotension and hides pain, which is a clue to the cause. Offering acetaminophen and waiting until morning leaves possible internal bleeding or leak untreated for hours. An abdominal film ordered by phone delays assessment and does not address circulation, where the immediate threat lies.",
    "id": 5
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "At the end of your shift a patient with a gastrointestinal bleed had a hemoglobin of 7.4 g/dL at 5 a.m., with a repeat due at 8 a.m. Which handoff content best protects the patient?",
    "options": {
      "A": "The pending 8 a.m. hemoglobin, the transfusion threshold, and whom to call",
      "B": "A note in the chart that the hemoglobin was low overnight with the exact value",
      "C": "A message that the patient was stable overnight and will probably need nothing further",
      "D": "A request that the day team review all of the overnight labs when they have time"
    },
    "answer": "A",
    "explanation": "A chart note records the value but leaves the receiving clinician without an action or a time. A statement of overnight stability omits the pending test and the possibility of continued bleeding. Asking the team to review all labs when convenient hands the sorting work to them and lacks urgency for the one result that matters.",
    "id": 6
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "You evaluated a patient for new hypotension, gave fluids, and he improved. Which cross-cover note best protects you and the patient?",
    "options": {
      "A": "Patient stable, fluids given, will continue to monitor overnight and into the morning",
      "B": "Time, findings, assessment, fluids given, recheck result, who was notified, and plan",
      "C": "Nurse called about low blood pressure, patient improved after treatment, no further issues anticipated",
      "D": "Please see the nursing flowsheet for vital signs and the medication record for details"
    },
    "answer": "B",
    "explanation": "A note that says only stable and monitoring contains no data and gives later readers no way to judge your reasoning. Describing improvement and no further issues is a conclusion without time, exam, numbers, or a recheck plan. Pointing the reader to other records fails to document your own assessment and decisions, which is what a cross-cover note exists to provide.",
    "id": 7
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "At 2 a.m. three pages arrive together: a patient with a potassium of 3.3 mmol/L, a patient wanting a sleeping pill, and a patient with new confusion and a systolic pressure of 82. Which first?",
    "options": {
      "A": "The patient with the potassium of 3.3, since a laboratory abnormality is objective",
      "B": "The patient requesting a sleeping pill, because a quick phone order clears the queue",
      "C": "Whichever nurse called first, to keep the order of requests fair across the unit",
      "D": "The confused, hypotensive patient, with brief phone instructions for the other two"
    },
    "answer": "D",
    "explanation": "A mildly low potassium rarely threatens life within the hour and can be replaced after more urgent problems are addressed. Answering a sleep request first spends time on a nonurgent item and ignores the page with the sickest patient. Handling pages in the order received treats unequal problems as equal and risks delay for the patient most likely to die.",
    "id": 8
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A patient on the floor has a lactate of 4.5 mmol/L after two liters of fluid and a blood pressure that keeps falling. You are fairly sure it is sepsis but want a few more results first. What should you do?",
    "options": {
      "A": "Wait for the next set of cultures and a repeat lactate before calling anyone",
      "B": "Increase fluids and call the attending only if blood pressure falls under 70 systolic",
      "C": "Activate the rapid response team and call the attending now",
      "D": "Ask the day team to review the patient when they arrive at 7 a.m."
    },
    "answer": "C",
    "explanation": "Waiting for more results delays treatment of a patient who is already failing fluid resuscitation. Setting a much lower pressure threshold for calling the attending accepts avoidable harm before help arrives. Leaving the problem for the morning team abandons a patient with evolving shock for several hours.",
    "id": 9
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "At signout, which meaning of the first letter in the I-PASS mnemonic is correct, and why is it placed first?",
    "options": {
      "A": "Illness severity, because it directs your attention to the sickest patients before details",
      "B": "Identification, because verifying the patient's name and room prevents wrong-patient errors",
      "C": "Instructions, because the sender's wishes should be heard before the rest of the summary",
      "D": "Intervention, because the most recent treatment determines what happens during the night"
    },
    "answer": "A",
    "explanation": "Identification matters for safety but is not the first element of this tool and does not set priorities. Instructions are part of the action list that follows later and do not tell you how worried to be. Recent interventions appear in the patient summary and are less useful for ranking which patients need to be seen first.",
    "id": 10
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A nurse pages at 3 a.m. saying only, \"Mr. Hall in 318 just doesn't look right to me.\" You do not know this patient. What is the most useful first question?",
    "options": {
      "A": "What is his current serum potassium and when was it last checked",
      "B": "Which medications did he receive at the 9 p.m. medication pass tonight",
      "C": "Is he awake, talking normally, and breathing comfortably right now",
      "D": "Has the primary team documented a plan for his current admission"
    },
    "answer": "C",
    "explanation": "A potassium value is helpful later but does not tell you how fast to move. The medication list may become relevant once you know he is stable enough to review it. Whether a plan exists in the chart does not describe the patient's current condition, which is what decides your speed.",
    "id": 11
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A nurse reports heart rate 118 and blood pressure 96/58 for a patient who looks comfortable. Which statement about the shock index is correct?",
    "options": {
      "A": "It equals systolic pressure divided by heart rate, and a value above 2 is abnormal",
      "B": "It is unreliable in all patients and should not influence the decision to see them",
      "C": "It equals mean arterial pressure divided by heart rate, and a value of 1 is normal",
      "D": "It is heart rate over systolic pressure, about 1.2 here, which is concerning"
    },
    "answer": "D",
    "explanation": "Inverting the formula gives a number that moves in the opposite direction and misstates the threshold. The index has limits in some patients, such as those on beta blockers, but it is useful and should lead you to look at this patient. Using mean arterial pressure confuses it with a different calculation, and a normal value is well below 1.",
    "id": 12
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A nurse calls about a patient whose vital signs are heart rate 84, blood pressure 124/76, temperature 36.8 C, saturation 96 percent on room air, alert, with a respiratory rate of 26. What is the best interpretation?",
    "options": {
      "A": "Isolated fast breathing needs prompt evaluation because it scores 3 on NEWS2",
      "B": "Rapid breathing with normal oxygen saturation is almost always anxiety and can wait until morning",
      "C": "The numbers are acceptable because three of the five measured values fall in the normal range",
      "D": "Nothing can be said until a chest film and a blood gas have both been completed"
    },
    "answer": "A",
    "explanation": "Attributing fast breathing to anxiety without a bedside look risks missing pulmonary embolism, early sepsis, or acidosis. Counting normal values does not cancel an abnormal one, because respiratory rate is among the earliest markers of decline. Waiting for imaging and a gas before any assessment delays the recognition of a patient who might need immediate treatment.",
    "id": 13
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A nurse says she would like to activate the rapid response team for a patient whose numbers look only mildly abnormal on the phone, but who she says looks gray. What should you say?",
    "options": {
      "A": "Please wait fifteen minutes and repeat the vitals before calling the team",
      "B": "Let me look at him first, and we will call if I agree with you",
      "C": "Yes, please activate it now, and I will meet you at the bedside",
      "D": "Call the primary team and ask the day resident for their opinion"
    },
    "answer": "C",
    "explanation": "Asking for a delay discards the nurse's most valuable observation and postpones help for a patient who may be failing. Making the call conditional on your agreement sets up a barrier that discourages future calls. Contacting the day resident at night is not a substitute for bedside assessment and wastes time.",
    "id": 14
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "At 11 p.m. a nurse reports that a patient developed a facial droop and slurred speech 25 minutes ago. He was last seen normal at 10:30 p.m. How should the page be sorted?",
    "options": {
      "A": "Walk bin: see him within the hour and order a head imaging study afterward",
      "B": "Run bin: call a stroke alert now, note last known well time, and go",
      "C": "Phone bin: ask the nurse to recheck neurologic status in thirty minutes",
      "D": "Walk bin: order labs first, since results should be available before you arrive"
    },
    "answer": "B",
    "explanation": "Seeing the patient within the hour wastes minutes that matter when a treatable stroke is possible. Waiting thirty minutes to recheck delays time-sensitive treatment and lets the window narrow. Insisting that labs come back first delays imaging and a treatment decision, and only a glucose is needed before action.",
    "id": 15
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A nurse reports respiratory rate 24, systolic pressure 108, new confusion, and a temperature of 38.9 C in a patient with a urinary catheter. Which statement is most accurate?",
    "options": {
      "A": "A score of 1 is low, so you can phone in acetaminophen and reassess at dawn",
      "B": "The respiratory rate is the only abnormal finding that counts toward the screening score",
      "C": "The score rules out sepsis because systolic pressure is above the cutoff of 100",
      "D": "The qSOFA score is 2 from rate and mentation, so begin an infection workup now"
    },
    "answer": "D",
    "explanation": "Calling the score a 1 ignores that both a respiratory rate of 22 or more and altered mentation count. Mentation also scores, so rate is not the sole item. A pressure above 100 removes one item but the score remains elevated, and the score is a risk flag that cannot exclude sepsis.",
    "id": 16
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A nurse pages for new shortness of breath in a patient and cannot say whether the patient is full code. You are on the way. What do you do?",
    "options": {
      "A": "Assume full code and proceed since this is the default for all admitted patients",
      "B": "Check the code status order in the chart yourself before any invasive step",
      "C": "Ask the patient's roommate what the family has said about resuscitation",
      "D": "Wait for the day team to confirm code status at the morning handoff"
    },
    "answer": "B",
    "explanation": "Full code is the default only when no order says otherwise, so assuming it risks treating a patient against known wishes. A roommate is not a reliable or appropriate source for a medical decision. Waiting until morning is too late for a patient who may need airway or resuscitation decisions within minutes.",
    "id": 17
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A nurse asks you by phone to give IV metoprolol for a heart rate of 138 in a patient two days after surgery with a temperature of 38.7 C and blood pressure of 100/60. What is the best response?",
    "options": {
      "A": "Give 5 mg IV now, since heart rate above 130 always requires immediate rate control",
      "B": "Give the dose and call the primary team afterward to inform them of the decision",
      "C": "Give a double dose of the oral form, as an oral dose is safer than an intravenous one",
      "D": "Decline the phone order, examine the patient, and get an ECG before any rate control"
    },
    "answer": "D",
    "explanation": "Treating the rate without knowing the rhythm can harm a patient whose tachycardia is a response to infection or hypovolemia and who depends on a fast heart rate. Giving it first and informing others later removes the chance to prevent harm. An oral double dose is not safer, acts unpredictably, and still treats a number rather than the cause.",
    "id": 18
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "After giving orders for a hypotensive patient, the nurse says, \"Okay, will do.\" Which closing statement best completes the loop?",
    "options": {
      "A": "Thanks, and let me know if anything else comes up during the night",
      "B": "I think he will be fine, so there is no need to call me back soon",
      "C": "I will recheck at 2:15, so call sooner if systolic is below 90",
      "D": "Please document the orders and I will review the notes in the morning"
    },
    "answer": "C",
    "explanation": "A general offer to be called leaves the nurse unsure when to act and what counts as worse. Stating confidence that no callback is needed discourages the nurse from reporting deterioration. Deferring review to morning leaves a patient with abnormal pressure without a recheck for hours.",
    "id": 19
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "Which pair of observations are generally the earliest and most sensitive indicators that a ward patient is deteriorating?",
    "options": {
      "A": "Respiratory rate and any change in mental status",
      "B": "Body temperature and the color of the urine in the collection bag",
      "C": "Blood pressure and oxygen saturation measured by a finger probe alone",
      "D": "Heart rate and the most recent serum sodium result in the chart"
    },
    "answer": "A",
    "explanation": "Temperature changes late and urine color is nonspecific, so neither alerts early to physiologic decline. Blood pressure is defended until late and saturation depends on probe quality and supplemental oxygen, so they lag. Heart rate rises early but is blunted by medications, and sodium is a laboratory value, not a bedside warning sign.",
    "id": 20
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "You arrive at the door of a patient's room after a page for \"not acting right.\" Before touching the patient, which observation provides the fastest estimate of how sick he is?",
    "options": {
      "A": "Color, effort of breathing, and whether he is alert and talking",
      "B": "The numbers displayed on the bedside monitor for the preceding hour",
      "C": "The most recent laboratory values listed in the electronic record",
      "D": "The patient's complete list of medications as recorded last evening"
    },
    "answer": "A",
    "explanation": "Monitor values matter but can be artifact and take longer to interpret than a direct look. Laboratory values are historical and say little about the present airway and circulation. The medication list is useful later in the chart review but does not give a snapshot of how unwell he appears now.",
    "id": 21
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A patient who looks comfortable and is talking has a saturation reading of 82 percent with a flat, irregular waveform. His fingers are cold. What is the best next step?",
    "options": {
      "A": "Increase the oxygen to a nonrebreather mask at once and call a rapid response",
      "B": "Warm the hand, place the probe on another finger or earlobe, and check the waveform",
      "C": "Disregard the reading because oximeters are unreliable in hospitalized adults generally",
      "D": "Order a chest film and wait for the result before doing anything else"
    },
    "answer": "B",
    "explanation": "Escalating treatment for a number that is probably artifact exposes a well-appearing patient to needless intervention. Dismissing oximetry altogether is wrong because it is accurate when the signal is good, and the problem here is the probe site. Waiting for a chest film delays a simple check that would quickly show whether hypoxemia is real.",
    "id": 22
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A patient with a DNR and DNI order has pneumonia with a saturation of 88 percent and a blood pressure of 100/60. The nurse asks whether this means no treatment. What is the right answer?",
    "options": {
      "A": "Yes, DNR status means all active treatment should be withheld except comfort measures",
      "B": "Yes, call the family to ask whether anything at all should be done tonight",
      "C": "No, but wait until the primary team can confirm the goals during morning rounds",
      "D": "No, treat reversible problems within documented goals, such as oxygen and fluids"
    },
    "answer": "D",
    "explanation": "Equating DNR with comfort-only care withholds treatments the patient may well want and may be able to benefit from. Calling the family to decide whether to treat at all turns a clear order into a new question and wastes time. Waiting until morning leaves a hypoxemic patient untreated for hours.",
    "id": 23
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A patient returns from surgery and the code status order is blank. The preoperative note said DNR, suspended during the procedure. He is now confused and has a pulse of 140. What should you do?",
    "options": {
      "A": "Treat as full code until a valid order exists, then clarify with surrogate and surgeon",
      "B": "Assume DNR since it was the last documented preference and withhold resuscitative measures",
      "C": "Wait until the nurse can reach the anesthesiologist to learn what was decided",
      "D": "Leave the order blank so the day team can discuss it with the family"
    },
    "answer": "A",
    "explanation": "Assuming the old DNR is still active risks withholding care the patient may now accept, since the order was suspended by design. Waiting to reach the anesthesiologist delays treatment of a patient who is unstable. Leaving the order blank for the day team means a collapse tonight would proceed without anyone knowing what to do.",
    "id": 24
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A patient on the ward has a blood pressure of 84/46 and a heart rate of 112. Using the formula for mean arterial pressure, which interpretation is correct?",
    "options": {
      "A": "The MAP is about 71, which is acceptable and requires no immediate action",
      "B": "The MAP is about 59, but a single reading should be repeated for one hour first",
      "C": "The MAP is about 59, below 65, indicating inadequate perfusion pressure",
      "D": "The MAP is about 130, which reflects the sum of both values"
    },
    "answer": "C",
    "explanation": "A MAP of 71 results from averaging in the wrong way and would incorrectly reassure you. Repeating a single low reading for an hour delays action in a patient who needs prompt evaluation. Adding the two pressures is not how mean arterial pressure is calculated and produces an impossible number.",
    "id": 25
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "You have three minutes for chart review on a patient with new drowsiness and a respiratory rate of 10. Which elements should you check first?",
    "options": {
      "A": "The social work notes and the discharge planning documentation",
      "B": "The medication record for recent opioids and sedatives, plus the vital trend",
      "C": "The admission history and physical from four days ago, read carefully from start to end",
      "D": "The radiology report from the previous hospitalization last year"
    },
    "answer": "B",
    "explanation": "Social work and discharge notes are useful for planning but do not explain acute drowsiness. An admission note from days ago is long and often outdated for a problem that began tonight. Imaging from a past admission is unlikely to explain a sudden change and does not guide your first moves.",
    "id": 26
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A patient opens his eyes to voice, speaks in confused sentences, and obeys commands. What is his Glasgow Coma Scale score?",
    "options": {
      "A": "13, which is mildly to moderately reduced and needs a cause search",
      "B": "11, which is moderately reduced and requires immediate airway protection",
      "C": "15, which is normal and requires no further evaluation of his state",
      "D": "9, which is severe and indicates probable need for intubation"
    },
    "answer": "A",
    "explanation": "A score of 11 would require poorer responses than described, and airway protection is not automatically indicated. A score of 15 requires eyes open spontaneously and oriented speech, which are both absent here. A score of 9 would mean much lower eye, verbal, and motor responses than a patient who obeys commands.",
    "id": 27
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A patient with black stools is dizzy and has a heart rate of 118 and a blood pressure of 100/60 while lying flat. A nurse suggests checking orthostatic vital signs. What is the best response?",
    "options": {
      "A": "Proceed, because orthostatic changes are the most sensitive test for blood loss",
      "B": "Proceed only after giving a liter of fluid, since that will normalize the test",
      "C": "Skip standing him, use supine values and shock index, and start resuscitation",
      "D": "Delay all assessment until the repeat hemoglobin returns in several hours"
    },
    "answer": "C",
    "explanation": "Standing a patient with probable active bleeding risks syncope, a fall, and injury and adds little to the supine findings. Fluid given before the test defeats its purpose and delays the response to the underlying bleeding. Waiting for a repeat hemoglobin lets bleeding continue and ignores signs already present.",
    "id": 28
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "Which finding most clearly identifies a patient who is sick and needs immediate escalation rather than a measured workup?",
    "options": {
      "A": "A temperature of 37.9 C in a patient two days after uncomplicated surgery with no other changes",
      "B": "Cannot finish sentences, respiratory rate 32, saturation 88 percent on 4 liters",
      "C": "A heart rate of 96 in a patient who is anxious about a pending test result",
      "D": "A potassium of 3.4 mmol/L in a patient who is eating normally"
    },
    "answer": "B",
    "explanation": "A low-grade temperature soon after surgery is common and does not require emergency escalation. A heart rate of 96 in an anxious patient is within a plausible range and not a red-zone value. A mildly low potassium in an eating patient can be corrected during routine care.",
    "id": 29
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A nurse says a stable patient states he is full code, while the chart shows DNR. The patient has capacity and is calm. What is the best approach?",
    "options": {
      "A": "Follow the chart because written orders always override what a patient says",
      "B": "Follow the patient's statement without documenting a change, to avoid conflict",
      "C": "Ask the nurse to settle it with the family during visiting hours",
      "D": "Talk with him, review the order and any POLST, then reconcile and document"
    },
    "answer": "D",
    "explanation": "Written orders should reflect a patient's current wishes, so assuming the chart is correct risks overriding a competent patient. Honoring the statement without documentation leaves the next clinician with the wrong information. Deferring to family during visiting hours bypasses a patient who can speak for himself and leaves the conflict unresolved overnight.",
    "id": 30
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A nurse pages at 4 a.m. saying she is worried about a patient who \"just isn't right,\" though his heart rate is 96, blood pressure 122/70, and saturation 95 percent. What is the best response?",
    "options": {
      "A": "Reassure her that the numbers are normal and ask her to recheck in four hours",
      "B": "Order a basic laboratory panel and review the results before deciding anything",
      "C": "Go to the bedside and invite her to call rapid response if still worried",
      "D": "Tell her that rapid response is for patients who meet vital sign thresholds"
    },
    "answer": "C",
    "explanation": "Reassuring on the basis of numbers and waiting four hours dismisses the nurse's observation that often precedes measurable change. Ordering tests and waiting for results substitutes laboratory data for an examination. Restricting the rapid response to numeric triggers ignores that staff worry is itself a standard activation criterion.",
    "id": 31
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "You are calling the ICU about a patient on a medical floor. Which opening is most effective?",
    "options": {
      "A": "Hi, I need to talk with you about a patient when you have a moment",
      "B": "Night float calling about a man in septic shock, 82/48 after 2 liters; please see him",
      "C": "I have a patient with a long hospital course; let me describe everything from the day of admission",
      "D": "Can you tell me whether the ICU has any beds available this morning"
    },
    "answer": "B",
    "explanation": "A vague request without urgency or content gives the ICU physician no reason to prioritize the call. Starting with the full hospital course buries the reason for calling and wastes time. Asking only about beds omits the clinical request and delays the discussion of the patient's needs.",
    "id": 32
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "Which set of events typically requires immediate attending notification regardless of the hour?",
    "options": {
      "A": "ICU transfer, rapid response, code status change, or a death",
      "B": "A mildly elevated blood pressure and a request for a sleeping medicine",
      "C": "A routine laboratory result within the expected range for the diagnosis",
      "D": "A completed discharge order and a bed assignment on another unit"
    },
    "answer": "A",
    "explanation": "A mild blood pressure elevation and a sleep request are routine matters for the covering clinician. Expected laboratory results do not warrant a call. Discharge orders and bed assignments are administrative and can be communicated at the usual time.",
    "id": 33
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A patient has blood pressure 80/46 after 2 liters of fluid and a lactate of 4.6. The ICU physician says the patient is not sick enough to come. What should you do?",
    "options": {
      "A": "Accept the decision and recheck vital signs in one hour before calling again",
      "B": "Document that the ICU declined and stop further escalation until morning rounds begin",
      "C": "Restate the data, request a bedside look, call your attending, keep resuscitating",
      "D": "Transfer the patient yourself without the ICU's agreement to prove the point"
    },
    "answer": "C",
    "explanation": "Accepting the refusal and waiting an hour leaves a patient in shock without adequate help. Documenting the refusal and stopping escalation abandons the patient and your responsibility to advocate. Moving a patient without agreement from the receiving team creates safety and communication problems.",
    "id": 34
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A rapid response team is five minutes away for a deteriorating patient. What is the best use of that time?",
    "options": {
      "A": "Wait quietly at the nurses' station so that the team can find you quickly",
      "B": "Complete the progress note for the earlier events of the shift",
      "C": "Review the full admission history in the electronic record from the first day",
      "D": "Start oxygen and monitoring, secure access, gather the chart, assign roles"
    },
    "answer": "D",
    "explanation": "Waiting at a distance wastes minutes the patient cannot spare. Writing an earlier note is lower priority than treating the patient in front of you. Reading the whole admission history is too long and does not improve the patient before the team arrives.",
    "id": 35
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "You order a medication dose and the nurse says, \"I'm concerned and uncomfortable. This is a safety issue.\" Which response is best?",
    "options": {
      "A": "Repeat the order more firmly and ask her to administer it immediately",
      "B": "Pause, listen, and recheck the dose, weight, allergies, and indication together",
      "C": "Tell her to give the dose and file an event report afterward if she still disagrees",
      "D": "Cancel the order without further discussion and tell her to call pharmacy"
    },
    "answer": "B",
    "explanation": "Repeating the order more firmly ignores a clear safety signal and increases the chance of harm. Insisting she give the dose and report later removes the opportunity to prevent the error. Canceling without discussion may leave the patient undertreated and discards the chance to find the real problem.",
    "id": 36
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A septic patient's pressure improved to 100/60 after a bolus, but the lactate remains 4.2 mmol/L and a second bolus is planned. You are unsure whether to call the attending. What is the best decision?",
    "options": {
      "A": "Wait until the second lactate returns and then decide whether to call",
      "B": "Wait until the morning because the pressure has improved and the patient seems stable",
      "C": "Call only if the pressure drops below 80 systolic, which would show clear failure",
      "D": "Call now, since persistent lactate above 4 after fluids is a standard trigger"
    },
    "answer": "D",
    "explanation": "Waiting for another lactate delays notification of a patient who already meets a trigger. Waiting until morning ignores that an improved pressure with persistent hyperlactatemia can still be evolving shock. Setting a much lower pressure as the only trigger leaves the patient to worsen before help arrives.",
    "id": 37
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A patient with COPD exacerbation has been on noninvasive ventilation for one hour. A new blood gas shows pH 7.24 and a rising carbon dioxide, and he is now drowsy. What should you do?",
    "options": {
      "A": "Call the ICU and attending now to discuss intubation and more ventilatory help",
      "B": "Increase sedation to help him tolerate the mask and recheck the gas in four hours",
      "C": "Remove the mask to see whether he improves breathing on his own",
      "D": "Switch to nasal cannula at 2 liters to avoid the mask's discomfort"
    },
    "answer": "A",
    "explanation": "Sedating a drowsy patient with rising carbon dioxide risks respiratory arrest. Removing the mask abandons the support he needs and will likely worsen the acidosis. Switching to low-flow oxygen provides no ventilatory support for a patient who is failing noninvasive ventilation.",
    "id": 38
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "After a rapid response on your patient, which note contains the most useful information?",
    "options": {
      "A": "Rapid response called, patient transferred to ICU, family notified",
      "B": "Patient became unstable, was treated by the rapid response team, and recovered without complications",
      "C": "Time and reason, findings, interventions with times, response, notifications, disposition",
      "D": "See the rapid response team's own note for all of the details of the event overnight"
    },
    "answer": "C",
    "explanation": "A short list of actions omits findings, timing, and the reasoning for the transfer. A summary saying the patient was treated without complications conveys no data. Referring readers to another note leaves your own role and decisions undocumented.",
    "id": 39
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "You are calling the GI consultant for a cirrhotic patient with hematemesis. Which content makes the call most effective?",
    "options": {
      "A": "A detailed account of the patient's drinking history over the past decade, including past hospital stays",
      "B": "A list of every laboratory test that has been ordered since admission",
      "C": "A request to be called back in the morning with a recommendation",
      "D": "Age, hemodynamics, hemoglobin trend, treatments started, and a request for urgent endoscopy"
    },
    "answer": "D",
    "explanation": "A long account of past drinking is background and does not state the urgency or the request. A full list of ordered tests buries the key data the consultant needs. Asking for a morning callback fails to communicate that a delay could be life threatening.",
    "id": 40
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "A nurse pages you at 2 a.m. for chest pressure in a 66 year old man two days after a hip replacement. Vital signs are stable. What is the most important first order?",
    "options": {
      "A": "A chest film and a stat call to radiology for the final read",
      "B": "A dose of intravenous morphine to ease pain while you travel to the ward",
      "C": "A 12-lead ECG within 10 minutes, with monitoring and IV access",
      "D": "A repeat set of vital signs one hour from now before any testing"
    },
    "answer": "C",
    "explanation": "A chest film is useful but cannot identify ST elevation, which determines whether the cath lab must be activated. Morphine can mask progression and does not address the cause. Waiting an hour before testing delays recognition of an infarct or embolus, which are time-sensitive.",
    "id": 41
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "A patient has chest pain and ST elevation in leads II, III, and aVF. Blood pressure is 82/50 and the lungs are clear. What is the best next step?",
    "options": {
      "A": "Give sublingual nitroglycerin 0.4 mg every 5 minutes to relieve the ongoing chest pain quickly",
      "B": "Avoid nitrates, check right-sided leads, give cautious fluid, activate the cath lab",
      "C": "Give a large dose of intravenous furosemide for presumed pulmonary edema",
      "D": "Order a stress test in the morning after the pain has resolved"
    },
    "answer": "B",
    "explanation": "Nitroglycerin can cause profound hypotension in an inferior infarct that involves the right ventricle. Furosemide reduces preload in a patient who depends on it and would worsen the low pressure. A stress test is contraindicated during an acute infarction and delays reperfusion.",
    "id": 42
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "A 70 year old with hypertension develops sudden tearing chest pain radiating to the back. Blood pressure is 190/100 in the right arm and 150/80 in the left. What is the right approach?",
    "options": {
      "A": "Suspect dissection, withhold anticoagulation, call rapid response, arrange CT angiography",
      "B": "Give aspirin and heparin immediately for presumed acute coronary syndrome",
      "C": "Give a sublingual nitroglycerin tablet, then recheck the blood pressure and pain in thirty minutes",
      "D": "Order a troponin and wait for the result before any further steps"
    },
    "answer": "A",
    "explanation": "Aspirin and heparin can worsen bleeding from a dissected aorta. Nitroglycerin alone without heart rate control can increase shear stress, and waiting delays the diagnosis. Waiting for a troponin result postpones imaging that is needed urgently, and troponin cannot exclude dissection.",
    "id": 43
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "A septic patient with chronic kidney disease has no chest pain, a normal ECG, and a single high-sensitivity troponin modestly above the cutoff. What is the best next step?",
    "options": {
      "A": "Start a heparin infusion and call for urgent cardiac catheterization",
      "B": "Dismiss the result because an elevated troponin has no meaning in kidney disease",
      "C": "Ignore the value since the ECG is normal and the patient has no pain",
      "D": "Repeat the troponin on schedule to see a rise or fall, and treat the sepsis"
    },
    "answer": "D",
    "explanation": "Starting anticoagulation and calling for catheterization treats a single value that has several nonthrombotic explanations and exposes the patient to bleeding. Dismissing the result discards useful information, since a rising pattern would change management. Ignoring the value because the ECG is normal fails to recognize that serial testing is needed.",
    "id": 44
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "A patient with chest pain has an oxygen saturation of 97 percent on room air and normal work of breathing. What is the best approach to oxygen?",
    "options": {
      "A": "Withhold oxygen, since saturation is normal and routine use is not helpful",
      "B": "Start 15 liters by nonrebreather mask to maximize oxygen delivery to the heart",
      "C": "Give 6 liters by face mask for the first hour as standard care for chest pain",
      "D": "Give oxygen only after the troponin result returns elevated on the second draw"
    },
    "answer": "A",
    "explanation": "A nonrebreather in a patient with normal saturation offers no proven benefit and may increase oxidative injury. A fixed dose of oxygen for an hour is not supported when saturation is normal. Tying oxygen to a troponin result misses the actual indication, which is hypoxemia or distress.",
    "id": 45
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "A patient with ongoing ischemic-type chest pain and a blood pressure of 130/80 took sildenafil 8 hours ago for erectile dysfunction. Which management is correct?",
    "options": {
      "A": "Give sublingual nitroglycerin and monitor the blood pressure for one hour",
      "B": "Give nitroglycerin at half the usual dose, which removes the interaction risk",
      "C": "Give a nitroglycerin infusion because the intravenous route avoids the interaction",
      "D": "Avoid all nitrates for at least 24 hours and use other measures"
    },
    "answer": "D",
    "explanation": "Sublingual nitroglycerin with recent sildenafil can cause severe, prolonged hypotension. A lower dose does not remove the interaction and the half-life is unchanged. An intravenous nitrate acts through the same pathway and carries the same risk.",
    "id": 46
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "A patient two days after surgery has pleuritic chest pain, heart rate 118, saturation 90 percent, and a swollen left calf. The ECG shows sinus tachycardia only. What is the best action?",
    "options": {
      "A": "Treat as reflux, give an antacid, and reassess the patient at morning rounds",
      "B": "Suspect pulmonary embolism, anticoagulate if safe, and arrange imaging",
      "C": "Give a sedative for anxiety and recheck the vital signs again in two hours",
      "D": "Order a stress test to look for coronary disease before any further treatment"
    },
    "answer": "B",
    "explanation": "Treating as reflux ignores a high-risk picture with hypoxia and a swollen calf. Sedation can mask worsening hypoxemia and delays the diagnosis. A stress test is not appropriate in a patient with possible embolism and hypoxia and does not address the likely cause.",
    "id": 47
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "Thirty minutes after a central line is placed in the left subclavian vein, a patient has sudden dyspnea, systolic pressure 70, absent left breath sounds, and distended neck veins. What should you do?",
    "options": {
      "A": "Order a portable chest film and wait for the radiologist's read of the result",
      "B": "Give a fluid bolus and recheck the blood pressure in 15 minutes before acting",
      "C": "Do immediate needle decompression of the left chest, then place a chest tube",
      "D": "Remove the line and apply a pressure dressing to the insertion site, then observe"
    },
    "answer": "C",
    "explanation": "Waiting for the film wastes minutes in a patient who is peri-arrest from a tension physiology. A fluid bolus may give brief help but does not relieve the pressure on the heart. Removing the line and applying a dressing does not treat the trapped air.",
    "id": 48
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "An ECG shows diffuse concave ST elevation with PR depression, and the pain is relieved by sitting forward. Which approach is most appropriate?",
    "options": {
      "A": "Suspect pericarditis, check echo for effusion, and plan anti-inflammatory therapy",
      "B": "Activate the cath lab at once because any ST elevation means a coronary occlusion",
      "C": "Start anticoagulation with a heparin infusion to treat the pericardial inflammation",
      "D": "Treat as a panic attack and give a benzodiazepine for relief of the symptoms"
    },
    "answer": "A",
    "explanation": "Diffuse, concave elevation with PR depression is not a regional occlusion pattern, so immediate catheterization is not usually needed. Heparin can increase the risk of bleeding into an inflamed pericardium. A benzodiazepine does not treat the cause and can hide worsening features.",
    "id": 49
  },
  {
    "domain": "cardiovascular",
    "chapter": 5,
    "question": "A patient has ongoing chest pain after three nitroglycerin doses, new ST depression in V4 through V6, a rising troponin, and a stable blood pressure. What is the best next step?",
    "options": {
      "A": "Reassure the patient firmly and plan to recheck the ECG at morning rounds with the day team",
      "B": "Give a sleep aid and order a repeat troponin to be drawn at 8 a.m. tomorrow",
      "C": "Treat as NSTE-ACS: aspirin, call cardiology, monitored bed, anticoagulation per protocol",
      "D": "Order outpatient stress testing to be done after the patient has been discharged home"
    },
    "answer": "C",
    "explanation": "Reassurance and a morning recheck leaves a patient with ongoing ischemia and a rising troponin without treatment. A sleep aid and a delayed troponin ignores active injury. Outpatient testing after discharge is the wrong time frame for a patient who is having an acute event now.",
    "id": 50
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "At 2 a.m. a 68-year-old man with pneumonia is in atrial fibrillation at 140 beats per minute. His blood pressure is 128/78, he is talking comfortably, and he has no known heart failure and clear lungs. Which is the best first step in management?",
    "options": {
      "A": "Give IV diltiazem 0.25 mg/kg over 2 minutes with continuous blood pressure monitoring",
      "B": "Perform immediate synchronized cardioversion at 200 J after sedation because the rate exceeds 130 beats per minute",
      "C": "Give adenosine 12 mg by rapid IV push to unmask flutter waves and slow the ventricular rate",
      "D": "Hold all rate control medications until an echocardiogram and thyroid studies return the next morning"
    },
    "answer": "A",
    "explanation": "Immediate shock is reserved for patients whose pressure, mentation, chest pain, or lung function is failing because of the rhythm, and this man has none of those problems. Adenosine briefly blocks the AV node and may reveal flutter, but it does not provide sustained rate control in fibrillation, so the rate returns within seconds. Waiting until morning leaves a patient with a rate of 140 and an active infection exposed to hours of tachycardia, and the missing tests do not change the first move in a stable patient with preserved pump function.",
    "id": 51
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "A nurse pages you about a 71-year-old man with a prior myocardial infarction. Telemetry shows a regular wide-complex tachycardia at 170. His blood pressure is 82/50, he is confused, and his skin is clammy. What is the next step?",
    "options": {
      "A": "Give adenosine 6 mg rapid IV push, then 12 mg if the rhythm persists",
      "B": "Start synchronized cardioversion at 100 J and call the rapid response team",
      "C": "Give amiodarone 150 mg IV over 10 minutes and recheck the rhythm and pressure in thirty minutes",
      "D": "Give diltiazem 0.25 mg/kg IV and reassess the pressure after the infusion has finished"
    },
    "answer": "B",
    "explanation": "Adenosine is not a treatment for ventricular tachycardia and wastes minutes in a patient who is already in shock. Amiodarone is a reasonable drug for a stable patient, but a confused and hypotensive patient needs the shock now, with the drug as an adjunct afterward if the rhythm returns. Diltiazem is dangerous in a wide-complex rhythm of unknown origin because it can drop the pressure further and precipitate arrest, and it does nothing for ventricular tachycardia.",
    "id": 52
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "A 79-year-old woman is found drowsy. Telemetry shows complete heart block with a wide escape rhythm at 34 beats per minute. Her blood pressure is 78/40, potassium is 4.2, and she takes no rate-slowing drugs. What is the most appropriate immediate action?",
    "options": {
      "A": "Order a stat echocardiogram and wait for the cardiology consultant to review it before acting on the rhythm",
      "B": "Start amiodarone 150 mg IV over 10 minutes and repeat the 12-lead ECG afterward",
      "C": "Hold her morning medications and recheck the heart rate and pressure after one hour",
      "D": "Place pacing pads, give atropine 1 mg IV, and pace if there is no response"
    },
    "answer": "D",
    "explanation": "An echocardiogram does not treat a heart rate of 34 and a pressure of 78, and waiting for a consultant leaves her in shock. Amiodarone slows conduction and may deepen the block, so it is the wrong direction in a patient who needs a faster rate. Holding the morning medications and waiting an hour does not address a patient who is hypotensive and drowsy now, and she takes no rate-slowing drugs in any case.",
    "id": 53
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "A 52-year-old woman on the ward has a narrow regular tachycardia at 180 that started abruptly. She is comfortable, and her blood pressure is 118/70. A large IV is in her antecubital vein. Which approach is best?",
    "options": {
      "A": "Perform synchronized cardioversion at 200 J immediately because the heart rate exceeds 170 beats per minute",
      "B": "Give adenosine 12 mg as the first dose, using the smallest vein available for the infusion",
      "C": "Try a modified Valsalva maneuver, then give adenosine 6 mg by rapid push with a saline flush",
      "D": "Start amiodarone 300 mg IV bolus followed by a continuous infusion to prevent recurrence"
    },
    "answer": "C",
    "explanation": "Shock is reserved for instability, and this patient is comfortable with a normal pressure, so a lower-risk approach is available first. Starting adenosine at 12 mg skips the usual first dose, and a small distal vein destroys the drug before it reaches the heart. A large amiodarone bolus is not first-line for reentrant supraventricular tachycardia and carries risks of hypotension and delayed effect without addressing the reentry circuit.",
    "id": 54
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "A 66-year-old man with known heart failure and an ejection fraction of 20 percent is in atrial fibrillation at 150. He has crackles to the midlung and a blood pressure of 100/60. Which rate control choice is safest?",
    "options": {
      "A": "Diltiazem 0.25 mg/kg IV over 2 minutes with repeat dosing as needed for rate control",
      "B": "Metoprolol 10 mg IV push, repeated every 5 minutes until the rate falls below 110",
      "C": "Verapamil 5 mg IV over 2 minutes, with calcium on standby in case the pressure falls further",
      "D": "Amiodarone 150 mg IV over 10 minutes, then an infusion, avoiding diltiazem"
    },
    "answer": "D",
    "explanation": "Diltiazem is a negative inotrope that can precipitate cardiogenic shock in a patient with a severely reduced ejection fraction and pulmonary congestion. A large IV beta-blocker dose in decompensated failure can also depress contractility and drop the pressure. Verapamil shares the negative inotropic risk of diltiazem and has no advantage in this patient, even with calcium nearby.",
    "id": 55
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "Telemetry shows 12 beats of wide-complex tachycardia at 180 that stopped by itself. The patient is asymptomatic with normal vital signs. Potassium is 3.1 mEq/L and magnesium is 1.4 mg/dL. What is the best plan?",
    "options": {
      "A": "Get a 12-lead ECG, replace potassium and magnesium, and review QT-prolonging drugs",
      "B": "Give amiodarone 150 mg IV over 10 minutes and transfer the patient to the ICU immediately",
      "C": "Dismiss the event as artifact because the patient has no symptoms and normal vital signs now",
      "D": "Perform elective synchronized cardioversion at 100 J to prevent the rhythm from recurring tonight"
    },
    "answer": "A",
    "explanation": "An amiodarone bolus and ICU transfer are more than a brief, self-terminating run in a stable patient needs, and amiodarone can lengthen the QT in a patient who may have a repolarization problem. Calling a documented run artifact because the patient feels fine ignores the low potassium and magnesium that make sustained arrhythmia more likely. Cardioversion of a rhythm that is no longer present has no target and carries risk.",
    "id": 56
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "A patient on a QT-prolonging antibiotic has a polymorphic wide tachycardia with a twisting axis. He is awake, with a blood pressure of 100/60, and pads are in place. What should you give first?",
    "options": {
      "A": "Procainamide at 20 mg per minute until the rhythm converts or the QRS widens markedly",
      "B": "Amiodarone 150 mg IV over 10 minutes followed by a continuous maintenance infusion",
      "C": "Adenosine 6 mg by rapid IV push followed immediately by a saline flush",
      "D": "Magnesium sulfate 2 g IV over 15 minutes with the defibrillator at the bedside"
    },
    "answer": "D",
    "explanation": "Procainamide prolongs the QT interval and can worsen torsades de pointes. Amiodarone also lengthens repolarization and is generally avoided in this rhythm, even though it is a standard drug for monomorphic ventricular tachycardia. Adenosine blocks AV nodal conduction and has no role in a ventricular rhythm driven by delayed repolarization.",
    "id": 57
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "A 58-year-old man is sleeping when the monitor alarms at a heart rate of 44. On waking he feels well. His blood pressure is 130/78, and he has no chest pain or breathlessness. What is the best response?",
    "options": {
      "A": "Give atropine 1 mg IV immediately to bring the rate above 60 beats per minute",
      "B": "Begin transcutaneous pacing at a rate of 70 to protect him against progression of the block",
      "C": "Confirm he is symptom free, review slowing drugs and electrolytes, and give no atropine",
      "D": "Start a dopamine infusion at 5 mcg/kg/min and move him to a higher-acuity bed"
    },
    "answer": "C",
    "explanation": "Atropine treats a slow rate that is causing symptoms or poor perfusion, and this patient has neither. Pacing is a painful and invasive therapy for an unstable rhythm and is not indicated for an asymptomatic man with a normal pressure. Dopamine is a vasoactive infusion for a patient whose slow rate is causing shock and would add risk without benefit here.",
    "id": 58
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "A patient with narrow regular tachycardia at 190 received adenosine 6 mg rapid push through a proper antecubital line with a flush, and the rhythm did not change. She remains stable. What is the next step?",
    "options": {
      "A": "Give 12 mg by rapid push with a saline flush, and repeat once if needed",
      "B": "Give 18 mg by rapid push, because 6 mg did not produce any pause",
      "C": "Start amiodarone 300 mg IV bolus because adenosine has failed at the first dose",
      "D": "Perform synchronized cardioversion at 200 J immediately despite a stable blood pressure"
    },
    "answer": "A",
    "explanation": "The standard escalation is a single larger dose, and jumping to an 18 mg dose is not part of the protocol and increases the risk of prolonged asystole and bronchospasm. Amiodarone is not the next step after a single failed adenosine dose in a stable patient, because the second dose has not yet been tried. Shock is reserved for patients whose rhythm is causing instability.",
    "id": 59
  },
  {
    "domain": "cardiovascular",
    "chapter": 6,
    "question": "A stable patient with new atrial fibrillation of unknown onset has a rate that fell from 160 to 100 after IV diltiazem. A resident suggests cardioverting tonight. What is the best response?",
    "options": {
      "A": "Cardiovert tonight because the rate is now controlled and waiting adds more risk than benefit",
      "B": "Avoid cardioversion without a transesophageal echocardiogram or three weeks of anticoagulation",
      "C": "Give amiodarone tonight to convert the rhythm chemically since this carries no stroke risk",
      "D": "Stop rate control and wait for spontaneous conversion because drugs increase the risk of embolism"
    },
    "answer": "B",
    "explanation": "A controlled rate removes the urgency, which makes tonight a poor time to convert a rhythm of unknown duration with a possible atrial clot. Chemical conversion carries the same embolic risk as electrical conversion, so the claim that it is safe is false. Stopping rate control to wait leaves the patient exposed to rapid rates and does not reduce embolic risk; rate-control drugs do not cause clots.",
    "id": 60
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "A nurse reports an automated blood pressure of 78/44 in a 45-year-old man who is sitting up, eating, and talking. His heart rate is 72, his skin is warm, and he has a strong radial pulse. What is the best first step?",
    "options": {
      "A": "Give a 1 liter crystalloid bolus immediately and recheck the automated pressure afterward",
      "B": "Repeat a manual pressure with a proper cuff on the other arm and assess perfusion",
      "C": "Start norepinephrine through a peripheral line and call the ICU team to accept him",
      "D": "Activate a cardiac arrest call because a systolic pressure below 80 requires full resuscitation"
    },
    "answer": "B",
    "explanation": "A large bolus treats a number that may be an artifact and could harm a man who looks perfectly well. A vasopressor and ICU consultation are far out of proportion to a patient with warm skin, a strong radial pulse, and normal mentation. Calling an arrest for a talking, eating patient with a pulse misuses the team and has no relationship to the clinical picture.",
    "id": 61
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "An 80 kg woman with pneumonia has a blood pressure of 82/46, a heart rate of 120, and a lactate of 4.8 mmol/L. Her lungs are no wetter than at admission and she has no heart failure. What is the best fluid plan?",
    "options": {
      "A": "Give a single 250 mL bolus and stop because older patients tolerate fluids poorly",
      "B": "Start a norepinephrine infusion on the ward before giving any crystalloid at all",
      "C": "Draw blood cultures and wait for the results before giving any antibiotics or fluids",
      "D": "Give about 30 mL/kg of balanced crystalloid in boluses with reassessment"
    },
    "answer": "D",
    "explanation": "A single small bolus underdoses a septic patient with a lactate above 4 and no sign of fluid intolerance. A vasopressor before volume is not standard and a ward is rarely equipped to run it safely. Waiting for culture results delays both antibiotics and fluids by days, when cultures should be drawn quickly and treatment started within the hour.",
    "id": 62
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "A 69-year-old man has a blood pressure of 80/50 with cold, clammy skin, distended neck veins, and crackles to the midlung. An ECG shows new anterior ST elevation. What is the most appropriate management?",
    "options": {
      "A": "Give a 30 mL/kg crystalloid bolus over 30 minutes to raise the filling pressure",
      "B": "Give furosemide 80 mg IV and wait to see whether the pressure improves on its own",
      "C": "Avoid a large bolus; call rapid response and cardiology for urgent reperfusion",
      "D": "Start a nitroglycerin infusion to offload the heart and improve coronary perfusion promptly tonight"
    },
    "answer": "C",
    "explanation": "A large bolus in a wet patient with cardiogenic shock can worsen pulmonary edema and does nothing for the occluded artery. A diuretic lowers the preload further in a hypotensive patient whose pressure is already critically low. Nitroglycerin is a vasodilator and can drop the pressure into collapse in a patient who is already in shock.",
    "id": 63
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "Two hours after a central line was placed, a patient is hypotensive at 70/40 and hypoxic. Breath sounds are absent on the left, neck veins are distended, and the trachea is shifting right. What should you do next?",
    "options": {
      "A": "Order a portable chest film and wait for the radiology read before any intervention",
      "B": "Give a 2 liter fluid bolus to restore the pressure and then reassess the lungs",
      "C": "Start a dopamine infusion and recheck the pressure after the infusion reaches its full dose today",
      "D": "Decompress the left chest now by needle or finger thoracostomy, then place a chest tube"
    },
    "answer": "D",
    "explanation": "Waiting for a film delays a lifesaving decompression in a clinical diagnosis of tension physiology. Fluids may transiently raise the pressure but do not relieve the obstruction to venous return. A vasopressor infusion treats the pressure rather than the trapped air and loses precious time.",
    "id": 64
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "Ten minutes after an IV antibiotic starts, a woman has hives, wheezing, and a blood pressure of 74/40. Which is the correct first drug and route?",
    "options": {
      "A": "Diphenhydramine 50 mg IV push to block histamine and stop the hives quickly",
      "B": "Methylprednisolone 125 mg IV to reduce the late-phase allergic response and wheeze",
      "C": "Epinephrine 0.5 mg IM into the anterolateral thigh, repeated every 5 to 15 minutes",
      "D": "Epinephrine 1 mg IV push, the same dose used for cardiac arrest, repeated every 3 minutes"
    },
    "answer": "C",
    "explanation": "An antihistamine relieves itching but does not reverse airway swelling or shock, and giving it first delays the drug that does. A steroid acts over hours and has no effect on the immediate life threat. The cardiac arrest dose given as an IV push is far too large for a patient with a pulse and risks arrhythmia and severe hypertension.",
    "id": 65
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "A patient on a heparin infusion has a heart rate of 124, a blood pressure of 84/52, and flank pain. Hemoglobin has fallen from 10.2 to 6.9 g/dL. What is the best management?",
    "options": {
      "A": "Transfuse crossmatched blood by large-bore access, limit crystalloid, and stop heparin",
      "B": "Give 3 liters of normal saline rapidly and repeat the hemoglobin level in six hours",
      "C": "Start norepinephrine alone and continue the heparin infusion to treat the underlying clot now",
      "D": "Give a diuretic to offload fluid and then order an abdominal CT scan in the morning"
    },
    "answer": "A",
    "explanation": "Large crystalloid volumes dilute clotting factors and do not carry oxygen, and waiting six hours risks death in a bleeding patient. A vasopressor alone does not replace lost blood and continuing the anticoagulant feeds the hemorrhage. A diuretic worsens an already depleted circulation and delaying imaging leaves the source unknown.",
    "id": 66
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "A woman on prednisone 20 mg daily for six months missed doses while vomiting. She is now at 78/42 with a sodium of 128 and a potassium of 4.3. What is the most appropriate treatment?",
    "options": {
      "A": "Send a random cortisol and withhold any treatment until the result returns in the morning hours",
      "B": "Start norepinephrine alone and avoid steroids because she may be septic",
      "C": "Give hydrocortisone 100 mg IV after drawing labs, plus IV crystalloid",
      "D": "Give fludrocortisone by mouth and recheck the pressure and sodium in several hours"
    },
    "answer": "C",
    "explanation": "Waiting for a cortisol result in a hypotensive patient with low sodium and long-term steroid use risks a preventable death, since treatment should not wait for confirmation. A vasopressor alone will respond poorly without the missing hormone and withholding steroids from a long-term user is dangerous even if infection is present. Fludrocortisone is a slow oral mineralocorticoid and cannot restore the pressure of a patient in crisis.",
    "id": 67
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "A nurse says a patient's pressure is \"fine at 98 systolic,\" but the heart rate is 112 and the patient has just become restless. How should you interpret this?",
    "options": {
      "A": "The pressure is above 90, so no evaluation is needed until the systolic pressure falls further",
      "B": "The patient is probably in pain, so give an opioid and recheck in one hour",
      "C": "The shock index is under 1.0, which excludes any significant volume loss",
      "D": "The shock index is about 1.14, suggesting compensated shock that needs evaluation"
    },
    "answer": "D",
    "explanation": "Waiting for the pressure to fall misses early compensated shock, since heart rate rises before the pressure does. An opioid in a restless, tachycardic patient with possible bleeding can mask the picture and lower the pressure further. The value actually exceeds 1.0, so the claim that volume loss is excluded is both arithmetically and clinically wrong.",
    "id": 68
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "After 30 mL/kg of crystalloid, a septic patient has a blood pressure of 80/40 with a MAP of 53, and a lactate of 5.1 mmol/L. The lungs remain clear. What is the next step?",
    "options": {
      "A": "Start norepinephrine, aim for a MAP of at least 65, and transfer to the ICU",
      "B": "Give another 3 liters of crystalloid before considering any vasopressor at all",
      "C": "Start phenylephrine as first-line therapy and stop all further fluid permanently",
      "D": "Give epinephrine 1 mg IV push every 3 minutes until the pressure normalizes"
    },
    "answer": "A",
    "explanation": "Further large boluses after a full resuscitation risk fluid overload without raising the pressure, and the persistent hypotension now calls for a vasopressor. Phenylephrine is not the first-line agent in septic shock and ending fluids entirely is not required. A cardiac arrest dose of epinephrine given repeatedly would cause dangerous hypertension and arrhythmia in a patient with a pulse.",
    "id": 69
  },
  {
    "domain": "cardiovascular",
    "chapter": 7,
    "question": "A patient with heart failure and COPD has received 2 liters for hypotension. The pressure is 86/50, and new crackles and a rising respiratory rate have appeared. What is the best next step?",
    "options": {
      "A": "Continue 1 liter boluses until the systolic pressure exceeds 100 and the lungs sound clear",
      "B": "Stop boluses, test fluid responsiveness with a leg raise or ultrasound, and call the ICU",
      "C": "Give furosemide 40 mg IV and continue to observe the patient on the ward",
      "D": "Start a dobutamine infusion on the ward and reduce the oxygen to prevent CO2 retention"
    },
    "answer": "B",
    "explanation": "More fluid after crackles and a rising respiratory rate would push the patient into pulmonary edema. A diuretic in a hypotensive patient without a clear diagnosis may drop the pressure further and delays the evaluation. An inotrope infusion needs ICU monitoring and cutting the oxygen in a patient who is becoming hypoxic is unsafe.",
    "id": 70
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "A 72-year-old woman has a blood pressure of 214/118 at 2 a.m. She has no headache, chest pain, dyspnea, or confusion, and her neurologic exam is normal. Her home medicines were not ordered on admission. What is the best management?",
    "options": {
      "A": "Give hydralazine 20 mg IV push and repeat in fifteen minutes until the systolic is below 160",
      "B": "Give sublingual nifedipine 10 mg to lower the pressure within the next thirty minutes",
      "C": "Resume her home oral antihypertensives and treat causes, with no IV push",
      "D": "Start a nicardipine infusion on the ward and aim for a normal pressure by morning"
    },
    "answer": "C",
    "explanation": "Repeated IV hydralazine in an asymptomatic patient produces unpredictable drops and has no outcome benefit. Immediate-release sublingual nifedipine causes abrupt and uncontrolled falls in pressure and has been linked to stroke and myocardial infarction. An infusion belongs to a true emergency in an ICU, and a normal pressure by morning is a target that is too fast for a chronically hypertensive patient.",
    "id": 71
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "A 58-year-old man has a pressure of 230/130, severe headache, confusion, and blurred vision. Fundoscopy shows papilledema, and there is no focal weakness. What is the most appropriate plan?",
    "options": {
      "A": "Give oral amlodipine 10 mg and recheck the pressure in the morning at rounds",
      "B": "Give a single dose of IV hydralazine 10 mg and observe on the ward",
      "C": "Lower the pressure to a normal range within thirty minutes using IV labetalol pushes",
      "D": "Transfer to the ICU for nicardipine, lowering the MAP by no more than 25 percent"
    },
    "answer": "D",
    "explanation": "Oral therapy with morning recheck is far too slow for a patient with hypertensive encephalopathy and papilledema. A single hydralazine push is unpredictable and not appropriate for emergency control in a monitored setting. Normalizing the pressure within thirty minutes overshoots the safe reduction and can cause cerebral and renal ischemia in a chronically hypertensive patient.",
    "id": 72
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "A patient has acute right-sided weakness and aphasia, with onset one hour ago. The pressure is 198/104. Thrombolysis is not planned. What is the right approach to blood pressure?",
    "options": {
      "A": "Give IV labetalol to bring the pressure below 140 systolic within an hour",
      "B": "Avoid lowering unless the pressure exceeds 220/120, and call the stroke team",
      "C": "Give sublingual nifedipine to reduce the pressure before the stroke team arrives",
      "D": "Start nitroprusside at once to protect the ischemic brain from further injury"
    },
    "answer": "B",
    "explanation": "Aggressive reduction in acute ischemic stroke can reduce flow to the penumbra and enlarge the infarct. Sublingual nifedipine causes abrupt falls in pressure and is specifically hazardous in stroke. Nitroprusside is an ICU infusion that drops pressure sharply and has no role in a permissive-hypertension strategy at this level.",
    "id": 73
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "A 63-year-old man has sudden tearing chest pain radiating to the back. His pressure is 190/100 in the right arm and 150/80 in the left, and his heart rate is 105. What is the best first medication step?",
    "options": {
      "A": "Sublingual nitroglycerin alone, repeated every five minutes until the pain resolves",
      "B": "Oral hydralazine 50 mg and a repeat pressure check in one hour on the ward",
      "C": "Aspirin 325 mg and a heparin infusion for presumed acute coronary syndrome and cath lab activation",
      "D": "IV esmolol or labetalol to lower rate and pressure, while arranging CT angiography"
    },
    "answer": "D",
    "explanation": "A vasodilator without a beta-blocker raises heart rate and aortic shear stress and can worsen a dissection. Oral hydralazine is slow and produces reflex tachycardia, and waiting an hour is unsafe. Aspirin and heparin treat coronary thrombosis and could be harmful in a patient whose picture suggests an aortic tear.",
    "id": 74
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "A patient on post-operative day zero after hernia repair has a pressure of 188/102 and rates pain as 9 out of 10. There are no neurologic or cardiac symptoms. What is the best first action?",
    "options": {
      "A": "Give hydralazine 10 mg IV now and repeat in 20 minutes if the pressure stays high",
      "B": "Treat the pain, check for urinary retention, and recheck the pressure after rest",
      "C": "Give clonidine 0.3 mg orally as a loading dose to prevent further elevation",
      "D": "Give sublingual nifedipine and notify the surgical team about the reading"
    },
    "answer": "B",
    "explanation": "Pain is the likely driver, so an IV vasodilator may drop the pressure below baseline once the pain is treated. A large clonidine loading dose causes sedation and rebound hypertension later. Sublingual nifedipine causes abrupt unpredictable falls and is not an acceptable ward treatment.",
    "id": 75
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "On hospital day two, a man with daily heavy alcohol use has a pressure of 200/110, a heart rate of 122, a tremor, and drenching sweats. What should come first?",
    "options": {
      "A": "Treat alcohol withdrawal with benzodiazepines per protocol, then reassess the pressure",
      "B": "Give labetalol 20 mg IV and repeat until the pressure is under 160 systolic",
      "C": "Give IV hydralazine and hold all sedatives to avoid masking the neurologic exam",
      "D": "Start a nicardipine infusion and transfer him to the ICU for strict blood pressure control"
    },
    "answer": "A",
    "explanation": "Antihypertensive drugs treat only the number, while the adrenergic surge comes from the withdrawal, and a vasodilator leaves the seizure risk untouched. Withholding sedatives in withdrawal allows progression to seizures and delirium tremens. An ICU infusion is unnecessary until the withdrawal is treated and the pressure is shown to remain high.",
    "id": 76
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "A nurse asks for IV labetalol 20 mg because a patient's systolic is 196 and he has no symptoms. He has had hypertension for 20 years. What best explains why you decline?",
    "options": {
      "A": "Labetalol is contraindicated in any patient with hypertension of long duration",
      "B": "The patient should receive hydralazine rather than labetalol in every single asymptomatic case",
      "C": "Chronic hypertension shifts autoregulation, so a rapid fall can cut brain and kidney flow",
      "D": "Intravenous drugs are never used in hospitals unless the pressure exceeds 260 systolic"
    },
    "answer": "C",
    "explanation": "Labetalol is a legitimate drug and long-standing hypertension is not a contraindication to it, so the problem is the setting and speed. Hydralazine is not better and has a more unpredictable effect. IV drugs are used in true emergencies at far lower pressures, so no fixed threshold of 260 exists.",
    "id": 77
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "A dialysis patient missed his last session. His pressure is 190/108, he has a 4 kg weight gain and mild leg edema, and no chest pain or neurologic symptoms. What is the most effective plan?",
    "options": {
      "A": "Give IV hydralazine every 20 minutes until the systolic pressure is below 160",
      "B": "Call nephrology for urgent dialysis, since volume overload is driving the pressure",
      "C": "Start a labetalol infusion and hold fluids until the morning laboratory results return",
      "D": "Give sublingual nifedipine and send him home for outpatient dialysis in two days"
    },
    "answer": "B",
    "explanation": "Repeated vasodilator doses will not remove the excess sodium and water that cause the pressure. An infusion on the ward is not needed and waiting for morning labs delays the correct treatment. Sublingual nifedipine is hazardous, and discharging a volume-overloaded patient who missed dialysis risks pulmonary edema and hyperkalemia.",
    "id": 78
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "A patient is NPO and his home clonidine 0.3 mg twice daily has not been given for 36 hours. He now has a pressure of 210/120, a heart rate of 112, sweating, and anxiety. What is best?",
    "options": {
      "A": "Give metoprolol 5 mg IV alone, repeated every five minutes until the heart rate slows",
      "B": "Give hydralazine 10 mg IV and keep clonidine held to avoid sedation",
      "C": "Restart his clonidine at a dose he can take with sips and monitor closely",
      "D": "Wait until morning because withdrawal syndromes resolve without treatment within a day"
    },
    "answer": "C",
    "explanation": "A beta-blocker alone in clonidine withdrawal leaves alpha stimulation unopposed and can raise the pressure further. Continuing to hold clonidine keeps the withdrawal going, and hydralazine treats only the number. Rebound after clonidine withdrawal can be severe and does not reliably resolve without treatment.",
    "id": 79
  },
  {
    "domain": "cardiovascular",
    "chapter": 8,
    "question": "You are writing orders for a patient who is on the ward with chronic hypertension. Which order best reflects safe practice for elevated pressures?",
    "options": {
      "A": "Notify the provider for symptoms or two severe readings after rest",
      "B": "Give hydralazine 10 mg IV automatically for any systolic pressure above 160",
      "C": "Give labetalol 20 mg IV automatically for any diastolic pressure above 100",
      "D": "Give clonidine 0.2 mg orally automatically whenever the pressure exceeds 180"
    },
    "answer": "A",
    "explanation": "An automatic IV vasodilator order treats isolated numbers and exposes patients to precipitous drops without proof of benefit. An automatic IV beta-blocker order carries similar risks and ignores heart rate and conduction problems. Automatic oral clonidine invites sedation and rebound and does not address pain, retention, or missed medications.",
    "id": 80
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "A 71-year-old man with known heart failure has a respiratory rate of 32, an oxygen saturation of 84 percent, a blood pressure of 168/94, and diffuse crackles. Which is the best initial management?",
    "options": {
      "A": "Sit him upright, start noninvasive ventilation, give nitroglycerin and IV furosemide",
      "B": "Give morphine 4 mg IV for distress and a 500 mL saline bolus to support his pressure",
      "C": "Wait for the BNP and chest film result before giving any treatment, to avoid misdiagnosis",
      "D": "Give a nebulized albuterol treatment and observe whether his wheezing improves in thirty minutes"
    },
    "answer": "A",
    "explanation": "Morphine is no longer recommended routinely because it is associated with more intubation, and a saline bolus pours more fluid into already flooded lungs. Waiting for test results delays treatment of a patient who is hypoxic and in respiratory distress, and the picture is clear enough to treat. Wheezing in this setting comes from congestion, so a bronchodilator alone will not correct the underlying problem.",
    "id": 81
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "A patient with pulmonary edema takes furosemide 40 mg orally each day at home. He has not received a diuretic in the hospital. What is the best first IV dose?",
    "options": {
      "A": "Furosemide 10 mg IV, since lower doses are safer for the kidneys",
      "B": "Furosemide 80 mg IV, which is within 1 to 2.5 times the home oral dose",
      "C": "Furosemide 20 mg IV, because IV and oral doses are approximately equal in potency",
      "D": "Furosemide 400 mg IV, to guarantee a diuretic response in the first hour"
    },
    "answer": "B",
    "explanation": "A dose lower than the home oral dose is unlikely to overcome diuretic resistance in a patient already on a loop agent. An equal-potency assumption ignores the fact that oral absorption is incomplete and congested gut absorption is worse, which is why IV dosing should be at least equal to the oral dose and usually higher. A massive dose risks ototoxicity and volume depletion, and escalation by response is the safer way.",
    "id": 82
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "A 60-year-old man has flash pulmonary edema with a pressure of 204/112. He took sildenafil three hours ago for erectile dysfunction. What is the best approach?",
    "options": {
      "A": "Give nitroglycerin 0.4 mg sublingually anyway, because the pressure is high",
      "B": "Give half of the usual nitroglycerin paste dose to reduce the interaction risk with sildenafil",
      "C": "Withhold nitroglycerin, use noninvasive ventilation and IV furosemide, and call the ICU",
      "D": "Give morphine 4 mg IV and a fluid bolus to protect against a nitrate drop"
    },
    "answer": "C",
    "explanation": "Combining a nitrate with a recent phosphodiesterase-5 inhibitor can cause profound hypotension, and a high starting pressure does not remove that risk. A smaller nitrate dose still carries the interaction, and the safe window is 24 hours for sildenafil. Morphine and a bolus add harm in pulmonary edema and do nothing to relieve the vascular shift driving it.",
    "id": 83
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "A 68-year-old woman has crackles, distended neck veins, cool mottled skin, and a pressure of 82/50. She is confused, and her ECG shows no acute ST elevation. What is the best next step?",
    "options": {
      "A": "Give nitroglycerin 0.4 mg sublingually and furosemide 80 mg IV, then reassess her in thirty minutes",
      "B": "Give a 1 liter bolus to improve her filling pressure and urine output",
      "C": "Start metoprolol 5 mg IV to slow her heart rate and reduce oxygen demand",
      "D": "Avoid vasodilators and big fluid loads, call rapid response, and arrange ICU inotrope support"
    },
    "answer": "D",
    "explanation": "Nitroglycerin lowers the pressure further in a patient who is already in shock, and aggressive diuresis may not work with poor renal perfusion. A liter of fluid floods lungs that are already wet. A beta-blocker depresses contractility in a pump that is failing and can precipitate collapse.",
    "id": 84
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "Two hours after furosemide 40 mg IV, a patient with pulmonary edema has made 40 mL of urine. Spot urine sodium is 35 mEq/L. Her pressure is 128/72. What is the best next step?",
    "options": {
      "A": "Continue the same dose every 12 hours and review the response again at morning rounds",
      "B": "Stop the diuretic and give a fluid bolus because the kidneys are failing",
      "C": "Double the IV loop diuretic dose, recheck in 2 hours, and involve the attending",
      "D": "Give morphine 2 mg IV to ease breathing and delay further diuretic dosing"
    },
    "answer": "C",
    "explanation": "An inadequate response at two hours calls for escalation, not repeating the same dose overnight. Stopping the diuretic and giving fluid worsens congestion in a patient whose pressure is acceptable. Morphine does not treat the congestion and may increase the need for ventilation.",
    "id": 85
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "A 54-year-old man with a body mass index of 42 has dyspnea, orthopnea, and leg edema. His BNP is 180 pg/mL. What is the best interpretation?",
    "options": {
      "A": "A BNP below 400 excludes heart failure, so look for pneumonia only",
      "B": "A BNP of 180 confirms mild heart failure and no further testing or imaging is needed tonight",
      "C": "BNP is unreliable in anyone over 50, so it should be ignored completely",
      "D": "Obesity lowers BNP, so 180 does not exclude heart failure; use exam and ultrasound"
    },
    "answer": "D",
    "explanation": "A threshold of 400 is not an exclusion rule, and the usual rule-out value is below 100. The result alone cannot confirm or exclude anything, and treating a number as a verdict ignores the clinical picture. Age affects the value but does not make it useless, and obesity is the specific reason this result must be read cautiously.",
    "id": 86
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "A 76-year-old woman has atrial fibrillation at 172, pulmonary edema, an oxygen saturation of 86 percent, and a pressure of 90/56. What is the best plan?",
    "options": {
      "A": "Prepare synchronized cardioversion with ICU support and start noninvasive ventilation",
      "B": "Give diltiazem 20 mg IV to slow the rate, then reassess her pressure and rhythm in 15 minutes",
      "C": "Give metoprolol 10 mg IV push to reduce the heart rate and oxygen demand",
      "D": "Wait for a transesophageal echocardiogram before any rhythm intervention"
    },
    "answer": "A",
    "explanation": "Diltiazem is a negative inotrope that can precipitate collapse in a patient with pulmonary edema and low pressure. A large IV beta-blocker dose in decompensated failure with hypotension is also dangerous. Delaying treatment for imaging leaves an unstable patient in hypoxic failure, since instability overrides the usual stroke-risk concerns.",
    "id": 87
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "A patient admitted with decompensated heart failure has gained 3 kg and has crackles. A maintenance infusion at 100 mL per hour and ketorolac as needed are still ordered. What should you do?",
    "options": {
      "A": "Continue the infusion and change ketorolac to ibuprofen to protect the stomach",
      "B": "Stop the infusion, avoid NSAIDs, and use acetaminophen for pain",
      "C": "Reduce the infusion to 50 mL per hour and continue the ketorolac",
      "D": "Hold both medications for one hour and then restart them at half dose"
    },
    "answer": "B",
    "explanation": "Ibuprofen has the same salt-retaining effect as ketorolac and continuing fluids adds to the overload. Halving the rate still adds avoidable volume, and ketorolac promotes sodium retention and kidney injury. A pause and half-dose restart does not remove the harm and leaves two preventable triggers active.",
    "id": 88
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "A dialysis patient has missed two sessions. He is anuric, has pulmonary edema, a saturation of 85 percent, and a potassium of 6.4 mEq/L. What is the most effective intervention?",
    "options": {
      "A": "Give furosemide 200 mg IV and wait several hours to see whether a urine response appears",
      "B": "Give a 500 mL saline bolus to dilute the potassium and then recheck",
      "C": "Call nephrology now for emergent dialysis while giving noninvasive ventilation",
      "D": "Give metoprolol IV to lower the heart rate and reduce pulmonary congestion"
    },
    "answer": "C",
    "explanation": "An anuric patient cannot make urine in response to a loop diuretic, so waiting wastes the critical time. A saline bolus adds volume to lungs already flooded. A beta-blocker does nothing for the fluid or the potassium and may worsen the conduction effects of hyperkalemia.",
    "id": 89
  },
  {
    "domain": "cardiovascular",
    "chapter": 9,
    "question": "A patient on a nitroglycerin infusion with pulmonary edema improves, but his pressure falls to 84/50 and he becomes lightheaded. What should you do?",
    "options": {
      "A": "Reduce or pause the nitroglycerin while keeping him upright, then reassess",
      "B": "Increase the nitroglycerin rate because his breathing has improved and the pressure will recover",
      "C": "Lay him flat and give morphine to relieve the lightheadedness and anxiety",
      "D": "Give a liter of saline rapidly to restore the pressure and continue the infusion"
    },
    "answer": "A",
    "explanation": "Raising the vasodilator rate when the pressure is falling risks collapse. Lying flat worsens pulmonary congestion, and morphine can depress breathing and pressure further. A large bolus restores pressure briefly but undoes the decongestion that rescued his breathing.",
    "id": 90
  },
  {
    "domain": "cardiovascular",
    "chapter": 10,
    "question": "A 78-year-old woman fainted briefly in the bathroom after urinating at night. Her pressure is 128/74 lying and 96/60 standing, with a heart rate rising from 82 to 110. ECG and glucose are normal. What is the best management?",
    "options": {
      "A": "Order an urgent EEG and start an antiepileptic drug for presumed seizure",
      "B": "Start an amiodarone infusion for presumed ventricular arrhythmia and call cardiology urgently overnight",
      "C": "Hold contributing antihypertensives and alpha-blockers, correct volume, and set fall precautions",
      "D": "Send her directly to the cardiac catheterization laboratory for an urgent coronary evaluation tonight"
    },
    "answer": "C",
    "explanation": "A brief faint with a rapid recovery and a clear postural pressure drop does not point to a seizure, so an EEG and antiepileptic drug are not indicated. Amiodarone treats a rhythm that has not been shown and carries its own risks. A catheterization is far out of proportion to a patient with a normal ECG and an obvious orthostatic cause.",
    "id": 91
  },
  {
    "domain": "cardiovascular",
    "chapter": 10,
    "question": "A 62-year-old man with a prior myocardial infarction and an ejection fraction of 25 percent collapses in the hallway without warning and wakes within a minute. His ECG shows old Q waves. What is the best plan?",
    "options": {
      "A": "Treat as reflex syncope, reassure him, and allow him to return to the ward bed overnight",
      "B": "Order an outpatient Holter monitor after discharge and make no change to his current inpatient telemetry plan",
      "C": "Give a fluid bolus and recheck orthostatic vital signs in the morning with the day team",
      "D": "Treat as arrhythmic syncope: pull telemetry strips, check electrolytes, and move to a monitored bed"
    },
    "answer": "D",
    "explanation": "Syncope without a prodrome in a patient with a low ejection fraction and a prior infarction is high risk for ventricular arrhythmia, so reassurance is unsafe. An outpatient monitor does not protect him tonight, when the risk is highest. A fluid bolus treats a volume problem that has not been shown and could worsen congestion in a patient with a weak pump.",
    "id": 92
  },
  {
    "domain": "cardiovascular",
    "chapter": 10,
    "question": "A delirious patient has a QTc of 560 ms. He is receiving IV haloperidol and ondansetron, and his potassium is 3.3 mEq/L and magnesium 1.5 mg/dL. What should you do?",
    "options": {
      "A": "Continue both drugs and add amiodarone to protect against arrhythmia",
      "B": "Increase the haloperidol dose to control the agitation and recheck in the morning",
      "C": "Hold both drugs, replace potassium and magnesium, and repeat the ECG",
      "D": "Accept the QTc because torsades occurs only when the QTc exceeds 600 ms"
    },
    "answer": "C",
    "explanation": "Amiodarone itself lengthens the QT and does not remove the cause, and continuing two offending drugs keeps the risk high. More haloperidol worsens repolarization and invites torsades. There is no safe threshold of 600 ms, since torsades can occur at lower values in a patient with low potassium and magnesium.",
    "id": 93
  },
  {
    "domain": "cardiovascular",
    "chapter": 10,
    "question": "A patient with a heart rate of 120 has a measured QT of 360 ms, and the machine reports a Bazett QTc of 508 ms. The tracing looks normal otherwise. What is the best interpretation?",
    "options": {
      "A": "The QTc is 508, so give magnesium and request an immediate cardiology consultation",
      "B": "Bazett overcorrects at fast rates, so recalculate with Fridericia before acting",
      "C": "The QT can be ignored because the heart rate is above 100 beats per minute",
      "D": "The reading proves he has a congenital long QT syndrome and needs genetic testing"
    },
    "answer": "B",
    "explanation": "Acting on an inflated value risks needless drug changes and a consult. Ignoring the QT is wrong, since the interval still matters and the right step is to correct it with a better formula. A single overcorrected reading at a fast rate does not establish a congenital syndrome.",
    "id": 94
  },
  {
    "domain": "cardiovascular",
    "chapter": 10,
    "question": "The monitor alarms for asystole for 10 seconds. The patient is awake, brushing his teeth, and talking. His pulse oximeter shows a clean waveform at a rate of 78. What should you do?",
    "options": {
      "A": "Check the patient and pulse waveform, recognize artifact, and replace the leads",
      "B": "Begin chest compressions immediately because asystole requires immediate resuscitation",
      "C": "Call a code blue and bring the crash cart to the room",
      "D": "Give atropine 1 mg IV for presumed asystole and repeat in 3 minutes"
    },
    "answer": "A",
    "explanation": "Compressions on a conscious, talking patient with a perfusing rhythm would cause harm. A code call is not warranted when the patient is awake and the pulse oximeter shows a normal rhythm. Atropine treats a slow rate and has no role when the pulse is present and the alarm is a lead problem.",
    "id": 95
  },
  {
    "domain": "cardiovascular",
    "chapter": 10,
    "question": "A 71-year-old man on metoprolol and digoxin has several 6-second pauses on telemetry while awake and nearly fainted. His potassium is 5.2. What is the best next step?",
    "options": {
      "A": "Give a bolus of IV amiodarone to suppress the pauses",
      "B": "Order an echocardiogram for the morning and continue all of his current medications unchanged",
      "C": "Hold AV nodal drugs, get an ECG and digoxin level, apply pads, and call cardiology",
      "D": "Give a large dose of oral metoprolol to slow the sinus rate and prevent pauses"
    },
    "answer": "C",
    "explanation": "Amiodarone also slows conduction and could deepen the pauses. Waiting for the morning leaves a symptomatic patient with long pauses exposed to asystole. More metoprolol is the opposite of what a patient with pauses on rate-slowing drugs needs.",
    "id": 96
  },
  {
    "domain": "cardiovascular",
    "chapter": 10,
    "question": "A 60-year-old man on postoperative day five after hip surgery has syncope, a heart rate of 118, a saturation of 90 percent, and a swollen right leg. What is the best next step?",
    "options": {
      "A": "Reassure him that this is an orthostatic faint and give him oral fluids overnight",
      "B": "Order an EEG and a head CT before any other testing",
      "C": "Treat as reflex syncope and discharge from telemetry monitoring",
      "D": "Evaluate for pulmonary embolism with CT angiography and call rapid response"
    },
    "answer": "D",
    "explanation": "The immobilization, tachycardia, hypoxia, and leg swelling make pulmonary embolism the leading concern, and reassurance would miss it. An EEG and head CT address seizure and head injury, neither of which this picture suggests. Reflex syncope does not explain hypoxia and a swollen leg, and discharging from monitoring is unsafe.",
    "id": 97
  },
  {
    "domain": "cardiovascular",
    "chapter": 10,
    "question": "A patient with pneumonia has a QTc of 520 ms after three days of azithromycin. Potassium is 3.5 and magnesium 1.6. What is the best plan?",
    "options": {
      "A": "Stop azithromycin, choose a safer drug, replete potassium and magnesium, and repeat the ECG",
      "B": "Continue azithromycin and add ondansetron for the nausea he is currently reporting to the nurse",
      "C": "Continue azithromycin unchanged and plan to repeat the ECG only after one more full week",
      "D": "Stop every antibiotic and observe him without telemetry until the morning rounds begin"
    },
    "answer": "A",
    "explanation": "Adding ondansetron stacks a second QT-prolonging drug onto an interval that is already dangerous. Waiting a week to repeat the ECG ignores the risk in the interim. Stopping all antibiotics abandons treatment of a pneumonia and removing monitoring removes the safety net.",
    "id": 98
  },
  {
    "domain": "cardiovascular",
    "chapter": 10,
    "question": "An 82-year-old man on apixaban faints and falls, striking his head. He has a scalp hematoma, and his neurologic exam is normal. What is the most appropriate next step?",
    "options": {
      "A": "Observe for six hours and order imaging only if he becomes drowsy or confused",
      "B": "Order an EEG to look for a seizure focus",
      "C": "Give vitamin K to reverse the anticoagulant before any imaging is obtained at all",
      "D": "Obtain a non-contrast head CT promptly given the anticoagulant and head strike"
    },
    "answer": "D",
    "explanation": "Waiting for deterioration in an anticoagulated older patient risks missing an intracranial bleed until it is large. An EEG does not address the risk of bleeding. Vitamin K does not reverse apixaban, and treatment should follow imaging results, not precede them.",
    "id": 99
  },
  {
    "domain": "cardiovascular",
    "chapter": 10,
    "question": "A patient lies for 5 minutes with a pressure of 130/80 and heart rate 70. At 3 minutes of standing the pressure is 108/70 and the heart rate is 82. How should this be read?",
    "options": {
      "A": "Negative, because the systolic pressure never fell below 90 mmHg while he stood up",
      "B": "Positive for orthostatic hypotension, since the systolic fell by 22 mmHg",
      "C": "Normal, because the heart rate rose by fewer than 30 beats per minute",
      "D": "Uninterpretable, because the readings must be taken at 10 minutes"
    },
    "answer": "B",
    "explanation": "The criteria are a systolic fall of 20 or a diastolic fall of 10 within 3 minutes, and an absolute value below 90 is only one of the options. A small heart rate rise does not cancel a positive result, and instead suggests a blunted reflex that fits autonomic problems or beta-blockade. The standard timing is 1 and 3 minutes, so 10 minutes is not required.",
    "id": 100
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "A 64-year-old man on the surgical ward is two days after a laparotomy and is breathless. His SpO2 reads 84 percent on room air, the pleth waveform is flat, and his fingers are cold. He is alert and speaking in full sentences with a respiratory rate of 16. What is the best next step?",
    "options": {
      "A": "Order an urgent CT pulmonary angiogram before any other intervention is taken",
      "B": "Warm the hand, move the probe to an earlobe, and check the waveform",
      "C": "Start a non-rebreather mask and call the rapid response team immediately",
      "D": "Give intravenous furosemide 40 mg because cold fingers suggest volume overload"
    },
    "answer": "B",
    "explanation": "Ordering a CT before verifying the number sends a comfortable patient on a risky trip for what may be a probe artifact. A non-rebreather and a rapid response call are premature in a patient who is calm, speaking fully, and breathing at a normal rate, until the saturation is shown to be real. Furosemide treats volume overload, and cold fingers are a perfusion and signal problem, not evidence of fluid excess.",
    "id": 101
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "A 72-year-old woman on the medical ward has a respiratory rate of 34 and is using accessory muscles. Her SpO2 is 87 percent on a non-rebreather at 15 L/min. Breath sounds are diminished at both bases and she is increasingly sleepy. What should you do first?",
    "options": {
      "A": "Order a portable chest film and wait for the radiology report",
      "B": "Reduce the oxygen flow because she may be retaining carbon dioxide",
      "C": "Send an ABG and recheck her saturation after thirty minutes",
      "D": "Call rapid response and prepare for ventilatory support now"
    },
    "answer": "D",
    "explanation": "Waiting for a film while a drowsy patient fails on a non-rebreather delays the support she needs now. Lowering oxygen in a patient who is hypoxic at 87 percent trades a feared complication for a real and immediate one. A blood gas is useful, but waiting thirty minutes before acting on a patient with these signs is too slow.",
    "id": 102
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "A 58-year-old woman with cirrhosis receives a bedside paracentesis at 9 p.m. At 11 p.m. she has sudden right-sided chest pain, SpO2 of 88 percent, and a heart rate of 126. Breath sounds are absent on the right with hyperresonance, and her blood pressure is 82/50. What is the most appropriate immediate action?",
    "options": {
      "A": "Needle-decompress the right chest now without waiting for imaging",
      "B": "Give a 1 liter normal saline bolus and order a stat chest film",
      "C": "Start nebulized albuterol and observe the response over fifteen minutes",
      "D": "Order CT pulmonary angiography once her blood pressure has been stabilized"
    },
    "answer": "A",
    "explanation": "A fluid bolus and a film delay the only treatment that relieves obstructed venous return, and a film is not required to act on this clinical picture. Albuterol treats bronchospasm, which does not explain absent breath sounds with shock. CT after stabilization would be a reasonable way to look for another cause, but the patient cannot be stabilized until the chest is decompressed.",
    "id": 103
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "A 70-year-old man on chronic home oxygen for severe COPD is admitted with pneumonia. His SpO2 is 90 percent on 2 L/min and he is comfortable. The night nurse asks whether to increase the flow because \"the number should be higher.\" What do you advise?",
    "options": {
      "A": "Increase to 6 L/min until his saturation reaches at least 98 percent",
      "B": "Keep a target of 88 to 92 percent and reassess his comfort",
      "C": "Stop the oxygen for ten minutes to test whether his drive is intact",
      "D": "Switch him to a non-rebreather to guarantee a higher oxygen level"
    },
    "answer": "B",
    "explanation": "Pushing to a saturation of 98 percent in a patient who retains carbon dioxide risks worsening hypercapnia and drowsiness without a clinical benefit. Removing oxygen for a drive test is unsafe and unnecessary. A non-rebreather would deliver far more oxygen than a stable, comfortable patient needs and would drive his saturation above the intended range.",
    "id": 104
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "A 55-year-old man has an SpO2 of 99 percent on a probe but looks dusky and is dyspneic after being found in a closed garage with a running car engine. His lactate is 5.4 mmol/L. What explains the normal reading with a sick patient?",
    "options": {
      "A": "Dark pigmentation of his skin is lowering the probe reading",
      "B": "Methemoglobin is pulling the reading toward a value near 85 percent",
      "C": "Carboxyhemoglobin is misread as oxyhemoglobin by the probe",
      "D": "Severe anemia is producing a falsely reassuring and elevated saturation"
    },
    "answer": "C",
    "explanation": "Skin pigmentation tends to overestimate, not lower, the reading, and does not explain exposure to exhaust. Methemoglobin typically drives the reading down toward the mid-80s, not up to 99 percent. Anemia leaves the saturation percentage unchanged and does not produce a high reading, and nothing in this story suggests blood loss.",
    "id": 105
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "A 66-year-old woman receiving a blood transfusion for anemia develops dyspnea 90 minutes in. Her blood pressure is 168/94, her heart rate is 108, SpO2 is 89 percent, she has crackles to the mid-lung fields, and she is afebrile. What is the best first action?",
    "options": {
      "A": "Continue the transfusion slowly and give oral acetaminophen for her comfort",
      "B": "Stop the transfusion, hang saline at 250 mL per hour, and recheck her",
      "C": "Give intravenous diphenhydramine and restart the transfusion after the symptoms resolve",
      "D": "Stop the transfusion, keep the line open, give oxygen and a diuretic"
    },
    "answer": "D",
    "explanation": "Continuing or restarting while she is in pulmonary edema worsens the overload, and acetaminophen and diphenhydramine treat febrile or allergic reactions, not circulatory overload. Running saline briskly adds volume to a patient who is already volume overloaded with hypertension and crackles.",
    "id": 106
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "Arterial blood gas on a 75-year-old man on room air shows pH 7.38, PaCO2 40 mm Hg, and PaO2 55 mm Hg. Which interpretation best fits these results?",
    "options": {
      "A": "Elevated A-a gradient indicating a problem within the lung, not ventilation",
      "B": "Hypoventilation from sedative excess with a normal alveolar-arterial gradient",
      "C": "Metabolic acidosis with respiratory compensation and normal gas exchange",
      "D": "Carbon monoxide poisoning with a normal oxygen tension and low content"
    },
    "answer": "A",
    "explanation": "A normal pCO2 argues against hypoventilation, and the alveolar oxygen of about 100 with a PaO2 of 55 gives a gradient far above normal, which excludes a pure ventilation problem. The pH is normal, so there is no metabolic acidosis. Carbon monoxide leaves the dissolved PaO2 normal, and this PaO2 is clearly low.",
    "id": 107
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "A patient recovering from knee surgery has a sudden onset of dyspnea, a heart rate of 118, and an SpO2 of 90 percent. His left calf is swollen and tender. Blood pressure is 126/78. Which test or action is the most appropriate next step?",
    "options": {
      "A": "Check a D-dimer and wait for the result before any further action",
      "B": "Give a large saline bolus to support his right heart",
      "C": "Order a ventilation scan only after a normal chest radiograph returns",
      "D": "Anticoagulate empirically if safe, then get CT pulmonary angiography"
    },
    "answer": "D",
    "explanation": "A D-dimer has poor value in a postoperative inpatient with high pretest probability, and a normal result would not be trusted here. A large fluid load can overdistend a strained right ventricle and worsen output. A ventilation scan after a normal film is a second-line approach when contrast is contraindicated, and delaying anticoagulation for it is unsafe.",
    "id": 108
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "A patient with severe asthma on the ward was wheezing loudly an hour ago after two nebulizers. Now the nurse reports the chest is \"quiet,\" the respiratory rate is 38, and he is drowsy with SpO2 of 90 percent. What does this change mean?",
    "options": {
      "A": "The bronchospasm has resolved, so nebulizers can be spaced further apart now",
      "B": "The patient is anxious and needs a low-dose anxiolytic for comfort",
      "C": "Almost no air is moving, which signals impending respiratory failure",
      "D": "A pneumothorax has developed and decompression is the first thing to do"
    },
    "answer": "C",
    "explanation": "A quiet chest with tachypnea and drowsiness is not improvement, and spacing treatments could be fatal. Anxiolytics can depress a drive that the patient is relying on. Pneumothorax is possible in asthma but nothing here points to unilateral findings, so decompression without a clue is not the first action.",
    "id": 109
  },
  {
    "domain": "respiratory",
    "chapter": 11,
    "question": "You are called for a patient on 4 L/min nasal cannula whose SpO2 is 88 percent. The wall flowmeter reads 4 L but you notice no gas is flowing and the tubing is not seated in the outlet. What is the most likely explanation and next step?",
    "options": {
      "A": "Equipment failure; reconnect the oxygen and then reassess the patient",
      "B": "Pulmonary embolism; send a CT pulmonary angiogram right away",
      "C": "Pneumonia; begin broad-spectrum antibiotics and obtain blood cultures now",
      "D": "Methemoglobinemia; give methylene blue and send a co-oximetry sample"
    },
    "answer": "A",
    "explanation": "A pulmonary embolism workup is reasonable only if the saturation does not recover once oxygen flows. Starting antibiotics for pneumonia treats a diagnosis that the findings do not yet support. Methylene blue is for confirmed methemoglobinemia, and nothing here suggests it, since the cause is visibly a disconnected supply.",
    "id": 110
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "A 62-year-old man is on postoperative day 4 after a colectomy. At 3 a.m. he has a heart rate of 120, SpO2 of 90 percent, and a swollen right calf. Blood pressure is 128/76. CT is unavailable for three hours. He has no bleeding. What is the best next step?",
    "options": {
      "A": "Wait until CT is available because anticoagulation is unsafe before imaging",
      "B": "Start weight-based heparin after a bleeding check, then get CTPA",
      "C": "Order a D-dimer and anticoagulate only if the result returns elevated",
      "D": "Give aspirin 325 mg and recheck his vital signs in the morning"
    },
    "answer": "B",
    "explanation": "Waiting three hours with a high-probability PE leaves a lethal condition untreated, when a bleeding check is easy. A D-dimer in a postoperative inpatient is almost always positive and cannot rule PE in or out. Aspirin does not provide adequate treatment for venous thromboembolism and delaying definitive care until morning is unsafe.",
    "id": 111
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "A 58-year-old woman with a new pulmonary embolism has a blood pressure of 84/50 for 20 minutes, a heart rate of 130, and a dilated right ventricle on bedside ultrasound. She had no recent surgery and no bleeding. Which treatment is most appropriate after calling the rapid response?",
    "options": {
      "A": "Systemic thrombolysis, with alteplase 100 mg infused over two hours",
      "B": "A 2 liter saline bolus followed by oral apixaban",
      "C": "Prophylactic dose enoxaparin and observation in the step-down unit",
      "D": "Immediate intubation to improve oxygenation before any other treatment"
    },
    "answer": "A",
    "explanation": "A large fluid load can overdistend a failing right ventricle, and oral apixaban is a poor choice in an unstable patient who may need procedures. Prophylactic dose enoxaparin is far too little for sustained hypotension from PE. Intubation can precipitate right heart collapse and is avoided when possible.",
    "id": 112
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "A 70-year-old man on a heparin infusion for pulmonary embolism has an aPTT well above the target range. He is not bleeding and his vital signs are stable. What should you do?",
    "options": {
      "A": "Give protamine at once to bring the aPTT into range",
      "B": "Stop heparin permanently and switch to aspirin for the rest of the admission",
      "C": "Follow the nomogram by holding briefly and lowering the rate, then recheck",
      "D": "Double the next bolus because high levels reflect rapid clearance"
    },
    "answer": "C",
    "explanation": "Protamine is for bleeding or overdose, not for an isolated high aPTT in a stable patient. Replacing anticoagulation with aspirin leaves an active clot untreated. Doubling a bolus would raise an already elevated level and misreads what the number means.",
    "id": 113
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "A 45-year-old woman 2 days after cesarean delivery has left leg swelling, a Wells DVT score of 3, and no chest symptoms. Duplex ultrasound will not be available for 5 hours. She has no bleeding risk. What is the best plan?",
    "options": {
      "A": "Elevate the leg and reassess in the morning after the day team has arrived",
      "B": "Order a D-dimer and anticoagulate only if it is more than doubled",
      "C": "Apply compression stockings and send her for outpatient ultrasound",
      "D": "Start empiric anticoagulation after a bleeding check, then do the duplex"
    },
    "answer": "D",
    "explanation": "Waiting until morning leaves a likely proximal DVT untreated for hours despite a high score. A D-dimer is unreliable after delivery or surgery and a threshold of double normal does not make it valid. Stockings and outpatient imaging do not treat a probable clot or prevent embolization.",
    "id": 114
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "A 78-year-old woman weighing 52 kg with a creatinine clearance of 22 mL/min needs treatment for DVT overnight. Which approach is most appropriate?",
    "options": {
      "A": "Enoxaparin 1 mg/kg every 12 hours without any renal dose adjustment",
      "B": "Fondaparinux 5 mg once daily because her weight is under 50 kg",
      "C": "Unfractionated heparin by weight-based infusion with aPTT monitoring",
      "D": "Rivaroxaban 15 mg twice daily started at once in the middle of the night"
    },
    "answer": "C",
    "explanation": "Standard enoxaparin dosing accumulates when clearance is below 30 mL/min. Fondaparinux should be avoided at this level of renal function, and her weight is above the 50 kg threshold anyway. Starting an oral agent overnight sacrifices the reversibility and titration that make heparin the safer starting drug.",
    "id": 115
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "You are called about a patient with a hemoglobin drop on enoxaparin. The nurse mentions the platelet count fell from 250,000 to 90,000 on day 7 of heparin exposure, and a new arm clot has appeared. What should you consider?",
    "options": {
      "A": "Immune thrombocytopenia, so give platelet transfusions before anything else",
      "B": "Heparin-induced thrombocytopenia: calculate the 4Ts and call hematology",
      "C": "Disseminated cancer, so begin chemotherapy as soon as possible",
      "D": "Dilutional thrombocytopenia from fluids, which requires no action"
    },
    "answer": "B",
    "explanation": "A drop of more than 50 percent in the typical window with a new thrombosis is the HIT pattern, and platelet transfusion is avoided because it can feed thrombosis. Cancer and chemotherapy are unrelated to this timeline. Dilution does not cause this magnitude of fall and would not explain a new clot.",
    "id": 116
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "A 66-year-old patient on apixaban for atrial fibrillation is scheduled for a colonoscopy with polypectomy tomorrow. Creatinine clearance is 70 mL/min. The nurse asks when the last dose should be given. What is the standard guidance?",
    "options": {
      "A": "Hold two days before this higher-bleeding-risk procedure, per the proceduralist",
      "B": "Continue apixaban without interruption because stopping increases stroke risk sharply",
      "C": "Hold only the morning dose and give protamine just before the procedure",
      "D": "Switch to enoxaparin bridging for every patient regardless of stroke risk"
    },
    "answer": "A",
    "explanation": "Continuing through a polypectomy exposes the patient to avoidable bleeding when a hold is standard. Protamine does not reverse apixaban. Routine heparin bridging is not recommended for most patients with atrial fibrillation on a DOAC and adds bleeding risk.",
    "id": 117
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "A 60-year-old man with cancer and a swollen right arm near his PICC line has a Wells score favoring thrombosis. Ultrasound confirms an upper-extremity DVT. He is hemodynamically stable. Which statement is correct?",
    "options": {
      "A": "The catheter should be removed immediately and anticoagulation withheld",
      "B": "Upper extremity clots never embolize and need no treatment",
      "C": "A D-dimer below 500 would have excluded this diagnosis",
      "D": "Anticoagulation is indicated, and a working catheter can often stay"
    },
    "answer": "D",
    "explanation": "Removing the line and withholding anticoagulation leaves the clot untreated. Upper-extremity thrombi can embolize and cause PE. A D-dimer cannot exclude clot in a cancer patient with high pretest probability.",
    "id": 118
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "A 52-year-old man with suspected PE has creatinine 2.1 mg/dL, up from 1.2. He is hypoxic and tachycardic, and the Wells score is above 4. The radiology tech asks whether contrast is safe. What do you do?",
    "options": {
      "A": "Cancel imaging because contrast will certainly cause permanent kidney failure",
      "B": "Proceed with CTPA, since missing PE is deadlier, and discuss with radiology",
      "C": "Order only a D-dimer and decide after the result",
      "D": "Order a chest radiograph and treat for pneumonia without further workup"
    },
    "answer": "B",
    "explanation": "Cancelling imaging overstates the kidney risk and leaves a high-probability PE undiagnosed. A D-dimer is not useful with this probability. A chest radiograph and pneumonia treatment ignore the clinical picture and delay the diagnosis that matters.",
    "id": 119
  },
  {
    "domain": "respiratory",
    "chapter": 12,
    "question": "A 75-year-old woman on enoxaparin 1 mg/kg every 12 hours for DVT has a creatinine rise to 2.4 mg/dL and an estimated creatinine clearance of 25 mL/min. Which change is most appropriate?",
    "options": {
      "A": "Increase the enoxaparin to 1.5 mg/kg twice daily to maintain levels",
      "B": "Continue the current dose because enoxaparin is cleared by the liver",
      "C": "Reduce to 1 mg/kg once daily or switch to unfractionated heparin",
      "D": "Stop all anticoagulation until her kidney function returns to normal"
    },
    "answer": "C",
    "explanation": "Raising the dose would deepen accumulation and bleeding risk. Enoxaparin is cleared by the kidney, not the liver. Stopping all therapy leaves an acute clot untreated, when a renal dose adjustment or switch to heparin is available.",
    "id": 120
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "A 69-year-old man with COPD is admitted with pneumonia. At 2 a.m. he is drowsy with a respiratory rate of 30. Arterial gas on 28 percent Venturi: pH 7.28, pCO2 68 mm Hg, PaO2 58 mm Hg. He is arousable to voice and has no vomiting. What is the best next step?",
    "options": {
      "A": "Increase oxygen to a non-rebreather at 15 L/min and recheck in an hour",
      "B": "Intubate immediately, since a pH below 7.30 always requires a breathing tube",
      "C": "Start BiPAP with respiratory therapy; repeat the gas in 1 to 2 hours",
      "D": "Give lorazepam 1 mg to relieve anxiety and improve his tolerance"
    },
    "answer": "C",
    "explanation": "A high-flow mask in a hypercapnic patient does nothing for ventilation and may worsen carbon dioxide retention. Immediate intubation is not mandatory when the patient is arousable, protecting his airway, and a candidate for a noninvasive trial. A benzodiazepine depresses ventilatory drive and can tip a hypercapnic patient into arrest.",
    "id": 121
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "A patient on high-flow nasal cannula at 60 L/min and FiO2 0.80 has an SpO2 of 88 percent and a respiratory rate of 40. The ROX index is about 2.8 after two hours. How should you interpret this?",
    "options": {
      "A": "High likelihood of success, so continue the current settings overnight",
      "B": "Concerning for failure, so call the ICU and prepare for escalation",
      "C": "The index is not valid because it applies only to patients on ventilators",
      "D": "Reassuring if the patient reports feeling more comfortable on the cannula"
    },
    "answer": "B",
    "explanation": "A ROX index of about 2.8 at two hours sits below the failure threshold of about 2.85, so staying the course is not supported. The index applies to patients on HFNC, not to ventilated patients. Subjective comfort on high flow can mask worsening physiology, which is exactly why a number is used.",
    "id": 122
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "A 64-year-old woman with acute cardiogenic pulmonary edema is on a non-rebreather and is alert, anxious, and dyspneic with SpO2 of 88 percent and blood pressure 168/96. She has no vomiting and is cooperative. Which intervention is best along with IV diuretics?",
    "options": {
      "A": "Start a high-dose benzodiazepine infusion for her anxiety right now",
      "B": "Begin intubation immediately because she is hypoxic on a non-rebreather",
      "C": "Switch to a simple mask at 5 L/min to reduce the work of breathing",
      "D": "Apply CPAP at 5 to 10 cm H2O and reassess in about an hour"
    },
    "answer": "D",
    "explanation": "Sedation in an air-hungry patient risks hypoventilation, and intubation is not needed when she is alert and may respond to noninvasive pressure. A simple mask delivers less oxygen than the non-rebreather she already has and provides no pressure benefit.",
    "id": 123
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "A patient on BiPAP for a COPD flare vomits into the mask. He is now unresponsive to voice, with a GCS of 7 and a falling oxygen saturation. What is the most appropriate action?",
    "options": {
      "A": "Remove the mask, suction, bag-ventilate, and call for intubation now",
      "B": "Increase the IPAP to 25 cm H2O to push through the secretions and vomit",
      "C": "Replace the mask with a nasal cannula and wait for him to wake up on his own",
      "D": "Reduce the EPAP to 3 cm H2O and observe him closely for the next 30 minutes"
    },
    "answer": "A",
    "explanation": "Raising pressure in a vomiting patient who cannot protect his airway increases the risk of aspiration. A cannula provides no ventilatory support to a patient with a GCS of 7. Watching for half an hour in a patient who has failed NIV and is unresponsive risks cardiac arrest.",
    "id": 124
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "A patient with a fresh tracheostomy placed 4 days ago becomes acutely hypoxic and agitated. A suction catheter will not pass through the tube. What is the best immediate action?",
    "options": {
      "A": "Sedate the patient and order a portable chest radiograph to look for the cause",
      "B": "Increase the oxygen flow on the humidifier to 15 L/min and wait a few minutes",
      "C": "Replace the tube blindly with a larger size using firm pressure",
      "D": "Clean the inner cannula, suction again, and call for help"
    },
    "answer": "D",
    "explanation": "Sedation and imaging delay relief of an airway obstruction. More oxygen does not help if the tube is blocked. Forcing a larger tube into a four-day-old tract can create a false passage and lose the airway.",
    "id": 125
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "A 55-year-old man is on BiPAP for an exacerbation of COPD. One hour later, arterial gas shows pH 7.33, down from 7.28, and pCO2 62, down from 68. The respiratory rate is 24 and he is more awake. How do you interpret this?",
    "options": {
      "A": "Failure of NIV, so he should be intubated right away",
      "B": "Early response to NIV, so continue it and reassess again soon",
      "C": "Inadequate trial, so stop NIV and switch to a simple mask",
      "D": "Hypoxic failure, so increase the oxygen alone and stop the pressure"
    },
    "answer": "B",
    "explanation": "Improving pH and falling pCO2 with a lower rate and better alertness is the pattern of success, not failure. Stopping NIV at this point would discard a working treatment. His data show a ventilation problem improving, not an oxygenation problem that needs more oxygen alone.",
    "id": 126
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "A 48-year-old woman has just received IV contrast and now has facial swelling, wheeze, hoarseness, and a blood pressure of 78/40. What is the best first action?",
    "options": {
      "A": "Give diphenhydramine 50 mg IV and then watch for her response over time",
      "B": "Place her on BiPAP to open the airway and support her breathing right away",
      "C": "Give epinephrine 0.3 to 0.5 mg IM and call an airway expert early",
      "D": "Obtain an arterial blood gas before deciding on any treatment for her"
    },
    "answer": "C",
    "explanation": "Antihistamines alone are too slow and do not treat shock or airway edema. A tight mask with progressive airway swelling and hypotension is unsafe and delays the drug that works. Waiting for blood gas results in anaphylaxis wastes minutes the airway may not have.",
    "id": 127
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "A 72-year-old man with myasthenia gravis is admitted with weakness. His SpO2 is 97 percent on room air, but he speaks in short phrases and his forced vital capacity is 14 mL/kg. What is the most appropriate response?",
    "options": {
      "A": "Reassure him because his saturation is normal and simply observe him overnight",
      "B": "Start a benzodiazepine for anxiety and recheck him again in the morning",
      "C": "Place him on a simple mask at 6 L/min and discontinue his monitoring",
      "D": "Call the ICU for impending neuromuscular failure despite normal saturation"
    },
    "answer": "D",
    "explanation": "A normal saturation is reassuring only about gas exchange, and oxygenation stays normal until the muscles tire very late. A benzodiazepine can further depress ventilation. Oxygen by mask and stopping monitoring would hide progression of a pump failure.",
    "id": 128
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "A patient on a non-rebreather has a collapsed reservoir bag on every inspiration and an SpO2 of 86 percent. The mask appears to fit loosely. What should you do first?",
    "options": {
      "A": "Raise the flow, seal the mask, and check the valves",
      "B": "Remove the reservoir bag to improve comfort and airflow to the patient",
      "C": "Reduce the flow to 6 L/min because the patient is breathing too fast",
      "D": "Switch to a nasal cannula at 4 L/min to avoid mask discomfort"
    },
    "answer": "A",
    "explanation": "Removing the reservoir converts the device into a simple mask with a lower oxygen concentration. Reducing flow while the bag already collapses worsens delivery. A cannula at 4 L/min provides far less oxygen than the patient needs at this saturation.",
    "id": 129
  },
  {
    "domain": "respiratory",
    "chapter": 13,
    "question": "A patient with severe asthma is on BiPAP and tiring. His respiratory rate is 36, pH is 7.22 with a rising pCO2, and he is becoming drowsy. Which statement best describes the next step?",
    "options": {
      "A": "Continue BiPAP for six more hours because the pH is still above 7.20",
      "B": "Add a sedative so he tolerates the mask and stops fighting it",
      "C": "Call the ICU and anesthesia now, since he needs a planned intubation",
      "D": "Discontinue all bronchodilators because they have not yet corrected the pH"
    },
    "answer": "C",
    "explanation": "A pH of 7.22 with a rising pCO2 and falling consciousness is already a failure pattern, and six more hours is dangerous. Sedation in a tiring asthmatic risks apnea. Stopping bronchodilators removes the main therapy that treats the underlying obstruction.",
    "id": 130
  },
  {
    "domain": "neurologic",
    "chapter": 14,
    "question": "A 79-year-old woman is on postoperative day 2 after hip surgery. At 3 a.m. she is agitated and trying to leave. Vitals are normal and the fingerstick glucose is 112 mg/dL. Her MAR shows diphenhydramine for sleep and two doses of oxycodone. Her bladder scan shows 620 mL. What is the best first step?",
    "options": {
      "A": "Give haloperidol 5 mg intramuscularly right away to prevent her from injury",
      "B": "Apply wrist restraints and observe her closely until the morning team arrives",
      "C": "Give lorazepam 2 mg IV to calm her so that she can be examined fully",
      "D": "Drain the bladder and hold the diphenhydramine, then reassess her"
    },
    "answer": "D",
    "explanation": "A large intramuscular antipsychotic dose treats the behavior before correcting two reversible causes and is a high dose for an older adult. Restraints raise agitation and injury risk and treat nothing. A benzodiazepine can deepen delirium in a patient who is not in withdrawal.",
    "id": 131
  },
  {
    "domain": "neurologic",
    "chapter": 14,
    "question": "A 70-year-old man with heavy daily alcohol use, admitted 12 hours ago for pancreatitis, is tremulous, sweating, and hallucinating. His heart rate is 124 and blood pressure 168/94. What is the best treatment for his agitation?",
    "options": {
      "A": "Haloperidol alone, with the dose repeated every 30 minutes until he is calm",
      "B": "A symptom-triggered benzodiazepine regimen, with thiamine before dextrose",
      "C": "Dexmedetomidine alone on the general ward, to avoid giving a benzodiazepine",
      "D": "Observation without medication, since his vitals will settle within an hour"
    },
    "answer": "B",
    "explanation": "An antipsychotic alone leaves the withdrawal untreated and can lower the seizure threshold. Dexmedetomidine is an ICU-level adjunct and does not prevent withdrawal seizures. Watching without treatment risks seizures and progression to delirium tremens.",
    "id": 132
  },
  {
    "domain": "neurologic",
    "chapter": 14,
    "question": "A 74-year-old woman on the cardiac ward has an acute confusional state. Her QTc is 540 milliseconds, potassium 3.2 mmol/L, and magnesium 1.5 mg/dL. She is pulling at her telemetry leads but is not dangerous. What should you do?",
    "options": {
      "A": "Give haloperidol 2 mg IV promptly because she keeps pulling at her telemetry leads",
      "B": "Start an olanzapine infusion on the ward until her behavior has settled down",
      "C": "Avoid haloperidol, replete potassium and magnesium, and use nondrug measures",
      "D": "Order a head CT immediately and keep her sedated until it is completed"
    },
    "answer": "C",
    "explanation": "Haloperidol with a QTc above 500 and low electrolytes raises the risk of torsades, and she is not dangerous enough to justify it. There is no olanzapine infusion for ward delirium. Sedating her for a scan without a trigger exposes her to risk without a reason.",
    "id": 133
  },
  {
    "domain": "neurologic",
    "chapter": 14,
    "question": "A 68-year-old man with cirrhosis is brought to the ward for GI bleeding and is now drowsy and disoriented, with asterixis. His glucose is 98 mg/dL, and there is no focal deficit. Which treatment is most appropriate?",
    "options": {
      "A": "Lactulose by mouth or enema, and a search for bleeding and infection",
      "B": "Lorazepam 1 mg IV to treat his agitation and tremor so he can rest",
      "C": "Haloperidol 5 mg IM to control his confusion safely and quickly at once",
      "D": "A large-volume normal saline bolus followed by observation overnight on the ward"
    },
    "answer": "A",
    "explanation": "A benzodiazepine worsens hepatic encephalopathy and masks the exam. Haloperidol does not treat the cause and adds QT risk. A saline bolus does not address the ammonia-driven mechanism and may worsen ascites and sodium balance.",
    "id": 134
  },
  {
    "domain": "neurologic",
    "chapter": 14,
    "question": "A 66-year-old man on warfarin fell yesterday and struck his head. Tonight he is increasingly confused and sleepy but has no focal deficit. INR is 3.4. What is the most appropriate next step?",
    "options": {
      "A": "Give lorazepam to help him relax and recheck him again in the morning",
      "B": "Send a urinalysis and treat whatever bacteria are found in the urine sample",
      "C": "Order a chest film and reassess him after antibiotics have been started",
      "D": "Order an urgent non-contrast head CT and call rapid response if he worsens"
    },
    "answer": "D",
    "explanation": "Sedation masks neurologic change in a patient who may have a subdural bleed. A urinalysis result in this setting would likely be misleading and delay the real diagnosis. A chest film and antibiotics chase an infection that nothing in the story suggests.",
    "id": 135
  },
  {
    "domain": "neurologic",
    "chapter": 14,
    "question": "A 82-year-old woman with Parkinson disease is delirious and agitated after pneumonia. She is pulling out her oxygen tubing and is at risk of falling. Nonpharmacologic measures are in place. Which drug is the most reasonable choice if medication is needed?",
    "options": {
      "A": "Haloperidol 5 mg intramuscularly, repeated every 30 minutes until she is calm",
      "B": "Metoclopramide 10 mg IV to settle her agitation and reduce her nausea",
      "C": "Quetiapine 12.5 mg orally, at the lowest effective dose possible",
      "D": "Prochlorperazine 10 mg IV to calm her down and settle her stomach"
    },
    "answer": "C",
    "explanation": "Haloperidol can cause severe rigidity in Parkinson disease. Metoclopramide and prochlorperazine block dopamine and are likely to worsen both her motor symptoms and her confusion.",
    "id": 136
  },
  {
    "domain": "neurologic",
    "chapter": 14,
    "question": "A 59-year-old man with no known liver disease is confused and ataxic with a history of heavy drinking and poor intake. His glucose is 62 mg/dL. Which sequence is most appropriate?",
    "options": {
      "A": "Give dextrose first, then check thiamine levels the following morning",
      "B": "Give lorazepam first, then thiamine if withdrawal develops",
      "C": "Observe until his glucose normalizes on its own without treatment",
      "D": "Give thiamine IV with or before dextrose, then correct the glucose"
    },
    "answer": "D",
    "explanation": "Giving dextrose alone in a thiamine-depleted patient can precipitate or worsen Wernicke encephalopathy, and waiting for a level wastes time. Lorazepam does not treat either problem. Waiting for a low glucose to correct itself risks seizures and brain injury.",
    "id": 137
  },
  {
    "domain": "neurologic",
    "chapter": 14,
    "question": "A 77-year-old man with a urinary catheter has had new confusion for 6 hours. Temperature is 37.0 C, vitals are stable, and urinalysis shows bacteria with no urinary symptoms. His MAR shows a new dose of oxybutynin and diphenhydramine last night. What is the most reasonable approach?",
    "options": {
      "A": "Start broad-spectrum antibiotics solely on the basis of the abnormal urinalysis result",
      "B": "Stop the anticholinergics and look for other causes before treating bacteriuria",
      "C": "Give haloperidol to treat the confusion that comes from the infection",
      "D": "Place him in restraints until the urine culture result comes back"
    },
    "answer": "B",
    "explanation": "Bacteriuria without symptoms or fever is common in catheterized older adults and treating it exposes him to antibiotics without helping the delirium. Haloperidol does not treat infection or its cause. Restraints add harm and do not address the delirium.",
    "id": 138
  },
  {
    "domain": "neurologic",
    "chapter": 14,
    "question": "A 63-year-old man is confused after a fall. His CAM is positive, but he is calm. Which statement about his care is accurate?",
    "options": {
      "A": "Nondrug measures and a search for causes are first-line treatment",
      "B": "A scheduled antipsychotic should be started to prevent progression",
      "C": "A benzodiazepine at bedtime is the preferred drug for sleep",
      "D": "Delirium resolves on its own and needs no cause to be sought"
    },
    "answer": "A",
    "explanation": "Antipsychotics do not prevent or shorten delirium and should be reserved for dangerous behavior. Benzodiazepines usually worsen confusion. Delirium is a symptom of an underlying cause, and ignoring the cause risks missing a stroke, bleed, or infection.",
    "id": 139
  },
  {
    "domain": "neurologic",
    "chapter": 14,
    "question": "You gave haloperidol 1 mg IM to a severely agitated, confused older patient 40 minutes ago. He is calmer but still pulling at lines. What is the best next step?",
    "options": {
      "A": "Give a second dose of 5 mg right now to be certain he finally settles down",
      "B": "Reassess, check the QTc, and repeat a small dose only if still dangerous",
      "C": "Give lorazepam 4 mg IV to ensure he stays asleep through the night",
      "D": "Restrain him and leave him alone until the morning shift arrives"
    },
    "answer": "B",
    "explanation": "Escalating to five times the dose without reassessment raises the risk of oversedation and arrhythmia. A large benzodiazepine dose adds respiratory depression and delirium. Restraining and leaving a patient unobserved after a sedative is unsafe.",
    "id": 140
  },
  {
    "domain": "neurologic",
    "chapter": 15,
    "question": "A 62-year-old man on the ward is found in a generalized tonic-clonic seizure that has lasted 6 minutes. He has a working IV, a glucose of 105 mg/dL, and oxygen is applied. What is the best first drug?",
    "options": {
      "A": "Load phenytoin 20 mg/kg IV over ten minutes before any other drug",
      "B": "Lorazepam 4 mg IV, repeated once after five minutes if seizing continues",
      "C": "Levetiracetam 60 mg/kg IV as the very first drug given at this point",
      "D": "Propofol infusion after intubation as the first-line treatment for the seizure"
    },
    "answer": "B",
    "explanation": "Phenytoin is a second-line drug and a fast load carries hypotension and arrhythmia risk, so it does not come before a benzodiazepine. Levetiracetam is also second-line and should follow, not replace, the benzodiazepine. Propofol and intubation are reserved for refractory status after adequate first- and second-line treatment.",
    "id": 141
  },
  {
    "domain": "neurologic",
    "chapter": 15,
    "question": "A 75-kg man is seizing for 5 minutes and no one can place an IV line. What is the most appropriate treatment?",
    "options": {
      "A": "Midazolam 10 mg IM into the thigh while IV access is attempted",
      "B": "Wait for IV access before giving any medication to avoid wrong dosing",
      "C": "Lorazepam 4 mg given by mouth once the patient can swallow safely",
      "D": "Phenytoin 1,500 mg IM into the thigh as a single loading dose"
    },
    "answer": "A",
    "explanation": "Waiting for access leaves a prolonged seizure untreated when an effective intramuscular option exists. Oral medication cannot be given to a patient who is seizing and cannot protect his airway. Intramuscular phenytoin is erratically absorbed and is not an acceptable loading route.",
    "id": 142
  },
  {
    "domain": "neurologic",
    "chapter": 15,
    "question": "A patient is found seizing. The fingerstick glucose is 38 mg/dL and the seizure has lasted 3 minutes. Which approach is most appropriate?",
    "options": {
      "A": "Give lorazepam 4 mg IV and recheck the glucose in the morning",
      "B": "Load fosphenytoin 20 mg PE/kg and check the labs after the loading dose",
      "C": "Give levetiracetam 60 mg/kg and wait for the glucose to rise unaided",
      "D": "Give IV dextrose and thiamine, and a benzodiazepine if it persists"
    },
    "answer": "D",
    "explanation": "A benzodiazepine alone will not correct the metabolic cause, and waiting until morning to recheck a glucose of 38 is dangerous. Fosphenytoin and levetiracetam are anticonvulsants that do not treat hypoglycemic seizures and may fail until the glucose is corrected.",
    "id": 143
  },
  {
    "domain": "neurologic",
    "chapter": 15,
    "question": "A patient continues to seize after lorazepam 4 mg IV twice. Ten minutes have passed since the first dose. Which is the best next step?",
    "options": {
      "A": "Give a third dose of lorazepam 4 mg and wait another ten minutes",
      "B": "Start an oral antiepileptic drug through a nasogastric tube right away",
      "C": "Give IV levetiracetam 60 mg/kg (maximum 4,500 mg) over 10 minutes",
      "D": "Observe for 30 minutes because most seizures stop without more drugs"
    },
    "answer": "C",
    "explanation": "A third benzodiazepine dose adds respiratory depression and little benefit once two adequate doses have failed. Enteral drugs are too slow for an active seizure. Observation after a seizure has already exceeded 10 minutes risks brain injury, since status epilepticus does not reliably resolve on its own.",
    "id": 144
  },
  {
    "domain": "neurologic",
    "chapter": 15,
    "question": "A 70-year-old woman had a witnessed tonic-clonic seizure 90 minutes ago, received lorazepam 2 mg, and remains unresponsive to voice with subtle facial twitching. Her glucose is normal. What is the best next step?",
    "options": {
      "A": "Reassure the nurse that post-ictal states can last for several hours",
      "B": "Give another benzodiazepine dose to speed her recovery of alertness",
      "C": "Order a routine EEG for the next weekday morning clinic visit",
      "D": "Obtain an urgent EEG for nonconvulsive status and call neurology"
    },
    "answer": "D",
    "explanation": "A post-ictal state that is not improving by 60 minutes, with facial twitching, should not be accepted as normal. More benzodiazepine without a diagnosis adds sedation and may hide the exam. A routine outpatient EEG delays the diagnosis of a treatable emergency.",
    "id": 145
  },
  {
    "domain": "neurologic",
    "chapter": 15,
    "question": "A 48-year-old woman with a sodium of 112 mmol/L has a generalized seizure that persists after lorazepam. Which additional treatment addresses the cause?",
    "options": {
      "A": "3 percent saline 100 mL over 10 minutes, with the benzodiazepine",
      "B": "Fluid restriction alone, with the sodium rechecked after six hours",
      "C": "Normal saline 1 liter over one hour, with no other treatment",
      "D": "Furosemide alone, since correcting sodium too quickly is always dangerous"
    },
    "answer": "A",
    "explanation": "Fluid restriction is too slow for a seizing patient with severe hyponatremia. Isotonic saline in a patient who may have a water-retention state can lower the sodium further. Withholding hypertonic saline because of a fear of overcorrection ignores that a controlled bolus is the standard treatment for symptomatic severe hyponatremia.",
    "id": 146
  },
  {
    "domain": "neurologic",
    "chapter": 15,
    "question": "A 76-year-old woman with creatinine clearance 20 mL/min on cefepime 2 g every 8 hours develops confusion, myoclonus, and a brief generalized seizure. What is the best management?",
    "options": {
      "A": "Continue cefepime because the seizure is unrelated to antibiotic therapy",
      "B": "Increase the cefepime dose because the infection may be undertreated",
      "C": "Stop cefepime, treat the seizure, and ask pharmacy for an alternative",
      "D": "Switch to imipenem, which carries a lower risk of seizures"
    },
    "answer": "C",
    "explanation": "Cefepime accumulates in renal failure and neurotoxicity is well documented, so continuing it risks recurrent seizures. A higher dose would worsen the toxicity. Imipenem carries a higher, not lower, seizure risk among the common beta-lactams.",
    "id": 147
  },
  {
    "domain": "neurologic",
    "chapter": 15,
    "question": "A 55-year-old man with epilepsy on levetiracetam 1,000 mg twice daily is NPO for bowel surgery. He has missed two doses. What should you do?",
    "options": {
      "A": "Give levetiracetam 1,000 mg IV twice daily without interruption",
      "B": "Wait for diet to resume, then restart the home dose slowly over three days",
      "C": "Substitute oral lorazepam as needed and skip the antiepileptic",
      "D": "Hold all antiepileptics until the patient has another seizure"
    },
    "answer": "A",
    "explanation": "Delaying and slowly restarting leaves him unprotected for days, when an IV form at the same milligram dose exists. Lorazepam as needed does not provide maintenance seizure prevention. Holding antiepileptics until a breakthrough seizure invites the very event the drug prevents.",
    "id": 148
  },
  {
    "domain": "neurologic",
    "chapter": 15,
    "question": "A 38-year-old woman stands from the toilet, turns pale, and falls with brief stiffening and jerking for 15 seconds. She is oriented within one minute and has no tongue bite. What is the most likely diagnosis and next step?",
    "options": {
      "A": "Epilepsy that needs a loading dose of fosphenytoin given immediately",
      "B": "A psychogenic nonepileptic event that needs no further workup",
      "C": "Convulsive syncope; check orthostatic vitals, an ECG, and telemetry",
      "D": "Hypoglycemia that needs only dextrose and no further testing"
    },
    "answer": "C",
    "explanation": "The trigger, pallor, brief jerking, and rapid clear recovery favor syncope, so loading an antiepileptic is not warranted. Calling it psychogenic without a workup could miss an arrhythmia. Glucose should be checked, but no data suggest hypoglycemia, and a cardiac or orthostatic cause still needs to be excluded.",
    "id": 149
  },
  {
    "domain": "neurologic",
    "chapter": 15,
    "question": "You order fosphenytoin for a patient who continues to seize after benzodiazepines. Which administration plan is correct?",
    "options": {
      "A": "Push it as a bolus over two minutes to stop the seizure faster",
      "B": "Infuse at no more than 150 mg PE/min with ECG and blood pressure monitoring",
      "C": "Mix it in dextrose and run it at 100 mg per minute without monitoring",
      "D": "Give it by rapid intramuscular injection only to avoid heart rhythm problems"
    },
    "answer": "B",
    "explanation": "A rapid push risks hypotension and arrhythmia, and the labeled rate limit exists for that reason. The rate and the lack of monitoring in the dextrose option both ignore the need for cardiac monitoring. Intramuscular fosphenytoin can be used when there is no access but is not chosen to avoid arrhythmia, and it is slower than an IV load.",
    "id": 150
  },
  {
    "domain": "neurologic",
    "chapter": 16,
    "question": "At 2:40 a.m. a nurse reports that a 72-year-old man on the medical floor has a new right facial droop and cannot speak clearly. He was last seen talking normally at 1:45 a.m. Fingerstick glucose is 38 mg/dL. He has type 2 diabetes treated with insulin glargine. What is the best immediate action?",
    "options": {
      "A": "Activate the stroke team and send him straight to CT before touching the glucose or anything else",
      "B": "Give aspirin 325 mg by mouth and recheck his neurologic exam in thirty minutes",
      "C": "Lower his blood pressure aggressively and wait for the glucose to rise on its own",
      "D": "Give intravenous dextrose per protocol, recheck glucose, and reassess the deficit afterward"
    },
    "answer": "D",
    "explanation": "Sending him to CT without correcting a glucose of 38 mg/dL skips the most reversible cause of his deficit, and the stroke pathway can run in parallel with dextrose. Aspirin by mouth is unsafe before hemorrhage is excluded, and he cannot swallow reliably with slurred speech. Aggressive blood pressure lowering in a possible stroke can harm brain tissue, and hypoglycemia does not correct by waiting.",
    "id": 151
  },
  {
    "domain": "neurologic",
    "chapter": 16,
    "question": "A 66-year-old woman hospitalized for pneumonia is found at 4:10 a.m. unable to move her left arm and leg. She was last seen normal at 11 p.m. when she went to sleep. Glucose is 112 mg/dL. Blood pressure is 168/92 mmHg. What time do you record as the last known well?",
    "options": {
      "A": "4:10 a.m., because that is when the deficit was discovered by staff",
      "B": "2:00 a.m., the midpoint between when she slept and when she was found",
      "C": "11:00 p.m., the last time she was confirmed to be at her baseline",
      "D": "The time of the first scan, since imaging defines the onset of symptoms"
    },
    "answer": "C",
    "explanation": "Using the time of discovery shortens the clock falsely and could lead to treating outside a safe window. Averaging the sleep period invents a time nobody observed. The scan time is a process timestamp and says nothing about when the brain was last normal, so it cannot start the clock.",
    "id": 152
  },
  {
    "domain": "neurologic",
    "chapter": 16,
    "question": "A 58-year-old man with atrial fibrillation on a heparin infusion develops sudden right-sided weakness on a ward. Last known well was 50 minutes ago. Noncontrast head CT shows no hemorrhage. Blood pressure is 205/115 mmHg. The stroke neurologist is considering thrombolysis. What is the next step regarding the infusion and pressure?",
    "options": {
      "A": "Continue the heparin infusion at the current rate and hold off treating pressure until later tonight",
      "B": "Stop the heparin, then lower pressure below 185/110 mmHg with an intravenous agent per protocol",
      "C": "Give a second heparin bolus and allow permissive hypertension up to 220/120 mmHg",
      "D": "Switch to oral aspirin and observe blood pressure for six hours before deciding"
    },
    "answer": "B",
    "explanation": "Continuing heparin keeps the patient anticoagulated during a thrombolysis decision and raises bleeding risk. Another heparin bolus compounds the anticoagulation, and permissive hypertension applies to patients not receiving thrombolysis, not candidates for it. Oral aspirin cannot be given safely before the treatment decision, and observation for six hours would use up the treatment window.",
    "id": 153
  },
  {
    "domain": "neurologic",
    "chapter": 16,
    "question": "A nurse calls about a 49-year-old postoperative patient with the worst headache of her life that began suddenly twenty minutes ago, with brief vomiting and a stiff neck. Vitals are stable and she is alert. Which first step best fits the red flags in this call?",
    "options": {
      "A": "Obtain an urgent head CT and call the attending about possible subarachnoid hemorrhage",
      "B": "Give acetaminophen and an antiemetic, then reassess the headache at the next scheduled vital signs round",
      "C": "Send an erythrocyte sedimentation rate and wait for the result before ordering any imaging",
      "D": "Order a lumbar puncture at the bedside before any imaging is performed"
    },
    "answer": "A",
    "explanation": "Treating a thunderclap headache with acetaminophen alone and waiting hours delays diagnosis of a bleed that can rebleed fatally. An erythrocyte sedimentation rate addresses giant cell arteritis in older patients and does not fit this sudden presentation. A bedside lumbar puncture before imaging skips the quick, sensitive scan and exposes her to risk if a mass or swelling is present.",
    "id": 154
  },
  {
    "domain": "neurologic",
    "chapter": 16,
    "question": "A 70-year-old man on rivaroxaban has a sudden left-sided deficit with last known well 90 minutes ago. CT shows no hemorrhage. Platelets are 210,000 per microliter. Which fact most strongly affects whether he can receive intravenous thrombolysis?",
    "options": {
      "A": "A platelet count of 210,000 per microliter, which is within the normal reference range",
      "B": "The rivaroxaban dose that he took only nine hours ago, well within forty-eight hours",
      "C": "A last known well of only ninety minutes before the stroke alert was called",
      "D": "The absence of hemorrhage on his noncontrast head CT scan done on arrival"
    },
    "answer": "B",
    "explanation": "A platelet count above 100,000 per microliter does not exclude treatment. A last known well of ninety minutes is well inside the standard 4.5 hour window and favors treatment. A scan without hemorrhage is a requirement for treatment, so it supports eligibility rather than preventing it.",
    "id": 155
  },
  {
    "domain": "neurologic",
    "chapter": 16,
    "question": "A 63-year-old woman with an NIHSS of 14, severe aphasia and gaze deviation to the left has a CT angiogram showing a proximal middle cerebral artery occlusion 3 hours after last known well. What treatment pathway should you ask the stroke team about?",
    "options": {
      "A": "Thrombolysis if eligible plus mechanical thrombectomy for the large vessel occlusion",
      "B": "Only aspirin by mouth and a formal swallow evaluation performed in the morning",
      "C": "Observation with permissive hypertension and no intervention until symptoms evolve or worsen further",
      "D": "A full-dose heparin infusion to prevent clot propagation in the artery"
    },
    "answer": "A",
    "explanation": "Aspirin alone and a morning swallow screen waste the window for therapies proven to restore flow. Observation without intervention abandons a patient with a treatable large vessel occlusion. A full-dose heparin infusion does not recanalize an occlusion and raises hemorrhage risk in an acute large infarct.",
    "id": 156
  },
  {
    "domain": "neurologic",
    "chapter": 16,
    "question": "A 68-year-old man on warfarin with an INR of 3.4 develops a sudden severe headache and drowsiness. Head CT shows a large intracerebral hemorrhage. Blood pressure is 190/100 mmHg. What is the most important first treatment?",
    "options": {
      "A": "Give intravenous labetalol alone to bring his pressure down to normal range immediately",
      "B": "Give fresh frozen plasma alone and repeat his INR with the morning laboratory draw",
      "C": "Observe him on the ward with neurologic checks every four hours until the morning team arrives",
      "D": "Reverse warfarin with prothrombin complex concentrate and vitamin K, and call neurosurgery"
    },
    "answer": "D",
    "explanation": "Treating pressure without reversing the anticoagulant lets the bleed expand and drops perfusion unpredictably. Plasma alone is slow and carries a large volume, and waiting for a morning INR leaves him anticoagulated during hematoma growth. Neurologic checks every four hours on a ward is far too little monitoring for an expanding bleed.",
    "id": 157
  },
  {
    "domain": "neurologic",
    "chapter": 16,
    "question": "A patient on the ward has a stroke alert with a systolic blood pressure of 195 mmHg. Imaging shows an ischemic stroke from a proximal occlusion, and thrombolysis is not planned. What is the usual management of the pressure?",
    "options": {
      "A": "Lower it to under 140 mmHg within the first hour with intravenous nicardipine",
      "B": "Give a high dose of oral clonidine and recheck in thirty minutes",
      "C": "Allow permissive hypertension and treat only if above about 220/120 mmHg",
      "D": "Hold all fluids and administer diuretics to reduce his vascular volume"
    },
    "answer": "C",
    "explanation": "Aggressive lowering to under 140 mmHg can shrink collateral flow and enlarge the infarct. Oral clonidine acts unpredictably and can drop pressure abruptly in a vulnerable brain. Fluid restriction and diuretics reduce volume and perfusion pressure, which hurts the penumbra.",
    "id": 158
  },
  {
    "domain": "neurologic",
    "chapter": 16,
    "question": "A 55-year-old man complains of a headache with fever of 39.4 C, neck stiffness, and new confusion on day 3 of a hospital stay. He has no focal deficit and otherwise normal vitals. What is the best order of actions?",
    "options": {
      "A": "Obtain a head CT first and start antibiotics only after the radiology report is finalized",
      "B": "Draw blood cultures and start empiric antibiotics now, imaging before any lumbar puncture",
      "C": "Perform a lumbar puncture first and give antibiotics only after the cerebrospinal fluid results return",
      "D": "Give acetaminophen and repeat his temperature in four hours before deciding anything else"
    },
    "answer": "B",
    "explanation": "Delaying antibiotics for a finalized imaging report costs time in bacterial meningitis, where every hour matters. Waiting for cerebrospinal fluid before antibiotics has the same fault, and new confusion is a reason to image before puncture. Treating only the fever with acetaminophen ignores a likely central nervous system infection.",
    "id": 159
  },
  {
    "domain": "neurologic",
    "chapter": 16,
    "question": "A nurse reports that an inpatient with new left arm weakness had symptoms that fully resolved after ten minutes, and he is now talking normally. Last known well after full resolution was 20 minutes ago. What is the best response?",
    "options": {
      "A": "Reassure the nurse and wait until morning rounds for the primary team to see him",
      "B": "Give a sedative and reassess only if symptoms return during the night",
      "C": "Treat it as a transient ischemic attack with urgent imaging and cardiac monitoring",
      "D": "Label the event a stroke mimic because the deficit resolved without any treatment at all"
    },
    "answer": "C",
    "explanation": "Waiting for morning ignores the high short-term risk of a completed stroke after a transient event. Sedation masks neurologic checks and does nothing for a vascular cause. Calling a resolved deficit a mimic is wrong, since resolution is the definition of a transient ischemic attack and not evidence of a benign cause.",
    "id": 160
  },
  {
    "domain": "infectious",
    "chapter": 17,
    "question": "At 3:15 a.m. you are called to see a 68-year-old man on day 3 after colectomy. Temperature is 38.9 C, heart rate 118, blood pressure 92/54 mmHg, respiratory rate 24, and he is newly confused. Lactate is 4.2 mmol/L. What is the best initial plan?",
    "options": {
      "A": "Give acetaminophen, repeat vital signs in one hour, and call back if the temperature stays high",
      "B": "Order a CT abdomen with oral contrast and hold antibiotics until the scan is read",
      "C": "Start a vasopressor first, before any fluids, because the pressure is already below 90",
      "D": "Obtain blood cultures and lactate, start broad antibiotics, and begin 30 mL/kg crystalloid"
    },
    "answer": "D",
    "explanation": "Treating the temperature and waiting an hour leaves a patient with evident hypoperfusion untreated. Holding antibiotics for a scan delays the most time-sensitive therapy in septic shock, and oral contrast adds delay. Starting a pressor before any fluid skips the standard first step in a patient who is likely volume depleted.",
    "id": 161
  },
  {
    "domain": "infectious",
    "chapter": 17,
    "question": "A resident is teaching a medical student about bedside sepsis screening on the ward. Which group of findings makes up the qSOFA score?",
    "options": {
      "A": "Respiratory rate of 22 or more, altered mentation, and systolic pressure of 100 mmHg or less",
      "B": "Temperature above 38 C, heart rate above 90, and white count above 12,000 per microliter",
      "C": "Lactate above 2 mmol/L, creatinine above 2 mg/dL, and platelet count under 100,000",
      "D": "Mean arterial pressure under 65 mmHg despite fluids, requiring vasopressors to maintain pressure"
    },
    "answer": "A",
    "explanation": "The group of temperature, heart rate and white count describes elements of SIRS, an older and less specific screen. Lactate, creatinine and platelets are laboratory markers of organ dysfunction and not the three bedside qSOFA items. Pressure under 65 despite fluids with a vasopressor requirement defines septic shock, not the qSOFA screen.",
    "id": 162
  },
  {
    "domain": "infectious",
    "chapter": 17,
    "question": "An 80 kg man with no heart failure has sepsis from pneumonia, a blood pressure of 84/50 mmHg and a lactate of 4.5 mmol/L. How much crystalloid should be planned in the first three hours, and how should it be given?",
    "options": {
      "A": "800 mL over twelve hours, because maintenance fluid is enough to treat the sepsis",
      "B": "2,400 mL of balanced crystalloid within three hours, reassessing after each bolus",
      "C": "4,000 mL of normal saline in thirty minutes regardless of the examination findings",
      "D": "1,000 mL only, since larger volumes always cause pulmonary edema in hospitalized patients"
    },
    "answer": "B",
    "explanation": "Maintenance-rate fluid over twelve hours gives far too little volume for hypotension with a lactate of 4.5. A fast four-liter infusion ignores bedside reassessment and the weight-based target, and it risks overload. Larger volumes do not always cause pulmonary edema, and capping at one liter leaves a hypotensive patient underresuscitated.",
    "id": 163
  },
  {
    "domain": "infectious",
    "chapter": 17,
    "question": "A patient in septic shock has no peripheral blood culture yet because the nurse has failed two sticks and the patient has poor veins. It has been 40 minutes since you recognized sepsis. What is the best next move?",
    "options": {
      "A": "Give the first antibiotic now and draw cultures as soon as access allows",
      "B": "Wait until two full culture sets are drawn, even if that takes several hours",
      "C": "Hold antibiotics until the urine culture grows an organism the next morning",
      "D": "Draw a single culture set and delay antibiotics until the white count returns"
    },
    "answer": "A",
    "explanation": "Waiting hours for cultures delays antibiotics in a patient in shock, where each hour of delay raises mortality. Waiting for a urine culture to grow takes a day and ignores other sources. Delaying antibiotics for a white count has no benefit and the count does not change the decision.",
    "id": 164
  },
  {
    "domain": "infectious",
    "chapter": 17,
    "question": "A nurse reports a temperature of 38.6 C in a patient on postoperative day 1 after hip replacement. Heart rate is 88, blood pressure 130/78, oxygen saturation 96 percent, the lungs are clear, and the wound is clean and dry. What is the best approach?",
    "options": {
      "A": "Start vancomycin and piperacillin-tazobactam immediately for a presumed deep prosthetic joint infection",
      "B": "Order blood cultures, urine cultures, and a CT chest abdomen pelvis right away",
      "C": "Examine him fully, review lines and drugs, give acetaminophen, and recheck vitals in an hour",
      "D": "Transfer to the intensive care unit because fever signals impending shock"
    },
    "answer": "C",
    "explanation": "Broad antibiotics for an early postoperative fever in a stable patient exposes him to resistance and C. difficile with little expected benefit. A broad culture and imaging sweep is low yield on day 1 and costs radiation and time. An ICU transfer for a stable patient with a low-grade fever misuses a scarce bed.",
    "id": 165
  },
  {
    "domain": "infectious",
    "chapter": 17,
    "question": "After 30 mL/kg of lactated Ringer's solution, a septic patient's blood pressure is 82/44 mmHg with a mean arterial pressure of 57 mmHg. The lungs are clear. What is the next step?",
    "options": {
      "A": "Start norepinephrine to keep mean arterial pressure at 65 mmHg or above and call the ICU",
      "B": "Give another 30 mL/kg of fluid in the next hour regardless of the lung examination",
      "C": "Switch to phenylephrine alone at a high dose as the first-line pressor",
      "D": "Stop all antibiotics to avoid worsening vasodilation until the cultures finalize in two days"
    },
    "answer": "A",
    "explanation": "A second full fluid load without reassessment risks overload and does not follow the stepwise approach. Phenylephrine is not the first-line vasopressor in septic shock. Stopping antibiotics removes treatment of the underlying infection and does not address hypotension.",
    "id": 166
  },
  {
    "domain": "infectious",
    "chapter": 17,
    "question": "The initial lactate in a febrile patient with a heart rate of 112 and blood pressure of 108/62 mmHg is 3.1 mmol/L. What should you do about the lactate?",
    "options": {
      "A": "Ignore it because lactate matters only when it is above 10 mmol/L",
      "B": "Assume it reflects metformin use and stop the sepsis workup entirely tonight",
      "C": "Give sodium bicarbonate to correct it and recheck the next morning",
      "D": "Repeat it within two to four hours to confirm that it is clearing"
    },
    "answer": "D",
    "explanation": "Lactate above 2 mmol/L is already abnormal and gains meaning well below 10. Attributing it to metformin without evidence stops a workup that may be needed. Bicarbonate does not fix the cause of a raised lactate, and checking it the next morning leaves hours without monitoring.",
    "id": 167
  },
  {
    "domain": "infectious",
    "chapter": 17,
    "question": "A patient with a Foley catheter in place for three weeks has a temperature of 38.5 C, suprapubic tenderness and no other source on examination. How should the urine be sampled?",
    "options": {
      "A": "Send culture from the collection bag and leave the old catheter in place",
      "B": "Flush the catheter with antibiotic solution and repeat the culture in two days",
      "C": "Replace the catheter and send urine from the new one, plus blood cultures",
      "D": "Skip cultures because catheter urine is always colonized in hospitalized patients"
    },
    "answer": "C",
    "explanation": "Bag urine reflects biofilm colonization of the old catheter and does not reliably identify the infecting organism. Flushing with antibiotics does not clear biofilm and delays diagnosis. Skipping cultures ignores the chance of a true catheter infection, since symptoms with fever warrant testing.",
    "id": 168
  },
  {
    "domain": "infectious",
    "chapter": 17,
    "question": "On day 9 of ceftriaxone for pneumonia, a patient has a temperature of 38.4 C, a new mild rash and eosinophilia. Heart rate is 84, blood pressure is normal, and he looks well. Cultures are negative. What should you consider?",
    "options": {
      "A": "Broaden to meropenem and vancomycin immediately for presumed resistant sepsis",
      "B": "Start high-dose steroids for presumed adrenal insufficiency without checking a cortisol level",
      "C": "Give acetaminophen every four hours and delay any evaluation until the next admission",
      "D": "Drug fever, then review recent new drugs and stop the likely offender with the team"
    },
    "answer": "D",
    "explanation": "Escalating antibiotics in a well-appearing patient with negative cultures adds drug exposure and may worsen the problem. Empiric steroids without a cortisol check skip the usual evaluation and have no supporting findings here. Treating only with acetaminophen and deferring evaluation ignores a likely, reversible cause.",
    "id": 169
  },
  {
    "domain": "infectious",
    "chapter": 17,
    "question": "Which finding in a septic patient best justifies calling the ICU at night?",
    "options": {
      "A": "A temperature of 38.5 C with a heart rate of 96 that improved after acetaminophen was given",
      "B": "Persistent mean arterial pressure under 65 mmHg after 30 mL/kg of crystalloid",
      "C": "A lactate of 1.8 mmol/L with normal mentation and stable vitals",
      "D": "A white count of 13,000 per microliter without other abnormal findings"
    },
    "answer": "B",
    "explanation": "A fever that responds to acetaminophen with a modest heart rate does not by itself call for intensive care. A lactate below 2 mmol/L with stable vitals is reassuring. An isolated mildly raised white count is not a sign of organ dysfunction.",
    "id": 170
  },
  {
    "domain": "infectious",
    "chapter": 18,
    "question": "A 62-year-old man with a tunneled central line on the ward has a temperature of 38.9 C and shaking chills after a line flush. Heart rate is 108 and blood pressure is 118/70 mmHg. What is the best next step?",
    "options": {
      "A": "Draw cultures from the central line alone and wait for the results before starting treatment",
      "B": "Draw paired line and peripheral cultures, then start vancomycin plus a Gram-negative agent",
      "C": "Pull the line immediately without drawing cultures and give no antibiotics until morning rounds",
      "D": "Give acetaminophen and re-examine the site in the morning before sending any tests"
    },
    "answer": "B",
    "explanation": "Cultures from the line alone cannot show whether the line is the source, since a catheter sample can be positive from colonization. Removing the line with no cultures and no antibiotics leaves a possible bloodstream infection untreated for hours. Acetaminophen and a morning exam ignore rigors after a flush, which strongly suggest line bacteremia.",
    "id": 171
  },
  {
    "domain": "infectious",
    "chapter": 18,
    "question": "A hospitalist is reviewing line infections with a student. Which finding generally requires removal of a nontunneled central venous catheter?",
    "options": {
      "A": "Blood cultures growing Staphylococcus aureus, which generally require removal of the catheter",
      "B": "A single bottle of coagulase-negative staphylococcus in one of four culture bottles drawn overnight",
      "C": "A line placed two weeks ago with a clean, dry site in an afebrile patient",
      "D": "A fever of 38.1 C that resolved overnight without any positive culture or site findings"
    },
    "answer": "A",
    "explanation": "One positive bottle of coagulase-negative staphylococcus among several is usually a contaminant. A clean line in an afebrile patient has no infection finding. A short fever that resolved with no positive cultures does not justify removing a needed line.",
    "id": 172
  },
  {
    "domain": "infectious",
    "chapter": 18,
    "question": "A 55-year-old woman on day 6 of ceftriaxone has six loose stools tonight. Her stool toxin test is positive, white count is 12,000 per microliter, creatinine is 0.9 mg/dL, and blood pressure is normal. What is the best treatment?",
    "options": {
      "A": "Start oral metronidazole 500 mg three times daily as first-line therapy for ten days",
      "B": "Give loperamide to slow the stool output and repeat the stool test in two days",
      "C": "Start oral vancomycin 125 mg four times daily or fidaxomicin, and stop unneeded antibiotics",
      "D": "Start intravenous vancomycin 1 g twice daily because the colitis prevents oral absorption of the drug"
    },
    "answer": "C",
    "explanation": "Metronidazole is no longer preferred for an initial episode when vancomycin or fidaxomicin is available. Loperamide risks megacolon and does nothing for the infection. Intravenous vancomycin does not reach the colon lumen in useful amounts, so the oral route is the right one.",
    "id": 173
  },
  {
    "domain": "infectious",
    "chapter": 18,
    "question": "A 72-year-old man on antibiotics has a temperature of 38.5 C, blood pressure 82/48 mmHg, a distended tender abdomen, minimal stool output, a white count of 28,000 per microliter and a lactate of 4.0 mmol/L. Toxin is positive. What is the best management?",
    "options": {
      "A": "Oral vancomycin 125 mg four times daily alone, reassessing in forty-eight hours",
      "B": "Oral vancomycin 500 mg four times daily plus intravenous metronidazole, with ICU and surgery called",
      "C": "Loperamide and a clear liquid diet, then repeat the stool toxin test the next morning",
      "D": "Intravenous ceftriaxone for the sepsis and hold all anti-Clostridioides therapy until the culture returns"
    },
    "answer": "B",
    "explanation": "Standard-dose oral vancomycin alone undertreats fulminant disease with shock and ileus. Loperamide and a diet change ignore a patient in shock and risk worsening dilation. Holding therapy for Clostridioides and giving only ceftriaxone treats the wrong target and further disrupts the flora.",
    "id": 174
  },
  {
    "domain": "infectious",
    "chapter": 18,
    "question": "A patient on chemotherapy has an oral temperature of 38.6 C and an absolute neutrophil count of 200 per microliter. Blood pressure is 118/72 mmHg. She has a port. What should you do?",
    "options": {
      "A": "Draw cultures from each port lumen and a peripheral vein, then give an antipseudomonal beta-lactam within an hour",
      "B": "Wait for a repeat temperature at four hours before sending cultures or any antibiotics",
      "C": "Give acetaminophen, obtain a rectal temperature, and start antibiotics after the morning laboratory results return",
      "D": "Start oral ciprofloxacin and move her to a regular room with no precautions"
    },
    "answer": "A",
    "explanation": "Waiting four hours delays treatment in a patient with almost no neutrophils, where bacteremia can progress to shock quickly. A rectal temperature can seed the bloodstream, and waiting for morning labs wastes the hour that matters. Oral ciprofloxacin is not adequate initial therapy and dropping precautions is unsafe.",
    "id": 175
  },
  {
    "domain": "infectious",
    "chapter": 18,
    "question": "Which finding is a specific reason to add vancomycin to an antipseudomonal beta-lactam in neutropenic fever?",
    "options": {
      "A": "Fever persisting beyond twelve hours in a patient who is otherwise hemodynamically stable and eating normally",
      "B": "Any absolute neutrophil count below 500 per microliter at the time of fever",
      "C": "A positive nasal swab for influenza in the previous week without symptoms",
      "D": "Hemodynamic instability, suspected catheter infection, or skin and soft tissue infection"
    },
    "answer": "D",
    "explanation": "Persistent fever in a stable patient is not by itself a reason to add Gram-positive cover in the first hours. A low neutrophil count is the reason to treat but does not specify vancomycin. An old, asymptomatic influenza swab has no bearing on Gram-positive coverage.",
    "id": 176
  },
  {
    "domain": "infectious",
    "chapter": 18,
    "question": "A patient with a Foley catheter in place for three weeks has a temperature of 38.4 C, new delirium and costovertebral angle tenderness. No other source is found. What is the best urine plan?",
    "options": {
      "A": "Culture the urine from the collection bag and leave the old catheter in place during treatment",
      "B": "Give acetaminophen and keep the catheter because the indication for it still exists",
      "C": "Replace the catheter, culture the fresh urine, and start Gram-negative antibiotics",
      "D": "Irrigate the bladder with antibiotic solution through the existing catheter every shift tonight"
    },
    "answer": "C",
    "explanation": "Bag urine reflects old biofilm and misleads treatment. Keeping an old catheter and giving only acetaminophen leaves a likely infected device and a febrile patient untreated. Bladder irrigation with antibiotics does not treat an upper tract infection and promotes resistance.",
    "id": 177
  },
  {
    "domain": "infectious",
    "chapter": 18,
    "question": "A ward patient on day 5 of admission develops a new right lower lobe infiltrate, fever, purulent sputum, and an oxygen requirement of 4 L/min. She received intravenous antibiotics last month. What is the best empiric plan?",
    "options": {
      "A": "Ceftriaxone alone, since community-acquired pneumonia regimens cover most hospital-acquired pneumonia pathogens",
      "B": "Vancomycin or linezolid plus an antipseudomonal beta-lactam, sending sputum and an MRSA swab",
      "C": "Oral azithromycin alone with a repeat chest radiograph in seventy-two hours",
      "D": "Hold antibiotics until bronchoscopy samples are taken in the intensive care unit next week"
    },
    "answer": "B",
    "explanation": "Ceftriaxone alone misses Pseudomonas and MRSA, which are the hospital organisms of concern after recent intravenous antibiotics. Azithromycin alone covers atypical organisms but not the main hospital pathogens. Waiting days for a bronchoscopy leaves a hypoxic patient untreated.",
    "id": 178
  },
  {
    "domain": "infectious",
    "chapter": 18,
    "question": "You are managing a patient with profound neutropenia and fever. Which action is contraindicated?",
    "options": {
      "A": "Give acetaminophen for comfort after cultures are drawn and vitals are documented",
      "B": "Draw blood cultures from both a central line lumen and a peripheral vein",
      "C": "Start antibiotics before the complete blood count returns from the laboratory",
      "D": "Take a rectal temperature or place a suppository to treat the fever"
    },
    "answer": "D",
    "explanation": "Acetaminophen for comfort is acceptable once cultures are drawn and the fever curve is recorded. Paired cultures are the standard approach. Starting antibiotics before the count is back is correct, since the first hour matters more than the lab result.",
    "id": 179
  },
  {
    "domain": "infectious",
    "chapter": 18,
    "question": "A patient with a nontunneled central line has Candida albicans growing in two blood culture sets. She is hemodynamically stable. What is the best plan?",
    "options": {
      "A": "Start an echinocandin, remove the line, and arrange a dilated eye examination",
      "B": "Keep the line, start oral fluconazole, and repeat cultures only if fever returns",
      "C": "Treat for three days only because Candida in the blood is usually a contaminant",
      "D": "Remove the line and give no antifungal since removal alone clears the infection"
    },
    "answer": "A",
    "explanation": "Keeping the catheter and using an oral azole as a first agent risks persistent fungemia in a patient with a central device. Candida in the blood is never treated as a contaminant and needs about 14 days after clearance. Line removal alone does not treat the bloodstream infection already established.",
    "id": 180
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "A nurse calls at 2 a.m. about an 80 kg man on postoperative day 1 from a hernia repair. He has made 90 mL of urine in six hours and has no urinary catheter. His abdomen is slightly distended, and blood pressure is 128/76 mmHg. What is the best first step?",
    "options": {
      "A": "Give furosemide 40 mg intravenously to stimulate urine output right away",
      "B": "Give a 2 liter normal saline bolus over thirty minutes without further assessment",
      "C": "Perform a bladder scan to look for retention before giving fluid or diuretics",
      "D": "Order a renal ultrasound and wait for the morning team before doing anything else"
    },
    "answer": "C",
    "explanation": "Furosemide in a patient who may be retaining urine does not address the cause and can worsen bladder distension. A large saline bolus without assessment risks overload and treats a problem that may not exist. A morning ultrasound leaves a simple, reversible obstruction untreated for hours.",
    "id": 181
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "A 78-year-old man with benign prostatic hyperplasia has not voided for ten hours after surgery. Bladder scan shows 650 mL and he has suprapubic pain. What should you do?",
    "options": {
      "A": "Give furosemide 40 mg intravenously and recheck the bladder scan in about four hours",
      "B": "Place a urethral catheter, record the volume drained, and watch for post-obstructive diuresis",
      "C": "Encourage oral fluids and try to void again in the morning with no further action",
      "D": "Order an urgent contrast CT of the abdomen and pelvis before any catheter goes into the bladder"
    },
    "answer": "B",
    "explanation": "A diuretic adds more urine to a bladder that is already obstructed at the outlet. Waiting until morning leaves a painful, distended bladder and risks kidney injury from back pressure. Contrast CT before relief wastes time and adds a nephrotoxin to a bladder problem that a catheter can solve.",
    "id": 182
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "A 74-year-old woman with a creatinine rising from 1.0 to 2.1 mg/dL over two days is taking ibuprofen, lisinopril and furosemide for knee pain, hypertension and edema. Blood pressure is 102/60 mmHg and she has dry mucous membranes. What is the best management?",
    "options": {
      "A": "Stop the NSAID and ACE inhibitor, review other nephrotoxins, and reassess volume status",
      "B": "Continue all current medicines unchanged and recheck the creatinine in seventy-two hours",
      "C": "Start a low-dose dopamine infusion to protect the kidneys from any further injury tonight",
      "D": "Give an additional ketorolac dose for flank pain while awaiting the ultrasound result"
    },
    "answer": "A",
    "explanation": "Continuing the same drugs prolongs exposure to agents that reduce kidney blood flow. Low-dose dopamine has not been shown to protect the kidney or improve outcomes. A second NSAID adds a nephrotoxin to a patient whose injury is likely caused by NSAID plus ACE inhibitor in a volume-depleted state.",
    "id": 183
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "Which urine and blood pattern best fits a prerenal cause of acute kidney injury in a patient who is not on diuretics?",
    "options": {
      "A": "Muddy brown granular casts, FENa above 2 percent, and urine sodium above 40 mEq/L on the sample",
      "B": "Red blood cell casts with dysmorphic red cells and proteinuria on the urinalysis",
      "C": "White blood cell casts with pyuria and a recent beta-lactam antibiotic exposure",
      "D": "Urine sodium under 20 mEq/L, FENa under 1 percent, and a BUN to creatinine ratio over 20"
    },
    "answer": "D",
    "explanation": "Muddy brown casts with a high FENa describe acute tubular necrosis. Red cell casts with dysmorphic cells indicate glomerular disease. White cell casts with recent beta-lactam exposure suggest interstitial nephritis.",
    "id": 184
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "A 61-year-old man with cirrhosis and ascites has a creatinine of 2.4 mg/dL from a baseline of 1.0. He takes furosemide and spironolactone. Blood pressure is 96/58 mmHg and there is no fever. What is the best next step?",
    "options": {
      "A": "Continue furosemide and spironolactone to treat the fluid overload driving the kidney injury",
      "B": "Stop diuretics and nephrotoxins, give albumin, and search for infection or bleeding",
      "C": "Perform a large-volume paracentesis of ten liters without albumin replacement tonight",
      "D": "Start high-dose intravenous fluids with normal saline at 250 mL per hour overnight"
    },
    "answer": "B",
    "explanation": "Continuing diuretics in a cirrhotic patient with rising creatinine deepens the volume deficit in the kidney. A very large paracentesis without albumin can worsen circulatory dysfunction and kidney function. Large saline volumes worsen ascites and edema and do not address hepatorenal physiology.",
    "id": 185
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "A man who had a prostate procedure yesterday has gross hematuria, suprapubic pain, and a catheter that has stopped draining. The bladder scan shows 450 mL. What is the best action?",
    "options": {
      "A": "Clamp the catheter for several hours to allow the bladder to fill and drain",
      "B": "Remove the catheter entirely and let the patient try to void spontaneously",
      "C": "Give intravenous furosemide to wash the clots out through a rapid increase in urine flow",
      "D": "Hand irrigate clots with sterile saline and call urology for continuous irrigation"
    },
    "answer": "D",
    "explanation": "Clamping a catheter in a bladder already full of clots makes the distension and pain worse. Removing the catheter leaves a clot-filled bladder unable to void. A diuretic cannot push clots through a blocked catheter.",
    "id": 186
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "Which situation is an urgent indication to call nephrology about dialysis tonight?",
    "options": {
      "A": "Refractory hyperkalemia with ECG changes despite calcium, insulin and dextrose, and other therapy",
      "B": "A creatinine of 3.0 mg/dL with a normal potassium and ongoing urine output in an otherwise alert patient",
      "C": "A BUN of 60 mg/dL without symptoms, acidosis or other metabolic derangement",
      "D": "Oliguria of 20 mL per hour for four hours in an otherwise stable patient"
    },
    "answer": "A",
    "explanation": "A raised creatinine with a normal potassium and ongoing urine output can usually be managed with supportive care. An isolated raised BUN without symptoms is not an emergency indication. Four hours of low urine output in a stable patient calls for a bladder scan and volume assessment first.",
    "id": 187
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "A 45-year-old man found down for about twelve hours has tea-colored urine, a creatine kinase of 48,000 U/L, a potassium of 5.8 mmol/L and low urine output. Lungs are clear. What is the best plan?",
    "options": {
      "A": "Restrict all fluids to protect the lungs and give high-dose furosemide to force a brisk urine output",
      "B": "Give sodium bicarbonate tablets and allow oral fluids as the only treatment",
      "C": "Wait for the repeat creatinine in the morning before choosing any treatment",
      "D": "Start aggressive isotonic fluids, monitor potassium with an ECG, and involve nephrology early"
    },
    "answer": "D",
    "explanation": "Restricting fluid in rhabdomyolysis allows pigment to precipitate in the tubules. Tablets and oral fluids are far too little volume for this degree of muscle injury. Waiting until morning delays the time when fluids do the most good.",
    "id": 188
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "A patient with AKI is about to receive a dose of furosemide for suspected volume overload. What should you do first regarding urine studies?",
    "options": {
      "A": "Give the diuretic first because urine indices are never useful in a patient with AKI",
      "B": "Collect the urine studies only after several doses of diuretic have been given",
      "C": "Send urine sodium, urea, creatinine and microscopy before the diuretic is given",
      "D": "Skip urine studies and rely on the serum creatinine as the sole diagnostic test"
    },
    "answer": "C",
    "explanation": "Urine indices remain useful, particularly urea excretion and microscopy, even when diuretics are involved. Waiting until after several doses makes the sodium numbers unreliable. Relying on serum creatinine alone gives no information about where the injury lies.",
    "id": 189
  },
  {
    "domain": "renal_metabolic",
    "chapter": 19,
    "question": "Using the KDIGO urine output criterion, which finding meets the threshold for acute kidney injury?",
    "options": {
      "A": "Under 40 mL per hour for six consecutive hours in an 80 kg patient",
      "B": "Under 80 mL per hour for two consecutive hours in an 80 kg patient who is eating",
      "C": "Under 60 mL per hour for three consecutive hours in an 80 kg patient",
      "D": "Any single hour with less than 40 mL of urine regardless of the trend"
    },
    "answer": "A",
    "explanation": "Two hours of output below 1 mL/kg per hour is not the defined threshold and is common in normal patients. Three hours of output at 0.75 mL/kg per hour is above the cutoff and shorter than the required period. A single low hour does not meet the criterion, which needs a sustained period.",
    "id": 190
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "A 58-year-old man with end-stage kidney disease who missed dialysis is admitted with weakness. His potassium is 6.9 mmol/L, heart rate is 52, and the ECG shows peaked T waves and a QRS of 120 ms. What is the best first treatment?",
    "options": {
      "A": "Give sodium polystyrene by mouth and recheck the potassium in four hours",
      "B": "Give intravenous calcium first to protect the heart, then insulin with dextrose",
      "C": "Give furosemide 40 mg intravenously and wait for the urine output to rise",
      "D": "Repeat the potassium on a fresh sample and wait for the result before giving any treatment"
    },
    "answer": "B",
    "explanation": "An oral binder acts too slowly to protect a heart with a widening QRS. Furosemide depends on urine production, and a dialysis patient who missed sessions may make little urine. Waiting for a repeat sample delays membrane protection when the ECG already shows toxicity.",
    "id": 191
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "A 55 kg woman with chronic kidney disease has a potassium of 6.4 mmol/L and a glucose of 110 mg/dL. The ECG shows peaked T waves. Calcium has been given. Which insulin approach is safest?",
    "options": {
      "A": "Give 10 units insulin intravenously alone because the glucose is normal already",
      "B": "Give 10 units insulin with 12.5 g dextrose and check glucose in the morning",
      "C": "Give 5 units regular insulin with 25 g dextrose and check glucose hourly afterward",
      "D": "Skip insulin and give only albuterol since insulin is unsafe in kidney disease patients"
    },
    "answer": "C",
    "explanation": "Insulin without dextrose in a patient with a glucose of 110 risks severe hypoglycemia. A half dose of dextrose with a morning glucose check misses the delayed hypoglycemia that is common in kidney disease. Insulin is not unsafe in kidney disease if the dose is reduced and the glucose is monitored, and albuterol alone is too weak.",
    "id": 192
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "A patient with potassium of 7.1 mmol/L and a wide QRS receives 1 g of calcium gluconate over 5 minutes. After a further 5 minutes the QRS is still wide. What is the best next step?",
    "options": {
      "A": "Repeat the calcium dose, since the ECG has not improved and the effect is brief",
      "B": "Stop calcium permanently because it lowers the serum potassium too slowly to matter",
      "C": "Replace calcium with oral calcium carbonate tablets to continue protection",
      "D": "Give a potassium binder alone and monitor, since calcium has now failed"
    },
    "answer": "A",
    "explanation": "Calcium works on the cardiac membrane and not on the serum level, so its slow effect on potassium is not a reason to stop. Oral calcium carbonate is absorbed too slowly and gives no immediate membrane protection. Calcium has not failed after one low dose, and a binder alone does not protect the heart.",
    "id": 193
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "A patient on furosemide has a potassium of 2.7 mmol/L, a magnesium of 1.1 mg/dL and a QTc of 490 ms. What is the best plan?",
    "options": {
      "A": "Give potassium chloride 40 mEq as an intravenous push over two minutes for speed",
      "B": "Give potassium only and recheck magnesium in several days at a later visit",
      "C": "Replace potassium in a dextrose solution to improve cellular uptake of the electrolyte",
      "D": "Replace magnesium too, since low magnesium keeps the kidney wasting potassium"
    },
    "answer": "D",
    "explanation": "An intravenous push of potassium can cause cardiac arrest and is never acceptable. Leaving the magnesium low makes the potassium hard to correct and leaves the QT risk. Dextrose triggers insulin release, which moves potassium into cells and can lower the serum level further.",
    "id": 194
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "What is the usual maximum rate of intravenous potassium chloride infusion through a peripheral line on a general ward?",
    "options": {
      "A": "10 mEq per hour peripherally, faster only centrally with cardiac monitoring",
      "B": "40 mEq per hour through any peripheral line to correct quickly in severe cases",
      "C": "5 mEq per hour only, because higher rates always cause cardiac arrest in everyone",
      "D": "20 mEq per hour through any peripheral line without a cardiac monitor"
    },
    "answer": "A",
    "explanation": "Forty mEq per hour peripherally burns veins and risks arrhythmia without central access and monitoring. Five mEq per hour is not a fixed ceiling, since 10 mEq per hour is accepted peripherally. Twenty mEq per hour without a monitor is a central-line rate and requires continuous ECG monitoring.",
    "id": 195
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "A patient with chronic kidney disease has a potassium of 6.1 mmol/L on a non-hemolyzed sample, a normal ECG, and no symptoms. He takes lisinopril and spironolactone. What is the best approach?",
    "options": {
      "A": "Observe without any action since the patient has no symptoms at present",
      "B": "Order an ECG, stop potassium-raising drugs, and start a potassium-lowering plan",
      "C": "Give calcium gluconate immediately because every potassium above 6 requires calcium first",
      "D": "Transfer to the ICU for emergency dialysis at this potassium level without trying anything"
    },
    "answer": "B",
    "explanation": "Observation alone ignores a true elevation with two potassium-raising drugs on board. Calcium is given for ECG changes and not for a number alone with a normal tracing. Emergency dialysis is not needed first at this level when simpler removal measures have not been tried.",
    "id": 196
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "A telemetry patient on a loop diuretic has a potassium of 2.8 mmol/L, QTc of 520 ms, and runs of ventricular ectopy. What is the best management?",
    "options": {
      "A": "Give oral potassium 20 mEq only and recheck the level the next morning with routine labs",
      "B": "Hold potassium until the QT interval returns to normal on a repeat ECG some hours later",
      "C": "Give intravenous potassium by rapid push into a central line during the telemetry alarm",
      "D": "Give intravenous magnesium and potassium on a monitor, aiming for potassium above 4"
    },
    "answer": "D",
    "explanation": "A single small oral dose with morning labs leaves a patient with torsades risk undertreated. Holding potassium until the QT normalizes reverses the logic, since low potassium is a cause of the long QT. Rapid push potassium can cause cardiac arrest even through a central line.",
    "id": 197
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "Which medication combination is most likely to cause hyperkalemia in a hospitalized patient?",
    "options": {
      "A": "Furosemide given daily with oral potassium supplements held for the entire admission",
      "B": "Albuterol nebulizers given every four hours for wheeze in a patient with asthma",
      "C": "Trimethoprim-sulfamethoxazole in a patient already taking an ACE inhibitor",
      "D": "Insulin infusion with dextrose in a patient with normal baseline kidney function"
    },
    "answer": "C",
    "explanation": "Furosemide wastes potassium and, with supplements held, tends toward a lower level. Albuterol shifts potassium into cells and lowers it. Insulin with dextrose also drives potassium into cells, so neither raises the level.",
    "id": 198
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "One hour after calcium, 10 units of insulin with dextrose, and albuterol, a patient's potassium has fallen from 6.8 to 5.6 mmol/L. He has no urine output. What should you do next?",
    "options": {
      "A": "Stop all monitoring because the potassium is now below the treatment threshold",
      "B": "Repeat the potassium only the next morning since the dangerous level has passed",
      "C": "Give a second dose of insulin immediately to push the potassium into the normal range",
      "D": "Recheck it every two hours, since shifting is temporary and removal is still needed"
    },
    "answer": "D",
    "explanation": "Stopping monitoring ignores that the shift wears off within hours in an anuric patient. A morning recheck leaves the patient unmonitored through the likely rebound. A second insulin dose without a reason adds hypoglycemia risk and does nothing to remove potassium.",
    "id": 199
  },
  {
    "domain": "renal_metabolic",
    "chapter": 20,
    "question": "For the treatment of severe hyperkalemia, what is the typical albuterol nebulizer dose?",
    "options": {
      "A": "10 to 20 mg nebulized over 10 minutes alongside other treatments",
      "B": "2.5 mg nebulized, the usual asthma dose, which alone is sufficient for severe hyperkalemia",
      "C": "Albuterol is contraindicated because it raises the potassium level further",
      "D": "One puff from a metered-dose inhaler every four hours as the main therapy"
    },
    "answer": "A",
    "explanation": "The asthma dose is too low to shift potassium meaningfully and is not a stand-alone treatment. Albuterol lowers the potassium by driving it into cells and is not contraindicated for that reason. A single inhaler puff delivers a fraction of the dose needed.",
    "id": 200
  },
  {
    "domain": "renal_metabolic",
    "chapter": 21,
    "question": "At 2 a.m. you are called about a 58-year-old woman on a medical ward with a sodium of 119 mEq/L. She is alert, eating, and has no headache or vomiting. She takes hydrochlorothiazide and has an alcohol history. Which is the best management?",
    "options": {
      "A": "Stop the thiazide, restrict free water, and recheck the sodium in four hours.",
      "B": "Give a 100 mL bolus of 3% saline now to raise the sodium four to six points.",
      "C": "Give a liter of normal saline over two hours and recheck the sodium at six hours.",
      "D": "Give tolvaptan 15 mg by mouth and allow free water intake to continue freely."
    },
    "answer": "A",
    "explanation": "A hypertonic bolus is reserved for seizure, coma, or severe symptoms, and this patient is awake and eating, so the risk of fast correction outweighs the benefit. Normal saline can lower the sodium in thiazide effect with concentrated urine, and it can trigger a rapid water diuresis once volume is restored. Tolvaptan works too quickly in a patient with alcohol use, hypokalemia risk, and a sodium that is at high risk for demyelination, and free water should be limited, not allowed.",
    "id": 201
  },
  {
    "domain": "renal_metabolic",
    "chapter": 21,
    "question": "A 64-year-old man with chronic hyponatremia from SIADH had his sodium raised from 116 to 127 mEq/L over 14 hours after stopping a drug. His urine output has jumped to 180 mL/h of pale urine. He is on a 8 mEq/L per 24 hour limit. What is the best next step?",
    "options": {
      "A": "Continue the fluid restriction and recheck the sodium at the scheduled morning draw.",
      "B": "Give furosemide 40 mg IV to slow the water loss and check the sodium in six hours.",
      "C": "Start 3% saline at a low rate to stabilize the sodium and hold the current level.",
      "D": "Give desmopressin 2 mcg IV and start 5% dextrose to lower the sodium again."
    },
    "answer": "D",
    "explanation": "Waiting for the morning draw lets an active water diuresis push the sodium past the limit, and demyelination can follow. A loop diuretic increases free water loss and makes the sodium rise faster, which is the opposite of what is needed. Hypertonic saline raises the sodium further and is the wrong direction when the correction limit has already been exceeded.",
    "id": 202
  },
  {
    "domain": "renal_metabolic",
    "chapter": 21,
    "question": "A 72-year-old man in a hospital bed after a stroke has a sodium of 158 mEq/L. He weighs 70 kg, is hypotensive, with dry mucous membranes and a urine osmolality of 780 mOsm/kg. He has been unable to drink. What is the best first fluid?",
    "options": {
      "A": "Five percent dextrose in water at 250 mL/h until the sodium reaches 140.",
      "B": "Sterile water by feeding tube at 500 mL/h until the sodium is normal.",
      "C": "Isotonic saline first for perfusion, then free water to correct slowly.",
      "D": "Desmopressin 2 mcg IV to concentrate the urine and reduce the free water loss."
    },
    "answer": "C",
    "explanation": "Rapid free water at 250 mL/h in a hypotensive patient neither restores perfusion nor respects the limit of about 0.5 mEq/L per hour for chronic hypernatremia. A very high rate of free water by tube risks cerebral edema, and the circulation is not helped. Desmopressin would be useful in diabetes insipidus, but this patient already has maximally concentrated urine, so it adds nothing.",
    "id": 203
  },
  {
    "domain": "renal_metabolic",
    "chapter": 21,
    "question": "A 44-year-old woman two days after total thyroidectomy reports tingling around her mouth and finger cramps. Her ECG shows a QTc of 520 ms. The ionized calcium is 0.95 mmol/L. What is the best immediate treatment?",
    "options": {
      "A": "Calcium gluconate 2 g IV over ten minutes with cardiac monitoring.",
      "B": "Oral calcium carbonate 500 mg and recheck the ionized calcium in the morning.",
      "C": "Calcium chloride 1 g by rapid IV push through a small peripheral line.",
      "D": "Magnesium sulfate 4 g IV and hold calcium until the magnesium level returns."
    },
    "answer": "A",
    "explanation": "Oral calcium alone is too slow for symptoms and a long QTc, and waiting until morning leaves arrhythmia risk. Calcium chloride is a caustic salt that can cause tissue necrosis through a small peripheral line, and a rapid push is not needed here. Magnesium should be checked, but withholding calcium in a symptomatic patient with a prolonged QT is unsafe.",
    "id": 204
  },
  {
    "domain": "renal_metabolic",
    "chapter": 21,
    "question": "A 61-year-old woman with metastatic breast cancer has a corrected calcium of 14.6 mg/dL, polyuria, constipation, and new confusion. Her heart and kidney function are normal. Which is the best initial treatment?",
    "options": {
      "A": "Furosemide 80 mg IV to lower the calcium by promoting urinary excretion.",
      "B": "Isotonic saline at 200 to 300 mL/h and calcitonin 4 units/kg every 12 hours.",
      "C": "Oral prednisone 40 mg daily, because breast cancer responds to glucocorticoids.",
      "D": "Calcium gluconate 1 g IV to protect the heart until dialysis can start."
    },
    "answer": "B",
    "explanation": "A loop diuretic before volume repletion worsens dehydration and the calcium, and it is used only after the patient is volume replete. Glucocorticoids help in lymphoma, sarcoidosis, and vitamin D toxicity, but not in most solid-tumor hypercalcemia. Giving calcium to a patient with a severely high calcium raises the level further and has no role here.",
    "id": 205
  },
  {
    "domain": "renal_metabolic",
    "chapter": 21,
    "question": "A 70-year-old man receiving torsades-prone medication has a run of polymorphic ventricular tachycardia that terminates spontaneously. He is stable with a pulse and a QTc of 540 ms. His magnesium is 1.4 mg/dL. What is the best next step?",
    "options": {
      "A": "Give amiodarone 150 mg IV over ten minutes to suppress the rhythm.",
      "B": "Start isoproterenol to raise the heart rate and shorten the QT interval.",
      "C": "Give magnesium sulfate 2 g IV over 15 minutes and stop offending drugs.",
      "D": "Give oral magnesium oxide 400 mg and recheck the level in the morning."
    },
    "answer": "C",
    "explanation": "Amiodarone prolongs the QT interval and can worsen torsades. Isoproterenol is a temporizing option for pause-dependent torsades only after magnesium and in a monitored setting. Oral magnesium oxide is slow, poorly absorbed, and inadequate for a patient with active arrhythmia.",
    "id": 206
  },
  {
    "domain": "renal_metabolic",
    "chapter": 21,
    "question": "A 55-year-old man with chronic kidney disease received a magnesium-containing laxative for days. He is now lethargic with absent deep tendon reflexes, a heart rate of 48, and a blood pressure of 82/50. The magnesium is 9.8 mEq/L. What is the best first step?",
    "options": {
      "A": "Give magnesium sulfate to correct the bradycardia and increase muscle tone.",
      "B": "Give calcium gluconate 1 g IV, stop all magnesium, and call nephrology.",
      "C": "Give a 500 mL bolus of sterile water to dilute the circulating magnesium level.",
      "D": "Give potassium chloride 20 mEq to raise the threshold for cardiac conduction block."
    },
    "answer": "B",
    "explanation": "More magnesium would worsen the paralysis and bradycardia. Sterile water given intravenously causes hemolysis and does not remove magnesium. Potassium does not antagonize magnesium and can be harmful in kidney disease.",
    "id": 207
  },
  {
    "domain": "renal_metabolic",
    "chapter": 21,
    "question": "A 38-year-old man with alcohol use disorder, admitted three days ago and started on tube feeds, develops weakness and a respiratory rate of 28. His phosphate is 0.7 mg/dL and potassium is 3.1 mEq/L. His creatinine is normal. What is the best management?",
    "options": {
      "A": "Stop all feeding for several days and replace only with oral phosphate tablets.",
      "B": "Give sodium phosphate and withhold all potassium until the phosphate is normal.",
      "C": "Give a large dextrose bolus first to stimulate insulin and drive phosphate upward.",
      "D": "Give IV potassium phosphate and thiamine, and slow the feeding rate."
    },
    "answer": "D",
    "explanation": "Stopping feeding for days worsens malnutrition, and oral tablets cannot correct a symptomatic severe deficit quickly. The patient is hypokalemic, so withholding potassium is wrong and potassium phosphate treats both. Dextrose stimulates insulin and shifts phosphate into cells, worsening the deficit and the refeeding syndrome.",
    "id": 208
  },
  {
    "domain": "renal_metabolic",
    "chapter": 21,
    "question": "A nurse reports a calcium of 7.3 mg/dL in a 66-year-old woman with cirrhosis. She is asymptomatic and her albumin is 2.1 g/dL. Her ECG is normal. What is the best next step?",
    "options": {
      "A": "Give calcium gluconate 2 g IV immediately to prevent seizure and arrhythmia.",
      "B": "Start a calcium infusion at 50 mL/h and recheck the calcium every two hours.",
      "C": "Calculate the corrected calcium and send an ionized level before treating.",
      "D": "Give vitamin D 50,000 units and hold all calcium until the morning labs return."
    },
    "answer": "C",
    "explanation": "The corrected calcium is about 8.8, which is near normal, so urgent IV calcium is unnecessary and carries risk. An infusion has no indication in an asymptomatic patient with a normal ECG. Vitamin D does nothing acute and treating the unadjusted number repeats the original error.",
    "id": 209
  },
  {
    "domain": "renal_metabolic",
    "chapter": 21,
    "question": "A 48-year-old man with sodium 112 mEq/L after a marathon-like exertion has a generalized seizure that stops, and he remains confused. What is the best immediate treatment?",
    "options": {
      "A": "A 100 mL bolus of 3% saline over ten minutes, repeated as needed.",
      "B": "Fluid restriction to one liter and recheck the sodium in six hours.",
      "C": "Normal saline at 200 mL/h and observe for improvement over the night.",
      "D": "Lorazepam alone, with correction of the sodium delayed until the morning."
    },
    "answer": "A",
    "explanation": "Fluid restriction is too slow for cerebral edema causing a seizure. Normal saline raises the sodium slowly and may fail if the urine is concentrated. A benzodiazepine can stop the seizure but leaves the cause untreated, and delay risks recurrent seizures and herniation.",
    "id": 210
  },
  {
    "domain": "endocrine",
    "chapter": 22,
    "question": "A 72-year-old woman on a ward is found diaphoretic and confused with a fingerstick glucose of 38 mg/dL. Her IV infiltrated an hour ago and no other access is in place. She cannot swallow safely. What is the best immediate treatment?",
    "options": {
      "A": "Insert a new IV first and delay treatment until the access is confirmed working.",
      "B": "Give four ounces of orange juice by mouth and recheck the glucose in ten minutes.",
      "C": "Give oral glucose gel and place it carefully between the cheek and the gum.",
      "D": "Give glucagon 1 mg intramuscularly and repeat the glucose in fifteen minutes."
    },
    "answer": "D",
    "explanation": "Delaying treatment until access is placed leaves the brain without glucose, and glucagon can be given by injection now. A patient who cannot swallow safely risks aspiration with any oral liquid. Gel in the cheek is unreliable and also unsafe in a patient with depressed consciousness.",
    "id": 211
  },
  {
    "domain": "endocrine",
    "chapter": 22,
    "question": "A 69-year-old man with chronic kidney disease takes glyburide. He was treated with 50 mL of 50 percent dextrose for a glucose of 40, rose to 120, and one hour later is back at 52. What is the best next step?",
    "options": {
      "A": "Start a dextrose infusion, check hourly, and add octreotide if lows recur.",
      "B": "Give a second ampule of D50 and discharge him to the floor with a snack.",
      "C": "Give glucagon 1 mg intramuscularly every four hours to hold his glucose steady.",
      "D": "Hold the glyburide dose and recheck the glucose with the next scheduled meal."
    },
    "answer": "A",
    "explanation": "Repeated boluses of concentrated dextrose give only brief relief and risk rebound, and a recurrent low from a sulfonylurea in kidney disease needs a continuous infusion and monitoring. Glucagon is poorly effective against sulfonylurea effect and does not give durable control. Holding the next dose is sensible but ignores the drug already in the body, which will keep acting for many hours.",
    "id": 212
  },
  {
    "domain": "endocrine",
    "chapter": 22,
    "question": "A 26-year-old man with type 1 diabetes, whose basal insulin was held while NPO, has glucose 430 mg/dL, pH 7.12, bicarbonate 8, anion gap 28, and beta-hydroxybutyrate 6.2 mmol/L. His potassium is 3.1 mEq/L. What is the best next step?",
    "options": {
      "A": "Start the insulin infusion at 0.1 units/kg/h right away to stop the ketosis.",
      "B": "Give 100 mmol of sodium bicarbonate to correct the acidemia before other treatment.",
      "C": "Give fluids and potassium first, and hold insulin until potassium exceeds 3.3.",
      "D": "Give a large subcutaneous dose of basal insulin and recheck chemistry in the morning."
    },
    "answer": "C",
    "explanation": "Starting insulin with a potassium of 3.1 drives potassium into cells and can cause fatal arrhythmia. Bicarbonate is reserved for a pH below 6.9 and would lower the potassium further. A single subcutaneous dose is too slow and does not allow titration in a patient this ill.",
    "id": 213
  },
  {
    "domain": "endocrine",
    "chapter": 22,
    "question": "A 58-year-old man receives prednisone 60 mg every morning for an exacerbation of lung disease. His fasting glucose is 130 mg/dL but is 340 mg/dL at bedtime. He has never needed insulin. What is the best regimen?",
    "options": {
      "A": "Start glargine at bedtime at 0.3 units/kg and hold all other insulin doses.",
      "B": "Give morning NPH with the steroid, about 0.4 units/kg, and taper with it.",
      "C": "Order a correction dose every hour until the glucose falls below 180 mg/dL.",
      "D": "Stop the prednisone tonight and manage the glucose with oral agents alone."
    },
    "answer": "B",
    "explanation": "Bedtime basal insulin treats the wrong part of the day and risks fasting hypoglycemia, since his overnight glucose is nearly normal. Hourly corrections stack insulin and cause dangerous lows. Stopping a needed steroid for a glucose problem is not appropriate, and oral agents are slow and unreliable acutely.",
    "id": 214
  },
  {
    "domain": "endocrine",
    "chapter": 22,
    "question": "A 78-year-old woman has a glucose of 920 mg/dL, effective osmolality 345 mOsm/kg, pH 7.36, bicarbonate 22, and minimal ketones. Potassium is 4.6. She is dry and obtunded. What is the best first step?",
    "options": {
      "A": "Start an insulin bolus of 0.1 units/kg followed by an infusion right away.",
      "B": "Give 5 percent dextrose in water to lower the sodium and osmolality gently.",
      "C": "Give a large subcutaneous dose of regular insulin and recheck at four hours.",
      "D": "Give 1 to 1.5 liters of isotonic saline in the first hour and reassess."
    },
    "answer": "D",
    "explanation": "Insulin before fluids in this volume-depleted state can drop the blood pressure, since glucose and water shift into cells. Free water alone does not restore the circulation and can drop osmolality too fast. A large subcutaneous dose is poorly absorbed in a hypoperfused patient and cannot be titrated.",
    "id": 215
  },
  {
    "domain": "endocrine",
    "chapter": 22,
    "question": "A patient with DKA on an insulin infusion at 6 units/h now has a glucose of 210 mg/dL after four hours. The anion gap is 20 and bicarbonate is 12. What is the best adjustment?",
    "options": {
      "A": "Add dextrose to the fluids and continue the insulin infusion unchanged.",
      "B": "Stop the insulin infusion because the glucose is now below the target range.",
      "C": "Reduce insulin to 1 unit/h and leave fluids unchanged until the gap closes.",
      "D": "Convert to subcutaneous insulin since the glucose has fallen below 250."
    },
    "answer": "A",
    "explanation": "Stopping insulin while the gap is still open lets ketosis return. Cutting the rate to a minimum without dextrose risks continued ketoacidosis. Moving to subcutaneous insulin is only appropriate after ketoacidosis has resolved.",
    "id": 216
  },
  {
    "domain": "endocrine",
    "chapter": 22,
    "question": "A patient with DKA now has a beta-hydroxybutyrate of 0.4 mmol/L, a bicarbonate of 21, and a closed anion gap. He is eating dinner. The infusion runs at 3 units/h. What is the best transition?",
    "options": {
      "A": "Stop the infusion now and start fingersticks every four hours with sliding scale.",
      "B": "Continue the infusion until morning to be certain that ketosis is gone.",
      "C": "Give basal and meal insulin subcutaneously, then stop the drip within two hours.",
      "D": "Give the entire daily insulin dose as one subcutaneous injection and stop the drip."
    },
    "answer": "C",
    "explanation": "Stopping with no overlap lets ketosis return because intravenous insulin lasts only minutes, and a sliding scale alone is not enough. Running the drip until morning prolongs an intensive therapy that is no longer needed. A single dose does not cover basal and meal needs.",
    "id": 217
  },
  {
    "domain": "endocrine",
    "chapter": 22,
    "question": "A patient on norepinephrine has cool fingers and a fingerstick glucose of 48 mg/dL. She is drowsy but arousable. The last arterial glucose was normal six hours ago. What is the best action?",
    "options": {
      "A": "Wait and recheck the fingerstick in an hour since vasopressors distort readings.",
      "B": "Give 25 g dextrose IV and send a plasma glucose sample at the same time.",
      "C": "Hold all treatment until a laboratory glucose confirms the low reading.",
      "D": "Give glucagon 1 mg intramuscularly instead of dextrose to avoid fluid load."
    },
    "answer": "B",
    "explanation": "Waiting an hour risks brain injury if the low is real. Delaying all treatment for a lab result is unsafe when the patient is symptomatic, and treatment can be given in parallel. Glucagon is slow in a hypoperfused patient and ineffective when glycogen is depleted.",
    "id": 218
  },
  {
    "domain": "endocrine",
    "chapter": 22,
    "question": "A nurse reports she gave 50 units of regular insulin subcutaneously 30 minutes ago instead of the ordered 5 units. The glucose is 140 mg/dL and the patient feels well. What is the best plan?",
    "options": {
      "A": "Observe with a recheck at the next meal because the glucose is currently normal.",
      "B": "Give 50 mL of D50 now and stop all monitoring if the glucose rises.",
      "C": "Give oral carbohydrates only and check glucose every four hours overnight.",
      "D": "Start a dextrose infusion, check glucose every 15 to 30 minutes, and report."
    },
    "answer": "D",
    "explanation": "The glucose is normal now but insulin has not reached its peak effect, so waiting would miss the coming low. A single bolus is brief and stopping monitoring is dangerous. Oral carbohydrate with checks every four hours is too little and too infrequent for a tenfold overdose.",
    "id": 219
  },
  {
    "domain": "endocrine",
    "chapter": 22,
    "question": "A 54-year-old woman, one day after surgery, takes an SGLT2 inhibitor at home. Her glucose is 190 mg/dL, pH 7.12, bicarbonate 9, anion gap 24, and beta-hydroxybutyrate 5.6 mmol/L. What is the diagnosis and management?",
    "options": {
      "A": "Simple hyperglycemia, so give a correction dose and resume her home medications.",
      "B": "Lactic acidosis from the surgery, so give bicarbonate and avoid any insulin.",
      "C": "Euglycemic DKA, so stop the drug and give insulin with dextrose fluids.",
      "D": "Starvation ketosis, so give oral carbohydrates and no intravenous therapy at all."
    },
    "answer": "C",
    "explanation": "The acidosis and ketones exclude simple hyperglycemia, and resuming the SGLT2 inhibitor would worsen it. Lactic acidosis does not produce this degree of ketosis, and bicarbonate without insulin would not clear it. Starvation ketosis is mild with a near-normal bicarbonate and does not produce a pH of 7.12.",
    "id": 220
  },
  {
    "domain": "endocrine",
    "chapter": 23,
    "question": "A 62-year-old woman who has taken prednisone 10 mg daily for two years is NPO after vomiting. Her blood pressure is 76/40, sodium 128 mEq/L, glucose 58 mg/dL, and potassium 4.2. What is the best immediate management?",
    "options": {
      "A": "Give hydrocortisone 100 mg IV and saline now, drawing a cortisol first.",
      "B": "Wait for a random cortisol level and give steroids only if it is below 5 mcg/dL.",
      "C": "Give dexamethasone 4 mg orally and observe whether the blood pressure improves.",
      "D": "Give fludrocortisone 0.1 mg by mouth since the potassium is not elevated at all."
    },
    "answer": "A",
    "explanation": "Waiting for a result delays a life-saving drug in a patient who is already in shock, and the cortisol can be drawn at the same time. An oral dose is unreliable in a vomiting patient with shock. Fludrocortisone is not the first drug, and a normal potassium does not exclude a crisis because secondary insufficiency spares aldosterone.",
    "id": 221
  },
  {
    "domain": "endocrine",
    "chapter": 23,
    "question": "A 38-year-old woman with Graves disease has a temperature of 40.1 C, heart rate 152, agitation, and vomiting after an infection. Labs are pending. Her nurse asks for iodine first. What is the best plan?",
    "options": {
      "A": "Give iodine solution now, since it stops hormone release faster than any other drug.",
      "B": "Give acetaminophen and aspirin together and wait for the thyroid labs before more.",
      "C": "Give diltiazem for the heart rate and delay thionamide until the labs return.",
      "D": "Give a thionamide and beta blocker, then iodine an hour later, plus hydrocortisone."
    },
    "answer": "D",
    "explanation": "Iodine given before the thionamide can supply raw material for more hormone, so it must follow. Aspirin displaces thyroid hormone from binding proteins and raises the free level, and waiting for labs delays treatment of a clinical diagnosis. Diltiazem alone leaves hormone synthesis untreated, and the thionamide should not be delayed for results.",
    "id": 222
  },
  {
    "domain": "endocrine",
    "chapter": 23,
    "question": "A patient in thyroid storm has a temperature of 40 C. The covering resident wants an antipyretic. Which is the best choice?",
    "options": {
      "A": "Aspirin 650 mg every four hours with a cooling blanket until the fever resolves.",
      "B": "Acetaminophen and external cooling, avoiding aspirin, which raises free hormone.",
      "C": "Ibuprofen 800 mg every eight hours and a warm blanket to prevent shivering.",
      "D": "No antipyretic at all, since fever in storm is not treated until the labs return."
    },
    "answer": "B",
    "explanation": "Aspirin displaces thyroid hormone from binding proteins and increases the free fraction, which worsens thyrotoxicosis. Ibuprofen is not the preferred agent and a warm blanket would raise the temperature further. Leaving the fever untreated increases metabolic demand and the risk of cardiovascular collapse.",
    "id": 223
  },
  {
    "domain": "endocrine",
    "chapter": 23,
    "question": "A 78-year-old woman found in a cold room has a temperature of 33.5 C, heart rate 48, respiratory rate 8, sodium 121, and glucose 62. She has known hypothyroidism but stopped her medicine. What is the best management?",
    "options": {
      "A": "ICU care, hydrocortisone, IV levothyroxine, airway support, passive warming.",
      "B": "Active rewarming with warm IV fluids and oral levothyroxine at the usual dose.",
      "C": "Hypotonic fluids to correct the sodium and an oral dose of liothyronine.",
      "D": "Sedate lightly to reduce oxygen use and give levothyroxine in the morning."
    },
    "answer": "A",
    "explanation": "Active rewarming causes vasodilation and hypotension, and oral drugs are poorly absorbed in this state. Hypotonic fluid worsens the hyponatremia, and oral liothyronine is not the right route in a hypoventilating patient. Sedatives depress ventilation further, and delaying hormone until morning risks death.",
    "id": 224
  },
  {
    "domain": "endocrine",
    "chapter": 23,
    "question": "A 45-year-old man with a known adrenal mass develops headache, sweating, and a blood pressure of 240/130 after receiving metoclopramide. His heart rate is 124. What is the best first drug?",
    "options": {
      "A": "Metoprolol 5 mg IV to bring the heart rate down before anything else.",
      "B": "Hydralazine 20 mg IV push, repeated every 20 minutes until the pressure falls.",
      "C": "Phentolamine 2 to 5 mg IV for alpha blockade with arterial line monitoring.",
      "D": "Lorazepam 2 mg IV for anxiety and recheck the pressure after thirty minutes."
    },
    "answer": "C",
    "explanation": "A beta blocker given before alpha blockade causes unopposed alpha stimulation and can raise the pressure further. Hydralazine acts unpredictably and can cause reflex tachycardia, which worsens the picture. Lorazepam does not treat the catecholamine surge and delays definitive therapy.",
    "id": 225
  },
  {
    "domain": "endocrine",
    "chapter": 23,
    "question": "A 55-year-old man on prednisone 20 mg daily for vasculitis has a fever of 38.6 C and vomits his morning tablets. He is hemodynamically stable. What is the best step?",
    "options": {
      "A": "Give IV hydrocortisone now, since vomiting blocks absorption, and treat fever.",
      "B": "Skip the steroid today and restart it tomorrow after the nausea resolves entirely.",
      "C": "Repeat the oral prednisone dose in an hour and observe him on the floor.",
      "D": "Give half of the usual dose by mouth and check a cortisol in the morning."
    },
    "answer": "A",
    "explanation": "Skipping a dose in a suppressed patient with a fever is the usual start of an adrenal crisis. Repeating an oral dose does not guarantee absorption in a patient who vomits. A half dose underdoses a patient under stress, and a morning cortisol on prednisone is uninterpretable.",
    "id": 226
  },
  {
    "domain": "endocrine",
    "chapter": 23,
    "question": "A 47-year-old man has sudden severe headache, bitemporal visual field loss, and double vision. His blood pressure is 90/55 and sodium 129 mEq/L. Which is the best next step?",
    "options": {
      "A": "Obtain a noncontrast CT and give steroids only if it shows hemorrhage.",
      "B": "Give a triptan for the headache and recheck his vision after one hour.",
      "C": "Start a continuous infusion of desmopressin and restrict all fluids overnight.",
      "D": "Give hydrocortisone 100 mg IV and fluids, then urgent MRI and neurosurgery."
    },
    "answer": "D",
    "explanation": "Waiting for imaging delays treatment of the adrenal insufficiency that apoplexy causes, and CT can miss the lesion. A triptan is not appropriate for an acute neurologic deficit with hypotension. Desmopressin and fluid restriction are not indicated, since the sodium is low and the concern is cortisol.",
    "id": 227
  },
  {
    "domain": "endocrine",
    "chapter": 23,
    "question": "A patient in shock has a sodium of 126, potassium 6.1, and glucose 55. You suspect adrenal crisis. The cortisol has not been drawn. What is the best action?",
    "options": {
      "A": "Delay the hydrocortisone until a cosyntropin test is completed for certainty.",
      "B": "Draw a cortisol and ACTH on the next stick but do not delay hydrocortisone.",
      "C": "Give potassium binders only and hold steroids until a nephrologist is called.",
      "D": "Give insulin and dextrose for the potassium and defer steroids until morning."
    },
    "answer": "B",
    "explanation": "A stimulation test takes an hour or more and the patient may die first. Potassium binders alone do not treat the cause, and the hyperkalemia will fall with hydrocortisone. Insulin and dextrose treat a number and not the disease, and deferring steroids until morning is unsafe.",
    "id": 228
  },
  {
    "domain": "endocrine",
    "chapter": 23,
    "question": "A 60-year-old man in thyroid storm has atrial fibrillation at 160, blood pressure 100/60, and crackles at both bases. Which is the best management of the rate?",
    "options": {
      "A": "Give amiodarone 150 mg IV, since it controls both rate and rhythm quickly in storm.",
      "B": "Give digoxin 1 mg IV as a single loading dose and observe the rate response.",
      "C": "Esmolol with close monitoring, plus thionamide, steroid, and ICU transfer.",
      "D": "Perform immediate synchronized cardioversion at 200 joules for the rapid ventricular rate."
    },
    "answer": "C",
    "explanation": "Amiodarone contains iodine and can worsen thyrotoxicosis. Digoxin is slow and less effective in a high-output thyrotoxic state. Cardioversion rarely holds while the thyroid hormone level remains high, and he is not unstable enough to require it.",
    "id": 229
  },
  {
    "domain": "endocrine",
    "chapter": 23,
    "question": "A 70-year-old man in the ICU with septic shock has a TSH of 0.2, a low free T3, and a low-normal free T4. He has no history of thyroid disease. What is the best approach?",
    "options": {
      "A": "Start levothyroxine 200 mcg IV for presumed myxedema and repeat labs tomorrow.",
      "B": "Start propylthiouracil and propranolol because the TSH is suppressed and low.",
      "C": "Give liothyronine 20 mcg IV to raise the free T3 into the normal range.",
      "D": "Treat the sepsis, not the thyroid tests, and repeat them after recovery."
    },
    "answer": "D",
    "explanation": "Levothyroxine in a nonthyroid illness has no proven benefit and carries cardiac risk. The pattern is not thyrotoxicosis, since the free T4 is not high, so antithyroid drugs would be harmful. Replacing T3 in nonthyroid illness has not been shown to help and can cause arrhythmia.",
    "id": 230
  },
  {
    "domain": "gastrointestinal",
    "chapter": 24,
    "question": "A 60-year-old man with alcoholic cirrhosis vomits bright red blood. Heart rate is 118, blood pressure 94/58, and hemoglobin 8.2 g/dL. Two IVs are in place. Which combination is the best next step?",
    "options": {
      "A": "Normal saline 3 liters over one hour, then endoscopy sometime during the next day.",
      "B": "Oral lactulose and a repeat hemoglobin in six hours before any further treatment.",
      "C": "Octreotide, ceftriaxone, and endoscopy within twelve hours after resuscitation.",
      "D": "Pantoprazole alone, since the source is most likely a bleeding peptic ulcer."
    },
    "answer": "C",
    "explanation": "Large crystalloid volumes raise portal pressure, dilute clotting factors, and increase rebleeding in cirrhosis, and a day's wait is too long for suspected varices. Lactulose helps prevent encephalopathy but does not control the bleeding, and waiting for a repeat hemoglobin delays therapy. A proton pump inhibitor alone ignores that varices are the likely source and need vasoactive therapy and antibiotics.",
    "id": 231
  },
  {
    "domain": "gastrointestinal",
    "chapter": 24,
    "question": "A 70-year-old man has melena. His heart rate is 88, blood pressure 130/80, and he has no cardiac disease. Hemoglobin is 6.8 g/dL, down from 11. What is the best next step?",
    "options": {
      "A": "Transfuse two units rapidly to bring the hemoglobin above 10 g/dL tonight.",
      "B": "Observe overnight and transfuse only if he becomes hypotensive by morning.",
      "C": "Give iron intravenously and recheck the hemoglobin at the next morning draw.",
      "D": "Transfuse one unit, reassess, and arrange endoscopy within 24 hours."
    },
    "answer": "D",
    "explanation": "A target of 10 exceeds the restrictive target of 7 to 9 and increases rebleeding without benefit. Waiting for hypotension lets a hemoglobin below the threshold continue in a bleeding patient, and shock is a late sign. Intravenous iron does not treat acute blood loss and has no role in the first hours.",
    "id": 232
  },
  {
    "domain": "gastrointestinal",
    "chapter": 24,
    "question": "A 64-year-old man with prior coronary stents has melena and chest pressure. Hemoglobin is 7.6 g/dL and the ECG shows new ST depression in the lateral leads. What is the best transfusion approach?",
    "options": {
      "A": "Transfuse red cells to keep the hemoglobin above 8 g/dL and treat the ischemia.",
      "B": "Withhold transfusion until the hemoglobin falls below 7 g/dL as in other patients.",
      "C": "Transfuse to a target of 12 g/dL to protect the myocardium from further injury.",
      "D": "Give nitroglycerin and aspirin first and defer any transfusion until after the endoscopy."
    },
    "answer": "A",
    "explanation": "Patients with ongoing cardiac ischemia need a higher threshold than the usual 7, since anemia lowers oxygen delivery. A target of 12 is excessive and increases rebleeding and volume overload. Aspirin would worsen the bleeding, and deferring transfusion in an ischemic patient is unsafe.",
    "id": 233
  },
  {
    "domain": "gastrointestinal",
    "chapter": 24,
    "question": "A 75-year-old woman on apixaban has brisk hematochezia. After 2 liters of saline her heart rate is 124 and blood pressure 82/50. What is the best next step?",
    "options": {
      "A": "Order a bowel preparation and arrange colonoscopy early in the morning.",
      "B": "Give a third liter of crystalloid and repeat the vitals in thirty minutes.",
      "C": "Give blood, exclude an upper source endoscopically, then do CT angiography.",
      "D": "Start tranexamic acid and observe because most lower bleeds stop on their own."
    },
    "answer": "C",
    "explanation": "A bowel prep in an unstable patient is unsafe and delays the diagnosis. More crystalloid after 2 liters of failure delays blood and dilutes clotting factors. Tranexamic acid is not recommended in gastrointestinal bleeding, and an unstable patient needs resuscitation, not observation.",
    "id": 234
  },
  {
    "domain": "gastrointestinal",
    "chapter": 24,
    "question": "A 55-year-old man with a large upper GI bleed is waiting for endoscopy in two hours. Which drug may improve visualization at endoscopy?",
    "options": {
      "A": "Intravenous metoclopramide 10 mg given at the time of the procedure itself.",
      "B": "Intravenous erythromycin 250 mg given 30 to 120 minutes before endoscopy.",
      "C": "Intravenous octreotide 50 mcg bolus followed by a continuous infusion overnight.",
      "D": "A nasogastric tube lavage with ice water until the returns run clear."
    },
    "answer": "B",
    "explanation": "Metoclopramide at the moment of endoscopy is too late to empty the stomach and is not the standard agent. Octreotide lowers portal pressure and is for varices, not for gastric emptying. Ice-water lavage does not change outcomes and is uncomfortable.",
    "id": 235
  },
  {
    "domain": "gastrointestinal",
    "chapter": 24,
    "question": "A resident asks whether tranexamic acid should be added for a 58-year-old man with a bleeding duodenal ulcer. What is the best answer?",
    "options": {
      "A": "Not recommended, since a large trial showed more clots and no lower mortality.",
      "B": "Recommended, since it reduces rebleeding by stabilizing the clot at the ulcer base.",
      "C": "Recommended only if the platelet count is below 100,000 per microliter at present.",
      "D": "Recommended only for lower bleeding and not for any upper source of blood."
    },
    "answer": "A",
    "explanation": "The trial did not show reduced rebleeding or death, and it showed more venous thromboembolism. A platelet threshold does not change the evidence. It has no role in lower bleeding either.",
    "id": 236
  },
  {
    "domain": "gastrointestinal",
    "chapter": 24,
    "question": "A 62-year-old man with cirrhosis and a variceal bleed has received two units and has a hemoglobin of 7.4 g/dL and an INR of 1.8. The nurse asks whether to give plasma. What is the best response?",
    "options": {
      "A": "Give four units of plasma to correct the INR below 1.5 before endoscopy.",
      "B": "Stop at a hemoglobin of 7 to 8 and give no plasma for the INR alone.",
      "C": "Give two more units of red cells to reach a hemoglobin above 10 g/dL.",
      "D": "Give vitamin K orally and delay endoscopy until the INR normalizes tomorrow."
    },
    "answer": "B",
    "explanation": "Plasma adds volume that raises portal pressure and the INR does not reflect bleeding risk in cirrhosis. Overtransfusion raises portal pressure and rebleeding. Vitamin K takes many hours to work and delaying endoscopy is harmful.",
    "id": 237
  },
  {
    "domain": "gastrointestinal",
    "chapter": 24,
    "question": "A 52-year-old man who takes ibuprofen daily has epigastric pain and one black stool. He is stable, with a heart rate of 84 and hemoglobin 11.2 g/dL. What is the best plan?",
    "options": {
      "A": "Oral famotidine, a clear liquid diet, and outpatient follow-up next week.",
      "B": "Colonoscopy tonight after a bowel preparation to look for the source.",
      "C": "Transfuse two units and keep him fasting until the hemoglobin reaches 10.",
      "D": "IV pantoprazole, nothing by mouth, and endoscopy within 24 hours."
    },
    "answer": "D",
    "explanation": "An oral acid reducer and outpatient follow-up under-treat a patient with melena. A colonoscopy does not examine the upper tract where melena usually arises. His hemoglobin is above the transfusion threshold and he is stable.",
    "id": 238
  },
  {
    "domain": "gastrointestinal",
    "chapter": 24,
    "question": "A 66-year-old man with cirrhosis is vomiting bright red blood. He is drowsy with a Glasgow Coma Scale of 9, oxygen saturation 90 percent, and blood pressure 88/50. What is the best action?",
    "options": {
      "A": "Place a nasogastric tube and lavage the stomach until the fluid clears.",
      "B": "Call the ICU and anesthesia to secure the airway before endoscopy.",
      "C": "Give lactulose by mouth and sit him upright to reduce the aspiration risk.",
      "D": "Give a large crystalloid bolus and delay endoscopy until the blood pressure normalizes."
    },
    "answer": "B",
    "explanation": "Lavage does not protect the airway and risks further aspiration. Oral medication is unsafe in a drowsy, vomiting patient. A large crystalloid bolus raises portal pressure and delaying endoscopy risks continued bleeding.",
    "id": 239
  },
  {
    "domain": "gastrointestinal",
    "chapter": 24,
    "question": "A man with cirrhosis has ongoing hematemesis, blood pressure 70/40, and a protected airway. Octreotide and antibiotics are running, but the endoscopist is unavailable for several hours. What is the best next step?",
    "options": {
      "A": "Place a balloon tamponade tube as a bridge to definitive therapy.",
      "B": "Increase the octreotide infusion to 200 mcg/h and observe until morning.",
      "C": "Give oral propranolol to lower the heart rate and the portal pressure.",
      "D": "Start tranexamic acid and give a fourth liter of normal saline."
    },
    "answer": "A",
    "explanation": "Higher octreotide doses are not established and observation leaves a shocked patient exposed. A beta blocker would worsen shock and is not given in this setting. Tranexamic acid is not recommended, and more saline raises portal pressure.",
    "id": 240
  },
  {
    "domain": "gastrointestinal",
    "chapter": 25,
    "question": "On postoperative day 3 after a colectomy, a 66-year-old man has new constant abdominal pain, fever of 38.5 C, heart rate 118, and a rigid abdomen. The white count is 19,000. What is the best next step?",
    "options": {
      "A": "Give fluids and antibiotics, order CT with IV contrast, and call surgery.",
      "B": "Give a laxative for presumed ileus and recheck the abdomen in the morning.",
      "C": "Order a plain abdominal film and observe him until the next set of vitals.",
      "D": "Give an opioid for pain and a prokinetic agent to restart the bowel."
    },
    "answer": "A",
    "explanation": "A rigid abdomen with fever and tachycardia on postoperative day 3 suggests anastomotic leak or peritonitis, and a laxative may worsen it. A plain film is insensitive and observation delays the operating room. A prokinetic is dangerous with a possible perforation and an opioid alone does not address the cause.",
    "id": 241
  },
  {
    "domain": "gastrointestinal",
    "chapter": 25,
    "question": "A 58-year-old woman with cirrhosis and ascites has new confusion, a temperature of 38.2 C, and mild diffuse abdominal tenderness. Which is the best step?",
    "options": {
      "A": "Give lactulose alone and recheck her mental status in the morning.",
      "B": "Wait for the INR to be corrected with plasma before any paracentesis.",
      "C": "Order a CT scan of the abdomen and delay antibiotics until it is read.",
      "D": "Tap the ascites, send cell count and cultures, and start ceftriaxone."
    },
    "answer": "D",
    "explanation": "Lactulose treats encephalopathy but not the infection that probably caused it. An abnormal INR is not a reason to delay a paracentesis, and plasma adds volume without benefit. A CT scan is slower and delaying antibiotics worsens survival in spontaneous peritonitis.",
    "id": 242
  },
  {
    "domain": "gastrointestinal",
    "chapter": 25,
    "question": "Ascitic fluid from a cirrhotic patient shows 620 neutrophils per cubic millimeter. Serum creatinine is 1.6 mg/dL and bilirubin 2.0 mg/dL. Which is the best treatment?",
    "options": {
      "A": "Ceftriaxone alone for seven days, with large-volume saline to protect the kidneys.",
      "B": "Ceftriaxone 2 g IV daily plus albumin 1.5 g/kg on day one and 1 g/kg on day three.",
      "C": "Oral norfloxacin for five days and no albumin because the bilirubin is low.",
      "D": "Furosemide to reduce the ascites and antibiotics only if the culture grows bacteria."
    },
    "answer": "B",
    "explanation": "Albumin lowers the risk of kidney injury and death, and saline does not substitute for it. Oral antibiotics are inadequate for an acute infection, and the creatinine alone meets the albumin criterion. Diuretics worsen kidney function and waiting for the culture delays therapy.",
    "id": 243
  },
  {
    "domain": "gastrointestinal",
    "chapter": 25,
    "question": "A 70-year-old man with prior abdominal surgery has crampy pain, vomiting, and distension. CT shows a partial small bowel obstruction with a transition point and no ischemia. He has no peritonitis. What is the best plan?",
    "options": {
      "A": "Give a stimulant laxative and an enema to relieve the blockage tonight.",
      "B": "Send him directly to the operating room for lysis of adhesions at once.",
      "C": "Allow clear liquids and metoclopramide to improve emptying of the bowel.",
      "D": "NPO, NG decompression, fluids, serial exams, and a call to surgery."
    },
    "answer": "D",
    "explanation": "Laxatives and enemas can raise pressure in an obstructed bowel and risk perforation. Immediate surgery is not needed for a stable partial obstruction without ischemia, since many resolve with decompression. Clear liquids and metoclopramide are contraindicated in mechanical obstruction.",
    "id": 244
  },
  {
    "domain": "gastrointestinal",
    "chapter": 25,
    "question": "A 78-year-old man two days after hip surgery has marked distension and a cecum of 12.5 cm on film. No peritonitis, no mechanical obstruction on CT, potassium 3.4, and he takes opioids. What is the best management?",
    "options": {
      "A": "Immediate colonoscopy and cecostomy without any medical therapy or monitoring.",
      "B": "Correct potassium, stop opioids, then neostigmine with monitoring if unimproved.",
      "C": "Give erythromycin by mouth and a large-volume enema to push stool out.",
      "D": "Observe for one week since pseudo-obstruction always resolves without any treatment."
    },
    "answer": "B",
    "explanation": "Invasive decompression is a later step after conservative care and neostigmine. Oral erythromycin and an enema do not address the dilated colon and may worsen the pressure. Waiting a week with a cecum above 12 cm risks perforation.",
    "id": 245
  },
  {
    "domain": "gastrointestinal",
    "chapter": 25,
    "question": "A 55-year-old man with cirrhosis is drowsy and disoriented with asterixis, has not had a stool in three days, and has a potassium of 3.0 mEq/L. Which is the best management?",
    "options": {
      "A": "Give lorazepam for agitation and restrict dietary protein to reduce ammonia.",
      "B": "Start rifaximin alone and observe, since lactulose can worsen the distension.",
      "C": "Give lactulose until stool, replace potassium, and find the precipitant.",
      "D": "Give a low-dose opioid for comfort and obtain a head CT before any treatment."
    },
    "answer": "C",
    "explanation": "Benzodiazepines worsen encephalopathy and protein restriction is not recommended. Rifaximin alone omits the first-line treatment, which also treats the constipation. Opioids cloud the picture, and a head CT should not delay therapy.",
    "id": 246
  },
  {
    "domain": "gastrointestinal",
    "chapter": 25,
    "question": "A cirrhotic patient with tense ascites and dyspnea has an INR of 2.1 and platelets of 45,000 per microliter. What is the best approach to paracentesis?",
    "options": {
      "A": "Give four units of plasma and two platelet pools before the procedure.",
      "B": "Delay the procedure until the INR is below 1.5 and platelets above 100,000.",
      "C": "Refer for surgical drainage because the coagulopathy makes the procedure unsafe.",
      "D": "Do an ultrasound-guided paracentesis with no prophylactic plasma or platelets."
    },
    "answer": "D",
    "explanation": "Routine correction adds volume and portal pressure without lowering bleeding risk, because the INR does not reflect bleeding risk in cirrhosis. Delaying leaves the patient with dyspnea and risks missing infection. Surgical drainage is more hazardous than a needle tap.",
    "id": 247
  },
  {
    "domain": "gastrointestinal",
    "chapter": 25,
    "question": "A cirrhotic patient has 8 liters of ascites removed in one session. What is the best companion therapy?",
    "options": {
      "A": "Intravenous albumin at 6 to 8 g for each liter of fluid removed.",
      "B": "A bolus of 2 liters of normal saline to replace the lost volume.",
      "C": "Furosemide 80 mg IV to prevent the fluid from reaccumulating quickly.",
      "D": "No additional therapy, since a one-time removal never changes circulation."
    },
    "answer": "A",
    "explanation": "Saline does not prevent post-paracentesis circulatory dysfunction as well as albumin does. Diuretics can worsen kidney function right after a large tap. Large removals cause circulatory dysfunction and kidney injury if albumin is omitted.",
    "id": 248
  },
  {
    "domain": "gastrointestinal",
    "chapter": 25,
    "question": "A cirrhotic patient on furosemide and spironolactone has a creatinine that rose from 1.0 to 2.4 mg/dL. She has no shock, no proteinuria, and bland urine sediment. Which is the best first step?",
    "options": {
      "A": "Increase the furosemide to improve renal perfusion and urine output.",
      "B": "Start a vasoconstrictor infusion immediately without any other changes.",
      "C": "Stop diuretics and nephrotoxins and give albumin 1 g/kg for two days.",
      "D": "Give a 2 liter saline bolus and repeat it until the creatinine falls."
    },
    "answer": "C",
    "explanation": "More diuretic would worsen the kidney injury. A vasoconstrictor is appropriate only if the creatinine does not respond to withdrawal of diuretics and albumin. Large saline volumes worsen ascites and do not fix the circulatory problem.",
    "id": 249
  },
  {
    "domain": "gastrointestinal",
    "chapter": 25,
    "question": "A 72-year-old woman on hydromorphone has had no stool for five days. Her abdomen is distended but soft with active bowel sounds, and a rectal exam shows hard stool in the vault. What is the best management?",
    "options": {
      "A": "Give a sodium phosphate enema and repeat it in two hours until she passes stool.",
      "B": "Disimpact if needed, give a suppository, and start senna with PEG.",
      "C": "Give methylnaltrexone and make her NPO pending an urgent surgery consultation.",
      "D": "Place a nasogastric tube and order CT to look for a mechanical obstruction."
    },
    "answer": "B",
    "explanation": "Sodium phosphate enemas risk hyperphosphatemia in older patients and should be avoided. Methylnaltrexone is unneeded before basic measures and she has no sign of surgical disease. A tube and CT are not needed for a soft abdomen with stool in the rectum.",
    "id": 250
  },
  {
    "domain": "hematologic",
    "chapter": 26,
    "question": "At 2 a.m. you are called about a 74-year-old man on warfarin for atrial fibrillation. His INR is 7.8, he has no bleeding, vitals are normal, and he started trimethoprim-sulfamethoxazole two days ago. What is the best next step?",
    "options": {
      "A": "Give fresh frozen plasma 10 to 15 mL/kg to bring the INR below 1.5",
      "B": "Hold warfarin, recheck the INR in the morning, and review the antibiotic",
      "C": "Give 4-factor prothrombin complex concentrate and vitamin K 10 mg intravenously now",
      "D": "Give subcutaneous vitamin K 10 mg immediately and repeat the INR in one hour"
    },
    "answer": "B",
    "explanation": "Plasma is reserved for bleeding patients when concentrate is unavailable, and it adds volume and risk with no benefit when nobody is bleeding. Concentrate and intravenous vitamin K treat major bleeding, and they would expose this patient to clotting risk for no gain. Subcutaneous vitamin K is unreliable in absorption and routine vitamin K is not recommended at this INR without bleeding.",
    "id": 251
  },
  {
    "domain": "hematologic",
    "chapter": 26,
    "question": "A patient on a heparin infusion at 1,200 units per hour has a new retroperitoneal hematoma and falling pressure. The drip has run for six hours. What protamine dose best fits the usual calculation?",
    "options": {
      "A": "50 mg as a rapid intravenous push given over about one minute",
      "B": "12 mg, matching only the final hour of heparin that was infused",
      "C": "72 mg, matching every unit of heparin received over the full six hours",
      "D": "24 to 36 mg for the last two to three hours, infused slowly"
    },
    "answer": "D",
    "explanation": "A rapid push of protamine risks severe hypotension and anaphylaxis, and the maximum single dose is lower than a larger calculated figure anyway. A dose based on only one hour undertreats a drug that still circulates from the previous two to three hours. A dose based on the whole six hours ignores heparin's short half-life and exceeds the single-dose cap, adding toxicity for no extra reversal.",
    "id": 252
  },
  {
    "domain": "hematologic",
    "chapter": 26,
    "question": "A nurse reports a platelet count of 8,000 in a 58-year-old woman admitted with pneumonia. She has no bruising, petechiae, or bleeding. The count was 210,000 yesterday and she is on no heparin. What should you do first?",
    "options": {
      "A": "Order two apheresis units of platelets to be transfused immediately",
      "B": "Start intravenous immunoglobulin and high-dose steroids for presumed immune thrombocytopenia",
      "C": "Ask the lab to review the smear and repeat the count in a citrate tube",
      "D": "Begin plasma exchange for suspected thrombotic thrombocytopenic purpura without waiting for testing"
    },
    "answer": "C",
    "explanation": "Transfusing based on a number that may reflect clumping exposes a well-appearing patient to a product she may not need. Immune therapies are appropriate only after a true low count is confirmed and other causes are reviewed. Plasma exchange needs evidence of microangiopathic hemolysis such as schistocytes, and no smear data has been seen yet.",
    "id": 253
  },
  {
    "domain": "hematologic",
    "chapter": 26,
    "question": "A 66-year-old man on enoxaparin 1 mg/kg twice daily for a pulmonary embolism develops hematuria and a hemoglobin drop of 2.4 g/dL. His last 80 mg dose was 4 hours ago. Which reversal plan fits?",
    "options": {
      "A": "Fresh frozen plasma 15 mL/kg, since protamine does not affect low molecular weight heparin",
      "B": "Protamine 1 mg per 1 mg of enoxaparin given, up to a maximum of 50 mg",
      "C": "Idarucizumab 5 g intravenously as two successive vials",
      "D": "Platelet transfusion of one apheresis unit to restore clotting function"
    },
    "answer": "B",
    "explanation": "Plasma replaces factors but does not neutralize anti-Xa activity, and protamine does partly reverse this drug. Idarucizumab is the specific antidote for dabigatran and has no effect on a heparin derivative. Platelets do nothing for an anticoagulant effect that acts on factor Xa in plasma.",
    "id": 254
  },
  {
    "domain": "hematologic",
    "chapter": 26,
    "question": "A patient on rivaroxaban for atrial fibrillation took her dose 3 hours ago and now has a large hematoma and shock. Andexanet alfa is not stocked at your hospital. Which approach best fits?",
    "options": {
      "A": "Vitamin K 10 mg intravenously, since it reliably reverses factor Xa inhibitors within hours",
      "B": "Idarucizumab 5 g intravenously because it covers every oral anticoagulant",
      "C": "Four-factor prothrombin complex concentrate per protocol, along with resuscitation",
      "D": "Fresh frozen plasma alone, since it fully neutralizes the drug within one hour"
    },
    "answer": "C",
    "explanation": "Vitamin K acts on vitamin K dependent factor synthesis and does nothing to a direct factor Xa inhibitor. Idarucizumab binds dabigatran only and is useless against a Xa inhibitor. Plasma adds clotting factors but cannot neutralize circulating drug, and it adds volume in a patient who is already resuscitating.",
    "id": 255
  },
  {
    "domain": "hematologic",
    "chapter": 26,
    "question": "A 71-year-old woman on hospital day 7 of heparin for a deep vein thrombosis has a platelet count that fell from 260,000 to 95,000. She has a new swollen calf. What is the most appropriate management?",
    "options": {
      "A": "Continue heparin and add platelet transfusion to keep the count above 100,000",
      "B": "Stop all heparin including flushes, send a PF4 test, and start a nonheparin agent",
      "C": "Start warfarin tonight to give her long-term protection against further thrombosis",
      "D": "Wait for the PF4 result before any change to anticoagulation to avoid unnecessary treatment"
    },
    "answer": "B",
    "explanation": "Continuing heparin feeds the antibody-mediated process, and platelets are given only for life-threatening bleeding. Starting warfarin while the platelet count is low can cause venous limb gangrene and is delayed until recovery. Waiting for the antibody result leaves a prothrombotic patient exposed when the clinical score is already high.",
    "id": 256
  },
  {
    "domain": "hematologic",
    "chapter": 26,
    "question": "A 55-year-old man has platelets of 18,000, hemoglobin 7.9, fever, confusion, creatinine rise, and schistocytes on the smear. INR is normal. Which action is most urgent?",
    "options": {
      "A": "Transfuse platelets to a count above 50,000 before any other step",
      "B": "Give fresh frozen plasma 15 mL/kg and observe until morning",
      "C": "Call hematology tonight for plasma exchange, sending ADAMTS13 first",
      "D": "Start heparin infusion for presumed disseminated intravascular coagulation"
    },
    "answer": "C",
    "explanation": "Transfusing platelets in this condition can feed microvascular clots and is avoided except for life-threatening bleeding. Observing until morning delays definitive plasma exchange for a disease with very high mortality when untreated. Heparin is wrong because a normal INR with schistocytes points to the microangiopathy and not consumptive coagulopathy.",
    "id": 257
  },
  {
    "domain": "hematologic",
    "chapter": 26,
    "question": "A hemodynamically stable 68-year-old with no cardiac disease, admitted for pneumonia, has a hemoglobin of 6.8 g/dL with no bleeding. What is the best order?",
    "options": {
      "A": "Transfuse one unit of red cells, then recheck the hemoglobin and the patient",
      "B": "Transfuse two units back to back to bring the hemoglobin above 10",
      "C": "Hold transfusion until the hemoglobin falls below 5 g/dL",
      "D": "Give intravenous iron and observe because transfusion is never indicated at this level"
    },
    "answer": "A",
    "explanation": "Giving two units back to back ignores the single-unit approach that limits exposure and volume. Waiting for a value below 5 delays a transfusion that is already indicated under the restrictive threshold of 7. Iron is slow and does not correct acute symptomatic anemia at this level in a hospitalized patient.",
    "id": 258
  },
  {
    "domain": "hematologic",
    "chapter": 26,
    "question": "Twenty minutes into the second unit of red cells, a patient has a temperature of 38.6 C (up from 36.9), chills, flank pain, and a blood pressure falling to 88/50. What is the first action?",
    "options": {
      "A": "Give acetaminophen 650 mg and slow the transfusion to its minimum rate while observing",
      "B": "Give diphenhydramine 50 mg and continue the unit once the chills settle",
      "C": "Give furosemide 40 mg intravenously for presumed volume overload",
      "D": "Stop the transfusion, keep the line open with saline, and call the blood bank"
    },
    "answer": "D",
    "explanation": "A fever reducer and a slower rate treat a benign reaction and leave a possible hemolytic reaction running. An antihistamine addresses hives and does not belong in a hypotensive patient with flank pain. A diuretic suits overload with high blood pressure and would worsen shock from hemolysis.",
    "id": 259
  },
  {
    "domain": "hematologic",
    "chapter": 26,
    "question": "Two hours after a transfusion for anemia, an 80-year-old woman with heart failure has new dyspnea, oxygen saturation 86 percent, blood pressure 168/94, jugular venous distension, and a BNP that doubled from the pre-transfusion value. What is the most likely diagnosis and best treatment?",
    "options": {
      "A": "Circulatory overload, treated with sitting upright, oxygen, and furosemide",
      "B": "Transfusion-related acute lung injury, treated with oxygen and withholding all diuretics",
      "C": "Acute hemolytic reaction, treated with aggressive fluid loading and vasopressors",
      "D": "Bacterial contamination of the unit, treated with cultures and broad antibiotics alone"
    },
    "answer": "A",
    "explanation": "Lung injury from donor antibodies produces normal or low pressure and a low natriuretic peptide, so withholding diuretics fits the wrong picture. Hemolysis would bring fever, flank pain, and shock, and aggressive fluids would worsen the overload here. Contamination causes high fever, rigors, and hypotension, and antibiotics alone would leave the pulmonary congestion untreated.",
    "id": 260
  },
  {
    "domain": "pain_sedation",
    "chapter": 27,
    "question": "A nurse pages you about a 52-year-old man, post-operative day 1 after a femur fracture repair, whose leg pain is now 10 out of 10 despite two doses of hydromorphone. The calf is tense and swollen, the pain increases with passive toe movement, and pulses are present. What is the best next step?",
    "options": {
      "A": "Increase hydromorphone to 2 mg IV every hour and reassess in the morning",
      "B": "Give ketorolac 30 mg IV and place ice over the leg for comfort",
      "C": "Examine the leg and call orthopedics now about compartment syndrome",
      "D": "Order a venous duplex ultrasound to be performed first thing in the morning"
    },
    "answer": "C",
    "explanation": "Escalating opioids masks the pain that signals a limb-threatening process and delays the surgical decision. An anti-inflammatory plus cooling offers no benefit for a tense compartment and adds bleeding risk after a fracture repair. A morning duplex addresses thrombosis instead and leaves ischemic muscle damage progressing for hours.",
    "id": 261
  },
  {
    "domain": "pain_sedation",
    "chapter": 27,
    "question": "A 70-year-old woman with a creatinine clearance of 25 mL/min has uncontrolled pain after a hip operation. She is currently receiving morphine and is now drowsy with a respiratory rate of 11. Which change is best for ongoing analgesia?",
    "options": {
      "A": "Give a larger morphine dose spaced further apart so she can sleep through the night",
      "B": "Switch to hydromorphone at a reduced dose and add scheduled acetaminophen",
      "C": "Add ketorolac 30 mg IV every 6 hours to reduce her opioid needs",
      "D": "Add gabapentin 600 mg three times daily at full dose for synergy"
    },
    "answer": "B",
    "explanation": "A larger morphine dose deepens sedation because the active metabolite accumulates when the kidneys fail. Ketorolac is a poor idea at this clearance because it can worsen kidney function and bleeding. Full-dose gabapentin is renally cleared, builds up quickly, and adds sedation to an opioid in an older drowsy patient.",
    "id": 262
  },
  {
    "domain": "pain_sedation",
    "chapter": 27,
    "question": "A patient receiving a PCA is found barely arousable with a respiratory rate of 7, an oxygen saturation of 88 percent on room air, and pinpoint pupils. A bag-valve-mask is breathing for him effectively. Which naloxone strategy is most appropriate?",
    "options": {
      "A": "Give 0.04 mg IV every 2 minutes until breathing reaches 10 per minute",
      "B": "Give 2 mg IV as a single rapid push so that he wakes up completely and quickly",
      "C": "Wait for the arterial blood gas result before giving any naloxone to this patient",
      "D": "Start a naloxone infusion at 4 mg per hour without giving any initial bolus"
    },
    "answer": "A",
    "explanation": "A single large push risks severe pain, agitation, vomiting, pulmonary edema, and a surge of catecholamines in a patient who needs only restored breathing. Waiting for a gas delays treatment for a clinical diagnosis in a patient already supported by bagging. An infusion without a titrated bolus offers no rapid effect and has no safe basis for that rate.",
    "id": 263
  },
  {
    "domain": "pain_sedation",
    "chapter": 27,
    "question": "Forty minutes after naloxone 0.2 mg total reversed oversedation in a patient who took extended-release morphine, he is alert with a respiratory rate of 16. Two hours later, he is again hard to rouse with a respiratory rate of 8. What best explains this?",
    "options": {
      "A": "A new ischemic stroke that is unrelated to the earlier opioid exposure",
      "B": "Naloxone toxicity causing delayed depression of the central nervous system",
      "C": "Renarcotization as the antagonist wore off before the opioid did",
      "D": "Hypoglycemia caused by the dose of naloxone that was given earlier tonight"
    },
    "answer": "C",
    "explanation": "A stroke is possible but is far less likely than the expected recurrence after a short-acting antagonist, and would show focal findings. Naloxone does not cause delayed depression of the central nervous system, which is why it is safe to titrate. Naloxone does not lower glucose, though a fingerstick is still reasonable to exclude another cause.",
    "id": 264
  },
  {
    "domain": "pain_sedation",
    "chapter": 27,
    "question": "A 58-year-old man with alcohol use disorder is admitted for pancreatitis with a last drink 18 hours ago. At 3 a.m. his CIWA-Ar is 17, heart rate is 118, he is tremulous, and he has no hallucinations. He is communicating normally. What is the best first order?",
    "options": {
      "A": "Haloperidol 5 mg IV given as the only treatment for his agitation",
      "B": "Lorazepam 2 mg IV, repeated by score, plus thiamine before dextrose",
      "C": "Phenytoin 20 mg/kg IV loading dose to prevent withdrawal seizures tonight",
      "D": "Observation alone, with a repeat CIWA score in four hours or so"
    },
    "answer": "B",
    "explanation": "Haloperidol alone treats neither the autonomic instability nor the seizure risk and lowers the seizure threshold. Phenytoin is not effective for seizures caused by alcohol withdrawal. Observation with a long interval leaves a high-scoring patient untreated for the window in which seizures and delirium develop.",
    "id": 265
  },
  {
    "domain": "pain_sedation",
    "chapter": 27,
    "question": "A malnourished patient with chronic alcohol use is confused and has horizontal nystagmus and a wide-based gait. A nurse asks whether to hang the ordered dextrose 5 percent infusion first. The fingerstick is 112 mg/dL. What is the best response?",
    "options": {
      "A": "Give thiamine IV before or with dextrose and treat as possible Wernicke",
      "B": "Hang the dextrose now and plan to add thiamine in the morning rounds",
      "C": "Hold both treatments and obtain an MRI of the brain before anything else",
      "D": "Give folate alone because the confusion suggests a deficiency of that vitamin"
    },
    "answer": "A",
    "explanation": "Delaying thiamine while glucose is infused can worsen the encephalopathy in a thiamine-depleted patient. Waiting for imaging delays a safe treatment while permanent memory injury develops. Folate does not treat the thiamine deficiency behind the eye and gait findings.",
    "id": 266
  },
  {
    "domain": "pain_sedation",
    "chapter": 27,
    "question": "A patient in alcohol withdrawal has received diazepam 10 mg IV five times in 50 minutes, a total of 50 mg. He remains agitated, diaphoretic, and hallucinating, with a heart rate of 128 and a temperature of 38.4 C. What is the next step?",
    "options": {
      "A": "Give further diazepam 10 mg every 5 minutes on the ward indefinitely",
      "B": "Add haloperidol 10 mg IV as the primary agent for his hallucinations",
      "C": "Hold all sedatives and apply physical restraints to keep him safe",
      "D": "Call the ICU and attending, and consider phenobarbital per protocol"
    },
    "answer": "D",
    "explanation": "Repeating the same drug beyond this dose on a general ward risks respiratory depression without addressing resistance. Haloperidol as a primary agent leaves the withdrawal untreated and lowers the seizure threshold. Withholding sedatives and restraining him worsens hyperthermia and agitation.",
    "id": 267
  },
  {
    "domain": "pain_sedation",
    "chapter": 27,
    "question": "A patient on home methadone 60 mg daily was admitted after a fall and her methadone was not ordered. She now has yawning, sweating, abdominal cramps, and a pulse of 104 at 2 a.m. What is the best action?",
    "options": {
      "A": "Order oxycodone 5 mg as needed and leave methadone off until morning",
      "B": "Verify the home dose with the program and then order methadone",
      "C": "Order naloxone to treat the opioid-related symptoms she is showing",
      "D": "Start buprenorphine 16 mg sublingual now, since it is the stronger drug"
    },
    "answer": "B",
    "explanation": "Short-acting oxycodone will not treat a missing long-acting dose and prolongs withdrawal. Naloxone would worsen withdrawal by blocking opioid receptors in an opioid-dependent patient. Starting buprenorphine in a patient on full-agonist methadone can precipitate severe withdrawal.",
    "id": 268
  },
  {
    "domain": "pain_sedation",
    "chapter": 27,
    "question": "After hip surgery, a 76-year-old with sleep apnea who takes zolpidem and gabapentin has just received hydromorphone 1 mg IV. The nurse reports she is now somnolent, with a respiratory rate of 9 and oxygen saturation of 92 percent on 2 liters. Which risk factors are most relevant to this event?",
    "options": {
      "A": "Her height and a past history of seasonal allergies and hay fever",
      "B": "Her prior surgeries and the clock time at which the dose was given",
      "C": "Her blood type and the manufacturer brand of the hydromorphone given",
      "D": "Her age, sleep apnea, and the combined sedating medications"
    },
    "answer": "D",
    "explanation": "Height and allergies carry no recognized risk for opioid respiratory depression. Earlier surgeries and clock time do not affect opioid sensitivity. Blood type and manufacturer are not factors in sedation or breathing responses.",
    "id": 269
  },
  {
    "domain": "pain_sedation",
    "chapter": 27,
    "question": "A nurse calls because a patient with end-stage liver disease and alcohol use has been given 4 mg of lorazepam over the last hour for a CIWA of 14 and is now drowsy but arousable with a CIWA of 6. What is the best plan?",
    "options": {
      "A": "Give another 4 mg lorazepam to keep him asleep through the night",
      "B": "Start dexmedetomidine as the sole sedative and stop all other treatment",
      "C": "Hold further doses, reassess CIWA and sedation in 30 to 60 minutes",
      "D": "Give flumazenil to reverse the lorazepam and continue the withdrawal protocol"
    },
    "answer": "C",
    "explanation": "Giving another large dose to a patient who is already controlled risks oversedation and hepatic encephalopathy. Dexmedetomidine alone controls autonomic signs but does not prevent seizures or delirium. Flumazenil can provoke seizures in a patient in alcohol withdrawal and is rarely appropriate.",
    "id": 270
  },
  {
    "domain": "safety",
    "chapter": 28,
    "question": "A nurse reports that an 84-year-old woman on apixaban was found on the floor at 3 a.m., unwitnessed, with a scalp bruise. She is awake and oriented, vital signs are normal, and she has no neck pain or weakness. What is the most appropriate next step?",
    "options": {
      "A": "Return her to bed, hold her next dose, and recheck her in the morning",
      "B": "Order a skull X-ray series and discharge her from observation if normal",
      "C": "Order a non-contrast head CT and continue frequent neurologic checks",
      "D": "Start a repeat CBC and electrolytes and defer imaging until she reports headache"
    },
    "answer": "C",
    "explanation": "Waiting until morning ignores that anticoagulated older adults with a head strike can have an intracranial bleed despite looking well. A skull film cannot show the brain and is no longer a substitute for CT in this setting. Laboratory tests are reasonable, but delaying imaging until symptoms appear lets a bleed progress unnoticed.",
    "id": 271
  },
  {
    "domain": "safety",
    "chapter": 28,
    "question": "A patient on no anticoagulants slid out of a chair, did not hit his head, has no neck pain, and is alert with normal vital signs. A nurse asks whether to restrain him because he keeps trying to stand. What is the best response?",
    "options": {
      "A": "Apply wrist restraints now with a standing order that renews every shift",
      "B": "Look for why he stands, use a sitter or alarm, and avoid restraints",
      "C": "Give haloperidol 10 mg IM to keep him calm through the night",
      "D": "Tie him into a chair with a sheet to prevent further falls"
    },
    "answer": "B",
    "explanation": "A standing renewal order for restraints is not permitted and skips the search for a cause. A large dose of an antipsychotic given to control movement is a chemical restraint with real cardiac and sedation risks. A sheet tied around the patient is an unapproved device that can cause strangulation or injury.",
    "id": 272
  },
  {
    "domain": "safety",
    "chapter": 28,
    "question": "A 70-year-old man on warfarin, with an INR of 3.2, struck his head on the bathroom floor. A CT shows a small subdural hematoma. He is alert with a GCS of 15. What should happen now?",
    "options": {
      "A": "Observe overnight and repeat the INR in the morning before any treatment is started",
      "B": "Give vitamin K 1 mg by mouth and plan to repeat the head CT in 48 hours",
      "C": "Give fresh frozen plasma at 5 mL/kg, infused slowly over the next four hours",
      "D": "Hold warfarin, call neurosurgery and ICU, and give 4-factor PCC with vitamin K"
    },
    "answer": "D",
    "explanation": "Overnight observation with delayed reversal allows an expanding bleed to worsen while the INR is still raised. A small oral vitamin K dose works too slowly and is too weak for an intracranial hemorrhage. A low plasma dose over four hours is too little volume and too slow to correct the coagulopathy.",
    "id": 273
  },
  {
    "domain": "safety",
    "chapter": 28,
    "question": "A nurse calls about a patient on hospital day 3 after a fall. He can answer questions but is unable to bear weight, his left leg is shortened and externally rotated, and the pain is 8 out of 10. What is the most likely injury and first step?",
    "options": {
      "A": "Ankle sprain, treated with elevation and a compression wrap applied at the bedside",
      "B": "Hip fracture, treated with imaging, analgesia, and non-weight-bearing status",
      "C": "Knee ligament tear, treated with an immobilizer and walking as tolerated",
      "D": "Rib fracture, treated with incentive spirometry and a binder"
    },
    "answer": "B",
    "explanation": "An ankle sprain does not shorten or rotate the whole leg and allows weight-bearing. A ligament tear in the knee does not produce this limb position, and walking would worsen a fracture. Rib injuries cause chest pain with breathing and no change in leg length.",
    "id": 274
  },
  {
    "domain": "safety",
    "chapter": 28,
    "question": "A delirious patient with cirrhosis is pulling at his IV and trying to leave. Vital signs are normal and the glucose is 98. The nurse wants restraints. Which first approach best reflects safe practice?",
    "options": {
      "A": "Order four-point leather restraints with release only after he falls asleep",
      "B": "Give lorazepam 2 mg IV to sedate him for the rest of the night",
      "C": "Check causes, reorient him, treat pain and withdrawal, and assign a sitter",
      "D": "Place him in a vest restraint and give haloperidol 10 mg"
    },
    "answer": "C",
    "explanation": "Four-point restraints carry serious risks and the order must be time-limited and reassessed, not tied to sleep. A benzodiazepine in a cirrhotic patient with delirium can worsen encephalopathy unless withdrawal is the cause. Combining a restraint with a large antipsychotic dose adds risk without treating the reason for the behavior.",
    "id": 275
  },
  {
    "domain": "safety",
    "chapter": 28,
    "question": "A patient with a documented capacity to make decisions says he will leave against medical advice at 2 a.m. despite a pneumonia being treated with IV antibiotics. What is the best action?",
    "options": {
      "A": "Discuss the specific risks, offer alternatives, and document the conversation",
      "B": "Call security to physically prevent him from leaving the unit and the building",
      "C": "Tell him he cannot leave until the attending is called and signs a discharge order",
      "D": "Discharge him immediately without further discussion to save time"
    },
    "answer": "A",
    "explanation": "Physical prevention of a patient with capacity can amount to unlawful detention. Telling him he cannot leave is not a lawful basis to hold a competent adult. An abrupt discharge with no conversation misses the chance to arrange safer options and leaves no record.",
    "id": 276
  },
  {
    "domain": "safety",
    "chapter": 28,
    "question": "An elderly patient who is nonverbal at baseline is found with a new left facial droop and weaker left arm after a night-time fall with a possible head strike. She is on rivaroxaban. What is the best next step?",
    "options": {
      "A": "Return her to bed and recheck her after her next scheduled medication pass",
      "B": "Order an MRI of the brain for the next available slot in the daytime MRI schedule",
      "C": "Activate the rapid response pathway and obtain an urgent non-contrast head CT",
      "D": "Give her a dose of aspirin to treat a possible acute stroke tonight"
    },
    "answer": "C",
    "explanation": "Waiting until the next medication delays recognition of a bleed or stroke with a narrow treatment window. A daytime MRI is too slow for a new focal deficit. Aspirin is dangerous before a hemorrhage is excluded, especially with a factor Xa inhibitor on board.",
    "id": 277
  },
  {
    "domain": "safety",
    "chapter": 28,
    "question": "After a patient fall with a hip fracture, the resident wants to document in the chart that an incident report was filed and that the nurse failed to raise the bed rail. Which approach is best?",
    "options": {
      "A": "Chart objective findings and actions, and file the event report separately",
      "B": "Write the fault of the nurse in the chart so the day team knows",
      "C": "Note that an incident report was filed and summarize its contents in the chart",
      "D": "Leave the fall out of the chart to avoid creating a legal record"
    },
    "answer": "A",
    "explanation": "Assigning blame in the record is inappropriate and does not help clinical care. Referring to the report in the chart and summarizing it weakens the separation that protects hospital learning. Omitting the event leaves the clinical record incomplete and risks patient care and honesty.",
    "id": 278
  },
  {
    "domain": "safety",
    "chapter": 28,
    "question": "A patient fell, struck her head, and a CT showed no bleeding. The daughter calls at 4 a.m. and asks what happened. What is the best way to respond?",
    "options": {
      "A": "Say the nurse made a mistake and that she should consider legal advice",
      "B": "Say nothing happened and that she should call back in the morning",
      "C": "Say it is not appropriate to discuss anything until the hospital lawyer calls",
      "D": "Give an honest account of the fall, the CT result, and the plan"
    },
    "answer": "D",
    "explanation": "Assigning blame before the facts are known is speculation and not disclosure. Telling the family nothing happened is dishonest and damages trust. Deferring entirely to a lawyer withholds information the family is entitled to and conflicts with disclosure policy.",
    "id": 279
  },
  {
    "domain": "safety",
    "chapter": 28,
    "question": "A patient is on a nonviolent medical restraint to prevent removal of a feeding tube. The restraint has been in place for 6 hours without reassessment. What is the best action?",
    "options": {
      "A": "Leave it on until the day team arrives because it is a standing safety measure",
      "B": "Reassess now, check skin and circulation, and renew only if still needed",
      "C": "Add a second restraint to prevent the patient from loosening the first",
      "D": "Increase the dose of sedating medications so the patient stops struggling"
    },
    "answer": "B",
    "explanation": "Leaving a restraint without review violates the requirement for regular reassessment and risks injury. Adding another restraint increases the risk of harm and addresses nothing underlying. Increasing sedatives to stop movement is a chemical restraint and adds respiratory and delirium risk.",
    "id": 280
  },
  {
    "domain": "goals_of_care",
    "chapter": 29,
    "question": "At 3 a.m. a nurse reports that a patient with a full code order has just become unresponsive and pulseless. The daughter is crying and says her mother \"told us she never wanted to be resuscitated,\" but no DNR order exists. What should you do?",
    "options": {
      "A": "Wait until the attending is reached before starting any resuscitation",
      "B": "Start CPR only if the daughter agrees to it after a long discussion",
      "C": "Begin resuscitation per the order and clarify her wishes once there is time",
      "D": "Tell the nurse not to resuscitate based on the daughter's verbal statement alone"
    },
    "answer": "C",
    "explanation": "Delaying resuscitation while locating the attending can cost the patient the chance of survival, and the active order applies until changed. Making CPR conditional on a lengthy family talk misuses the minutes that matter. A verbal report by a relative is not a valid order, and acting on it alone risks ignoring the legal default.",
    "id": 281
  },
  {
    "domain": "goals_of_care",
    "chapter": 29,
    "question": "A mentally capable 80-year-old woman with end-stage heart failure tells you she wants no CPR and no intubation. Her son demands that everything be done. What is the best approach?",
    "options": {
      "A": "Follow the son's request because family members decide for patients at night",
      "B": "Follow the patient's decision, document it, and write DNR and DNI orders",
      "C": "Postpone any order until both the son and the attending have agreed to it",
      "D": "Write DNR only and keep intubation as an option to satisfy the son"
    },
    "answer": "B",
    "explanation": "A family member does not override a capable patient, and surrogate authority applies only when the patient cannot decide. Delaying the order leaves the patient's own wish unmet in the very situation she described. Offering a partial order to pacify the son replaces her stated choice with a compromise she did not make.",
    "id": 282
  },
  {
    "domain": "goals_of_care",
    "chapter": 29,
    "question": "During a family meeting, a daughter cries and says, \"I cannot let my father die.\" Which response best uses the NURSE framework?",
    "options": {
      "A": "\"There is nothing more we can do, so please accept that.\"",
      "B": "\"Do you want us to do everything for him, or not?\"",
      "C": "\"This is incredibly hard, and you are devoted. What worries you most?\"",
      "D": "\"Many families feel this way, so we should return to the medical plan.\""
    },
    "answer": "C",
    "explanation": "Saying nothing more can be done closes the conversation and is not true, because comfort and presence remain. Asking whether to do everything hands an unfair decision to a grieving relative. Redirecting to the medical plan skips the emotion and misses the chance to respond with understanding.",
    "id": 283
  },
  {
    "domain": "goals_of_care",
    "chapter": 29,
    "question": "A man with advanced lung cancer is actively dying with noisy, gurgling breathing and a calm face. His wife is distressed by the sound. Which is the best response?",
    "options": {
      "A": "Perform deep oropharyngeal suctioning every 30 minutes to clear his airway",
      "B": "Explain the sound, reposition him, and give glycopyrrolate 0.2 mg IV",
      "C": "Start high-flow oxygen and increase IV fluids to help loosen secretions",
      "D": "Give furosemide 40 mg IV to help dry the airway secretions"
    },
    "answer": "B",
    "explanation": "Deep suctioning is uncomfortable and rarely helps secretions that are produced faster than they can be cleared. Extra fluids add secretions and oxygen alone does not change the sound. A diuretic does not reduce secretions from the airway and adds urinary burden at the end of life.",
    "id": 284
  },
  {
    "domain": "goals_of_care",
    "chapter": 29,
    "question": "You are called to a patient who has been comfort-focused, with no pulse, no breath sounds for one minute, no heart sounds for one minute, and fixed dilated pupils. What is the correct time of death to record?",
    "options": {
      "A": "The time you pronounced death after the examination",
      "B": "The time the nurse first noticed his breathing had slowed down",
      "C": "The time the family arrived at the bedside",
      "D": "The time of the last documented set of vital signs"
    },
    "answer": "A",
    "explanation": "The moment slowed breathing was noticed is not the moment of death and would record an estimate. Family arrival has no bearing on the clinical event. The last vital signs reflect an earlier state of the patient and not the pronouncement.",
    "id": 285
  },
  {
    "domain": "goals_of_care",
    "chapter": 29,
    "question": "A patient died 14 hours after admission with a hip fracture that followed a fall. The family asks for the body to be released to a funeral home. What is your next step?",
    "options": {
      "A": "Release the body once the family signs the standard form",
      "B": "Remove the lines and tubes to prepare the patient for release",
      "C": "Complete the death certificate yourself and release the body to the grieving family now",
      "D": "Contact the attending and the medical examiner about reportability before release"
    },
    "answer": "D",
    "explanation": "A routine release ignores that a death soon after admission following a fall may be reportable under local law. Removing lines and tubes can destroy evidence the examiner may need. Signing the certificate and releasing the body before reportability is decided exceeds your role.",
    "id": 286
  },
  {
    "domain": "goals_of_care",
    "chapter": 29,
    "question": "A surrogate calls back at 4 a.m. and asks whether her husband, who was just found without a pulse, \"has passed.\" Which wording best breaks the news by phone?",
    "options": {
      "A": "\"I am sorry. His heart stopped and he died a few minutes ago.\"",
      "B": "\"We lost him tonight, but please know we did everything we could for him.\"",
      "C": "\"He is no longer with us, and we are still doing everything that we can.\"",
      "D": "\"I cannot say anything over the phone and you must come in.\""
    },
    "answer": "A",
    "explanation": "The phrase \"we lost him\" can be taken to mean he is missing or can still be found. Saying he is no longer with us while doing what we can is vague and implies that treatment continues. Refusing to say anything leaves an anxious relative driving in without the truth.",
    "id": 287
  },
  {
    "domain": "goals_of_care",
    "chapter": 29,
    "question": "A patient on comfort care is moaning and breathing rapidly, and has had no opioid in 6 hours. The nurse hesitates because \"morphine might kill him.\" What is the best response?",
    "options": {
      "A": "Hold all opioids until the family agrees to this in writing",
      "B": "Give a low IV morphine dose now and titrate to symptom relief",
      "C": "Give a large loading dose of morphine to stop all symptoms at once",
      "D": "Substitute oxygen alone for the opioid and recheck him later"
    },
    "answer": "B",
    "explanation": "Waiting for written agreement leaves a distressed patient suffering when the plan is already comfort. A large loading dose in an opioid-naive patient is unnecessary and risks oversedation. Oxygen alone does little for air hunger in a patient who is not hypoxic and does not relieve pain.",
    "id": 288
  },
  {
    "domain": "goals_of_care",
    "chapter": 29,
    "question": "You are asked at 2 a.m. to change a stable patient's code status to DNR. The family is at the bedside and says they want it, but the patient lacks capacity and the proxy is the daughter, who is not present. What is the best next step?",
    "options": {
      "A": "Write the DNR order based on the son's request alone, without discussion",
      "B": "Refuse to discuss the matter with the family until the morning team arrives today",
      "C": "Ask the nurse to obtain the daughter's agreement and then write the order",
      "D": "Call the daughter with a witness, document, and write the order if she agrees"
    },
    "answer": "D",
    "explanation": "A request from a relative who is not the legal proxy does not authorize an order. Refusing to talk leaves a possibly dying patient and a waiting family without a plan. Relaying through the nurse is poor practice because the physician who writes the order should discuss it with the decision-maker directly.",
    "id": 289
  },
  {
    "domain": "goals_of_care",
    "chapter": 29,
    "question": "A patient with metastatic cancer and sepsis is deteriorating. The family has not decided on CPR. Which opening best reflects a recommendation-based approach?",
    "options": {
      "A": "\"Do you want us to do everything, including CPR, if his heart stops?\"",
      "B": "\"If CPR is what you want, we will do it, and the decision is entirely yours.\"",
      "C": "\"Given how sick he is, I recommend that we not do chest compressions.\"",
      "D": "\"Most people in his position would choose no CPR, so we will plan on that.\""
    },
    "answer": "C",
    "explanation": "Asking whether to do everything puts the whole burden on the family and often yields a default choice made from guilt. Offering the decision entirely to the family and promising whatever they choose abandons the clinician's responsibility to guide. Announcing what most people choose skips the patient's own values and may feel like pressure.",
    "id": 290
  },
  {
    "domain": "routine_pages",
    "chapter": 30,
    "question": "A nurse calls because an 82-year-old man with new insomnia and mild confusion keeps pressing the call light. He has pain from a hip fracture, a urinary catheter that is not draining, and is on oxycodone. What is the best first step?",
    "options": {
      "A": "Order diphenhydramine 50 mg at bedtime and trazodone 100 mg if still awake",
      "B": "Look for causes: flush the catheter, treat his pain, and reassess him",
      "C": "Order zolpidem 10 mg to help settle him and observe him through the night",
      "D": "Order haloperidol 5 mg IM so he stops pressing the call light"
    },
    "answer": "B",
    "explanation": "Sedating antihistamines worsen confusion and urinary retention in older adults and add to fall risk. A hypnotic drug in an older patient on an opioid with delirium features raises the chance of oversedation and falls. An antipsychotic given only to quiet a patient with treatable discomfort treats the behavior and not the cause.",
    "id": 291
  },
  {
    "domain": "routine_pages",
    "chapter": 30,
    "question": "A patient on oxycodone for post-operative pain has not had a bowel movement for 4 days but is passing gas, has no vomiting, and has a soft abdomen. A rectal exam finds hard stool, and his eGFR is 22 mL/min. What is the best action?",
    "options": {
      "A": "Give a sodium phosphate enema to relieve the stool in his rectum",
      "B": "Order a CT of the abdomen immediately to look for a bowel obstruction",
      "C": "Disimpact the stool, then start senna plus polyethylene glycol",
      "D": "Hold his oxycodone and give nothing by mouth until the morning"
    },
    "answer": "C",
    "explanation": "A phosphate enema can cause severe electrolyte disturbance and kidney injury when kidney function is poor. A CT for obstruction is not supported by passing gas, a soft abdomen, and rectal stool. Stopping the opioid and withholding oral intake does not relieve the impaction and leaves pain uncontrolled.",
    "id": 292
  },
  {
    "domain": "routine_pages",
    "chapter": 30,
    "question": "A nurse reports a potassium of 3.0 mmol/L in a 68-year-old with an eGFR of 25 mL/min, no arrhythmia, and a magnesium of 1.3 mg/dL. Which replacement plan is most appropriate?",
    "options": {
      "A": "Give a reduced potassium dose, replace magnesium, and recheck both in 4 hours",
      "B": "Give a full standard potassium dose and replace the magnesium in the morning",
      "C": "Withhold potassium entirely because of the kidney function and give magnesium only",
      "D": "Give 20 mEq of potassium IV push over 2 minutes to correct it fast"
    },
    "answer": "A",
    "explanation": "A full standard dose in kidney impairment risks overshooting into hyperkalemia, and delaying the magnesium keeps the potassium low. Withholding potassium altogether leaves a level of 3.0 untreated, which is a real arrhythmia risk. An IV push of potassium can cause fatal cardiac arrest and is never acceptable.",
    "id": 293
  },
  {
    "domain": "routine_pages",
    "chapter": 30,
    "question": "What is the maximum standard rate of IV potassium replacement through a peripheral line on a general ward?",
    "options": {
      "A": "A rate of 5 mEq per hour with no monitoring required at the bedside",
      "B": "A rate of 10 mEq per hour through a large peripheral vein",
      "C": "A rate of 20 mEq per hour with no cardiac monitoring at all",
      "D": "A rate of 40 mEq over 10 minutes if the level is very low"
    },
    "answer": "B",
    "explanation": "A rate of 5 mEq per hour is a conservative rate but is not the standard peripheral maximum. A rate of 20 mEq per hour is reserved for a central line with continuous cardiac monitoring. A rapid bolus is dangerous and risks cardiac arrest.",
    "id": 294
  },
  {
    "domain": "routine_pages",
    "chapter": 30,
    "question": "The lab calls a potassium of 6.8 mmol/L in a patient who looks well, with normal vitals and no known kidney disease. The sample was labeled hemolyzed. What is the best next step?",
    "options": {
      "A": "Give calcium gluconate, insulin, and glucose immediately, without waiting for an ECG",
      "B": "Take no action at all and wait for the morning laboratory draw",
      "C": "Start a potassium binder and recheck the level the next day",
      "D": "Get an ECG and a clean repeat sample, treating first if the ECG changes"
    },
    "answer": "D",
    "explanation": "Treating a possibly spurious value with calcium, insulin, and glucose without an ECG risks hypoglycemia and misses the chance to confirm. Waiting until the morning is unsafe if the value is real. A binder with next-day recheck is too slow for a possible true hyperkalemia.",
    "id": 295
  },
  {
    "domain": "routine_pages",
    "chapter": 30,
    "question": "At 5 a.m. a nurse reports a phosphate of 0.8 mg/dL in a malnourished patient who started tube feeds 2 days ago, with potassium 3.2 and magnesium 1.5. Which problem and plan fit best?",
    "options": {
      "A": "Hyperphosphatemia, treated with a phosphate binder and restriction of fluids through the night",
      "B": "Dehydration, treated with a saline bolus alone and a repeat level later",
      "C": "Refeeding syndrome, treated with phosphate, potassium, magnesium replacement and thiamine",
      "D": "Laboratory error, treated by ignoring the value and moving on to the next task"
    },
    "answer": "C",
    "explanation": "The level is low, not high, so a binder would worsen the deficit. Saline alone does not correct the intracellular shifts of refeeding and may worsen them. Dismissing the value ignores a pattern that fits a known syndrome after feeding began.",
    "id": 296
  },
  {
    "domain": "routine_pages",
    "chapter": 30,
    "question": "A critical glucose of 34 mg/dL is called. The patient is on insulin, is drowsy but breathing normally, and has a working IV. What is the best first action?",
    "options": {
      "A": "Order a repeat fingerstick glucose in one hour and reassess then",
      "B": "Give an oral sugary drink and then wait until the morning rounds",
      "C": "Hold the next insulin dose and reassess him after breakfast tomorrow",
      "D": "Give 25 g of IV dextrose and recheck glucose in 15 minutes"
    },
    "answer": "D",
    "explanation": "Waiting an hour leaves a severe hypoglycemia untreated in a drowsy patient. An oral drink is unsafe in a drowsy patient who may aspirate and is too slow. Only holding insulin does nothing to raise the glucose that is dangerously low now.",
    "id": 297
  },
  {
    "domain": "routine_pages",
    "chapter": 30,
    "question": "A nurse reads you an order for \"acetaminophen 1,000 mg every 4 hours as needed\" and notes the patient is also receiving oxycodone-acetaminophen 5/325 every 4 hours. What should you do?",
    "options": {
      "A": "Leave both orders in place because each one is written as a PRN order",
      "B": "Increase the oxycodone-acetaminophen to every 3 hours for much better pain control",
      "C": "Correct the orders to stay under the acetaminophen limit, with nurse read-back",
      "D": "Discontinue all acetaminophen and offer no other pain medicine tonight"
    },
    "answer": "C",
    "explanation": "Leaving both in place risks a daily acetaminophen total above the safe limit. Shortening the interval of the combination product adds more acetaminophen. Stopping all pain relief leaves the patient in pain and ignores a safer way to fix the duplicate.",
    "id": 298
  },
  {
    "domain": "routine_pages",
    "chapter": 30,
    "question": "A nurse calls at 3 a.m. because a patient with epilepsy, seizure-free for years, vomited and missed her scheduled antiepileptic dose. What is the best action?",
    "options": {
      "A": "Skip the dose and give both doses at the usual time tomorrow",
      "B": "Treat the vomiting and use an alternative route of the drug, per pharmacy",
      "C": "Wait to see whether a seizure occurs before taking any other action at all",
      "D": "Double the next oral dose and observe her through the night"
    },
    "answer": "B",
    "explanation": "Skipping the dose leaves a window of low drug levels and a real seizure risk. Waiting for a seizure puts the patient at harm that is preventable. Doubling the next oral dose is unreliable in a vomiting patient and may cause toxicity.",
    "id": 299
  },
  {
    "domain": "routine_pages",
    "chapter": 30,
    "question": "At the dawn handoff you are concerned about one patient who is stable now but received a reversal agent at 2 a.m. for an anticoagulant bleed. What is the best way to hand this off?",
    "options": {
      "A": "Name him a watcher and state the agent, time, labs, and call triggers",
      "B": "Say \"everything is stable\" and then move on to the next patient",
      "C": "Mention it only if the day team happens to ask about any overnight events",
      "D": "Leave a written note and skip the verbal handoff to save everybody time"
    },
    "answer": "A",
    "explanation": "Saying everything is stable hides a patient who needs a specific recheck and contingency plan. Waiting to be asked means the information can be lost. A written note alone loses the chance for the receiver to repeat back and clarify.",
    "id": 300
  }
];
