import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, ShieldCheck } from 'lucide-react';

export default function Counselling() {
  const [params] = useSearchParams();
  const [values,setValues] = useState({name:'',email:'',programme:params.get('course')||'',country:params.get('country')||'',message:''});
  const [errors,setErrors] = useState({});
  const [success,setSuccess] = useState(false);
  useEffect(()=>{ document.title='Counselling Enquiry | EduPath'; },[]);
  const update=e=>setValues({...values,[e.target.name]:e.target.value});
  const submit=e=>{
    e.preventDefault();
    const next={};
    if(!values.name.trim()) next.name='Full name is required.';
    if(!values.email.trim()) next.email='Email address is required.';
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email='Enter a valid email address.';
    if(!values.programme.trim()) next.programme='Select or enter an interested programme.';
    if(!values.country) next.country='Preferred country is required.';
    if(!values.message.trim()) next.message='Please add a short message.';
    setErrors(next);
    if(!Object.keys(next).length){ setSuccess(true); }
  };
  const reset=()=>{setValues({name:'',email:'',programme:'',country:'',message:''});setErrors({});setSuccess(false)};
  return (
    <main className="page-main counselling-page"><div className="container counselling-grid">
      <aside className="counselling-copy"><span className="eyebrow">Demo counselling enquiry</span><h1>Take the next step in your study journey</h1><p>Use fictional test information only. This demonstration does not send or permanently store any form data.</p><div className="privacy-note"><ShieldCheck size={22}/><div><strong>Privacy by design</strong><span>No backend, no external transmission, no permanent storage.</span></div></div></aside>
      <section className="form-card" aria-labelledby="form-title">
        {success ? <div className="success-state" role="status"><CheckCircle2 size={42}/><h2>Demo enquiry confirmed</h2><p>Thank you, {values.name}. This confirmation is for demonstration only and no information was sent.</p><button className="secondary-button" onClick={reset}>Submit another demo</button></div> :
        <form onSubmit={submit} noValidate><h2 id="form-title">Counselling enquiry</h2><p className="form-note">All fields are required · Fictional test data only</p>
          <div className="form-grid">
            <label><span>Full name</span><input name="name" value={values.name} onChange={update} autoComplete="name" aria-invalid={!!errors.name}/>{errors.name&&<small className="error">{errors.name}</small>}</label>
            <label><span>Email address</span><input name="email" type="email" value={values.email} onChange={update} autoComplete="email" aria-invalid={!!errors.email}/>{errors.email&&<small className="error">{errors.email}</small>}</label>
            <label><span>Interested programme</span><input name="programme" value={values.programme} onChange={update} aria-invalid={!!errors.programme}/>{errors.programme&&<small className="error">{errors.programme}</small>}</label>
            <label><span>Preferred country</span><select name="country" value={values.country} onChange={update} aria-invalid={!!errors.country}><option value="">Select a country</option>{['United Kingdom','United States','Canada','Australia','Germany'].map(c=><option key={c}>{c}</option>)}</select>{errors.country&&<small className="error">{errors.country}</small>}</label>
            <label className="full-field"><span>Message</span><textarea name="message" value={values.message} onChange={update} rows="5" placeholder="Tell us about your study goals" aria-invalid={!!errors.message}/>{errors.message&&<small className="error">{errors.message}</small>}</label>
          </div>
          <div className="form-actions"><button type="reset" className="secondary-button" onClick={reset}>Reset form</button><button type="submit" className="primary-button">Submit demo enquiry</button></div>
        </form>}
      </section>
    </div></main>
  );
}
