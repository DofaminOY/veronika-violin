import {configureStore,createSlice,type PayloadAction} from "@reduxjs/toolkit";
import {createApi,fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import {useDispatch,useSelector,type TypedUseSelectorHook} from "react-redux";
import type {SiteDocument,MediaItem,BookingRecord,BookingInput} from "../../shared/content";
export interface InitialState {document:SiteDocument;preview:boolean}
export interface Auth {email:string;csrf:string;twoFactor:boolean}
interface SiteState {document:SiteDocument|null;preview:boolean}
interface StudioState {auth:Auth|null;draft:SiteDocument|null;dirty:boolean}
const site=createSlice({name:"site",initialState:{document:null,preview:false} as SiteState,reducers:{}});
const studio=createSlice({name:"studio",initialState:{auth:null,draft:null,dirty:false} as StudioState,reducers:{
 setAuth(s,a:PayloadAction<Auth|null>){s.auth=a.payload;if(!a.payload){s.draft=null;s.dirty=false}},
 loadDraft(s,a:PayloadAction<SiteDocument>){s.draft=a.payload;s.dirty=false},
 editDraft(s,a:PayloadAction<SiteDocument>){s.draft=a.payload;s.dirty=true},
}});
export const {setAuth,loadDraft,editDraft}=studio.actions;
type StateShape={studio:StudioState};
export const api=createApi({reducerPath:"api",baseQuery:fetchBaseQuery({baseUrl:"/api/",credentials:"same-origin",prepareHeaders:(headers,{getState})=>{const csrf=(getState() as StateShape).studio.auth?.csrf;if(csrf)headers.set("X-CSRF-Token",csrf);return headers}}),tagTypes:["Draft","Bookings","Files","Settings"],endpoints:b=>({
 session:b.query<Auth,void>({query:()=>"admin/session"}),
 login:b.mutation<Auth,{email:string;password:string;code?:string}>({query:body=>({url:"admin/login",method:"POST",body})}),
 logout:b.mutation<{ok:true},void>({query:()=>({url:"admin/logout",method:"POST"})}),
 draft:b.query<SiteDocument,void>({query:()=>"admin/draft",providesTags:["Draft"]}),
 saveDraft:b.mutation<SiteDocument,SiteDocument>({query:body=>({url:"admin/draft",method:"PUT",body}),invalidatesTags:["Draft"]}),
 publish:b.mutation<{ok:true},void>({query:()=>({url:"admin/publish",method:"POST"})}),
 upload:b.mutation<MediaItem,FormData>({query:body=>({url:"admin/media",method:"POST",body}),invalidatesTags:["Files"]}),
 files:b.query<Array<{id:string;filename:string;kind:MediaItem["kind"];size:number;createdAt:string}>,void>({query:()=>"admin/media/files",providesTags:["Files"]}),
 removeFile:b.mutation<{ok:true},string>({query:id=>({url:"admin/media/"+id,method:"DELETE"}),invalidatesTags:["Files"]}),
 booking:b.mutation<{id:string;mailConfigured:boolean},BookingInput>({query:body=>({url:"booking",method:"POST",body})}),
 bookings:b.query<BookingRecord[],void>({query:()=>"admin/bookings",providesTags:["Bookings"]}),
 bookingStatus:b.mutation<BookingRecord,{id:string;status:BookingRecord["status"]}>({query:({id,status})=>({url:"admin/bookings/"+id,method:"PATCH",body:{status}}),invalidatesTags:["Bookings"]}),
 deleteBooking:b.mutation<{ok:true},string>({query:id=>({url:"admin/bookings/"+id,method:"DELETE"}),invalidatesTags:["Bookings"]}),
 settings:b.query<{mailConfigured:boolean;storage:string;production:boolean},void>({query:()=>"admin/settings",providesTags:["Settings"]}),
 setup2fa:b.mutation<{secret:string;qr:string},{password:string}>({query:body=>({url:"admin/security/setup",method:"POST",body})}),
 enable2fa:b.mutation<{ok:true},{code:string}>({query:body=>({url:"admin/security/enable",method:"POST",body})}),
 password:b.mutation<{ok:true},{current:string;next:string;code?:string}>({query:body=>({url:"admin/security/password",method:"POST",body})}),
})});
export const makeStore=(initial:InitialState)=>configureStore({reducer:{site:site.reducer,studio:studio.reducer,[api.reducerPath]:api.reducer},preloadedState:{site:{document:initial.document,preview:initial.preview}},middleware:g=>g().concat(api.middleware)});
export type AppStore=ReturnType<typeof makeStore>;
export type RootState=ReturnType<AppStore["getState"]>;
export const useAppDispatch=()=>useDispatch<AppStore["dispatch"]>();
export const useAppSelector:TypedUseSelectorHook<RootState>=useSelector;
export const selectDocument=(s:RootState)=>s.site.document!;
export function errorCode(e:unknown){if(e&&typeof e==="object"&&"data" in e){const d=(e as {data?:{error?:string}}).data;return d?.error||"REQUEST_FAILED"}return "REQUEST_FAILED"}
