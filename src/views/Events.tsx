'use client';

import React from 'react';
import { CalendarClock, CheckCircle2, Clock, Users, Video } from 'lucide-react';

import ConnectCTA from '@/components/common/ConnectCTA';
import { FacebookGroupButton, FacebookLogoMark } from '@/components/common/FacebookGroupCta';
import Seo from '@/components/seo/Seo';
import PageShareButton from '@/components/share/PageShareButton';
import PageTopUtilityRow from '@/components/share/PageTopUtilityRow';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { getSeoRouteByPath } from '@/data/seoRoutes';
import { communityEventsInfo, nextEvent, timePreferenceGroups } from '@/data/communityEvents';

const joinSteps = [
  {
    title: 'Join our private Facebook group',
    description:
      'Every event lives inside the Rebellious Aging community on Facebook. Membership is free — just answer a couple of quick questions to be approved.',
  },
  {
    title: 'Email Suz your preferred times',
    description:
      'Fill out the short form and let us know which days and times work for you. The more responses we get, the better we can choose a slot that suits everyone.',
  },
  {
    title: 'Watch for the date in the group',
    description:
      'Once a time is locked in, Suz posts the date and the Zoom link in the group. Your group membership is your invitation — no separate ticket needed.',
  },
];

const AvailabilityForm = () => {
  const [facebookMember, setFacebookMember] = React.useState(false);
  const [emailDraft, setEmailDraft] = React.useState('');
  const draftRef = React.useRef<HTMLTextAreaElement>(null);
  const [copyStatus, setCopyStatus] = React.useState('');

  React.useEffect(() => {
    if (emailDraft) draftRef.current?.focus();
  }, [emailDraft]);

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(emailDraft);
      setCopyStatus('Email draft copied. Paste it into your email service and send it to Suz.');
    } catch {
      draftRef.current?.focus();
      draftRef.current?.select();
      setCopyStatus('Copy the highlighted draft using your device’s Copy option, or Cmd/Ctrl+C on a keyboard.');
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!facebookMember) return;

    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const days = data.getAll('preference-days').map(String);
    const times = data.getAll('preference-times').map(String);
    const note = String(data.get('note') ?? '').trim();

    const subject = `Community Zoom availability from ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Preferred days: ${days.length ? days.join(', ') : 'No preference'}`,
      `Preferred times: ${times.length ? times.join(', ') : 'No preference'}`,
      'Facebook group member: Yes',
      '',
      'Topic or note:',
      note || 'None',
    ].join('\n');

    const draft = `To: suz@rebelwithsuz.com\nSubject: ${subject}\n\n${body}`;
    setEmailDraft(draft);
    setCopyStatus('');
    const action = (event.nativeEvent as SubmitEvent).submitter;
    if (action instanceof HTMLButtonElement && action.value === 'copy') return;
    window.location.href = `mailto:suz@rebelwithsuz.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex h-full flex-col rounded-[2rem] border border-teal/20 bg-white p-6 shadow-sm md:p-8"
    >
      <h3 className="text-2xl font-bold text-gray-900">When could you join us?</h3>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">
        This form prepares an email to Suz. Send it from your email account to share your preferences.
        There’s no reservation or ticket to book.
      </p>

      <div className="mt-6 space-y-5">
        <div className="space-y-2">
          <Label htmlFor="event-name">First name</Label>
          <Input id="event-name" name="name" autoComplete="given-name" placeholder="Your first name" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="event-email">Email</Label>
          <Input
            id="event-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </div>

        {timePreferenceGroups.map((group) => (
          <fieldset key={group.id} className="space-y-3">
            <legend className="text-sm font-semibold text-gray-900">{group.label}</legend>
            <div className="flex flex-wrap gap-3">
              {group.options.map((option) => {
                const inputId = `pref-${group.id}-${option.id}`;
                return (
                  <Label
                    key={option.id}
                    htmlFor={inputId}
                    className="flex cursor-pointer items-center gap-2 rounded-full border border-gray-200 bg-white min-h-11 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-teal/40 hover:bg-teal/5"
                  >
                    <Checkbox id={inputId} name={`preference-${group.id}`} value={option.id} />
                    {option.label}
                  </Label>
                );
              })}
            </div>
          </fieldset>
        ))}

        <div className="space-y-2">
          <Label htmlFor="event-note">Anything you&apos;d love Suz to cover? (optional)</Label>
          <Textarea
            id="event-note"
            name="note"
            rows={3}
            placeholder="A topic, a question, or just say hi"
          />
        </div>

        <div className="rounded-2xl border border-[#0866ff]/20 bg-[#0866ff]/5 p-4">
          <div className="flex items-start gap-3">
            <Checkbox
              id="event-fb-member"
              name="facebookMember"
              checked={facebookMember}
              onCheckedChange={(checked) => setFacebookMember(checked === true)}
              required
              aria-describedby="event-fb-requirement"
              className="mt-0.5"
            />
            <Label
              htmlFor="event-fb-member"
              id="event-fb-requirement"
              className="cursor-pointer text-sm font-normal leading-relaxed text-gray-700"
            >
              I&apos;m a member of the Rebellious Aging Facebook group (required to join the call).
            </Label>
          </div>
          <div className="mt-3 pl-7">
            <FacebookGroupButton variant="soft" size="sm" showArrow={false}>
              Not yet? Join the group
            </FacebookGroupButton>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <Button
          type="submit"
          className="w-full bg-teal text-white hover:bg-teal-dark"
          size="lg"
          disabled={!facebookMember}
        >
          Email my availability
        </Button>
        <Button type="submit" name="action" value="copy" variant="outline" className="mt-3 w-full" disabled={!facebookMember}>
          Prepare email for webmail
        </Button>
        {!facebookMember && (
          <p className="mt-2 text-center text-xs font-medium text-[#0548b8]">
            Confirm your Facebook group membership to continue.
          </p>
        )}
        <p className="mt-2 text-center text-xs text-muted-foreground">
          Use “Email my availability” to open your email app, or prepare a draft for webmail. Send the email to share your availability.
        </p>
        {emailDraft && (
          <div className="mt-5 rounded-xl border border-teal/20 bg-teal/5 p-4">
            <Label htmlFor="event-email-draft">Your email draft</Label>
            <p className="my-2 text-sm text-gray-700">Nothing has been sent yet. Copy this draft into your email service and send it to suz@rebelwithsuz.com.</p>
            <Textarea id="event-email-draft" ref={draftRef} value={emailDraft} readOnly rows={8} onFocus={(event) => event.currentTarget.select()} />
            <Button type="button" variant="outline" onClick={copyDraft} className="mt-3">Copy email draft</Button>
            <p role="status" className="mt-2 text-sm text-teal-dark">{copyStatus}</p>
          </div>
        )}
      </div>
    </form>
  );
};

const Events = () => {
  const seoConfig = getSeoRouteByPath('/events');

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal/10 via-white to-coral/5 py-12">
      {seoConfig && (
        <Seo
          title={seoConfig.title}
          description={seoConfig.description}
          canonicalPath={seoConfig.path}
        />
      )}

      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl space-y-8">
          {/* Hero */}
          <section className="rounded-[2rem] border border-teal/20 bg-white/90 px-4 py-8 shadow-sm sm:px-6 md:px-10 md:py-12">
            <PageTopUtilityRow>
              <PageShareButton />
            </PageTopUtilityRow>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-coral/20 bg-coral/10 px-4 py-2 text-sm font-semibold text-coral">
                  <Video className="h-4 w-4" />
                  Live Zoom gatherings for our community
                </div>
                <div className="space-y-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.32em] text-teal">Community Events</p>
                  <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
                    Show up, connect, and age boldly together
                  </h1>
                  <p className="max-w-3xl text-lg leading-relaxed text-gray-700">
                    {communityEventsInfo.description}
                  </p>
                </div>
              </div>

              <div className="rounded-[2rem] border border-[#0866ff]/20 bg-gradient-to-br from-[#0866ff]/10 via-white to-teal/10 p-4 sm:p-6">
                <div className="flex items-center gap-3">
                  <FacebookLogoMark size="md" />
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#0548b8]">Members only</p>
                </div>
                <p className="mt-4 leading-relaxed text-gray-700">
                  We’ll share the date and Zoom link inside the private Facebook group once we have a time.
                  You’re welcome to join the group even if you can’t make the call.
                </p>
                <FacebookGroupButton variant="primary" size="lg" className="mt-5 w-full px-3 sm:px-6">
                  Join the Facebook Group
                </FacebookGroupButton>
              </div>
            </div>
          </section>

          {/* Proposed gathering */}
          <section className="grid gap-6 lg:grid-cols-2">
            {/* Event card */}
            <article className="flex flex-col rounded-[2rem] border border-gray-200 bg-white p-6 shadow-sm md:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-teal/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-teal">
                  <Video className="h-3.5 w-3.5" />
                  {nextEvent.format}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-coral/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-coral">
                  <CalendarClock className="h-3.5 w-3.5" />
                  Date TBD
                </span>
              </div>

              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.3em] text-teal">The next gathering</p>
              <h2 className="mt-2 text-3xl font-bold text-gray-900">{nextEvent.title}</h2>
              <p className="mt-2 font-medium text-teal">{nextEvent.tagline}</p>
              <p className="mt-3 leading-relaxed text-gray-700">{nextEvent.description}</p>

              <div className="mt-5 grid gap-2 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <CalendarClock className="h-4 w-4 text-teal" />
                  <span>To be scheduled — you help pick the time</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-teal" />
                  <span>{nextEvent.durationLabel}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-teal" />
                  <span>Hosted by {nextEvent.host}</span>
                </div>
              </div>

              {nextEvent.agenda.length > 0 && (
                <div className="mt-5 rounded-2xl border border-teal/15 bg-teal/5 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal">What we&apos;ll do</p>
                  <ul className="mt-3 space-y-2 text-sm text-gray-700">
                    {nextEvent.agenda.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="mt-5 text-sm text-gray-600">
                Share your availability using the form and the Zoom link will be shared with members in the Facebook group once the date
                is set.
              </p>
            </article>

            {/* Availability form */}
            <AvailabilityForm />
          </section>

          {/* How to join */}
          <section className="rounded-[2rem] border border-teal/20 bg-white/90 px-6 py-8 shadow-sm md:px-10 md:py-10">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal">How it works</p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900 md:text-3xl">Three simple steps</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {joinSteps.map((step, index) => (
                <div key={step.title} className="rounded-2xl border border-gray-200 bg-white p-6">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal/10 text-base font-bold text-teal">
                    {index + 1}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-gray-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">{step.description}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="text-center text-sm text-muted-foreground">
            Times are shown in Pacific Time. Sessions are hosted on Zoom and shared inside the community group.
          </div>
        </div>
      </div>

      <ConnectCTA />
    </div>
  );
};

export default Events;
