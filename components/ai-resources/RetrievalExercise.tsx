'use client'

import { useState } from 'react'
import Link from '@/components/Link'
import { aiMapPath } from 'lib/ai-resources'

const excerpts = [
  {
    title: 'Booking a seat',
    text: 'Book your workshop online. The confirmation email contains a link to manage your booking.',
  },
  {
    title: 'Refund policy',
    text: 'To receive a full refund, submit your request at least 48 hours before the workshop begins.',
  },
  {
    title: 'Attendance certificates',
    text: 'Participants receive a certificate by email after attending the full workshop.',
  },
] as const

type Excerpt = (typeof excerpts)[number]

const refundQuestion = 'How far in advance must I request a workshop refund?'
const feeQuestion = 'Does a workshop refund include the card processing fee?'

function retrieve(question: string) {
  const terms = new Set(question.toLowerCase().match(/[a-z]+/g))
  return excerpts
    .map((excerpt) => {
      const words = `${excerpt.title} ${excerpt.text}`.toLowerCase().match(/[a-z]+/g)
      return { excerpt, matches: [...new Set(words)].filter((word) => terms.has(word)) }
    })
    .sort((a, b) => b.matches.length - a.matches.length)[0]
}

function Source({ excerpt }: { excerpt: Excerpt }) {
  return (
    <blockquote>
      <div className="[.ai-resources_&]:block [.ai-resources_&]:text-[0.81rem] [.ai-resources_&]:text-[var(--quiet)]">
        {excerpt.title}
      </div>
      <p>{excerpt.text}</p>
    </blockquote>
  )
}

export default function RetrievalExercise() {
  const [evidenceChoice, setEvidenceChoice] = useState<string>()
  const [feeChoice, setFeeChoice] = useState<string>()
  const refundResult = retrieve(refundQuestion)
  const feeResult = retrieve(feeQuestion)

  return (
    <div className="retrieval-exercise [&_:is(.exercise-setup,_.exercise-step)_>_p_+_p]:mt-2 [&_blockquote]:[margin:0.15rem_0_0.55rem] [&_blockquote]:[padding:0.45rem_0.7rem] [&_blockquote]:[border-inline-start:1px_solid_var(--wire)] [&_details]:mt-[0.35rem] [&_fieldset]:[margin:0.7rem_0_0] [&_fieldset]:min-w-0 [&_fieldset]:border-0 [&_fieldset]:p-0 [&_h2]:text-[clamp(1.15rem,_3vw,_1.36rem)] [&_h2]:leading-[1.25] [&_h2]:font-[690] [&_h2_+_p]:mt-[0.4rem] [&_h2_+_p]:text-[var(--quiet)] [&_summary]:min-h-11 [&_summary]:w-fit [&_summary]:cursor-pointer [&_summary]:py-[0.6rem] [&_summary]:text-[var(--forest)] [&_summary]:[text-underline-offset:0.18em] [&_summary:hover]:underline [.ai-resources_&]:mx-auto [.ai-resources_&]:[width:min(100%,_53rem)] [.ai-resources_&]:[padding-inline:clamp(1rem,_5%,_3rem)] [.ai-resources_&]:[padding-block:1rem_clamp(1.5rem,_5%,_3rem)]">
      <div className="exercise-setup">
        <p>
          You’re testing a Q&A assistant for a fictional workshop. Keep the question and instruction
          the same in both runs. Change only the excerpt the assistant sees.
        </p>
        <p className="[.ai-resources_&]:block [.ai-resources_&]:text-[0.81rem] [.ai-resources_&]:text-[var(--quiet)]">
          The replies are prepared examples. The page ranks the excerpts locally by shared words.
        </p>
        <details>
          <summary>Read the three source excerpts</summary>
          {excerpts.map((excerpt) => (
            <Source key={excerpt.title} excerpt={excerpt} />
          ))}
        </details>
      </div>

      <div className="[.retrieval-exercise_&]:[margin-block:1.25rem_0.85rem] [.retrieval-exercise_&]:rounded-[9px] [.retrieval-exercise_&]:bg-[var(--grounding)] [.retrieval-exercise_&]:[padding:0.85rem_1rem] [.retrieval-exercise_&]:text-[clamp(1.08rem,_3vw,_1.28rem)] [.retrieval-exercise_&]:font-[680]">
        <p className="[.ai-resources_&]:block [.ai-resources_&]:text-[0.81rem] [.ai-resources_&]:text-[var(--quiet)]">
          Question for both runs
        </p>
        <p>{refundQuestion}</p>
      </div>

      <div className="[.retrieval-exercise_&]:grid [.retrieval-exercise_&]:grid-cols-[repeat(auto-fit,_minmax(min(100%,_17rem),_1fr))] [.retrieval-exercise_&]:gap-3 [.retrieval-exercise_&_>_section]:min-w-0 [.retrieval-exercise_&_>_section]:rounded-[11px] [.retrieval-exercise_&_>_section]:bg-[var(--surface)] [.retrieval-exercise_&_>_section]:[padding:clamp(0.85rem,_3vw,_1.2rem)] [.retrieval-exercise_&_>_section]:[border:1px_solid_var(--rule)]">
        <section aria-labelledby="fixed-run-heading">
          <h2 id="fixed-run-heading">1. Use a fixed excerpt</h2>
          <p>Start with the booking excerpt, regardless of the question.</p>
          <details>
            <summary>Show fixed result</summary>
            <Source excerpt={excerpts[0]} />
            <p className="[.retrieval-exercise_&]:mt-[0.7rem] [.retrieval-exercise_&]:pt-[0.6rem] [.retrieval-exercise_&]:[border-top:1px_dashed_var(--rule)]">
              <span className="[.ai-resources_&]:block [.ai-resources_&]:text-[0.81rem] [.ai-resources_&]:text-[var(--quiet)]">
                Example reply
              </span>
              I don’t have enough information to tell you the deadline.
            </p>
          </details>
        </section>
        <section aria-labelledby="retrieval-run-heading">
          <h2 id="retrieval-run-heading">2. Retrieve an excerpt</h2>
          <p>Use the excerpt that shares the most words with the question.</p>
          <details>
            <summary>Show retrieved result</summary>
            <Source excerpt={refundResult.excerpt} />
            <p className="[.ai-resources_&]:block [.ai-resources_&]:text-[0.81rem] [.ai-resources_&]:text-[var(--quiet)]">
              Matching words · {refundResult.matches.join(', ')}
            </p>
            <p className="[.retrieval-exercise_&]:mt-[0.7rem] [.retrieval-exercise_&]:pt-[0.6rem] [.retrieval-exercise_&]:[border-top:1px_dashed_var(--rule)]">
              <span className="[.ai-resources_&]:block [.ai-resources_&]:text-[0.81rem] [.ai-resources_&]:text-[var(--quiet)]">
                Example reply
              </span>
              Request your refund at least 48 hours before the workshop begins.
            </p>
          </details>
        </section>
      </div>

      <section
        className="exercise-step [.retrieval-exercise_&]:mt-6 [.retrieval-exercise_&]:pt-[1.1rem] [.retrieval-exercise_&]:[border-top:1px_solid_var(--rule)] [.retrieval-exercise_&_blockquote]:mt-[0.7rem]"
        aria-labelledby="evidence-heading"
      >
        <h2 id="evidence-heading">3. Check the answer against the source</h2>
        <fieldset>
          <legend>Which run had enough evidence to give a deadline?</legend>
          <div className="[.retrieval-exercise_&]:mt-[0.35rem] [.retrieval-exercise_&]:flex [.retrieval-exercise_&]:flex-wrap [.retrieval-exercise_&]:[gap:0.4rem_0.55rem] [.retrieval-exercise_&_input]:h-4 [.retrieval-exercise_&_input]:min-h-0 [.retrieval-exercise_&_input]:w-4 [.retrieval-exercise_&_input]:[flex:none] [.retrieval-exercise_&_input]:[appearance:auto] [.retrieval-exercise_&_input]:border-0 [.retrieval-exercise_&_input]:bg-transparent [.retrieval-exercise_&_input]:p-0 [.retrieval-exercise_&_input]:[accent-color:var(--forest)] [.retrieval-exercise_&_label]:flex [.retrieval-exercise_&_label]:min-h-11 [.retrieval-exercise_&_label]:cursor-pointer [.retrieval-exercise_&_label]:items-center [.retrieval-exercise_&_label]:gap-2 [.retrieval-exercise_&_label]:rounded-[7px] [.retrieval-exercise_&_label]:[padding:0.3rem_0.68rem] [.retrieval-exercise_&_label]:[border:1px_solid_var(--rule)] [.retrieval-exercise_&_label:is(:hover,_:has(:checked))]:[border-color:var(--wire)] [.retrieval-exercise_&_label:is(:hover,_:has(:checked))]:bg-[var(--grounding)]">
            {[
              ['fixed', 'Fixed excerpt'],
              ['retrieved', 'Retrieved excerpt'],
              ['both', 'Both'],
            ].map(([value, label]) => (
              <label key={value}>
                <input
                  type="radio"
                  name="retrieval-evidence"
                  checked={evidenceChoice === value}
                  onChange={() => setEvidenceChoice(value)}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <div role="status">
          {evidenceChoice && (
            <p className="[.retrieval-exercise_&]:mt-[0.7rem] [.retrieval-exercise_&]:rounded-[7px] [.retrieval-exercise_&]:bg-[var(--grounding)] [.retrieval-exercise_&]:[padding:0.65rem_0.8rem]">
              <strong>
                {evidenceChoice === 'retrieved' ? 'Correct. ' : 'Look at the sources again. '}
              </strong>
              The refund policy gives the 48-hour deadline. The booking excerpt only explains how to
              manage a booking.
            </p>
          )}
        </div>
      </section>

      <section
        className="exercise-step [.retrieval-exercise_&]:mt-6 [.retrieval-exercise_&]:pt-[1.1rem] [.retrieval-exercise_&]:[border-top:1px_solid_var(--rule)] [.retrieval-exercise_&_blockquote]:mt-[0.7rem]"
        aria-labelledby="missing-evidence-heading"
      >
        <h2 id="missing-evidence-heading">4. Try a question with missing evidence</h2>
        <p>{feeQuestion}</p>
        <details>
          <summary>Show the excerpt retrieved for this question</summary>
          <Source excerpt={feeResult.excerpt} />
          <p className="[.ai-resources_&]:block [.ai-resources_&]:text-[0.81rem] [.ai-resources_&]:text-[var(--quiet)]">
            Matching words · {feeResult.matches.join(', ')}
          </p>
        </details>
        <fieldset>
          <legend>Which reply is justified by the excerpt?</legend>
          <div className="[.retrieval-exercise_&]:mt-[0.35rem] [.retrieval-exercise_&]:flex [.retrieval-exercise_&]:flex-wrap [.retrieval-exercise_&]:[gap:0.4rem_0.55rem] [.retrieval-exercise_&_input]:h-4 [.retrieval-exercise_&_input]:min-h-0 [.retrieval-exercise_&_input]:w-4 [.retrieval-exercise_&_input]:[flex:none] [.retrieval-exercise_&_input]:[appearance:auto] [.retrieval-exercise_&_input]:border-0 [.retrieval-exercise_&_input]:bg-transparent [.retrieval-exercise_&_input]:p-0 [.retrieval-exercise_&_input]:[accent-color:var(--forest)] [.retrieval-exercise_&_label]:flex [.retrieval-exercise_&_label]:min-h-11 [.retrieval-exercise_&_label]:cursor-pointer [.retrieval-exercise_&_label]:items-center [.retrieval-exercise_&_label]:gap-2 [.retrieval-exercise_&_label]:rounded-[7px] [.retrieval-exercise_&_label]:[padding:0.3rem_0.68rem] [.retrieval-exercise_&_label]:[border:1px_solid_var(--rule)] [.retrieval-exercise_&_label:is(:hover,_:has(:checked))]:[border-color:var(--wire)] [.retrieval-exercise_&_label:is(:hover,_:has(:checked))]:bg-[var(--grounding)]">
            {[
              ['included', 'Yes, the fee is included.'],
              ['unknown', 'The policy doesn’t specify.'],
            ].map(([value, label]) => (
              <label key={value}>
                <input
                  type="radio"
                  name="retrieval-missing-evidence"
                  checked={feeChoice === value}
                  onChange={() => setFeeChoice(value)}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <div role="status">
          {feeChoice && (
            <p className="[.retrieval-exercise_&]:mt-[0.7rem] [.retrieval-exercise_&]:rounded-[7px] [.retrieval-exercise_&]:bg-[var(--grounding)] [.retrieval-exercise_&]:[padding:0.65rem_0.8rem]">
              <strong>{feeChoice === 'unknown' ? 'Correct. ' : 'That would be a guess. '}</strong>
              The policy describes when to request a refund. It leaves card processing fees
              unspecified. A relevant excerpt can still be missing the fact you need.
            </p>
          )}
        </div>
      </section>

      <section
        className="exercise-step [.retrieval-exercise_&]:mt-6 [.retrieval-exercise_&]:pt-[1.1rem] [.retrieval-exercise_&]:[border-top:1px_solid_var(--rule)] [.retrieval-exercise_&_blockquote]:mt-[0.7rem]"
        aria-labelledby="reproduce-heading"
      >
        <h2 id="reproduce-heading">Repeat with a model</h2>
        <p>
          Open a new chat for each run. Paste this instruction, followed by one excerpt and the
          question. Check the actual reply against the excerpt it received.
        </p>
        <blockquote>
          Answer using only the excerpt below. If the excerpt does not give enough information, say
          so. Quote the line that supports any factual answer.
        </blockquote>
        <Link
          className="[.ai-resources_&]:inline-flex [.ai-resources_&]:min-h-11 [.ai-resources_&]:items-center [.ai-resources_&]:border-0 [.ai-resources_&]:bg-transparent [.ai-resources_&]:[padding:0.25rem_0] [.ai-resources_&]:text-left [.ai-resources_&]:text-[0.88rem] [.ai-resources_&]:text-[var(--forest)] [.ai-resources_&]:underline [.ai-resources_&]:[text-underline-offset:0.16em]"
          href={`${aiMapPath}?topic=evaluation`}
        >
          Continue to Evaluation in the knowledge map
        </Link>
      </section>
    </div>
  )
}
