import { existsSync } from "node:fs";
import { eq, inArray } from "drizzle-orm";
import { ARIA, D1, D2, D3, MARCUS, POST1, POST2, iid } from "./fixtures";

type Q = [string, string[], number, string, string, string, "foundational" | "application" | "synthesis", boolean];
const MCQ1: Q[] = [
  ["A client taking warfarin has an INR of 4.8 and no signs of bleeding. Which action should the nurse anticipate?", ["Hold the next warfarin dose and recheck the INR", "Administer protamine sulfate IV", "Continue warfarin at the same dose", "Administer fresh frozen plasma now"], 0, "Anticoagulation", "INR above range without bleeding: hold the dose, recheck, and consider low-dose oral vitamin K per protocol.", "Protamine reverses heparin, not warfarin.", "application", false],
  ["Which finding in a client receiving digoxin requires the nurse to hold the dose and notify the provider?", ["Apical pulse of 54/min", "Serum potassium of 4.2 mEq/L", "Blood pressure of 128/78 mm Hg", "Mild fatigue after ambulating"], 0, "Cardiac", "Bradycardia below 60/min is an early sign of digoxin toxicity.", "Potassium 4.2 is normal; low potassium would raise the risk.", "foundational", true],
  ["A client on furosemide is most at risk for which electrolyte disturbance?", ["Hypokalemia", "Hyperkalemia", "Hypercalcemia", "Hypermagnesemia"], 0, "Renal", "Loop diuretics waste potassium, magnesium and calcium.", "Potassium-sparing diuretics cause hyperkalemia, not loops.", "foundational", false],
  ["A client with heart failure starts lisinopril and reports a dry, persistent cough. What is the nurse's best response?", ["Explain it is a common effect and notify the provider", "Tell the client to stop the medication today", "Encourage more oral fluids", "Advise taking the drug with food"], 0, "Cardiac", "ACE-inhibitor cough is common; the provider may switch to an ARB.", "Stopping abruptly without guidance risks decompensation.", "application", true],
  ["Which agent is the antidote for acetaminophen overdose?", ["Acetylcysteine", "Naloxone", "Flumazenil", "Protamine sulfate"], 0, "Toxicology", "Acetylcysteine replenishes glutathione; give within 8 hours if possible.", "Naloxone is for opioids; flumazenil for benzodiazepines.", "foundational", false],
  ["A client receiving a continuous heparin infusion has an aPTT of 95 seconds (control 30). What should the nurse do first?", ["Stop the infusion and notify the provider", "Increase the infusion rate", "Continue and recheck in 6 hours", "Give vitamin K"], 0, "Anticoagulation", "Therapeutic aPTT is 1.5–2.5× control (45–75 s). 95 s is supratherapeutic.", "Vitamin K reverses warfarin, not heparin.", "synthesis", true],
];
const CARDS1: [string, string, string | null, string, string | null, boolean][] = [
  ["Antidote for heparin overdose?", "Protamine sulfate", "The antidote for heparin is {{c1::protamine sulfate}}.", "Anticoagulation", "Pro-tamine, pro-heparin.", false],
  ["Antidote for warfarin?", "Vitamin K (phytonadione)", "The antidote for warfarin is {{c1::vitamin K}}.", "Anticoagulation", null, true],
  ["Therapeutic digoxin level?", "0.5–2.0 ng/mL", null, "Cardiac", "Toxicity: nausea, yellow-green halos, bradycardia.", false],
  ["First-line drug for anaphylaxis?", "IM epinephrine 0.3–0.5 mg in the anterolateral thigh", null, "Emergency", null, true],
];
const MCQ2: Q[] = [
  ["Which assessment finding best indicates fluid volume overload in a client with heart failure?", ["Weight gain of 1.5 kg in 24 hours", "Heart rate of 72/min", "Clear lung sounds bilaterally", "Dry mucous membranes"], 0, "Cardiac", "Rapid weight gain reflects fluid retention: 1 kg is roughly 1 L.", "Dry membranes suggest volume depletion.", "application", false],
  ["A client with chronic kidney disease should limit which food?", ["Bananas", "Apples", "White rice", "Egg whites"], 0, "Renal", "Bananas are high in potassium; CKD limits potassium and phosphorus.", "Egg whites are a preferred low-phosphorus protein.", "foundational", true],
  ["Which ECG change is associated with hyperkalemia?", ["Peaked T waves", "U waves", "ST elevation only", "Prolonged PR with flat T waves"], 0, "Cardiac", "Peaked T waves, then a widened QRS.", "U waves accompany hypokalemia.", "application", false],
];
const CARDS3: [string, string, string | null, string, string | null, boolean][] = [
  ["Normal fetal heart rate range?", "110–160 beats/min", null, "Maternal", "Late decelerations suggest uteroplacental insufficiency.", false],
  ["Rhogam is given at how many weeks to Rh-negative mothers?", "28 weeks, and within 72 hours after delivery of an Rh-positive infant", null, "Maternal", null, false],
  ["Apgar assesses which five signs?", "Appearance, Pulse, Grimace, Activity, Respiration", "Apgar: {{c1::Appearance, Pulse, Grimace, Activity, Respiration}}.", "Maternal", null, true],
];

/** Seeds a realistic, clearly-synthetic workspace in the real db for design screenshots; tears it down after. */
export default async function setup() {
  if (existsSync(".env.local")) process.loadEnvFile(".env.local");
  const { getDb, schema } = await import("../../src/db/client");
  const db = getDb();
  const ids = [D1, D2, D3];
  const clean = async () => {
    await db.delete(schema.decks).where(inArray(schema.decks.id, ids));
    await db.delete(schema.users).where(inArray(schema.users.id, [ARIA, MARCUS]));
  };
  await clean();
  await db.insert(schema.users).values([{ id: ARIA, name: "Aria Reyes" }, { id: MARCUS, name: "Marcus Bell" }]);
  await db.insert(schema.decks).values([
    { id: D1, ownerId: ARIA, title: "NCLEX-RN Pharmacology", description: "High-yield drugs, antidotes and monitoring.", examTrack: "NCLEX-RN", subject: "Pharmacology", isPublic: true },
    { id: D2, ownerId: ARIA, title: "Med-Surg: Cardiac & Renal", description: "Assessment, labs and priorities.", examTrack: "NCLEX-RN", subject: "Med-Surg" },
    { id: D3, ownerId: MARCUS, title: "Maternal–Newborn Essentials", description: "Fetal monitoring, Rhogam, Apgar.", examTrack: "NCLEX-RN", subject: "Maternal" },
  ]);
  await db.insert(schema.deckMembers).values([
    { deckId: D1, userId: ARIA, role: "owner" }, { deckId: D1, userId: MARCUS, role: "editor" },
    { deckId: D2, userId: ARIA, role: "owner" }, { deckId: D3, userId: MARCUS, role: "owner" }, { deckId: D3, userId: ARIA, role: "editor" },
  ]);
  let n = 1;
  const rows: (typeof schema.items.$inferInsert)[] = [];
  const mcq = (deck: string, qs: Q[]) => qs.forEach(([stem, options, answerIdx, blueprint, key, wrong, difficulty, agent]) => rows.push({
    id: iid(n++), deckId: deck, kind: "mcq", stem, options, answerIdx, blueprint, difficulty,
    rationales: { key, options: options.map((_, i) => (i === answerIdx ? "Correct." : i === 1 ? wrong : "Not the best choice here.")) },
    authorKind: agent ? "agent" : "human", authorId: agent ? null : ARIA,
  }));
  const cards = (deck: string, cs: typeof CARDS1) => cs.forEach(([front, back, cloze, blueprint, mnemonic, agent]) => rows.push({
    id: iid(n++), deckId: deck, kind: "card", front, back, cloze, blueprint, mnemonic, authorKind: agent ? "agent" : "human", authorId: agent ? null : ARIA,
  }));
  mcq(D1, MCQ1); cards(D1, CARDS1); mcq(D2, MCQ2); cards(D3, CARDS3);
  await db.insert(schema.items).values(rows);

  const now = Date.now(), day = 86_400_000;
  const mine = rows.filter((r) => r.deckId !== D3 || r.kind === "card");
  await db.insert(schema.reviewStates).values(mine.map((r, i) => ({
    userId: ARIA, itemId: r.id!, due: new Date(now + (i % 4 === 0 ? day * 2 : -day * (1 + (i % 3)))), stability: 2 + i, difficulty: 4 + (i % 5),
    reps: 1 + (i % 6), state: i % 5 === 0 ? 1 : 2, lastReview: new Date(now - day * 3), scheduledDays: 3,
  })));
  const mcqRows = rows.filter((r) => r.kind === "mcq");
  const atts: (typeof schema.attempts.$inferInsert)[] = [];
  mcqRows.forEach((r, i) => { for (let k = 0; k < 4; k++) atts.push({ userId: ARIA, itemId: r.id!, correct: r.blueprint === "Anticoagulation" ? k === 0 : r.blueprint === "Cardiac" ? k < 2 : k < 3, certainty: 1 + (k % 3), ms: 40_000 + i * 3_000, choiceIdx: 0 }); });
  await db.insert(schema.attempts).values(atts);
  await db.insert(schema.itemStats).values(mcqRows.map((r, i) => ({ itemId: r.id!, attempts: 60 + i * 13, correct: 22 + i * 7, optionCounts: [22 + i * 7, 31 - i, 5 + i, 4] })));
  await db.insert(schema.communityPosts).values([
    { id: POST1, deckId: D1, publisherId: ARIA, track: "NCLEX-RN", subject: "Pharmacology", topic: "Anticoagulants", score: 42, verified: true },
    { id: POST2, deckId: D3, publisherId: MARCUS, track: "NCLEX-RN", subject: "Maternal", topic: "Newborn", score: 17, verified: false },
  ]);
  return clean;
}
