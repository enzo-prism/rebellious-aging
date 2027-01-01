import { FACEBOOK_GROUP_URL, SUBSTACK_URL } from './constants';

export const CONTACT_TYPEFORM_ID = 'DbY1YJrs';

export const generateLeadMethods = {
  form: 'form',
} as const;

export type GenerateLeadMethod = (typeof generateLeadMethods)[keyof typeof generateLeadMethods];

export type GenerateLeadParams = {
  form_id?: string;
  form_name?: string;
  lead_source?: string;
  location?: string;
  method?: GenerateLeadMethod;
  contact_method?: GenerateLeadMethod;
};

type GtagFunction = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFunction;
  }
}

const ALLOWED_GENERATE_LEAD_KEYS = new Set<keyof GenerateLeadParams>([
  'form_id',
  'form_name',
  'lead_source',
  'location',
  'method',
  'contact_method',
]);

const SAFE_PARAM_VALUE = /^[A-Za-z0-9._-]{1,80}$/;

function isSafeLeadParamValue(value: unknown): value is string {
  return typeof value === 'string' && SAFE_PARAM_VALUE.test(value);
}

export function sanitizeGenerateLeadParams(params: GenerateLeadParams): Record<string, string> {
  const sanitized: Record<string, string> = {};

  for (const key of ALLOWED_GENERATE_LEAD_KEYS) {
    const value = params[key];
    if (isSafeLeadParamValue(value)) {
      sanitized[key] = value;
    }
  }

  return sanitized;
}

export function locationFromPathname(pathname: string): string {
  if (pathname === '/') {
    return 'home';
  }

  const slug = pathname
    .replace(/^\/+|\/+$/g, '')
    .replace(/[^A-Za-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 80);

  return SAFE_PARAM_VALUE.test(slug) ? slug : 'unknown';
}

export function isTypeformOrigin(origin: string): boolean {
  try {
    const hostname = new URL(origin).hostname;
    return hostname === 'typeform.com' || hostname.endsWith('.typeform.com');
  } catch {
    return false;
  }
}

export function readTypeformSubmitFormId(data: unknown): string | undefined {
  if (!data || typeof data !== 'object') {
    return undefined;
  }

  const message = data as { type?: unknown; formId?: unknown; data?: { formId?: unknown } };
  if (message.type !== 'form-submit' && message.type !== 'form-submitted') {
    return undefined;
  }

  if (typeof message.formId === 'string') {
    return message.formId;
  }

  if (typeof message.data?.formId === 'string') {
    return message.data.formId;
  }

  return undefined;
}

export function isTypeformSubmitMessage(data: unknown): boolean {
  if (!data || typeof data !== 'object') {
    return false;
  }

  const message = data as { type?: unknown };
  return message.type === 'form-submit' || message.type === 'form-submitted';
}

export function isContactTypeformHref(href: string, baseUrl?: string): boolean {
  try {
    const url = new URL(href, baseUrl ?? 'https://www.rebelwithsuz.com');
    return url.hostname.endsWith('typeform.com') && url.pathname.includes(`/to/${CONTACT_TYPEFORM_ID}`);
  } catch {
    return false;
  }
}

function formLeadParams(
  formId: string,
  leadSource: string,
  location: string
): GenerateLeadParams {
  return {
    form_id: formId,
    form_name: formId,
    lead_source: leadSource,
    location,
    method: generateLeadMethods.form,
    contact_method: generateLeadMethods.form,
  };
}

export function contactFormLeadParams(location: string): GenerateLeadParams {
  return formLeadParams('contact', 'website_contact_form', location);
}

export function newsletterFormLeadParams(location: string): GenerateLeadParams {
  return formLeadParams('newsletter', 'website_newsletter_form', location);
}

export function hatWaitlistFormLeadParams(location: string): GenerateLeadParams {
  return formLeadParams('live_loud_hat', 'website_hat_waitlist_form', location);
}

export function resolveTypeformFormLead(
  formId: string | undefined,
  pathname: string
): GenerateLeadParams | null {
  const location = locationFromPathname(pathname);

  if (pathname === '/contact' || pathname.startsWith('/contact/')) {
    return contactFormLeadParams(location);
  }

  if (
    pathname === '/' ||
    pathname === '/welcome-letter' ||
    pathname.startsWith('/welcome-letter/')
  ) {
    return newsletterFormLeadParams(location);
  }

  if (formId === CONTACT_TYPEFORM_ID) {
    return contactFormLeadParams(location);
  }

  return null;
}

function getGtag(): GtagFunction | null {
  if (typeof window === 'undefined') {
    return null;
  }

  window.dataLayer = window.dataLayer || [];

  if (typeof window.gtag === 'function') {
    return window.gtag;
  }

  const gtagBridge: GtagFunction = function gtagBridge(..._args: unknown[]) {
    // gtag.js reads the Arguments object, not a rest array
    // eslint-disable-next-line prefer-rest-params -- match gtag dataLayer queue shape
    window.dataLayer?.push(arguments);
  };

  window.gtag = gtagBridge;
  return gtagBridge;
}

export function trackGenerateLead(params: GenerateLeadParams): void {
  const sanitizedParams = sanitizeGenerateLeadParams(params);

  if (process.env.NODE_ENV !== 'production') {
    console.info('[ga4]', 'generate_lead', sanitizedParams);
  }

  getGtag()?.('event', 'generate_lead', sanitizedParams);
}

const FORM_LEAD_DEDUP_PREFIX = 'ra_ga4_generate_lead_form';
const FORM_LEAD_DEDUP_TTL_MS = 10 * 60 * 1000;

function formLeadDedupKey(formId: string | undefined): string {
  return `${FORM_LEAD_DEDUP_PREFIX}_${formId && SAFE_PARAM_VALUE.test(formId) ? formId : 'form'}`;
}

export function shouldRecordFormLead(formId?: string): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    const key = formLeadDedupKey(formId);
    const previous = window.sessionStorage.getItem(key);
    if (previous && Date.now() - Number(previous) < FORM_LEAD_DEDUP_TTL_MS) {
      return false;
    }

    window.sessionStorage.setItem(key, String(Date.now()));
    return true;
  } catch {
    return true;
  }
}

export function recordFormLead(params: GenerateLeadParams): void {
  if (!shouldRecordFormLead(params.form_id)) {
    return;
  }

  trackGenerateLead(params);
}

// Measure intent only. Never turn an outbound click into a lead or pass a URL,
// a query string or free-form link text into an event parameter.
export function discoveryEvent(href: string, page: URL) {
  const target = new URL(href, page.origin);
  if (target.origin === page.origin && page.pathname.startsWith('/guides/') &&
      target.pathname.startsWith('/recipes/')) return 'guide_to_recipe';
  if (target.origin === page.origin && target.pathname.startsWith('/video-series/')) return 'suz_video_click';
  const destination = (target.origin + target.pathname).replace(/\/$/, '');
  if (destination === FACEBOOK_GROUP_URL.replace(/\/$/, '')) return 'facebook_group_click';
  if (destination === SUBSTACK_URL) return 'substack_profile_click';
}
