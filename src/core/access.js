export const Role = Object.freeze({
  PUBLIC:'PUBLIC', PRINCIPAL_ADVOCATE:'PRINCIPAL_ADVOCATE', ASSOCIATE:'ASSOCIATE',
});

export const Access = Object.freeze({ STAFF:'staff', ADMIN:'admin', GRANT:'grant' });

export const modules = [
  ['dashboard','Dashboard',Access.STAFF],
  ['articles','Articles & Blogs',Access.STAFF],
  ['cases','Case Management',Access.STAFF],
  ['hearings','Hearing Calendar',Access.STAFF],
  ['approvals','Approvals',Access.ADMIN],
  ['associates','Associates',Access.ADMIN],
  ['workload','Workload Management',Access.ADMIN],
  ['reports','Reports',Access.ADMIN],
  ['audit','Audit History',Access.ADMIN],
  ['settings','Settings',Access.ADMIN],
].map(([id,label,access])=>({id,label,access}));

export function can(firm, user, access) {
  if (!firm.features.portal || user?.firmId !== firm.firmId) return false;
  const principal = user.role === Role.PRINCIPAL_ADVOCATE && user.id === firm.owner.id;
  const associate = user.role === Role.ASSOCIATE && firm.associates.some(a=>a.id===user.id);
  switch (access) {
    case Access.STAFF: return principal || associate;
    case Access.ADMIN: return principal || (associate && user.isAdmin === true);
    case Access.GRANT: return principal && firm.features.associates;
    default: return false;
  }
}

export function availableModules(firm, user) {
  return modules.filter(item=>firm.features[item.id] && can(firm,user,item.access));
}
