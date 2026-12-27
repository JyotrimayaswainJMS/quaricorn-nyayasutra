import React, {useEffect,useMemo,useState} from 'react';
import {LayoutDashboard,Newspaper,BriefcaseBusiness,CalendarDays,ClipboardCheck,
  Users,ChartNoAxesColumn,ChartPie,History,Settings,Menu,X,LogOut,ArrowRight,ShieldCheck} from 'lucide-react';
import {Role} from '../core/access';
import {mockRepositories} from '../core/repositories';
import {portalService} from '../core/services';
import './portal.css';
import ArticleLibrary from './ArticleLibrary';
import Copyright from '../components/Copyright';
import {DemoWorkspace,Overview} from './DemoWorkspace';

const icons = {dashboard:LayoutDashboard,articles:Newspaper,cases:BriefcaseBusiness,
  hearings:CalendarDays,approvals:ClipboardCheck,associates:Users,workload:ChartNoAxesColumn,
  reports:ChartPie,audit:History,settings:Settings};

function profile(user) {
  if (user.role===Role.PRINCIPAL_ADVOCATE) return 'Principal Advocate · Owner';
  return user.isAdmin ? 'Associate · Admin' : 'Associate';
}

function Brand({firm,home}) {
  return <a className="qp-brand" href={home}>
    <img src={firm.logo} width="58" alt=""/><strong>{firm.name}</strong>
  </a>;
}

function DemoNotice() {
  return <div className="qp-notice">Demonstration only · Simulated security · No real client data</div>;
}

function Login({firm,home,users,login,busy}) {
  return <main className="qp-login">
    <div className="qp-panel">
      <Brand firm={firm} home={home}/>
      <h1>Staff Login</h1>
      <p>Choose a demo profile to enter the portal. Anyone can switch profiles on this device.</p>
      <DemoNotice/>
      {users.map(person=><button className="qp-person" disabled={busy} key={person.id} onClick={()=>login(person.id)}>
        <span className="qp-avatar">{person.name[0]}</span>
        <span>{person.name}<small>{profile(person)}</small></span><ArrowRight size={18}/>
      </button>)}
      <a className="qp-back" href={home}>Return to public website</a>
      <footer className="qp-copyright"><Copyright name={firm.name}/></footer>
    </div>
  </main>;
}

function Dashboard({state}) {
  const {user,users,pages}=state;
  const associates=users.filter(p=>p.role===Role.ASSOCIATE);
  return <>
    <div className="qp-welcome">
      <small>STAFF WORKSPACE</small>
      <h2>Welcome, {user.name}</h2>
      <p>{profile(user)} · {pages.length} available sections</p>
    </div>
    <Overview state={state}/>
    <div className="qp-grid">
      <article className="qp-panel"><h2>Your access</h2>
        <p>{state.canGrant?'You can manage associate admin access.':user.isAdmin?'You have delegated admin access. Only the owner can change permissions.':'You have standard staff access.'}</p>
        <strong>{associates.length} demo associates</strong>
      </article>
      <article className="qp-panel"><h2>Workspace links</h2>
        {pages.filter(p=>p.id!=='dashboard').map(p=>
          <a key={p.id} className="qp-row" href={'#'+p.id}>{p.label}<ArrowRight size={16}/></a>)}
      </article>
    </div>
  </>;
}

function Permissions({state,change,busy}) {
  return <section className="qp-panel">
    <h2>Admin permissions</h2>
    <p>Only the principal advocate can grant or revoke admin access. The associate role stays the same.</p>
    {state.users.map(person=><div className="qp-row" key={person.id}>
      <span>{person.name}<small>{profile(person)}</small></span>
      {person.role===Role.PRINCIPAL_ADVOCATE ? <strong>Permanent admin</strong> :
        state.canGrant && <button disabled={busy} onClick={()=>change(person.id,!person.isAdmin)}>
          {person.isAdmin?'Revoke admin':'Grant admin'}<span className="qp-sr"> for {person.name}</span>
        </button>}
    </div>)}
  </section>;
}

function Workspace({page,state,change,busy,firm}) {
  if (!page) return <div className="qp-panel">This section is unavailable for your profile. Choose an available section in the menu.</div>;
  if (page.id==='dashboard') return <Dashboard state={state}/>;
  if (page.id==='articles') return <ArticleLibrary languages={firm.languages}/>;
  if (page.id==='associates') return <Permissions state={state} change={change} busy={busy}/>;
  return <DemoWorkspace key={page.id} page={page} state={state} firm={firm}/>;
}

export default function Portal({firm,home}) {
  const service=useMemo(()=>portalService(firm,mockRepositories(firm,window.localStorage)),[firm]);
  const [state,setState]=useState(null);
  const [route,setRoute]=useState(location.hash.slice(1));
  const [open,setOpen]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState(false);

  useEffect(()=>{
    document.title='Staff demo | '+firm.name;
    function navigate(){setRoute(location.hash.slice(1));setOpen(false);window.scrollTo(0,0);}
    function refresh(){service.snapshot().then(setState).catch(()=>setError(true));}
    function escape(e){if(e.key==='Escape')setOpen(false);}
    refresh();
    window.addEventListener('hashchange',navigate);
    window.addEventListener('storage',refresh);
    window.addEventListener('pageshow',refresh);
    window.addEventListener('keydown',escape);
    return ()=>{
      window.removeEventListener('hashchange',navigate);
      window.removeEventListener('storage',refresh);
      window.removeEventListener('pageshow',refresh);
      window.removeEventListener('keydown',escape);
    };
  },[service,firm]);

  async function run(action,reset=false) {
    setBusy(true);
    try {
      await action();
      const next=await service.snapshot();
      if (reset) {
        history.replaceState(null,'',location.pathname+location.search);
        setRoute('');
        setOpen(false);
        window.scrollTo(0,0);
      }
      setState(next);
    } catch { setError(true); }
    finally { setBusy(false); }
  }
  if (error) return <p role="alert">Demo access could not be verified. Check browser storage and reload. <a href={home}>Public website</a></p>;
  if (!state) return <p>Opening staff demo…</p>;
  const {user,users,pages}=state;
  const page=route ? pages.find(p=>p.id===route) : pages[0];
  const login=id=>run(()=>service.login(id),true);
  if (user.role===Role.PUBLIC) return <div className="qp">
    <Login {...{firm,home,users,login,busy}}/>
  </div>;
  return <div className="qp qp-layout">
    <aside className={open?'qp-side is-open':'qp-side'}>
      <Brand firm={firm} home={home}/>
      <button className="qp-menu" aria-expanded={open} aria-label="Toggle staff menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      <nav aria-label="Staff navigation">
        {pages.map(item=>{
          const Icon=icons[item.id];
          return <a key={item.id} href={'#'+item.id} onClick={()=>setOpen(false)}
            aria-current={item===page?'page':undefined}><Icon size={18}/>{item.label}</a>;
        })}
        <a href={home}>Public website <ArrowRight size={16}/></a>
      </nav>
    </aside>
    <div className="qp-content">
      <header>
        <div><ShieldCheck size={18}/><strong>{profile(user)}</strong></div>
        <label>Demo user
          <select aria-label="Demo user" disabled={busy} value={user.id} onChange={e=>login(e.target.value)}>
            {users.map(u=><option key={u.id} value={u.id}>{u.name}</option>)}
          </select>
        </label>
        <button disabled={busy} onClick={()=>run(service.logout,true)}><LogOut size={16}/>Log out</button>
      </header>
      <DemoNotice/>
      <main>
        <h1>{page?.label || 'Access unavailable'}</h1>
        <Workspace {...{page,state,busy,firm}} change={(id,value)=>run(()=>service.setAdmin(id,value))}/>
      </main>
      <footer className="qp-copyright"><Copyright name={firm.name}/></footer>
    </div>
  </div>;
}
