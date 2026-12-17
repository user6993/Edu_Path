import { ArrowRight, Plus, Check } from 'lucide-react';

export default function CourseCard({ course, onCompare, isSelected, onDetails }) {
  return (
    <article className="course-card">
      <div className="card-top"><span className="country-pill">{course.country}</span><span className="category">{course.category}</span></div>
      <h3>{course.name}</h3>
      <p className="university">{course.university}</p>
      <p className="description">{course.description}</p>
      <dl className="course-meta">
        <div><dt>Level</dt><dd>{course.level}</dd></div>
        <div><dt>Duration</dt><dd>{course.duration}</dd></div>
        <div><dt>Sample tuition</dt><dd>{course.currency} {course.tuition.toLocaleString()}</dd></div>
      </dl>
      <div className="card-actions">
        <button type="button" className="text-button" onClick={() => onDetails(course)}>View details <ArrowRight size={16} /></button>
        <button type="button" className={isSelected ? 'compare-button selected' : 'compare-button'} onClick={() => onCompare(course)} disabled={isSelected} aria-pressed={isSelected}>
          {isSelected ? <><Check size={16} /> Added</> : <><Plus size={16} /> Add to Compare</>}
        </button>
      </div>
    </article>
  );
}
