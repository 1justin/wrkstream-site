const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),ts=require('typescript');
const environment={VERCEL_ENV:'preview',NOTIFY_RESEND_API_KEY:'test-only',NOTIFY_EMAIL_FROM:'test@example.com'};
let sends=[];let providerStatus=200;
function load(file,imports={}){const source=fs.readFileSync(file,'utf8');const compiled=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,allowJs:true}}).outputText;const exports={};const context=vm.createContext({exports,require:name=>{if(!(name in imports))throw Error(name);return imports[name];},process:{env:environment},Request,Response,URL,TextDecoder,Uint8Array,AbortSignal,console,fetch:async(url,init)=>{sends.push({url,body:JSON.parse(init.body)});return new Response(null,{status:providerStatus});}});vm.runInContext(compiled,context);return exports;}
const model=load('app/agency-technology-index/model.js');
const inquiry=load('app/agency-technology-index/inquiry.ts',{'./model':model});
const route=load('app/api/ati/inquiry/route.ts',{'../../../agency-technology-index/inquiry':inquiry});
const answers={...model.blank(),agency:'Test Agency',website:'https://agency.example/',goal:'attract',vision:'grow',system:'HawkSoft',salesHome:'separate',crm:'HighLevel',recordFunctions:['policies','documents','renewals'],techSpendBasis:'total',techSpend:'12,000.75',priorities:['message'],timing:'quarter',authority:'me',support:'advisory'};
const payload={name:'Test Owner',email:'owner@agency.example',consent:true,answers,campaign:{utm_source:'owner-pilot',secret:'not included'}};
let count=0;function check(name,ok){assert.ok(ok,name);console.log('PASS '+name);count++;}
function req(data=payload,changes={}){return new Request('https://preview.example/api/ati/inquiry',{method:'POST',headers:{origin:'https://preview.example','content-type':'application/json',...changes.headers},body:JSON.stringify(data)});}
(async()=>{
 check('Explicit consent is required',!inquiry.prepareAtiInquiry({...payload,consent:false}).ok);
 check('Separate CRM is required on server',!inquiry.prepareAtiInquiry({...payload,answers:{...answers,crm:''}}).ok);
 check('Long-term direction is required on server',!inquiry.prepareAtiInquiry({...payload,answers:{...answers,vision:''}}).ok);
 check('Unsafe website is rejected',!inquiry.prepareAtiInquiry({...payload,answers:{...answers,website:'javascript:alert(1)'}}).ok);
 check('Email header injection is rejected',!inquiry.prepareAtiInquiry({...payload,email:'a@example.com\r\nBcc:x@example.com'}).ok);
 const prepared=inquiry.prepareAtiInquiry({...payload,answers:{...answers,password:'must-not-forward',tools:{evil:{name:'must-not-forward'}}}});
 check('Server computes the first finding',prepared.ok&&prepared.text.includes('Check whether your website matches your goals.'));
 check('Server includes full-dollar spend and actual CRM',prepared.ok&&prepared.text.includes('12001')&&prepared.text.includes('HighLevel'));
 check('Unknown answer keys and unselected tools are excluded',prepared.ok&&!prepared.text.includes('must-not-forward'));
 check('Only allowlisted campaign fields are forwarded',prepared.ok&&!prepared.text.includes('secret')&&prepared.text.includes('owner-pilot'));
 let response=await route.POST(req());check('Preview validates and returns simulated confirmation',response.status===200&&(await response.json()).preview===true);check('Preview never calls provider even with test credentials',sends.length===0);
 response=await route.POST(req(payload,{headers:{origin:'https://evil.example'}}));check('Cross-origin requests are rejected',response.status===403);
 response=await route.POST(req(payload,{headers:{'content-type':'text/plain'}}));check('Non-JSON request is rejected',response.status===415);
 response=await route.POST(req({...payload,padding:'x'.repeat(49000)}));check('Oversized request is rejected',response.status===413);
 environment.VERCEL_ENV='production';delete environment.NOTIFY_RESEND_API_KEY;
 response=await route.POST(req());check('Missing production configuration fails honestly',response.status===503&&sends.length===0);
 environment.NOTIFY_RESEND_API_KEY='test-only';
 response=await route.POST(req({...payload,answers:{...answers,demo:'fictional'}}));check('Fictional examples cannot become production inquiries',response.status===400&&sends.length===0);
 response=await route.POST(req({...payload,company_url:'bot'}));check('Honeypot does not send mail',response.status===200&&sends.length===0);
 response=await route.POST(req());check('Production sends only to the configured Justin destination',response.status===200&&sends.length===1&&sends[0].body.to==='justin@wrkstream.com');
 check('Provider receives validated reply-to and answer-based findings',sends[0].body.reply_to===payload.email&&sends[0].body.text.includes('Focused advisory sprint'));
 providerStatus=500;response=await route.POST(req());check('Provider failure produces failure status for browser fallback',response.status===502);
 console.log(count+' inquiry checks passed. All delivery calls mocked; no email sent.');
})().catch(e=>{console.error(e);process.exitCode=1;});
