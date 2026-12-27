import {staffDirectory} from './models.js';
import {demoMatters} from './demoMatters.js';

/**
 * Async adapter boundary. A REST adapter should derive identity from a server
 * session and authorize every request, including changes to delegated access.
 * @typedef {Object} StaffRepository
 * @property {()=>Promise<import('./models.js').Staff[]>} list
 * @property {(userId:string,isAdmin:boolean)=>Promise<void>} setAdmin
 * @typedef {Object} SessionRepository
 * @property {()=>Promise<import('./models.js').Session>} current
 * @property {(userId:string)=>Promise<void>} login
 * @property {()=>Promise<void>} logout
 */

/** @returns {{staff:StaffRepository,session:SessionRepository,matters:{list:()=>Promise<ReturnType<typeof demoMatters>>}}} */
export function mockRepositories(firm, storage) {
  const {firmId} = firm;
  const prefix = 'quaricorn:demo:v1:'+firmId+':';
  function delegates() {
    try {
      const ids = JSON.parse(storage.getItem(prefix+'admins'));
      return Array.isArray(ids) ? ids : [];
    } catch (error) {
      if (error instanceof SyntaxError) return [];
      throw error;
    }
  }
  return {
    matters: {
      async list() { return demoMatters(firm); },
    },
    staff: {
      async list() { return staffDirectory(firm,delegates()); },
      async setAdmin(id,enabled) {
        if (id===firm.owner.id || !firm.associates.some(a=>a.id===id)) throw Error('Invalid associate');
        const ids = new Set(delegates());
        if (enabled) ids.add(id);
        else ids.delete(id);
        storage.setItem(prefix+'admins',JSON.stringify([...ids]));
      },
    },
    session: {
      async current() { return {firmId,userId:storage.getItem(prefix+'user')}; },
      async login(id) { storage.setItem(prefix+'user',id); },
      async logout() { storage.removeItem(prefix+'user'); },
    },
  };
}
