import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { RotateCcw, ArrowRight, GitCompareArrows } from 'lucide-react';
import { courses } from '../data/courses';

const rows = [
  ['Programme Name','name'],['University','university'],['Country','country'],['Degree Level','level'],
  ['Duration','duration'],['Tuition Fee','tuition'],['Fee Basis','feeBasis'],['Currency','currency'],['Intake','intake']
];

export default function Compare() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const initialLeft = params.get('course1') || params.get('course');
  const initialRight = params.get('course2');
  const validInitialLeft = initialLeft && courses.some(c=>c.id===initialLeft) ? initialLeft : '';
  const validInitialRight = initialRight && courses.some(c=>c.id===initialRight) && initialRight !== validInitialLeft ? initialRight : '';
  const [leftId,setLeftId] = useState(validInitialLeft);
  const [rightId,setRightId] = useState(validInitialRight);
  const [differences,setDifferences] = useState(false);
  const [message,setMessage] = useState(validInitialLeft && validInitialRight ? 'Comparison updated instantly.' : validInitialLeft ? 'Choose a second course to begin comparing.' : 'Select two different programmes.');
  useEffect(()=>{ document.title='Compare Courses | EduPath'; },[]);
  const left = courses.find(c=>c.id===leftId);
  const right = courses.find(c=>c.id===rightId);
  const chooseLeft = (id) => {
    if (id && id === rightId) { setMessage('Duplicate blocked: choose a different course for each column.'); return; }
    setLeftId(id); setMessage(id && rightId ? 'Comparison updated instantly.' : 'Choose the second course.');
  };
  const chooseRight = (id) => {
    if (id && id === leftId) { setMessage('Duplicate blocked: choose a different course for each column.'); return; }
    setRightId(id); setMessage(id && leftId ? 'Comparison updated instantly.' : 'Choose the first course.');
  };
  const reset = () => { setLeftId(''); setRightId(''); setDifferences(false); setMessage('Selections reset. Select two different programmes.'); navigate('/compare'); };
  const value = (course,key) => {
    if (!course) return 'Not listed';
    if (course[key] === undefined || course[key] === null || course[key] === '') return 'Not listed';
    if (key === 'tuition') return `${course.currency} ${course.tuition.toLocaleString()}`;
    return course[key];
  };
  const visibleRows = rows.filter(([,key]) => !differences || !left || !right || value(left,key) !== value(right,key));
  return (
    <main className="page-main"><div className="container">
      <div className="page-heading compare-heading"><div><span className="eyebrow">Side-by-side comparison</span><h1>Compare programmes</h1><p>Find the differences that matter to your study plan.</p></div><button className="secondary-button" type="button" onClick={reset}><RotateCcw size={17}/> Reset</button></div>
      <div className="comparison-shell">
        <div className="selectors" aria-label="Course selection">
          <label><span>Course 1</span><select value={leftId} onChange={e=>chooseLeft(e.target.value)}><option value="">Select a course</option>{courses.map(c=><option key={c.id} value={c.id} disabled={c.id===rightId}>{c.name} — {c.university}</option>)}</select></label>
          <span className="versus" aria-hidden="true"><GitCompareArrows size={20}/></span>
          <label><span>Course 2</span><select value={rightId} onChange={e=>chooseRight(e.target.value)}><option value="">Select a course</option>{courses.map(c=><option key={c.id} value={c.id} disabled={c.id===leftId}>{c.name} — {c.university}</option>)}</select></label>
        </div>
        <div className="comparison-toolbar"><p className="validation-message" role="status">{message}</p><label className="toggle"><input type="checkbox" checked={differences} onChange={e=>setDifferences(e.target.checked)} /><span className="toggle-track"></span> Differences only</label></div>
        <p className="currency-note">Sample fees are shown in each course's listed currency. No currency conversion is applied.</p>
        <div className="table-wrap">
          <table className="comparison-table">
            <thead><tr><th scope="col">Comparison</th><th scope="col"><span>Course 1</span><strong>{left ? left.name : 'Not selected'}</strong></th><th scope="col"><span>Course 2</span><strong>{right ? right.name : 'Not selected'}</strong></th></tr></thead>
            <tbody>{visibleRows.map(([label,key])=>{ const lv=value(left,key), rv=value(right,key); return <tr key={key} className={differences&&lv!==rv?'different-row':''}><th scope="row">{label}</th><td data-label={label}>{lv}</td><td data-label={label}>{rv}</td></tr>; })}</tbody>
          </table>
        </div>
        {left&&right&&<div className="enquiry-actions"><div><h3>{left.name}</h3><button className="primary-button" onClick={()=>navigate(`/counselling?course=${encodeURIComponent(left.name)}&country=${encodeURIComponent(left.country)}`)}>Enquire about course <ArrowRight size={17}/></button></div><div><h3>{right.name}</h3><button className="primary-button" onClick={()=>navigate(`/counselling?course=${encodeURIComponent(right.name)}&country=${encodeURIComponent(right.country)}`)}>Enquire about course <ArrowRight size={17}/></button></div></div>}
      </div>
    </div></main>
  );
}
