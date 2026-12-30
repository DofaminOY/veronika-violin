import {useEffect,useRef,useState,type CSSProperties} from "react";
import {Image,Film,Music2} from "lucide-react";
import {findMedia,mediaUrl,local,text,mediaDevices,framingFor,type SiteDocument,type Language,type MediaItem} from "../../shared/content";
export function Placeholder({kind="image",label,className=""}:{kind?:"image"|"video"|"audio";label:string;className?:string}){
 const Icon=kind==="video"?Film:kind==="audio"?Music2:Image;
 return <div className={"media-placeholder "+kind+" "+className} role="img" aria-label={label}><div className="strings" aria-hidden="true"><i/><i/><i/><i/></div><div className="placeholder-core"><Icon size={28} strokeWidth={1.2}/><span>{label}</span></div></div>
}
export function mediaStyles(item:MediaItem):CSSProperties{const vars:Record<string,string>={};for(const device of mediaDevices){const f=framingFor(item,device);vars["--media-fit-"+device]=f.fit;vars["--media-pos-"+device]=f.x+"% "+f.y+"%"}return vars as CSSProperties}
export function Media({doc,item,lang,placeholder,hero=false,className=""}:{doc:SiteDocument;item?:MediaItem;lang:Language;placeholder?:string;hero?:boolean;className?:string}){
 const [reduced,setReduced]=useState(true);
 useEffect(()=>{const q=window.matchMedia("(prefers-reduced-motion: reduce)");const update=()=>setReduced(q.matches);update();q.addEventListener("change",update);return()=>q.removeEventListener("change",update)},[]);
 if(!item)return <Placeholder kind={placeholder===text(doc,lang,"videoPlaceholder")?"video":"image"} label={placeholder||text(doc,lang,"photoPlaceholder")} className={className}/>;
 if(item.kind==="video"){const poster=findMedia(doc,item.posterId);return <video className={"media responsive-media "+className} style={mediaStyles(item)} src={mediaUrl(item.id)} poster={poster?mediaUrl(poster.id):undefined} controls={!hero||reduced} muted={hero} autoPlay={hero&&!reduced} loop={hero&&!reduced} playsInline preload="metadata" aria-label={local(item.title,lang)}/>}
 if(item.kind==="audio")return <AudioPlayer item={item} lang={lang}/>;
 return <img className={"media responsive-media "+className} style={mediaStyles(item)} src={mediaUrl(item.id)} alt={local(item.alt,lang)||local(item.title,lang)} loading={hero?"eager":"lazy"} decoding="async" fetchPriority={hero?"high":"auto"}/>;
}
export function AudioPlayer({item,lang}:{item:MediaItem;lang:Language}){
 const ref=useRef<HTMLAudioElement>(null),bars=useRef<HTMLDivElement>(null),audioCtx=useRef<AudioContext|null>(null),analyser=useRef<AnalyserNode|null>(null),animation=useRef(0);const [playing,setPlaying]=useState(false);
 const onPlay=async()=>{setPlaying(true);if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;try{if(!audioCtx.current){const ctx=new AudioContext();audioCtx.current=ctx;const a=ctx.createAnalyser();a.fftSize=64;analyser.current=a;const source=ctx.createMediaElementSource(ref.current!);source.connect(a);a.connect(ctx.destination)}await audioCtx.current.resume();const render=()=>{const a=analyser.current;if(!a||!bars.current)return;const data=new Uint8Array(a.frequencyBinCount);a.getByteFrequencyData(data);Array.from(bars.current.children).forEach((el,i)=>(el as HTMLElement).style.transform="scaleY("+Math.max(.15,(data[i%data.length]||0)/255)+")");animation.current=requestAnimationFrame(render)};cancelAnimationFrame(animation.current);render()}catch{/* native audio playback remains available */}};
 const stop=()=>{setPlaying(false);cancelAnimationFrame(animation.current)};
 useEffect(()=>()=>{cancelAnimationFrame(animation.current);void audioCtx.current?.close()},[]);
 return <div className="audio-player"><div className={"waveform "+(playing?"playing":"")} ref={bars} aria-hidden="true">{Array.from({length:32},(_,i)=><i key={i} style={{height:12+((i*17)%30)+"px"}}/>)}</div><audio ref={ref} controls preload="none" crossOrigin="anonymous" src={mediaUrl(item.id)} onPlay={onPlay} onPause={stop} onEnded={stop} aria-label={local(item.title,lang)}/></div>
}
