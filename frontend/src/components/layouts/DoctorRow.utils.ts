
export function initialsOf(fullName: string): string {
  const parts = fullName.replace(/^Dr\.?\s+/i, '').split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + last).toUpperCase();
}

const TINTS = [
  'bg-[#dbe8ff] text-[#1a56c4]',
  'bg-[#d6f3e2] text-[#1b7a43]',
  'bg-[#ffe6cc] text-[#a8570d]',
] as const;

export function avatarTint(id: string | number): string {
  const numericId = typeof id === 'number'
    ? id
    : [...id].reduce((total, character) => total + character.charCodeAt(0), 0);
  return TINTS[numericId % TINTS.length];
}
