'use client'

import { useId, useState } from 'react'
import { ArrowRight, GitFork, Link2, RotateCcw, Unlink } from 'lucide-react'

type Kind = 'hashes' | 'fork' | 'gas'

function HashLinks() {
  const [tampered, setTampered] = useState(false)
  return (
    <>
      <div className="flex gap-2 max-[550.01px]:flex-col">
        {['A', 'B', 'C'].map((block, index) => (
          <div
            className="flex min-w-0 flex-1 items-center gap-2 max-[550.01px]:flex-col max-[550.01px]:items-stretch [&_>_svg]:w-5 [&_>_svg]:shrink-0 [&_>_svg]:text-[var(--journal-accent)] max-[550.01px]:[&_>_svg]:[transform:rotate(90deg)] max-[550.01px]:[&_>_svg]:[align-self:center]"
            key={block}
          >
            {index > 0 &&
              (tampered && index === 1 ? (
                <Unlink aria-label="Hash mismatch" />
              ) : (
                <Link2 aria-label="Hash link" />
              ))}
            <div
              className="min-w-0 flex-1 rounded-[7px] p-3 [border:1px_solid_var(--journal-rule)] [&_:is(strong,_span,_code)]:block [&_span]:my-2 [&&_code]:text-[var(--journal-ink)] [&[data-invalid='true']]:[border-style:dashed] [&[data-invalid='true']]:bg-[var(--notebook-note)]"
              data-invalid={tampered && index > 0}
            >
              <strong>Block {block}</strong>
              <span>
                {index === 0
                  ? tampered
                    ? 'Alice pays 9'
                    : 'Alice pays 1'
                  : `Previous: ${index === 1 ? 'a71' : 'b82'}`}
              </span>
              <code>
                Hash: {index === 0 ? (tampered ? 'f04' : 'a71') : index === 1 ? 'b82' : 'c93'}
              </code>
            </div>
          </div>
        ))}
      </div>
      <button
        className="web3-control mt-4 inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-[7px] bg-[var(--notebook-mark)] [padding:0.5rem_0.75rem]"
        onClick={() => setTampered(!tampered)}
      >
        {tampered ? <RotateCcw size={16} /> : <Unlink size={16} />}
        {tampered ? 'Restore original entry' : 'Change the old payment'}
      </button>
      <p aria-live="polite">
        {tampered
          ? 'A now hashes to f04, but B still points to a71. The old links no longer authenticate this history. Rebuilding links alone would not satisfy consensus.'
          : 'B commits to A’s hash; C commits to B’s. Change an old entry to see why the links expose tampering.'}
      </p>
      <small>Short hashes are illustrative labels, not calculated cryptographic outputs.</small>
    </>
  )
}

function ForkHistory() {
  const [revealed, setRevealed] = useState(false)
  return (
    <>
      <div className="mb-2 flex items-center gap-2">
        <GitFork size={22} /> Shared history
      </div>
      <div className="grid grid-cols-[1fr_1fr] gap-4 max-[550.01px]:grid-cols-[1fr] [&_>_div]:pt-3 [&_>_div]:[border-top:2px_solid_var(--journal-rule)] [&_>_div[data-selected='true']]:[border-top-color:var(--journal-accent)]">
        <div data-selected={!revealed}>
          <strong>Public branch</strong>
          <div className="my-3 flex flex-wrap items-center gap-2 [&_span]:rounded-[5px] [&_span]:bg-[var(--notebook-mark)] [&_span]:p-[0.4rem]">
            <span>Payment</span>
            <ArrowRight size={18} />
            <span>Block</span>
          </div>
          <small>
            {revealed ? 'Loses to the competing valid history' : 'Merchant sees confirmations'}
          </small>
        </div>
        <div data-selected={revealed}>
          <strong>{revealed ? 'Revealed branch' : 'Private branch'}</strong>
          <div className="my-3 flex flex-wrap items-center gap-2 [&_span]:rounded-[5px] [&_span]:bg-[var(--notebook-mark)] [&_span]:p-[0.4rem]">
            <span>Conflicting spend</span>
            <ArrowRight size={18} />
            <span>More work</span>
          </div>
          <small>
            {revealed
              ? 'Selected: greater cumulative proof of work'
              : 'Attacker mines a competing valid history'}
          </small>
        </div>
      </div>
      <button
        className="web3-control mt-4 inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-[7px] bg-[var(--notebook-mark)] [padding:0.5rem_0.75rem]"
        onClick={() => setRevealed(!revealed)}
      >
        {revealed ? <RotateCcw size={16} /> : <GitFork size={16} />}
        {revealed ? 'Reset the fork' : 'Reveal the heavier branch'}
      </button>
      <p aria-live="polite">
        {revealed
          ? 'The payment is absent from the selected branch. A conflicting spend prevents it from simply being included again. The attacker still cannot forge anyone else’s signature.'
          : 'Assume the attacker can produce a valid branch with more cumulative work. This illustrates the reorganization mechanism, not its cost or probability.'}
      </p>
    </>
  )
}

function GasFees() {
  const id = useId()
  const [base, setBase] = useState(10)
  const [tip, setTip] = useState(2)
  const [complex, setComplex] = useState(false)
  const gas = complex ? 100000 : 21000
  const total = gas * (base + tip)
  return (
    <>
      <div
        className="web3-options flex flex-wrap gap-2 [&_button]:inline-flex [&_button]:min-h-11 [&_button]:cursor-pointer [&_button]:items-center [&_button]:justify-center [&_button]:gap-2 [&_button]:rounded-[7px] [&_button]:[padding:0.5rem_0.75rem] [&_button]:[border:1px_solid_var(--journal-rule)] [&_button[aria-pressed='true']]:bg-[var(--notebook-mark)]"
        aria-label="Illustrative transaction workload"
      >
        {['Basic ETH transfer', 'Contract call'].map((name, i) => (
          <button
            key={name}
            aria-pressed={complex === Boolean(i)}
            onClick={() => setComplex(Boolean(i))}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="web3-gas-inputs my-6 grid grid-cols-[1fr_1fr] gap-6 max-[550.01px]:grid-cols-[1fr] [&_input]:block [&_input]:min-h-11 [&_input]:w-full [&_input]:cursor-pointer [&_input]:[accent-color:var(--journal-accent)]">
        <label htmlFor={`${id}-base`}>
          Base fee: {base} gwei
          <input
            id={`${id}-base`}
            type="range"
            min="1"
            max="50"
            value={base}
            onChange={(event) => setBase(Number(event.target.value))}
          />
        </label>
        <label htmlFor={`${id}-tip`}>
          Priority tip: {tip} gwei
          <input
            id={`${id}-tip`}
            type="range"
            min="0"
            max="10"
            value={tip}
            onChange={(event) => setTip(Number(event.target.value))}
          />
        </label>
      </div>
      <div
        className="flex flex-wrap gap-[3px] [&_span]:bg-[var(--notebook-mark)] [&_span]:p-3 [&_span]:text-center [&_span_+_span]:bg-[var(--notebook-note)]"
        aria-label="Fee allocation"
      >
        <span style={{ flexGrow: base }}>Base fee · burned</span>
        {tip > 0 && <span style={{ flexGrow: tip }}>Tip · validator</span>}
      </div>
      <p className="tabular-nums" aria-live="polite">
        <strong>
          {gas.toLocaleString('en-US')} gas × {base + tip} gwei = {(total / 1e9).toFixed(6)} ETH
        </strong>
      </p>
      <p>
        More work increases gas used. Demand changes the base fee. The tip changes what the
        validator receives.
      </p>
      <small>
        Illustrative Ethereum L1 execution fee. The contract call assumes 100,000 gas. Blob fees and
        L2 fee components are excluded.
      </small>
    </>
  )
}

const titles: Record<Kind, string> = {
  hashes: 'What changes when an old record changes?',
  fork: 'A valid history can still be reorganized',
  gas: 'Where does a transaction fee go?',
}

export default function Web3Explainer({ kind }: { kind: Kind }) {
  return (
    <figure
      className="not-prose my-8 rounded-[12px] bg-[var(--journal-card)] p-4 text-[0.9rem] leading-[1.6] text-[var(--journal-ink)] [border:1px_solid_var(--journal-rule)] [&_figcaption]:mb-6 [&_figcaption]:text-[1.15rem] [&_figcaption]:font-semibold [&_figcaption]:text-balance [&_p]:[margin-block:1rem_0.5rem] [&_small]:block [&_small]:text-[0.8rem] [&_small]:text-[var(--journal-muted)]"
      aria-label={titles[kind]}
    >
      <figcaption>{titles[kind]}</figcaption>
      {kind === 'hashes' ? <HashLinks /> : kind === 'fork' ? <ForkHistory /> : <GasFees />}
    </figure>
  )
}
