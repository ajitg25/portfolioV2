export const XCREATOR_COLLABS_URL = 'https://xcreators.pages.dev/unfiltered_ajit/collabs';
export const XCREATOR_FAVICON_URL = 'https://xcreators.pages.dev/api/favicon';
const XCREATOR_SUPABASE_URL = 'https://veocvwshqgmwntwejxgf.supabase.co';
const XCREATOR_SUPABASE_KEY = 'sb_publishable_6GLSBMIh83TARaKqGONSew_njfdookC';

export interface PublicCollabBrand {
  name: string;
  domain: string;
  posts?: number;
}

export interface PublicCollabsData {
  handle: string;
  brands: PublicCollabBrand[];
}

export async function fetchPublicCollabs(
  handle: string,
  signal?: AbortSignal
): Promise<PublicCollabsData | null> {
  const res = await fetch(`${XCREATOR_SUPABASE_URL}/rest/v1/rpc/get_public_collabs`, {
    method: 'POST',
    headers: {
      apikey: XCREATOR_SUPABASE_KEY,
      'Content-Profile': 'xcreator',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ p_handle: handle }),
    signal,
  });

  if (!res.ok) return null;

  const raw = (await res.json()) as Partial<PublicCollabsData> | null;
  if (!raw || !Array.isArray(raw.brands) || raw.brands.length === 0) {
    return null;
  }

  return {
    handle: (raw.handle ?? handle).replace(/^@/, '').trim(),
    brands: raw.brands,
  };
}
