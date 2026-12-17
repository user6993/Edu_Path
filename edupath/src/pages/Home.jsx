import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, ArrowRight, Compass, Scale, BadgeDollarSign, Globe2, Sparkles } from 'lucide-react';
import { courses } from '../data/courses';
import CourseCard from '../components/CourseCard';

export default function Home() {
  const [query, setQuery] = useState('');
  const [country, setCountry] = useState('');
  const navigate = useNavigate();
  useEffect(() => { document.title = 'EduPath | Study Abroad Course Finder'; }, []);
  const submit = (event) => { event.preventDefault(); navigate(`/courses?q=${encodeURIComponent(query)}&country=${encodeURIComponent(country)}`); };
  const goDetails = (course) => navigate(`/courses?q=${encodeURIComponent(course.name)}`);
  return (
    <>
      <main>
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow"><Sparkles size={15} /> Plan your international education</span>
              <h1>Your Global Education Journey <span>Starts Here.</span></h1>
              <p>Discover international programmes, compare your options and make informed study decisions.</p>
              <div className="hero-actions"><Link className="primary-button" to="/courses">Explore Courses <ArrowRight size={18} /></Link><Link className="secondary-button" to="/compare">Compare Programmes</Link></div>
            </div>
            <div className="hero-visual" aria-label="Illustration of a global study journey">
              <div className="globe-ring"><div className="globe"><span className="route-dot dot-one"></span><span className="route-dot dot-two"></span><span className="route-dot dot-three"></span><Globe2 size={82} /></div></div>
              <div className="floating-card card-one"><strong>6+</strong><span>Study destinations</span></div>
              <div className="floating-card card-two"><strong>7</strong><span>Sample courses</span></div>
            </div>
          </div>
        </section>
        <section className="container search-wrap" aria-label="Course search">
          <form className="search-panel" onSubmit={submit}>
            <label><span>Course name</span><div className="input-icon"><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try Data Science" /></div></label>
            <label><span>Country</span><select value={country} onChange={(e) => setCountry(e.target.value)}><option value="">All countries</option>{[...new Set(courses.map(c => c.country))].map(c => <option key={c}>{c}</option>)}</select></label>
            <button className="primary-button" type="submit">Search courses</button>
          </form>
        </section>
        <section className="section container"><div className="section-heading"><div><span className="eyebrow">Curated options</span><h2>Featured programmes</h2></div><Link className="text-link" to="/courses">View all courses <ArrowRight size={17} /></Link></div><div className="course-grid">{courses.slice(0,3).map(course => <CourseCard key={course.id} course={course} onCompare={(c) => navigate(`/compare?course=${encodeURIComponent(c.id)}`)} onDetails={goDetails} />)}</div></section>
        <section className="section soft-section"><div className="container"><div className="section-heading centered"><div><span className="eyebrow">Where could you go?</span><h2>Popular destinations</h2></div></div><div className="destination-grid">{['United Kingdom','United States','Canada','Australia','Germany'].map((name, i) => <Link className="destination-card" key={name} to={`/destinations#${name.toLowerCase().replaceAll(' ','-')}`}><span className={`flag flag-${i}`}>{['GB','US','CA','AU','DE'][i]}</span><div><h3>{name}</h3><p>Explore programmes & guidance</p></div><ArrowRight size={18} /></Link>)}</div></div></section>
        <section className="section container"><div className="section-heading centered"><div><span className="eyebrow">Built for better choices</span><h2>Why EduPath?</h2></div></div><div className="benefit-grid">{[[Compass,'Discover programmes','Explore sample options by country, level and study area.'],[Scale,'Compare options','Compare two programmes side-by-side without confusion.'],[BadgeDollarSign,'Understand tuition','See sample fees and fee bases clearly labelled.'],[Globe2,'Explore destinations','Review key considerations for five leading destinations.']].map(([Icon,title,text]) => <article className="benefit-card" key={title}><span className="icon-box"><Icon size={22} /></span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
        <section className="section steps-section"><div className="container"><div className="section-heading centered"><div><span className="eyebrow">Simple from the start</span><h2>How it works</h2></div></div><div className="steps-grid">{[['01','Explore','Search and filter a curated set of fictional programmes.'],['02','Compare','Select two options and review differences instantly.'],['03','Enquire','Complete a no-data-transmission demo counselling form.']].map(([n,title,text]) => <article key={n}><span>{n}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      </main>
    </>
  );
}
