import { useEffect, useRef, useState } from 'react';
import { Copy, Check, Wand2 } from 'lucide-react';
import { autofill, type AutofillProfile } from '../data/autofill';
import { BRANDS } from '../data/creatorBrands';

const STORAGE_KEY = 'creator-autofill-profile';

const DEFAULT_PROFILE: AutofillProfile = {
  fullName: 'Ajit Gupta',
  email: '',
  xHandle: '@unfiltered_ajit',
  website: 'https://www.ajitgupta.online',
  followers: '',
  rate: '',
  bio: '',
  brands: BRANDS.map((b) => b.name),
};

function loadProfile(): AutofillProfile {
  if (typeof window === 'undefined') return DEFAULT_PROFILE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT_PROFILE, ...JSON.parse(raw), brands: DEFAULT_PROFILE.brands };
  } catch {
    // ignore corrupt storage
  }
  return DEFAULT_PROFILE;
}

function buildBookmarklet(profile: AutofillProfile): string {
  const code = `(${autofill.toString()})(${JSON.stringify(profile)});void 0`;
  return 'javascript:' + encodeURIComponent(code);
}

const FIELDS: { key: keyof Omit<AutofillProfile, 'brands'>; label: string; multiline?: boolean }[] = [
  { key: 'fullName', label: 'Full name' },
  { key: 'email', label: 'Email' },
  { key: 'xHandle', label: 'X handle' },
  { key: 'website', label: 'Website' },
  { key: 'followers', label: 'Followers' },
  { key: 'rate', label: 'Rate per post' },
  { key: 'bio', label: 'Short bio', multiline: true },
];

const AutofillTool = () => {
  const [profile, setProfile] = useState<AutofillProfile>(loadProfile);
  const [copied, setCopied] = useState(false);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const bookmarklet = buildBookmarklet(profile);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    // React blocks javascript: hrefs, so set it on the DOM node directly.
    linkRef.current?.setAttribute('href', bookmarklet);
  }, [profile, bookmarklet]);

  const copyBookmarklet = async () => {
    try {
      await navigator.clipboard.writeText(decodeURIComponent(bookmarklet));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div className="autofill">
      <div className="section-header creator-brands-header">
        <h2>Autofill tool</h2>
        <p className="section-description">
          Fill your details, then drag the button to your bookmarks bar. Click it on any creator
          form to fill name, handle, rate, brands and more. It never submits for you.
        </p>
      </div>

      <div className="autofill-grid">
        {FIELDS.map((f) => (
          <label key={f.key} className={`autofill-field${f.multiline ? ' is-wide' : ''}`}>
            <span>{f.label}</span>
            {f.multiline ? (
              <textarea
                rows={3}
                value={profile[f.key]}
                onChange={(e) => setProfile({ ...profile, [f.key]: e.target.value })}
              />
            ) : (
              <input
                value={profile[f.key]}
                onChange={(e) => setProfile({ ...profile, [f.key]: e.target.value })}
              />
            )}
          </label>
        ))}
      </div>

      <p className="autofill-brands">Brands filled: {profile.brands.join(', ')}</p>

      <div className="autofill-actions">
        <a
          ref={linkRef}
          className="autofill-drag"
          draggable
          onClick={(e) => e.preventDefault()}
          title="Drag me to your bookmarks bar"
        >
          <Wand2 size={16} /> Creator Autofill
        </a>
        <button type="button" className="creator-copy-btn" onClick={copyBookmarklet}>
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? 'Copied' : 'Copy bookmarklet code'}
        </button>
      </div>
      <p className="autofill-hint">
        Your details are saved in this browser only. After editing them, drag the button again so
        the bookmark picks up the changes.
      </p>
    </div>
  );
};

export default AutofillTool;
