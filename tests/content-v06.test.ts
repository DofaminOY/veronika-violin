import {test} from "node:test";
import assert from "node:assert/strict";
import {initialDocument,documentSchema,languages,services,serviceKey} from "../shared/content.js";
test("v0.6 content and legacy document compatibility",()=>{
 const doc=initialDocument();
 doc.copy.de.aboutBody="Custom text";
 for(const service of ["church","studio","lessons"] as const){
  delete (doc.slots as Partial<typeof doc.slots>)[service];
  for(const lang of languages) for(const suffix of ["Title","Sub","Desc"] as const) delete (doc.copy[lang] as Partial<typeof doc.copy.de>)[serviceKey(service,suffix)];
 }
 const restored=documentSchema.parse(doc);
 assert.equal(restored.copy.de.aboutBody,"Custom text");
 for(const service of services) for(const lang of languages) assert.ok(restored.copy[lang][serviceKey(service,"Title")]);
 assert.equal(restored.slots.church,null);
 assert.ok(!restored.copy.de.electricSub.includes("LED"));
});
