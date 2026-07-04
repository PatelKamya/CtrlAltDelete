const API_BASE = import.meta.env.VITE_API_URL || '';

export async function fetchCategories() {
  const res = await fetch(`${API_BASE}/api/categories`);
  if (!res.ok) throw new Error('Failed to load categories');
  return res.json();
}

export async function fetchQuestions(category) {
  const res = await fetch(`${API_BASE}/api/categories/${category}/questions`);
  if (!res.ok) throw new Error('Failed to load questions');
  return res.json();
}

export async function analyzeCase(payload) {
  const res = await fetch(`${API_BASE}/api/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Analysis failed');
  return res.json();
}
