import {Role} from './access.js';

/** @typedef {{firmId:string,id:string,name:string,role:string,isAdmin:boolean}} Staff */
/** @typedef {{firmId:string,userId:string|null}} Session */

// Ownership comes exclusively from firm configuration. Only delegate IDs persist.
export function staffDirectory(firm, delegates) {
  const {firmId,owner,associates} = firm;
  return [
    {...owner,firmId,role:Role.PRINCIPAL_ADVOCATE,isAdmin:true},
    ...associates.map(person=>({
      ...person,firmId,role:Role.ASSOCIATE,isAdmin:delegates.includes(person.id),
    })),
  ];
}

export function publicUser(firmId) {
  return {firmId,id:null,role:Role.PUBLIC,isAdmin:false};
}
