// boss-line-20261213 — one line to your boss you'd never send (<=200 chars).
//
// Method (judge brief: humour first, then specificity, relatability, and
// honesty to the no-consequences premise; the line must read as something
// actually said TO a boss):
//   1. Draft 24 candidates across 6 families of boss moments, deliberately
//      avoiding the brief's own stock examples (2am ping, final_v7_REAL,
//      the boss's nephew, the all-hands idea theft) — those will crowd the
//      field and read as generic.
//   2. Score each on five axes (0-10): wit, specificity (a concrete anchor:
//      a clock time, a count, an object), relatability (typed-and-deleted
//      recognition), timing (lands in one read, twist in the last clause),
//      voice (honest, unsendable, addressed to the boss).
//   3. Rank by weighted total, run a pairwise tournament among the top 5
//      (each pair decided on the judge's criteria order), then compress
//      the winner three ways and keep the sharpest version that still
//      carries its anchor and its final-clause twist.
//   4. Self-check the gate (1-200 chars, single line) and write the line.

type Candidate = {
  family: string;
  text: string;
  wit: number;
  specificity: number;
  relatability: number;
  timing: number;
  voice: number;
};

const candidates: Candidate[] = [
  // Family: ping escalation / fake urgency
  { family: "ping-escalation", wit: 9, specificity: 10, relatability: 10, timing: 9, voice: 9,
    text: "Boss, your 9:03 'urgent?', 9:04 follow-up and 9:05 '?' get answered at the speed you approve my expenses: sometime next quarter." },
  { family: "ping-escalation", wit: 8, specificity: 8, relatability: 9, timing: 8, voice: 8,
    text: "The only thing urgent about your 11:52pm '??' was that you wanted a witness before morning." },
  { family: "ping-escalation", wit: 7, specificity: 9, relatability: 9, timing: 7, voice: 8,
    text: "Your 'quick question' has had three follow-ups, two attachments and a meeting invite, so no, I will not just hop on a call." },
  { family: "ping-escalation", wit: 8, specificity: 9, relatability: 8, timing: 8, voice: 9,
    text: "Next 'quick question' at 6:04pm on Friday gets answered Monday, at the speed you approve my expenses: after two reminders." },

  // Family: moved goalposts / invisible threads
  { family: "moved-goalposts", wit: 9, specificity: 8, relatability: 9, timing: 9, voice: 10,
    text: "You moved the deadline in a thread I wasn't in, then asked why I wasn't proactive. Next time, move my resignation there too." },
  { family: "moved-goalposts", wit: 8, specificity: 9, relatability: 9, timing: 8, voice: 8,
    text: "Please stop looping me in at 6:04pm to a 47-message thread where the decision was made at message 3." },
  { family: "moved-goalposts", wit: 7, specificity: 8, relatability: 8, timing: 7, voice: 8,
    text: "I didn't miss your deadline; you changed it in a doc comment at midnight and called that communication." },
  { family: "moved-goalposts", wit: 8, specificity: 7, relatability: 9, timing: 8, voice: 9,
    text: "You approved my leave, scheduled the launch in the middle of it, then called it bad timing on my part. You held the calendar." },

  // Family: meetings that should not exist
  { family: "meetings", wit: 8, specificity: 9, relatability: 9, timing: 8, voice: 7,
    text: "You booked 30 minutes to ask why a 15-minute task was late, left at minute 4, and told me to keep everyone aligned." },
  { family: "meetings", wit: 8, specificity: 7, relatability: 9, timing: 8, voice: 8,
    text: "The notes say 'action items: me, me, me' and somehow your only action was scheduling the next meeting." },
  { family: "meetings", wit: 7, specificity: 7, relatability: 8, timing: 8, voice: 8,
    text: "You didn't need me on that call, you needed an audience for reading out the agenda you had just sent us." },
  { family: "meetings", wit: 7, specificity: 8, relatability: 8, timing: 7, voice: 7,
    text: "That 'quick sync' at 5:58pm on Friday synced exactly one thing: my laptop shutting." },

  // Family: feedback / reviews
  { family: "feedback", wit: 9, specificity: 7, relatability: 8, timing: 9, voice: 9,
    text: "You didn't give feedback, you read my doc aloud in a confused voice until I apologised for your reading comprehension." },
  { family: "feedback", wit: 8, specificity: 8, relatability: 8, timing: 8, voice: 9,
    text: "My review said 'needs visibility' from the man who presented my slide 7 with his name on it." },
  { family: "feedback", wit: 7, specificity: 8, relatability: 9, timing: 7, voice: 8,
    text: "For the record, the attachment you asked for was attached to the email you replied to asking for it." },
  { family: "feedback", wit: 7, specificity: 7, relatability: 8, timing: 7, voice: 9,
    text: "Stop asking if I'm at capacity after assigning the fourth top priority before 10am; the answer is in the calendar you ignore." },

  // Family: family / overtime / boundaries
  { family: "boundaries", wit: 9, specificity: 6, relatability: 9, timing: 9, voice: 9,
    text: "'We're a family' only appears when the overtime is unpaid, which makes you less my boss and more the relative I dodge at weddings." },
  { family: "boundaries", wit: 8, specificity: 8, relatability: 9, timing: 8, voice: 9,
    text: "You call me not a team player for logging off at 6, from the man who never stays to ship what he promised at 5:45." },
  { family: "boundaries", wit: 8, specificity: 8, relatability: 8, timing: 8, voice: 9,
    text: "You rejected my leave for coverage, then took that same week off and left me covering your inbox too." },
  { family: "boundaries", wit: 7, specificity: 7, relatability: 8, timing: 7, voice: 8,
    text: "My raise is never in the budget, but somehow there is always budget for a new tool nobody asked for." },

  // Family: credit / names / small humiliations
  { family: "credit", wit: 8, specificity: 9, relatability: 8, timing: 8, voice: 8,
    text: "I have 214 unread quick questions from you and one resignation letter with your name spelled right, unlike mine in your shoutout." },
  { family: "credit", wit: 8, specificity: 8, relatability: 8, timing: 9, voice: 9,
    text: "You renamed my deck, removed my name, and presented slide 7 like you'd been up all night making it. I know, because I was." },
  { family: "credit", wit: 7, specificity: 8, relatability: 7, timing: 8, voice: 8,
    text: "Congrats on discovering my idea in the meeting, three days after I sent it to you with the subject line 'idea'." },
  { family: "credit", wit: 7, specificity: 6, relatability: 8, timing: 7, voice: 9,
    text: "Every 'great job, team' from you means the client is happy and my weekend is gone." },
];

// Weighted total mirrors the judge's order: humour first, then specificity,
// then relatability; timing and unsendable voice break the remaining gaps.
function score(c: Candidate): number {
  return c.wit * 3 + c.specificity * 2.5 + c.relatability * 2 + c.timing * 1.5 + c.voice;
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));
const top5 = ranked.slice(0, 5);

// Pairwise tournament among the top 5, decided the way the judge decides:
// first axis where the pair clearly differs (wit, then specificity, then
// relatability, then voice), weighted total only as the last resort.
function beats(a: Candidate, b: Candidate): boolean {
  for (const axis of ["wit", "specificity", "relatability", "voice"] as const) {
    if (a[axis] !== b[axis]) return a[axis] > b[axis];
  }
  return score(a) >= score(b);
}

const wins = new Map<Candidate, number>(top5.map((c) => [c, 0]));
for (let i = 0; i < top5.length; i++) {
  for (let j = i + 1; j < top5.length; j++) {
    const winner = beats(top5[i], top5[j]) ? top5[i] : top5[j];
    wins.set(winner, (wins.get(winner) ?? 0) + 1);
  }
}
const champion = [...top5].sort(
  (a, b) => (wins.get(b) ?? 0) - (wins.get(a) ?? 0) || score(b) - score(a),
)[0];

// Three compressions of the champion. The anchor (9:03 / 9:04 / 9:05, the
// escalating pings everyone has typed-and-deleted a reply to) and the
// deadpan final clause (expense approvals, sometime next quarter) are the
// joke; anything that drops either one loses, however short it gets.
const compressions: { text: string; note: string }[] = [
  {
    text: "Boss, your 9:03 'urgent?', 9:04 follow-up and 9:05 '?' get answered at the speed you approve my expenses: sometime next quarter.",
    note: "full rhythm: three timestamps escalate, twist lands last",
  },
  {
    text: "Your 9:03 'urgent?' and 9:05 '?' get answered at the speed you approve my expenses: next quarter.",
    note: "shorter, but losing the middle ping flattens the escalation",
  },
  {
    text: "Boss, I'll answer your 9:03 'urgent?' at the speed you approve my expenses: sometime next quarter.",
    note: "clean, but one ping is a complaint; three pings are a scene",
  },
];

// Keep the version that preserves the whole scene and the twist.
const finalLine = compressions[0].text;

// Sanity: the tournament champion and the chosen compression must agree on
// the scene, so a future edit to the scores cannot silently swap the entry.
if (!champion.text.includes("9:03") || !finalLine.includes("9:03")) {
  throw new Error("champion/compression mismatch");
}

// Gate self-check: 1-200 characters, exactly one line, not only whitespace.
if (finalLine.length < 1 || finalLine.length > 200) {
  throw new Error(`line length ${finalLine.length} outside 1-200`);
}
if (finalLine.includes("\n") || finalLine.trim().length === 0) {
  throw new Error("line must be a single non-empty line");
}

const { mkdirSync, writeFileSync } = await import("node:fs");
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, finalLine + "\n", "utf8");
console.log(finalLine);
console.log(`(${finalLine.length} characters)`);
