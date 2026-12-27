import React,{useState} from 'react';
import {demoArticles} from './demoArticles';
import {Role} from '../core/access';

const upcoming=records=>records.filter(m=>m.hearing).sort((a,b)=>a.hearing.start.localeCompare(b.hearing.start));
const active=records=>records.filter(m=>m.stage!=='Closed');
const when=m=>new Date(m.hearing.start).toLocaleString('en-IN',{weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
const assigned=(users,m)=>users.find(u=>u.id===m.assigneeId)?.name || 'Unassigned';
const enabled=(state,id)=>state.pages.some(p=>p.id===id);

function Row({title,detail,value}) {
  return <div className="qp-row"><span>{title}<small>{detail}</small></span><strong>{value}</strong></div>;
}

export function Overview({state}) {
  const schedule=upcoming(state.records);
  const stats=[
    ['cases','Active cases',active(state.records).length],
    ['hearings','Upcoming hearings',schedule.length],
    ['articles','Sample articles',demoArticles.length],
    ['approvals','Pending reviews',reviews(state).length],
  ];
  return <>
    <div className="qp-stats">
      {stats.filter(([id])=>enabled(state,id)).map(([id,title,count])=>
        <a href={'#'+id} className="qp-panel" key={id}><strong>{count}</strong>{title}</a>)}
    </div>
    {enabled(state,'hearings') && schedule.length>0 && <section className="qp-panel">
      <h2>Next hearings</h2>
      {schedule.slice(0,3).map(m=><Row key={m.id} title={m.title} detail={m.hearing.venue+' · '+assigned(state.users,m)} value={when(m)}/>)}
    </section>}
  </>;
}

function Matters({state,calendar}) {
  const [mine,setMine]=useState(false);
  const [search,setSearch]=useState('');
  const list=calendar?upcoming(state.records):state.records;
  const visible=list.filter(m=>(!mine||m.assigneeId===state.user.id) &&
    [m.id,m.title,m.category,m.stage,m.hearing?.venue,assigned(state.users,m)].join(' ').toLowerCase().includes(search.trim().toLowerCase()));
  return <>
    <div className="qp-filters">
      <input type="search" placeholder="Search demo records" aria-label="Search demo records" value={search} onChange={e=>setSearch(e.target.value)}/>
      <label><input type="checkbox" checked={mine} onChange={e=>setMine(e.target.checked)}/> My assignments</label>
    </div>
    <p>{visible.length} of {list.length} {calendar?'hearings · local time':'fictional cases'}</p>
    {visible.map(m=><details className="qp-story" key={m.id}>
      <summary><small>{calendar?when(m):m.id}</small><strong>{m.title}</strong>
        <small>{calendar?m.hearing.venue:m.stage} · {assigned(state.users,m)}</small></summary>
      <p>{m.id} · {m.category} · {m.stage}</p>
      <p>{m.task}</p>
      {m.hearing && <p>{when(m)} · {m.hearing.venue}</p>}
    </details>)}
    {!visible.length && <p>No matches. Clear the search or show all assignments.</p>}
  </>;
}

function reviews(state) {
  return [
    ...(enabled(state,'articles')?demoArticles.slice(0,2).map(a=>({title:a.en.title,detail:'Article draft · Editorial review'})):[]),
    ...(enabled(state,'cases')?active(state.records).filter(m=>m.pendingReview).map(m=>({title:m.task,detail:m.id+' · '+assigned(state.users,m)})):[]),
  ];
}

export function DemoWorkspace({state,page,firm}) {
  const {records,users}=state;
  const cases=enabled(state,'cases')?records:[];
  const hearings=enabled(state,'hearings')?upcoming(records):[];
  const team=users.filter(u=>u.role===Role.ASSOCIATE);
  const views={
    cases:()=> <Matters state={state}/>,
    hearings:()=> <Matters state={state} calendar/>,
    approvals:()=> <><h2>Sample review queue</h2>{reviews(state).map(r=><Row key={r.title} {...r} value="Pending"/> )}</>,
    workload:()=>team.map(u=><Row key={u.id} title={u.name}
      detail={hearings.filter(m=>m.assigneeId===u.id).length+' upcoming hearings'}
      value={active(cases).filter(m=>m.assigneeId===u.id).length+' active cases'}/>),
    reports:()=> <>
      <h2>Case activity</h2>
      <Row title="Total cases" value={cases.length}/>
      {[...new Set(cases.map(m=>m.stage))].map(stage=><Row key={stage} title={stage} value={cases.filter(m=>m.stage===stage).length}/>)}
      <Row title="Hearings scheduled" value={hearings.length}/>
    </>,
    audit:()=> <>
      <h2>Illustrative activity history</h2>
      <p>Fictional events for preview only. User actions are not logged here.</p>
      {cases.filter(m=>m.sampleActivity).map((m,i)=><Row key={m.id} title={m.id+' · '+m.title} detail={assigned(users,m)+' · '+m.stage} value={i+1+' day'+(i?'s':'')+' ago'}/>)}
    </>,
    settings:()=> <>
      <h2>Demo workspace settings</h2>
      <Row title="Firm" value={firm.name}/>
      <Row title="Languages" value={firm.languages.join(', ').toUpperCase()}/>
      <Row title="Time zone" value={Intl.DateTimeFormat().resolvedOptions().timeZone}/>
      <Row title="Session storage" value="Local browser"/>
      <Row title="Enabled features" value={Object.values(firm.features).filter(Boolean).length}/>
    </>,
  };
  return <section className="qp-panel"><p>Read-only demo · Sample data</p>{views[page.id]()}</section>;
}
