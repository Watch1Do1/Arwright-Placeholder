import { motion } from 'motion/react';
import { Gift, ArrowRight } from 'lucide-react';
import { APP_URL } from '../config';

// Holiday writing event (info site blurb, holiday-event-copy.md section 3), word for word, except the
// sign-in methods, which list every option the app offers (matching Mark's approved email).
export const GUEST_PASS_URL = `${APP_URL}/?guest=1`;

// The holiday event ends at 11:59 PM Mountain Time on January 4, 2027 (= January 5, 2027, 00:00 MT
// = 07:00 UTC). From then on the card renders nothing, and its #holiday anchor goes away with it.
// Same instant as GUEST_PASS_END_MS in the app (lib/guestPass.ts).
export const HOLIDAY_EVENT_END_MS = 1799132400000;
export const holidayEventEnded = (now: number = Date.now()) => now >= HOLIDAY_EVENT_END_MS;

const PROMPT_IDEAS = [
  'A letter to your grandparents or family',
  'A holiday story',
  'A story of a holiday season past',
  'Interview a grandparent about their childhood holiday and write it up',
  "Explain your family's tradition to an outsider",
  'The holidays told by the dog, the tree, or the fruitcake',
  'A letter to yourself to open next December',
  'Snowed in for 3 days',
];

export default function HolidayEvent() {
  if (holidayEventEnded()) return null;
  return (
    <motion.section
      id="holiday"
      aria-labelledby="holiday-heading"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="p-6 sm:p-8 rounded-3xl bg-amber-50/70 border border-accent/15 space-y-5 scroll-mt-24"
    >
      <div className="space-y-2">
        <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-accent flex items-center gap-2">
          <Gift className="w-3.5 h-3.5" aria-hidden="true" /> Holiday writing event
        </p>
        <h4 id="holiday-heading" className="font-serif text-2xl sm:text-3xl text-ink leading-snug">
          Holiday writing event for teens: a free Arwright guest pass
        </h4>
        <p className="font-serif text-lg text-ink/80 italic">Write freely. Learn deeply. Let your thinking show.</p>
      </div>

      <p className="text-ink/70 leading-relaxed">
        This holiday season, your teen can try Arwright with a free guest pass. Arwright is an AI writing coach that
        asks questions instead of writing for the student. Your teen does the writing and the thinking. When they're
        done, they can download or print their finished piece.
      </p>
      <p className="text-ink/70 leading-relaxed">
        You request the pass. Your teen signs in with their own email and verifies it, using Google, Microsoft, an
        email sign-in link, or a password, then joins with your family code. They pick a prompt and write with the
        coach. Nothing is submitted and nothing is graded. At the end, there's a short, optional 3-question feedback
        survey for you, the parent. Your teen is welcome to add their own answers too. We never quote students.
      </p>

      <div className="space-y-2">
        <h5 className="font-medium text-ink">Prompt ideas</h5>
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-ink/70 list-disc pl-5 marker:text-accent">
          {PROMPT_IDEAS.map((idea) => (
            <li key={idea}>{idea}</li>
          ))}
        </ul>
      </div>

      <p className="text-sm text-ink/60 leading-relaxed">
        Tip: use first names only for family members, and leave out addresses and other personal details.
      </p>

      <dl className="space-y-2 text-sm text-ink/70 leading-relaxed border-t border-accent/10 pt-4">
        <div>
          <dt className="inline font-medium text-ink">Dates: </dt>
          <dd className="inline">Dec 18, 2026 to 11:59 PM MT, January 4, 2027</dd>
        </div>
        <div>
          <dt className="inline font-medium text-ink">Eligibility: </dt>
          <dd className="inline">U.S. students ages 13 to 17, signed up by a parent.</dd>
        </div>
        <div>
          <dt className="inline font-medium text-ink">What happens to the writing: </dt>
          <dd className="inline">
            Guest-pass writing is deleted when the pass ends on January 4, 2027. Download your PDF before then. Email
            us to close the account early and we'll delete it sooner.
          </dd>
        </div>
      </dl>

      <a
        href={GUEST_PASS_URL}
        className="inline-flex w-full sm:w-auto justify-center items-center gap-2 px-8 py-3 bg-accent text-paper rounded-xl font-medium text-sm hover:scale-105 transition-transform duration-300 shadow-xl shadow-accent/10"
      >
        Request a free guest pass <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </a>
    </motion.section>
  );
}
