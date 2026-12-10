export interface AutofillProfile {
  fullName: string;
  email: string;
  xHandle: string;
  website: string;
  followers: string;
  rate: string;
  bio: string;
  brands: string[];
}

/**
 * Runs on third-party pages as a bookmarklet, so it must be fully self-contained
 * (no imports or outer-scope references): it is serialised with toString().
 */
export function autofill(p: AutofillProfile): void {
  const handle = (p.xHandle || '').replace(/^@/, '');
  const parts = (p.fullName || '').trim().split(/\s+/);
  const values: Record<string, string> = {
    email: p.email,
    brandCount: String((p.brands || []).length),
    brands: (p.brands || []).join(', '),
    xUrl: handle ? 'https://x.com/' + handle : '',
    handle: handle ? '@' + handle : '',
    followers: p.followers,
    rate: p.rate,
    website: p.website,
    firstName: parts[0] || '',
    lastName: parts.slice(1).join(' '),
    name: p.fullName,
    bio: p.bio,
  };

  const rules: [string, RegExp][] = [
    ['email', /e-?mail/i],
    ['brandCount', /(how many|number of|no\.? of|count).*brand|brand.*(count|number|total)/i],
    ['brands', /brand|worked with|collaborat/i],
    ['xUrl', /(x|twitter).*(url|link|profile)|twitter\.com|x\.com/i],
    ['handle', /handle|username|user name|(x|twitter)\b/i],
    ['followers', /follower|audience|reach|subscriber/i],
    ['rate', /\brate\b|price|pricing|fee\b|cost|charge|per post|\$/i],
    ['website', /website|portfolio|personal (site|link)|\burl\b|\blink\b/i],
    ['firstName', /first.?name|given.?name/i],
    ['lastName', /last.?name|surname|family.?name/i],
    ['name', /full.?name|your name|^name$|\bname\b/i],
    ['bio', /\bbio\b|about (you|yourself)|introduce|describe|tell us|pitch/i],
  ];

  const skipTypes = ['hidden', 'password', 'checkbox', 'radio', 'file', 'submit', 'button', 'image', 'range', 'color', 'date'];

  const describe = (el: HTMLInputElement | HTMLTextAreaElement): string => {
    const bits: string[] = [];
    if (el.labels) el.labels.forEach((l) => bits.push(l.textContent || ''));
    const labelledBy = el.getAttribute('aria-labelledby');
    if (labelledBy) {
      labelledBy.split(/\s+/).forEach((id) => {
        const t = document.getElementById(id);
        if (t) bits.push(t.textContent || '');
      });
    }
    bits.push(el.getAttribute('aria-label') || '', el.placeholder || '');
    const wrap = el.closest('label');
    if (wrap) bits.push(wrap.textContent || '');
    const hasOwnText = bits.join('').trim() !== '';
    if (!hasOwnText) {
      // Fall back to nearby text, but never borrow from a neighbour that holds its own control.
      let prev: Element | null = el.previousElementSibling;
      if (!prev && el.parentElement) prev = el.parentElement.previousElementSibling;
      if (prev && !prev.querySelector('input, textarea, select') && !/^(INPUT|TEXTAREA|SELECT)$/.test(prev.tagName)) {
        bits.push((prev.textContent || '').slice(0, 80));
      }
    }
    bits.push(el.name || '', el.id || '');
    return bits.join(' ').replace(/[_-]+/g, ' ');
  };

  const setValue = (el: HTMLInputElement | HTMLTextAreaElement, value: string) => {
    const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
    el.focus();
    if (setter) setter.call(el, value);
    else el.value = value;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    el.dispatchEvent(new Event('blur', { bubbles: true }));
  };

  const filled: string[] = [];
  const missed: string[] = [];
  const fields = document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea');

  fields.forEach((el) => {
    if (el instanceof HTMLInputElement && skipTypes.indexOf(el.type) !== -1) return;
    if (el.disabled || el.readOnly || el.offsetParent === null) return;
    if (el.value && el.value.trim() !== '') return;

    const text = describe(el);
    let key = '';
    for (const [k, re] of rules) {
      if (re.test(text)) {
        key = k;
        break;
      }
    }
    let value = key ? values[key] : '';
    if (key === 'rate' && el instanceof HTMLInputElement && el.type === 'number') {
      value = value.replace(/[^\d.]/g, '');
    }
    if (key === 'email' && el instanceof HTMLInputElement && el.type === 'number') value = '';

    if (key && value) {
      setValue(el, value);
      el.style.outline = '2px solid #22c55e';
      filled.push(key);
    } else {
      missed.push((text.trim().slice(0, 30) || 'unlabelled field'));
    }
  });

  const old = document.getElementById('__creator-autofill-toast');
  if (old) old.remove();
  const toast = document.createElement('div');
  toast.id = '__creator-autofill-toast';
  toast.style.cssText =
    'position:fixed;right:16px;bottom:16px;z-index:2147483647;max-width:320px;padding:12px 14px;' +
    'background:#141416;color:#fff;font:13px/1.4 system-ui,sans-serif;border-radius:10px;' +
    'box-shadow:0 8px 24px rgba(0,0,0,.3);cursor:pointer';
  toast.textContent =
    'Autofilled ' + filled.length + ' field' + (filled.length === 1 ? '' : 's') +
    (filled.length ? ' (' + filled.join(', ') + ')' : '') +
    (missed.length ? '. Left empty: ' + missed.slice(0, 6).join(', ') : '') +
    '. Review before submitting.';
  toast.onclick = () => toast.remove();
  document.body.appendChild(toast);
  window.setTimeout(() => toast.remove(), 12000);
}
