import { useAdminLanguage } from "./AdminLanguageProvider";
export function useStudioText() {
 const {language,t}=useAdminLanguage();
 return {language,tr:(key:string)=>t(key) ?? key};
}
