import Reveal from './ui/Reveal';
import Icon from './ui/Icon';
import Button from './ui/Button';
import SectionHeading from './ui/SectionHeading';
import { voiceAgent } from '../data/content';

/* "tel:" link from a display number such as "(555) 555-0100" (US numbers get +1). */
const telHref = (phone) => {
  const digits = phone.replace(/[^\d+]/g, '');
  return `tel:${digits.startsWith('+') ? digits : `+1${digits}`}`;
};

const CaseStudy = ({ caseStudy }) => (
  <div className="card p-6 sm:p-7" role="group" aria-labelledby="voice-case-title">
    <p id="voice-case-title" className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">
      Live example · {caseStudy.name}
    </p>
    <ol className="mt-6">
      {caseStudy.steps.map((step, i) => {
        const last = i === caseStudy.steps.length - 1;
        return (
          <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
            {!last && (
              <span
                className="absolute left-[15px] top-8 h-[calc(100%-2rem)] w-px bg-gradient-to-b from-indigo-300/40 to-white/5"
                aria-hidden="true"
              />
            )}
            <span
              className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border font-mono text-xs font-medium ${
                i === 2
                  ? 'border-indigo-300/40 bg-indigo-400/15 text-indigo-200'
                  : 'border-white/15 bg-ink-800 text-muted'
              }`}
            >
              {i + 1}
            </span>
            <div>
              <p className="text-[15px] font-semibold text-fg">{step.title}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-muted">{step.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
    <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5" aria-label="Built with">
      {caseStudy.stack.map((t) => (
        <li key={t} className="pill">
          {t}
        </li>
      ))}
    </ul>
  </div>
);

const VoiceAgent = () => (
  <section id="voice" className="section border-t border-white/[0.06]" aria-labelledby="voice-title">
    <div
      className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-70"
      style={{ background: 'radial-gradient(60% 100% at 80% 0%, rgba(99,102,241,0.14), transparent 70%)' }}
      aria-hidden="true"
    />
    <div className="container-page relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <SectionHeading
          id="voice-title"
          eyebrow="AI phone receptionist"
          title="Never Miss Another Call"
          lead="I build AI voice agents that answer your business phone, talk with callers naturally, and book appointments into your calendar, so customers get help even when you’re busy or closed."
        />
        <Reveal className="mt-8">
          <CaseStudy caseStudy={voiceAgent.caseStudy} />
        </Reveal>
        <Reveal className="mt-8 flex flex-col items-start gap-3">
          {voiceAgent.demoPhone ? (
            <>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                Call the demo line and talk to a voice agent yourself.
              </p>
              <Button href={telHref(voiceAgent.demoPhone)} arrow>
                Call the demo: {voiceAgent.demoPhone}
              </Button>
            </>
          ) : (
            <>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                Tell me how your business takes calls today and I’ll show you what a voice agent could handle.
              </p>
              <Button href="#contact" arrow>
                Book a free demo
              </Button>
            </>
          )}
        </Reveal>
      </div>

      <ul className="grid content-start gap-3.5 self-start sm:grid-cols-2">
        {voiceAgent.features.map((item, i) => (
          <Reveal as="li" key={item.title} delay={(i % 2) * 60} className="flex">
            <div className="card card-hover flex w-full items-start gap-4 p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-indigo-300/20 bg-indigo-400/10 text-indigo-300">
                <Icon name={item.icon} className="h-[18px] w-[18px]" />
              </span>
              <div>
                <h3 className="text-base font-semibold tracking-tight text-fg">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

export default VoiceAgent;
