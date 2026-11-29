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
      <div className="meta">{excerpt.title}</div>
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
    <div className="retrieval-exercise">
      <div className="exercise-setup">
        <p>
          You’re testing a Q&A assistant for a fictional workshop. Keep the question and instruction
          the same in both runs. Change only the excerpt the assistant sees.
        </p>
        <p className="meta">
          The replies are prepared examples. The page ranks the excerpts locally by shared words.
        </p>
        <details className="exercise-sources">
          <summary>Read the three source excerpts</summary>
          {excerpts.map((excerpt) => (
            <Source key={excerpt.title} excerpt={excerpt} />
          ))}
        </details>
      </div>

      <div className="exercise-question">
        <p className="meta">Question for both runs</p>
        <p>{refundQuestion}</p>
      </div>

      <div className="exercise-runs">
        <section aria-labelledby="fixed-run-heading">
          <h2 id="fixed-run-heading">1. Use a fixed excerpt</h2>
          <p>Start with the booking excerpt, regardless of the question.</p>
          <details>
            <summary>Show fixed result</summary>
            <Source excerpt={excerpts[0]} />
            <p className="example-reply">
              <span className="meta">Example reply</span>I don’t have enough information to tell you
              the deadline.
            </p>
          </details>
        </section>
        <section aria-labelledby="retrieval-run-heading">
          <h2 id="retrieval-run-heading">2. Retrieve an excerpt</h2>
          <p>Use the excerpt that shares the most words with the question.</p>
          <details>
            <summary>Show retrieved result</summary>
            <Source excerpt={refundResult.excerpt} />
            <p className="meta">Matching words · {refundResult.matches.join(', ')}</p>
            <p className="example-reply">
              <span className="meta">Example reply</span>Request your refund at least 48 hours
              before the workshop begins.
            </p>
          </details>
        </section>
      </div>

      <section className="exercise-step" aria-labelledby="evidence-heading">
        <h2 id="evidence-heading">3. Check the answer against the source</h2>
        <fieldset>
          <legend>Which run had enough evidence to give a deadline?</legend>
          <div className="exercise-options">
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
            <p className="exercise-feedback">
              <strong>
                {evidenceChoice === 'retrieved' ? 'Correct. ' : 'Look at the sources again. '}
              </strong>
              The refund policy gives the 48-hour deadline. The booking excerpt only explains how to
              manage a booking.
            </p>
          )}
        </div>
      </section>

      <section className="exercise-step" aria-labelledby="missing-evidence-heading">
        <h2 id="missing-evidence-heading">4. Try a question with missing evidence</h2>
        <p>{feeQuestion}</p>
        <details>
          <summary>Show the excerpt retrieved for this question</summary>
          <Source excerpt={feeResult.excerpt} />
          <p className="meta">Matching words · {feeResult.matches.join(', ')}</p>
        </details>
        <fieldset>
          <legend>Which reply is justified by the excerpt?</legend>
          <div className="exercise-options">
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
            <p className="exercise-feedback">
              <strong>{feeChoice === 'unknown' ? 'Correct. ' : 'That would be a guess. '}</strong>
              The policy describes when to request a refund. It leaves card processing fees
              unspecified. A relevant excerpt can still be missing the fact you need.
            </p>
          )}
        </div>
      </section>

      <section className="exercise-step" aria-labelledby="reproduce-heading">
        <h2 id="reproduce-heading">Repeat with a model</h2>
        <p>
          Open a new chat for each run. Paste this instruction, followed by one excerpt and the
          question. Check the actual reply against the excerpt it received.
        </p>
        <blockquote>
          Answer using only the excerpt below. If the excerpt does not give enough information, say
          so. Quote the line that supports any factual answer.
        </blockquote>
        <Link className="browse-topic" href={`${aiMapPath}?topic=evaluation`}>
          Continue to Evaluation in the knowledge map
        </Link>
      </section>
    </div>
  )
}
