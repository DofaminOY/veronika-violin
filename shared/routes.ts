import { languages, services, validLanguage, type Language } from "./content.js";
export const publicSegments=["","about","services",...services.map(s=>"services/"+s),"gallery/photos","gallery/videos","repertoire","testimonials","faq","contact","impressum","privacy"];
export const publicRoutes=languages.flatMap(l=>publicSegments.map(s=>"/"+l+(s?"/"+s:"")));
export const getLanguage=(pathname:string):Language=>{const s=pathname.split("/")[1];return validLanguage(s)?s:"de"};
export const localizedPath=(l:Language,path="")=>"/"+l+(path?"/"+path.replace(/^\//,""):"");
export const switchLanguage=(pathname:string,l:Language)=>localizedPath(l,pathname.split("/").slice(2).join("/"));
