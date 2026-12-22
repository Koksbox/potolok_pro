export async function fetchCeilings() {
  const response = await fetch('/api/ceilings');
  if (!response.ok) {
    throw new Error('Не удалось загрузить виды потолков');
  }
  return response.json();
}
