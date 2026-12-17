import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { courses } from '../data/courses';
import CourseCard from '../components/CourseCard';

export default function Courses() {
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');
  const [country, setCountry] = useState(params.get('country') || '');
  const [level, setLevel] = useState('');
  const [duration, setDuration] = useState('');
  const [sort, setSort] = useState('');
  const [selected, setSelected] = useState([]);
  const [detail, setDetail] = useState(null);
  const navigate = useNavigate();
  useEffect(() => { document.title = 'Explore Courses | EduPath'; }, []);
  const updateParams = () => setParams({ ...(q ? {q} : {}), ...(country ? {country} : {}) });
  const filtered = useMemo(() => {
    const result = courses.filter(c =>
      (!q || `${c.name} ${c.university} ${c.category}`.toLowerCase().includes(q.toLowerCase())) &&
      (!country || c.country === country) && (!level || c.level === level) &&
      (!duration || (duration === 'short' ? c.duration.includes('month') || c.duration.startsWith('8') : duration === 'year' ? c.duration.includes('1 year') : c.duration.includes('2 year') || c.duration.includes('3 year') || c.duration.includes('4 year')))
    );
    if (sort === 'low') result.sort((a,b) => a.tuition-b.tuition);
    if (sort === 'high') result.sort((a,b) => b.tuition-a.tuition);
    return result;
  }, [q,country,level,duration,sort]);
  const clear = () => { setQ(''); setCountry(''); setLevel(''); setDuration(''); setSort(''); setParams({}); };
  const addCompare = (course) => {
    const next = [...selected, course.id];
    if (selected.includes(course.id)) return;
    if (selected.length >= 2) {
      navigate('/compare');
      return;
    }
    if (selected.length === 1) {
      setSelected(next);
      navigate(`/compare?course1=${encodeURIComponent(selected[0])}&course2=${encodeURIComponent(course.id)}`);
      return;
    }
    setSelected(next);
  };
  return (
    <>
    <main className="page-main"><div className="container">
      <div className="page-heading"><span className="eyebrow">Course discovery</span><h1>Find a programme that fits your goals</h1><p>Explore clearly labelled fictional sample programmes.</p></div>
      <div className="filter-shell"><div className="course-search"><Search size={18} /><input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&updateParams()} placeholder="Search course or university" aria-label="Search courses" /></div>
        <div className="filters"><label><span>Country</span><select value={country} onChange={e=>setCountry(e.target.value)}><option value="">All countries</option>{[...new Set(courses.map(c=>c.country))].map(c=><option key={c}>{c}</option>)}</select></label><label><span>Degree level</span><select value={level} onChange={e=>setLevel(e.target.value)}><option value="">All levels</option>{[...new Set(courses.map(c=>c.level))].map(c=><option key={c}>{c}</option>)}</select></label><label><span>Duration</span><select value={duration} onChange={e=>setDuration(e.target.value)}><option value="">Any duration</option><option value="short">Under 1 year</option><option value="year">1 year</option><option value="long">Longer than 1 year</option></select></label><label><span>Sort tuition</span><select value={sort} onChange={e=>setSort(e.target.value)}><option value="">Recommended</option><option value="low">Lowest first</option><option value="high">Highest first</option></select></label><button className="clear-button" type="button" onClick={clear}><X size={16}/> Clear filters</button></div>
      </div>
      <div className="results-bar"><p><strong>{filtered.length}</strong> programmes found</p>{selected.length>0&&<button type="button" className="text-link" onClick={()=>navigate('/compare')}>Open comparison ({selected.length})</button>}</div>
      {filtered.length ? <div className="course-grid">{filtered.map(course=><CourseCard key={course.id} course={course} isSelected={selected.includes(course.id)} onCompare={addCompare} onDetails={setDetail}/>)}</div> : <div className="empty-state"><SlidersHorizontal size={32}/><h2>No programmes found</h2><p>Try removing one or more filters.</p><button className="primary-button" onClick={clear}>Clear filters</button></div>}
    </div></main>
    {detail&&<div className="modal-backdrop" role="presentation" onMouseDown={(e)=>e.target===e.currentTarget&&setDetail(null)}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="detail-title"><button className="modal-close" onClick={()=>setDetail(null)} aria-label="Close details"><X/></button><span className="country-pill">{detail.country}</span><h2 id="detail-title">{detail.name}</h2><p className="university">{detail.university}</p><p>{detail.description}</p><dl className="detail-grid"><div><dt>Degree level</dt><dd>{detail.level}</dd></div><div><dt>Duration</dt><dd>{detail.duration}</dd></div><div><dt>Intake</dt><dd>{detail.intake}</dd></div><div><dt>Sample tuition</dt><dd>{detail.currency} {detail.tuition.toLocaleString()} {detail.feeBasis}</dd></div></dl><button className="primary-button" onClick={()=>{addCompare(detail);setDetail(null)}}>Add to compare</button></section></div>}
    </>
  );
}
