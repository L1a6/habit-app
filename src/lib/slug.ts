export function getHabitSlug(name: string): string {
  const lower = name.toLowerCase().trim();
  let slug = lower.replace(/\s+/g, '-');
  slug = slug.replace(/[^a-z0-9-]/g, '');
  slug = slug.replace(/-+/g, '-');
  slug = slug.replace(/^-+|-+$/g, '');
  return slug;
}
