// Offsets keep the read-only demonstration calendar current on each visit.
const examples = [
  ['Shared driveway access','Civil','Evidence','Review the entrance map and photographs',1,'10:30','Civil Court A'],
  ['Delayed appliance replacement','Consumer','Notice','Compare the invoice with the replacement offer',2,'11:15','Consumer Forum B'],
  ['School holiday schedule','Family','Mediation','Prepare a calendar of school holidays',3,'14:00','Mediation Room 2'],
  ['Warehouse lease renewal','Property','Arguments','Compare both versions of the renewal clause',5,'10:00','Civil Court B'],
  ['Disputed marketplace listing','Cyber','Evidence','Organise the sample listing screenshots',7,'12:30','Courtroom 4'],
  ['Missing bicycle report','Criminal','Review','Check the fictional witness timeline',8,'15:00','Courtroom 3'],
  ['Print order delivery','Contract','Mediation','Compare the quotation and delivery record',10,'11:00','Mediation Room 1'],
  ['Library membership policy','Constitutional','Drafting','Summarise the sample policy changes'],
  ['Community hall booking','Civil','Closed','Settlement recorded'],
  ['Refund for cancelled workshop','Consumer','Closed','Refund confirmed'],
  ['Apartment deposit dispute','Civil','Evidence','Compare the move-out checklist and deposit statement',4,'11:30','Civil Court A'],
  ['Cancelled travel booking','Consumer','Mediation','Prepare a summary of the sample refund offers',9,'14:30','Mediation Room 2'],
  ['Studio equipment rental','Contract','Drafting','Prepare a draft inventory schedule'],
];

export function demoMatters(firm, today = new Date()) {
  const team = firm.associates.length ? firm.associates : [firm.owner];
  return examples.map(([title,category,stage,task,offset,time,venue],i)=>{
    const id='DEMO-'+(101+i);
    const assigneeId=(team.find(person=>firm.demoAssignments?.[person.id]?.includes(101+i)) ?? team[i%team.length]).id;
    let hearing=null;
    if (offset) {
      const date=new Date(today);
      date.setDate(date.getDate()+offset);
      date.setHours(...time.split(':').map(Number),0,0);
      hearing={firmId:firm.firmId,caseId:id,venue,start:date.toISOString()};
    }
    return {firmId:firm.firmId,id,title,category,stage,task,assigneeId,hearing,
      pendingReview:[101,102,113].includes(101+i),sampleActivity:[101,102,103,104,105,111].includes(101+i)};
  });
}
