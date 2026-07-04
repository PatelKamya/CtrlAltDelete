import { useEffect, useState } from 'react';
import { fetchCategories } from '../api/client';

const CATEGORY_ICONS = {
  situationship: '◈',
  friendship: '◎',
  job: '▣',
  family: '◉',
  roommate: '▤',
};

export default function CategorySelect({ onSelect }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    fetchCategories()
      .then(setCategories)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section className="panel">
        <p className="panel-status">Accessing case registry...</p>
      </section>
    );
  }

  return (
    <section className="panel category-panel">
      <div className="panel-header">
        <span className="panel-step">STEP 01</span>
        <h2>Select Your Context</h2>
        <p className="panel-desc">
          The investigation changes based on what you're diagnosing.
          Pick the arena. We'll bring the right questions and archetypes.
        </p>
      </div>

      <div className="category-grid">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`category-card category-${cat.id} ${hovered === cat.id ? 'hovered' : ''}`}
            onMouseEnter={() => setHovered(cat.id)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => onSelect(cat.id, cat)}
          >
            <span className="category-icon">{CATEGORY_ICONS[cat.id] || '●'}</span>
            <span className="category-label">{cat.label}</span>
            <span className="category-tagline">{cat.tagline}</span>
            <span className="category-unit">{cat.investigator_title}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
