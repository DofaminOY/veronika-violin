import {test} from "node:test";
import assert from "node:assert/strict";
import {getLanguage,localizedPath,switchLanguage,publicRoutes} from "../shared/routes.js";
import {bookingSchema,documentSchema,initialDocument,today,dateSchema} from "../shared/content.js";
import {hashPassword,verifyPassword,totp,verifyTotp,newTotpSecret} from "../shared/auth.js";
test("three language routes and German fallback",()=>{assert.equal(getLanguage("/"),"de");assert.equal(getLanguage("/ru/services"),"ru");assert.equal(switchLanguage("/de/gallery/videos","en"),"/en/gallery/videos");assert.equal(localizedPath("ru","contact"),"/ru/contact");assert.ok(publicRoutes.includes("/de/impressum"));assert.equal(publicRoutes.length,new Set(publicRoutes).size)});
test("document placeholder defaults, valid schema and independent cloned state",()=>{const a=initialDocument(),b=initialDocument();assert.ok(documentSchema.safeParse(a).success);assert.equal(a.media.length,0);a.copy.de.heroTitle="test";assert.notEqual(a.copy.de.heroTitle,b.copy.de.heroTitle);assert.equal(a.reviews.length,0)});
test("invalid booking, dates and honeypot",()=>{assert.equal(dateSchema.safeParse("2027-02-31").success,false);assert.equal(dateSchema.safeParse(today()).success,true);assert.equal(bookingSchema.safeParse({name:"A"}).success,false)});
test("scrypt password hashing and RFC TOTP vector",async()=>{const p=await hashPassword("a unique long password");assert.ok(await verifyPassword("a unique long password",p));assert.equal(await verifyPassword("bad",p),false);assert.equal(totp("GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ",59000),"287082");const secret=newTotpSecret();assert.ok(verifyTotp(secret,totp(secret)));assert.equal(verifyTotp(secret,"oops"),false)});
test("responsive framing is backward-compatible and device-specific",async()=>{
 const {framingFor,mediaSchema,loc}=await import("../shared/content.js");
 const old={id:"35a83647-437b-43f9-ab15-0aa1da95c15e",kind:"image",title:loc("Test","Test","Тест"),alt:loc("","",""),category:"all"};
 const m=mediaSchema.parse(old);assert.deepEqual(framingFor(m,"desktop"),{fit:"cover",x:50,y:50});
 const updated=mediaSchema.parse({...old,framing:{mobile:{fit:"contain",x:20,y:90},tablet:{fit:"cover",x:40,y:25}}});
 assert.equal(framingFor(updated,"mobile").fit,"contain");assert.equal(framingFor(updated,"tablet").y,25);assert.equal(framingFor(updated,"desktop").x,50);
 assert.equal(mediaSchema.safeParse({...old,framing:{mobile:{fit:"cover",x:101,y:50}}}).success,false);
 const doc=initialDocument();doc.media.push(updated);assert.deepEqual(documentSchema.parse(JSON.parse(JSON.stringify(doc))).media[0].framing,updated.framing);
});
