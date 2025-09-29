type SearchParams = Record<string, string | number | boolean | undefined>;

export const toURL = (base: string | URL, params?: SearchParams) => {
  const u = new URL(base.toString());
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined) u.searchParams.set(k, String(v));
    }
  }
  return u;
};

export const fetchJson = async <T>(
  input: string | URL,
  init?: RequestInit,
): Promise<T> => {
  const res = await fetch(input, init);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json() as Promise<T>;
};
