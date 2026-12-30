import {createHmac,randomBytes,scryptSync,timingSafeEqual} from "node:crypto";
const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
export const newToken=(size=32)=>randomBytes(size).toString("base64url");
export function hashPassword(password:string){const salt=randomBytes(16).toString("hex");return salt+":"+scryptSync(password,salt,64).toString("hex")}
export function verifyPassword(password:string,encoded:string){try{const [salt,hash]=encoded.split(":");const a=Buffer.from(hash,"hex"),b=scryptSync(password,salt,64);return a.length===b.length&&timingSafeEqual(a,b)}catch{return false}}
export function newTotpSecret(){let bits=0,v=0,s="";for(const byte of randomBytes(20)){v=(v<<8)|byte;bits+=8;while(bits>=5){s+=alphabet[(v>>>(bits-5))&31];bits-=5}}if(bits)s+=alphabet[(v<<(5-bits))&31];return s}
function decodeBase32(secret:string){let bits=0,v=0;const bytes:number[]=[];for(const char of secret.replace(/=+$/g,"")){const idx=alphabet.indexOf(char);if(idx<0)throw Error("Invalid TOTP secret");v=(v<<5)|idx;bits+=5;if(bits>=8){bytes.push((v>>>(bits-8))&255);bits-=8}}return Buffer.from(bytes)}
export function totp(secret:string,time=Date.now()){const counter=Buffer.alloc(8);counter.writeBigUInt64BE(BigInt(Math.floor(time/30000)));const h=createHmac("sha1",decodeBase32(secret)).update(counter).digest();const offset=h[h.length-1]&15;return ((h.readUInt32BE(offset)&0x7fffffff)%1000000).toString().padStart(6,"0")}
export const verifyTotp=(secret:string,code:string,time=Date.now())=>/^\d{6}$/.test(code)&&[-1,0,1].some(x=>timingSafeEqual(Buffer.from(totp(secret,time+x*30000)),Buffer.from(code)));
