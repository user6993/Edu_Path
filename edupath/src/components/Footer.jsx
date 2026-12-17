import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><div className="brand footer-brand"><span className="brand-mark">E</span><span>EduPath</span></div><p>A fictional course discovery demo for educational assignment use.</p></div>
        <div><h3>Explore</h3><Link to="/courses">Courses</Link><Link to="/destinations">Destinations</Link><Link to="/compare">Compare</Link></div>
        <div><h3>Support</h3><Link to="/counselling">Counselling enquiry</Link><a href="https://www.ucas.com" target="_blank" rel="noreferrer">UCAS research</a><a href="https://www.idp.com" target="_blank" rel="noreferrer">IDP research</a></div>
      </div>
      <div className="footer-bottom container">© 2026 EduPath · Deepak Yadav · Fictional sample data</div>
    </footer>
  );
}
