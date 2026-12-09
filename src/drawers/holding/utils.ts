export function getKindName(kind: string) {
  if (kind === 'financial') {
    return 'Financial Account';
  }

  if (kind === 'investment') {
    return 'Investment Account';
  }

  if (kind === 'property') {
    return 'Property/Asset';
  }

  return '';
};
