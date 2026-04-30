export function getHabitSlug(name: string): string {
  const lower = name.toLowerCase().trim();
  // replace one or more whitespace with single hyphen
  let s = lower.replace(/\s+/g, '-');
  // remove non-alphanumeric except hyphens
  s = s.replace(/[^a-z0-9-]/g, '');
  // collapse multiple hyphens
  s = s.replace(/-+/g, '-');
  // trim hyphens
  s = s.replace(/^-+|-+$/g, '');
  return s;
}
