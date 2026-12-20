const apps=[];export function initializeApp(c){const a={options:c,name:'[DEFAULT]'};apps.push(a);return a}
export const getApps=()=>apps;export const getApp=()=>apps[0];
