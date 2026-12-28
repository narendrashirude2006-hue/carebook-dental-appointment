import React, { useEffect, useMemo, useState } from 'react';
import { Activity, ArrowRight, CalendarDays, Smile, Check, ChevronDown, ClipboardList, Clock, HeartPulse, LogIn, LogOut, Menu, Plus, Search, ShieldCheck, Stethoscope, Trash2, User, Users, X } from 'lucide-react';

const dentalSpecialties = ['General Dentist','Orthodontist','Endodontist','Periodontist','Pediatric Dentist','Oral Surgeon','Prosthodontist'];
const seedDoctors = [
  {id:'d1',name:'Dr. Aanya Sharma',specialty:'General Dentist',experience:12,fee:800,rating:4.9,location:'CareBook Dental Clinic, Pune',about:'General dentistry, preventive checkups, fillings and smile care.',available:'Mon–Fri'},
  {id:'d2',name:'Dr. Rohan Mehta',specialty:'Orthodontist',experience:9,fee:900,rating:4.8,location:'CareBook Dental Clinic, Pune',about:'Braces, clear aligners and correction of bite alignment.',available:'Mon–Sat'},
  {id:'d3',name:'Dr. Meera Kulkarni',specialty:'Pediatric Dentist',experience:15,fee:700,rating:4.9,location:'CareBook Dental Clinic, Pune',about:'Gentle dental care, checkups and preventive treatments for children.',available:'Tue–Sat'},
  {id:'d4',name:'Dr. Arjun Patel',specialty:'Endodontist',experience:11,fee:1100,rating:4.7,location:'CareBook Dental Clinic, Pune',about:'Root canal treatment and care for dental pulp conditions.',available:'Mon–Fri'},
  {id:'d5',name:'Dr. Nisha Rao',specialty:'Periodontist',experience:10,fee:950,rating:4.8,location:'CareBook Dental Clinic, Pune',about:'Gum health, periodontal treatment and preventive care.',available:'Mon–Sat'},
  {id:'d6',name:'Dr. Kabir Shah',specialty:'Oral Surgeon',experience:8,fee:1200,rating:4.6,location:'CareBook Dental Clinic, Pune',about:'Dental extractions and minor oral surgical procedures.',available:'Mon–Sat'}
];
 const seedUsers = [
  {
    id:'u-admin',
    name:'CareBook Admin',
    email:'admin@carebook.com',
    password:'admin123',
    role:'admin'
  },
  {
    id:'u-doctor1',
    name:'Dr. Aanya Sharma',
    email:'doctor@carebook.com',
    password:'doctor123',
    role:'doctor',
    doctorId:'d1'
  },
  {
    id:'u-doctor2',
    name:'Dr. Rohan Mehta',
    email:'rohan.mehta@carebook.com',
    password:'rohan123',
    role:'doctor',
    doctorId:'d2'
  },
  {
    id:'u-doctor3',
    name:'Dr. Meera Kulkarni',
    email:'meera.kulkarni@carebook.com',
    password:'meera123',
    role:'doctor',
    doctorId:'d3'
  },
  {
    id:'u-doctor4',
    name:'Dr. Arjun Patel',
    email:'arjun.patel@carebook.com',
    password:'arjun123',
    role:'doctor',
    doctorId:'d4'
  },
  {
    id:'u-doctor5',
    name:'Dr. Nisha Rao',
    email:'nisha.rao@carebook.com',
    password:'nisha123',
    role:'doctor',
    doctorId:'d5'
  },
  {
    id:'u-doctor6',
    name:'Dr. Kabir Shah',
    email:'kabir.shah@carebook.com',
    password:'kabir123',
    role:'doctor',
    doctorId:'d6'
  },
  {
    id:'u-patient',
    name:'Demo Patient',
    email:'patient@carebook.com',
    password:'patient123',
    role:'patient'
  }
];
const read = (key, fallback) => { try { const v=localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; } };
const money = n => `₹${Number(n).toLocaleString('en-IN')}`;
const today = () => new Date().toISOString().slice(0,10);

function App(){
  const [doctors,setDoctors]=useState(()=>read('cb_dental_doctors_v1',seedDoctors));
  const [users,setUsers]=useState(()=>{
  const saved = read('cb_users',seedUsers);

  return [
    ...saved,
    ...seedUsers.filter(
      u => !saved.some(
        s => s.email.toLowerCase() === u.email.toLowerCase()
      )
    )
  ];
});
  const [appointments,setAppointments]=useState(()=>read('cb_appointments',[]));
  const [current,setCurrent]=useState(()=>read('cb_session',null));
  const [page,setPage]=useState('home');
  const [query,setQuery]=useState('');
  const [specialty,setSpecialty]=useState('All dental specialists');
  const [notice,setNotice]=useState('');
  const [mobileOpen,setMobileOpen]=useState(false);
  const [authMode,setAuthMode]=useState('login');
  const [selectedDoctor,setSelectedDoctor]=useState(null);

  useEffect(()=>{localStorage.setItem('cb_doctors',JSON.stringify(doctors));localStorage.setItem('cb_dental_doctors_v1',JSON.stringify(doctors));},[doctors]);
  useEffect(()=>localStorage.setItem('cb_users',JSON.stringify(users)),[users]);
  useEffect(()=>localStorage.setItem('cb_appointments',JSON.stringify(appointments)),[appointments]);
  useEffect(()=>localStorage.setItem('cb_session',JSON.stringify(current)),[current]);
  useEffect(()=>{if(notice){const t=setTimeout(()=>setNotice(''),3500);return()=>clearTimeout(t)}},[notice]);

  const specialties=['All dental specialists',...new Set(doctors.map(d=>d.specialty))];
  const filtered=useMemo(()=>doctors.filter(d=>(specialty==='All dental specialists'||d.specialty===specialty)&&(`${d.name} ${d.specialty} ${d.location}`.toLowerCase().includes(query.toLowerCase()))),[doctors,specialty,query]);
  const myAppointments=appointments.filter(a=>current?.role==='patient'?a.patientId===current.id:current?.role==='doctor'?a.doctorId===current.doctorId:false);
  const go=p=>{setPage(p);setMobileOpen(false);window.scrollTo({top:0,behavior:'smooth'});};

  function login(email,password){
    const found=users.find(u=>u.email.toLowerCase()===email.toLowerCase()&&u.password===password);
    if(!found){setNotice('Invalid email or password. Try a demo account below.');return}
    setCurrent(found);go(found.role==='admin'?'admin':found.role==='doctor'?'doctor':'patient');setNotice(`Welcome back, ${found.name.split(' ')[0]}!`);
  }
  function register(name,email,password){
    if(users.some(u=>u.email.toLowerCase()===email.toLowerCase())){setNotice('An account with this email already exists.');return}
    const u={id:'u-'+Date.now(),name,email,password,role:'patient'};
    setUsers(v=>[...v,u]);setCurrent(u);go('patient');setNotice('Your patient account has been created.');
  }
  function logout(){setCurrent(null);go('home');setNotice('You have been logged out.')}
  function book(doctorId,date,time,reason){
    if(!current){setNotice('Please log in or register before booking.');setAuthMode('login');go('auth');return}
    if(current.role!=='patient'){setNotice('Only patient accounts can book appointments.');return}
    const a={id:'a-'+Date.now(),patientId:current.id,patientName:current.name,doctorId, date,time,reason,status:'Pending',createdAt:new Date().toISOString()};
    setAppointments(v=>[a,...v]);setSelectedDoctor(null);go('patient');setNotice('Appointment request submitted successfully.');
  }
  function updateAppointment(id,status){setAppointments(v=>v.map(a=>a.id===id?{...a,status}:a));setNotice(`Appointment ${status.toLowerCase()}.`)}
  function removeDoctor(id){setDoctors(v=>v.filter(d=>d.id!==id));setAppointments(v=>v.filter(a=>a.doctorId!==id));setNotice('Doctor and associated appointments removed.')}
  const doctorById=id=>doctors.find(d=>d.id===id);

  return <div className="app-shell">
    <header className="topbar"><div className="nav-wrap">
<button className="brand" onClick={()=>go('home')}>
  <span className="brand-mark">
    <Stethoscope size={25} strokeWidth={2.2}/>
  </span>
  <span className="brand-name">
    Care<span>Book</span>
    <small>DENTAL APPOINTMENTS</small>
  </span>
</button>      <button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen?<X/>:<Menu/>}</button>
      <nav className={mobileOpen?'nav-links open':'nav-links'}>
        <button onClick={()=>go('home')} className={page==='home'?'active':''}>Home</button>
        <button onClick={()=>go('doctors')} className={page==='doctors'?'active':''}>Find dentists</button>
        {current&&<button onClick={()=>go(current.role)} className={['patient','doctor','admin'].includes(page)?'active':''}>Dashboard</button>}
        {!current?<button className="nav-login" onClick={()=>{setAuthMode('login');go('auth')}}>Log in <ArrowRight size={15}/></button>:<button className="nav-user" onClick={logout}><LogOut size={16}/> Log out</button>}
      </nav>
    </div></header>
    {notice&&<div className="toast"><Check size={17}/>{notice}<button onClick={()=>setNotice('')}><X size={15}/></button></div>}
    <main>
      {page==='home'&&<Home go={go} setQuery={setQuery} setSpecialty={setSpecialty} doctors={doctors} current={current}/>}
      {page==='doctors'&&<section className="section container"><div className="section-heading"><div><span className="eyebrow">OUR DENTAL TEAM</span><h1>Find your dentist</h1><p>Meet experienced dental specialists and book your clinic visit with ease.</p></div><span className="count-pill">{filtered.length} specialists</span></div>
        <div className="filters"><div className="searchbox"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search dentist or dental specialty..."/></div><select value={specialty} onChange={e=>setSpecialty(e.target.value)}>{specialties.map(s=><option key={s}>{s}</option>)}</select></div>
        <div className="doctor-grid">{filtered.map(d=><DoctorCard key={d.id} doctor={d} onBook={()=>setSelectedDoctor(d)}/>)}{!filtered.length&&<div className="empty wide"><Stethoscope size={30}/><h3>No doctors found</h3><p>Try another name or specialty filter.</p></div>}</div>
      </section>}
      {page==='auth'&&<Auth
  mode={authMode}
  setMode={setAuthMode}
  onLogin={login}
  onRegister={register}
  doctors={doctors}
/>}
      {page==='patient'&&current?.role==='patient'&&<PatientDashboard current={current} appointments={myAppointments} doctorById={doctorById} onCancel={id=>updateAppointment(id,'Cancelled')} go={go}/>}
      {page==='doctor'&&current?.role==='doctor'&&<DoctorDashboard current={current} appointments={myAppointments} doctor={doctorById(current.doctorId)} onUpdate={updateAppointment}/>}
      {page==='admin'&&current?.role==='admin'&&<AdminDashboard doctors={doctors} appointments={appointments} users={users} doctorById={doctorById} 

onAdd={d => {
  const newDoctor = {
    ...d,
    id: 'd-' + Date.now()
  };

  const doctorName = newDoctor.name
    .replace(/^Dr\.?\s*/i, '')
    .trim();

  const firstName = doctorName
    .split(/\s+/)[0]
    .toLowerCase()
    .replace(/[^a-z]/g, '');

  const emailName = doctorName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '.')
    .replace(/^\.|\.$/g, '');

  const account = {
    id: 'u-' + Date.now(),
    name: newDoctor.name,
    email: `${emailName}@carebook.com`,
    password: `${firstName}123`,
    role: 'doctor',
    doctorId: newDoctor.id
  };

  if (users.some(u => u.email.toLowerCase() === account.email.toLowerCase())) {
    setNotice('A doctor with this email already exists.');
    return;
  }

  setDoctors(v => [newDoctor, ...v]);
  setUsers(v => [...v, account]);

  setNotice(
    `Doctor added successfully! Login: ${account.email} / ${account.password}`
  );
}}

 onRemove={removeDoctor} onUpdate={updateAppointment}/>}
      {['patient','doctor','admin'].includes(page)&&current&&current.role!==page&&<div className="container section"><div className="empty"><ShieldCheck/><h2>Dashboard unavailable</h2><p>This area is for {page} accounts.</p><button className="btn primary" onClick={()=>go(current.role)}>Go to my dashboard</button></div></div>}
    </main>
    <footer><div className="footer-inner"><div className="brand footer-brand"><span className="brand-mark"><smile size={21}/></span><span>Care<span>Book</span><small>HEALTHCARE, SIMPLIFIED</small></span></div><p>Making quality dental care easier to access.</p><span>© {new Date().getFullYear()} CareBook. Demo application.</span></div></footer>
    {selectedDoctor&&<BookingModal doctor={selectedDoctor} onClose={()=>setSelectedDoctor(null)} onBook={book}/>}
  </div>
}

function Home({go,setQuery,setSpecialty,doctors,current}){
 return <><section className="hero"><div className="hero-bg"></div><div className="container hero-content"><div className="hero-copy"><span className="eyebrow light">YOUR SMILE, OUR PRIORITY</span><h1>Dental care for<br/><em>every smile.</em></h1><p>Find trusted dentists, book appointments in minutes, and take the next step toward a healthier smile.</p><div className="hero-actions"><button className="btn white" onClick={()=>go('doctors')}>Find a doctor <ArrowRight size={17}/></button><button className="text-btn light-text" onClick={()=>go('auth')}>{current?'Your dashboard':'Create an account'}</button></div><div className="hero-trust"><div className="avatar-stack"><i>AS</i><i>RM</i><i>MK</i><i>+</i></div><span><b>Care for every smile</b><small>Appointments made simple</small></span></div></div><div className="hero-visual"><div className="hero-orbit"></div><div className="hero-card main"><div className="doctor-illustration"><div className="doctor-head"></div><div className="doctor-body"><span>+</span></div></div><div className="hero-card-caption"><span className="online-dot"></span><div><b>Care starts here</b><small>Meet your dental team</small></div><HeartPulse color="#0f9b8e"/></div></div><div className="floating-note"><span className="note-icon"><CalendarDays/></span><div><b>Easy booking</b><small>Choose a time that works</small></div><Check className="note-check"/></div><div className="floating-rating">★★★★★ <span>4.9 / 5 patient experience</span></div></div></div></section>
 <section className="stats-strip"><div className="container stats-grid"><div><b>{doctors.length}+</b><span>Specialist doctors</span></div><div><b>6</b><span>Dental specialties</span></div><div><b>24/7</b><span>Online access</span></div><div><b>100%</b><span>Patient focused</span></div></div></section>
 <section className="section container"><div className="section-heading centered"><span className="eyebrow">HOW IT WORKS</span><h2>Dental care, without the hassle</h2><p>Three simple steps to getting the care you need.</p></div><div className="steps-grid"><Step n="01" icon={<Search/>} title="Find your doctor" desc="Browse experienced dental specialists and choose the right fit for your smile."/><Step n="02" icon={<CalendarDays/>} title="Book a visit" desc="Pick a convenient date and time, and tell us what brings you in."/><Step n="03" icon={<HeartPulse/>} title="Get the care" desc="Track your appointment and stay connected with your care journey."/></div></section>
 <section className="specialty-band"><div className="container specialty-inner"><div><span className="eyebrow light">CARE FOR EVERY STAGE</span><h2>Explore our specialties</h2><p>Start with the kind of care you need.</p></div><div className="specialty-chips">{['General Dentist','Orthodontist','Endodontist','Periodontist','Pediatric Dentist','Oral Surgeon'].map((s,i)=><button key={s} onClick={()=>{setQuery('');setSpecialty(s);go('doctors')}}><span>{['✦','↗','◉','＋','☺','✚'][i]}</span>{s}<ArrowRight size={14}/></button>)}</div></div></section>
 <section className="section container cta-row"><div><span className="eyebrow">READY WHEN YOU ARE</span><h2>Your next step to better health starts here.</h2></div><button className="btn primary" onClick={()=>go('doctors')}>Browse all doctors <ArrowRight size={17}/></button></section></>
}
function Step({n,icon,title,desc}){return <div className="step-card"><div className="step-top"><span>{n}</span><div>{icon}</div></div><h3>{title}</h3><p>{desc}</p></div>}
function DoctorCard({doctor,onBook}){return <article className="doctor-card"><div className="doctor-card-top"><div className="doctor-avatar">{doctor.name.split(' ').slice(-1)[0][0]}{doctor.name.split(' ')[1]?.[0]}</div><span className="rating">★ {doctor.rating}</span></div><h3>{doctor.name}</h3><span className="specialty-label">{doctor.specialty}</span><p className="doctor-about">{doctor.about}</p><div className="doctor-meta"><span><Stethoscope size={15}/>{doctor.experience} years experience</span><span><Clock size={15}/>{doctor.available}</span></div><div className="doctor-card-bottom"><div><small>Consultation fee</small><b>{money(doctor.fee)}</b></div><button className="btn primary small" onClick={onBook}>Book visit <ArrowRight size={15}/></button></div></article>}
function Auth({mode,setMode,onLogin,onRegister,doctors=[]}) {
  const [name,setName] = useState('');
  const [email,setEmail] = useState('patient@carebook.com');
  const [password,setPassword] = useState('patient123');

  return (
    <section className="auth-wrap">
      <div className="auth-art">
        <div className="auth-art-inner">
          <span className="eyebrow light">WELCOME TO CAREBOOK DENTAL</span>
          <h2>A healthy smile starts with the right care.</h2>
          <p>Find your dentist, book visits and manage your dental appointments in one place.</p>
          <div className="auth-art-icon">
            <HeartPulse size={68}/>
          </div>
        </div>
      </div>

      <div className="auth-panel">
        <div className="auth-form">
          <span className="eyebrow">
            {mode==='login'?'WELCOME BACK':'GET STARTED'}
          </span>

          <h1>
            {mode==='login'?'Log in to CareBook':'Create your account'}
          </h1>

          <p>
            {mode==='login'
              ?'Access your appointments and dashboard.'
              :'Register as a patient to book appointments.'}
          </p>

          <form onSubmit={e=>{
            e.preventDefault();
            mode==='login'
              ?onLogin(email,password)
              :onRegister(name,email,password);
          }}>
            {mode==='register' && (
              <label>
                Full name
                <input
                  required
                  value={name}
                  onChange={e=>setName(e.target.value)}
                  placeholder="Your full name"
                />
              </label>
            )}

            <label>
              Email address
              <input
                required
                type="email"
                value={email}
                onChange={e=>setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </label>

            <label>
              Password
              <input
                required
                type="password"
                minLength="6"
                value={password}
                onChange={e=>setPassword(e.target.value)}
                placeholder="Enter your password"
              />
            </label>

            <button className="btn primary full" type="submit">
              {mode==='login'?'Log in':'Create account'}
              <ArrowRight size={17}/>
            </button>
          </form>

          <div className="auth-switch">
            {mode==='login'
              ?"Don't have an account?"
              :"Already have an account?"}

            <button onClick={()=>
              setMode(mode==='login'?'register':'login')
            }>
              {mode==='login'?'Register':'Log in'}
            </button>
          </div>

          <div className="demo-box">
            <b>Demo accounts</b>

            <button onClick={()=>{
              setEmail('patient@carebook.com');
              setPassword('patient123');
            }}>
              Patient
              <span>patient@carebook.com / patient123</span>
            </button>

            {doctors.map(d=>{
              const doctorName = d.name.replace(/^Dr\.?\s*/i,'').trim();

              const firstName = doctorName
                .split(/\s+/)[0]
                .toLowerCase()
                .replace(/[^a-z]/g,'');

              const emailName = doctorName
                .toLowerCase()
                .replace(/[^a-z0-9]+/g,'.')
                .replace(/^\.|\.$/g,'');

              const doctorEmail = d.id==='d1'
                ?'doctor@carebook.com'
                :`${emailName}@carebook.com`;

              const doctorPassword = d.id==='d1'
                ?'doctor123'
                :`${firstName}123`;

              return (
                <button key={d.id} onClick={()=>{
                  setEmail(doctorEmail);
                  setPassword(doctorPassword);
                }}>
                  {d.name}
                  <span>{doctorEmail} / {doctorPassword}</span>
                </button>
              );
            })}

            <button onClick={()=>{
              setEmail('admin@carebook.com');
              setPassword('admin123');
            }}>
              Admin
              <span>admin@carebook.com / admin123</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}function BookingModal({doctor,onClose,onBook}){const [date,setDate]=useState(today());const [time,setTime]=useState('10:00 AM');const [reason,setReason]=useState('');return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><div className="modal"><div className="modal-head"><div><span className="eyebrow">NEW APPOINTMENT</span><h2>Book a consultation</h2></div><button className="icon-btn" onClick={onClose}><X/></button></div><div className="booking-doctor"><div className="doctor-avatar">{doctor.name.split(' ').slice(-1)[0][0]}{doctor.name.split(' ')[1]?.[0]}</div><div><b>{doctor.name}</b><span>{doctor.specialty} · {doctor.experience} years experience</span></div><strong>{money(doctor.fee)}</strong></div><form onSubmit={e=>{e.preventDefault();onBook(doctor.id,date,time,reason)}}><label>Appointment date<input required type="date" min={today()} value={date} onChange={e=>setDate(e.target.value)}/></label><label>Preferred time<select value={time} onChange={e=>setTime(e.target.value)}>{['09:00 AM','10:00 AM','11:00 AM','12:00 PM','02:00 PM','03:00 PM','04:00 PM','05:00 PM'].map(t=><option>{t}</option>)}</select></label><label>Reason for visit<textarea value={reason} onChange={e=>setReason(e.target.value)} placeholder="Briefly describe your concern..." rows="3"/></label><button className="btn primary full" type="submit">Confirm appointment <ArrowRight size={17}/></button></form><p className="fine-print">Your appointment will be marked as pending until confirmed by the clinic.</p></div></div>}
function DashboardHeader({eyebrow,title,desc,children}){return <div className="dash-header"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{desc}</p></div>{children}</div>}
function Status({status}){return <span className={'status '+status.toLowerCase()}>{status}</span>}
function PatientDashboard({current,appointments,doctorById,onCancel,go}){const upcoming=appointments.filter(a=>a.status!=='Cancelled');return <section className="section container dashboard"><DashboardHeader eyebrow="PATIENT PORTAL" title={`Hello, ${current.name.split(' ')[0]}`} desc="Here’s an overview of your care and upcoming visits."><button className="btn primary" onClick={()=>go('doctors')}><Plus size={17}/> Book appointment</button></DashboardHeader><div className="metric-grid"><Metric icon={<CalendarDays/>} label="Total appointments" value={appointments.length}/><Metric icon={<Clock/>} label="Upcoming / active" value={upcoming.length}/><Metric icon={<Check/>} label="Confirmed visits" value={appointments.filter(a=>a.status==='Confirmed').length}/></div><div className="panel"><div className="panel-heading"><div><h2>My appointments</h2><p>Keep track of your scheduled consultations.</p></div></div><AppointmentTable appointments={appointments} doctorById={doctorById} actions={a=>a.status!=='Cancelled'&&<button className="table-action danger" onClick={()=>onCancel(a.id)}>Cancel</button>}/></div></section>}
function DoctorDashboard({current,appointments,doctor,onUpdate}){return <section className="section container dashboard"><DashboardHeader eyebrow="DOCTOR PORTAL" title={`Welcome, ${current.name}`} desc="Review your patient requests and manage your appointment schedule."/><div className="metric-grid"><Metric icon={<CalendarDays/>} label="Total requests" value={appointments.length}/><Metric icon={<Clock/>} label="Pending" value={appointments.filter(a=>a.status==='Pending').length}/><Metric icon={<Check/>} label="Confirmed" value={appointments.filter(a=>a.status==='Confirmed').length}/></div><div className="panel"><div className="panel-heading"><div><h2>Appointment requests</h2><p>{doctor?.specialty||'Your'} consultation schedule.</p></div></div><AppointmentTable appointments={appointments} doctorById={()=>doctor} actions={a=><div className="action-group">{a.status==='Pending'&&<><button className="table-action success" onClick={()=>onUpdate(a.id,'Confirmed')}>Confirm</button><button className="table-action danger" onClick={()=>onUpdate(a.id,'Cancelled')}>Decline</button></>}{a.status==='Confirmed'&&<button className="table-action" onClick={()=>onUpdate(a.id,'Completed')}>Mark complete</button>}</div>}/></div></section>}
function Metric({icon,label,value}){return <div className="metric"><div>{icon}</div><span>{label}</span><b>{value}</b></div>}
function AppointmentTable({appointments,doctorById,actions}){if(!appointments.length)return <div className="empty compact"><CalendarDays size={28}/><h3>No appointments yet</h3><p>When appointments are booked, they’ll appear here.</p></div>;return <div className="table-scroll"><table><thead><tr><th>Patient</th><th>Doctor</th><th>Date & time</th><th>Reason</th><th>Status</th><th>Action</th></tr></thead><tbody>{appointments.map(a=>{const d=doctorById(a.doctorId);return <tr key={a.id}><td><b>{a.patientName}</b></td><td>{d?.name||'Doctor unavailable'}<small>{d?.specialty}</small></td><td>{a.date}<small>{a.time}</small></td><td>{a.reason||'—'}</td><td><Status status={a.status}/></td><td>{actions(a)}</td></tr>})}</tbody></table></div>}
function PatientDirectory({users}){const patients=users.filter(u=>u.role==='patient');if(!patients.length)return <div className="empty compact"><Users size={28}/><h3>No patients registered yet</h3><p>New patient registrations will appear here.</p></div>;return <div className="table-scroll"><table><thead><tr><th>Patient name</th><th>Email address</th><th>Patient ID</th><th>Account type</th></tr></thead><tbody>{patients.map(p=><tr key={p.id}><td><b>{p.name}</b></td><td>{p.email}</td><td>{p.id}</td><td><span className="status confirmed">Patient</span></td></tr>)}</tbody></table></div>}
function AdminDashboard({doctors,appointments,users,doctorById,onAdd,onRemove,onUpdate}){const [showAdd,setShowAdd]=useState(false);const [name,setName]=useState('');const [specialty,setSpecialty]=useState('General Dentist');const [experience,setExperience]=useState('5');const [fee,setFee]=useState('500');const [about,setAbout]=useState('');const [location,setLocation]=useState('CareBook Dental Clinic, Pune');return <section className="section container dashboard"><DashboardHeader eyebrow="ADMINISTRATION" title="Admin dashboard" desc="Manage your dental specialists and oversee patient appointments."><button className="btn primary" onClick={()=>setShowAdd(!showAdd)}><Plus size={17}/> Add doctor</button></DashboardHeader><div className="metric-grid"><Metric icon={<Stethoscope/>} label="Active doctors" value={doctors.length}/><Metric icon={<Users/>} label="Registered patients" value={users.filter(u=>u.role==='patient').length}/><Metric icon={<ClipboardList/>} label="All appointments" value={appointments.length}/></div>{showAdd&&<div className="panel add-panel"><div className="panel-heading"><div><h2>Add a dentist</h2><p>New dental specialists are immediately available in Find dentists.</p></div><button className="icon-btn" onClick={()=>setShowAdd(false)}><X/></button></div><form className="add-doctor-form" onSubmit={e=>{e.preventDefault();onAdd({name,specialty,experience:Number(experience),fee:Number(fee),rating:5,about,location,available:'Mon–Fri'});setName('');setAbout('');setShowAdd(false)}}><label>Dentist name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Dr. Full Name"/></label><label>Specialty<select value={specialty} onChange={e=>setSpecialty(e.target.value)}>{dentalSpecialties.map(s=><option key={s}>{s}</option>)}</select></label><label>Experience (years)<input required type="number" min="0" value={experience} onChange={e=>setExperience(e.target.value)}/></label><label>Fee (₹)<input required type="number" min="0" value={fee} onChange={e=>setFee(e.target.value)}/></label><label className="span-two">Clinic / location<input value={location} onChange={e=>setLocation(e.target.value)}/></label><label className="span-two">About the doctor<textarea required rows="2" value={about} onChange={e=>setAbout(e.target.value)} placeholder="Short doctor profile..."/></label><div className="span-two"><button className="btn primary" type="submit">Save doctor <Check size={16}/></button></div></form></div>}<div className="panel"><div className="panel-heading"><div><h2>Dental specialist directory</h2><p>{doctors.length} dental specialists currently listed.</p></div></div><div className="admin-doctor-list">{doctors.map(d=><div className="admin-doctor" key={d.id}><div className="doctor-avatar small-avatar">{d.name.split(' ').slice(-1)[0][0]}{d.name.split(' ')[1]?.[0]}</div><div className="admin-doctor-info"><b>{d.name}</b><span>{d.specialty} · {d.experience} years · {money(d.fee)}</span></div><button className="table-action danger" onClick={()=>onRemove(d.id)}><Trash2 size={14}/> Remove</button></div>)}</div></div><div className="panel"><div className="panel-heading"><div><h2>Registered patients</h2><p>{users.filter(u=>u.role==='patient').length} patient accounts in the system.</p></div></div><PatientDirectory users={users}/></div><div className="panel"><div className="panel-heading"><div><h2>All appointments</h2><p>Admin overview of every patient booking.</p></div></div><AppointmentTable appointments={appointments} doctorById={doctorById} actions={a=><select className="status-select" value={a.status} onChange={e=>onUpdate(a.id,e.target.value)}><option>Pending</option><option>Confirmed</option><option>Completed</option><option>Cancelled</option></select>}/></div></section>}
export default App;
