import test from 'node:test';
import assert from 'node:assert/strict';
import {firm} from '../src/config/firm.js';
import {Role} from '../src/core/access.js';
import {mockRepositories} from '../src/core/repositories.js';
import {portalService} from '../src/core/services.js';

function memory() {
  const data=new Map();
  return {
    getItem:key=>data.get(key)??null,
    setItem:(key,value)=>data.set(key,value),
    removeItem:key=>data.delete(key),
  };
}
function demo(config=firm,storage=memory()) {
  return portalService(config,mockRepositories(config,storage));
}

test('public access, identity validation and logout', async()=>{
  const service=demo();
  assert.deepEqual((await service.snapshot()).pages,[]);
  await assert.rejects(service.login('unknown'));
  await assert.rejects(service.setAdmin('mira',true));
  await service.login(firm.owner.id);
  assert.equal((await service.snapshot()).pages.length,10);
  await service.logout();
  assert.equal((await service.snapshot()).user.role,Role.PUBLIC);
});

test('owner is permanent and delegated admins cannot change permissions',async()=>{
  const storage=memory();
  const service=demo(firm,storage);
  await service.login(firm.owner.id);
  await assert.rejects(service.setAdmin(firm.owner.id,false));
  await service.setAdmin('mira',true);
  await service.login('mira');
  const delegate=await demo(firm,storage).snapshot();
  assert.equal(delegate.user.role,Role.ASSOCIATE);
  assert.equal(delegate.user.isAdmin,true);
  assert.equal(delegate.canGrant,false);
  await assert.rejects(service.setAdmin('rohan',true));
  await assert.rejects(service.setAdmin('mira',false));
  await service.login(firm.owner.id);
  await service.setAdmin('mira',false);
  await service.login('mira');
  assert.equal((await service.snapshot()).user.isAdmin,false);
  assert.equal((await service.snapshot()).pages.some(p=>p.id==='associates'),false);
});

test('sessions and admin grants stay within the firm',async()=>{
  const storage=memory();
  const one=demo(firm,storage);
  const two=demo({...firm,firmId:'another-demo'},storage);
  await one.login(firm.owner.id);
  await one.setAdmin('rohan',true);
  assert.equal((await two.snapshot()).user.role,Role.PUBLIC);
  await two.login('rohan');
  assert.equal((await two.snapshot()).user.isAdmin,false);
  assert.equal((await one.snapshot()).user.id,firm.owner.id);
});

test('feature switches override access including owner actions',async()=>{
  const configured=demo({...firm,features:{...firm.features,associates:false,reports:false}});
  await configured.login(firm.owner.id);
  assert.equal((await configured.snapshot()).pages.some(p=>['associates','reports'].includes(p.id)),false);
  await assert.rejects(configured.setAdmin('kavya',true));
  const disabled=demo({...firm,features:{...firm.features,portal:false}});
  await assert.rejects(disabled.login(firm.owner.id));
});
test('Arjun has standard access and three demo assignments',async()=>{
  const service=demo();
  await service.login('arjun');
  const {user,records,canGrant}=await service.snapshot();
  assert.equal(user.role,Role.ASSOCIATE);
  assert.equal(user.isAdmin,false);
  assert.equal(canGrant,false);
  const mine=records.filter(m=>m.assigneeId===user.id);
  assert.deepEqual(mine.map(m=>m.id),['DEMO-111','DEMO-112','DEMO-113']);
  assert.equal(mine.filter(m=>m.hearing).length,2);
  assert.equal(mine.filter(m=>m.pendingReview).length,1);
});
