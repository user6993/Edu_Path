import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, MapPin } from 'lucide-react';
import { destinations } from '../data/courses';

export default function Destinations() {
  useEffect(()=>{ document.title='Study Destinations | EduPath'; },[]);
  return (
    <main className="page-main"><div className="container">
      <div className="page-heading"><span className="eyebrow">Destination guide</span><h1>Explore your study destinations</h1><p>General programme context only — always verify admissions and immigration guidance with official sources.</p></div>
      <div className="destination-list">{destinations.map((d,i)=><article className="destination-detail" id={d.name.toLowerCase().replaceAll(' ','-')} key={d.name}><div className="destination-banner"><span className={`flag flag-${i}`}>{d.code}</span><div><span className="country-label"><MapPin size={14}/> Study destination</span><h2>{d.name}</h2></div></div><div className="destination-content"><p className="intro">{d.intro}</p><div className="destination-columns"><div><h3><BookOpen size={18}/> Popular study areas</h3><div className="area-tags">{d.areas.map(a=> <span key={a}>{a}</span>)}</div></div><div><h3>Sample programme</h3><p>{d.programme}</p></div></div><div className="consideration"><strong>Student considerations</strong><p>{d.consideration}</p></div><Link className="text-link" to={`/courses?country=${encodeURIComponent(d.name)}`}>Explore courses in {d.name} <ArrowRight size={17}/></Link></div></article>)}</div>
    </div></main>
  );
}
