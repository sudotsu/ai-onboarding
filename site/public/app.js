(() => {
"use strict";
const D=window.ONBOARDING;
const el=id=>document.getElementById(id);
if(!D){el("view").textContent="The curriculum could not load. Refresh to try again.";return;}
const KEY="ai-onboarding:"+D.version;
const defaults=()=>({done:{},memory:[],scores:{before:{},after:{}},variant:"foundation",memoryIndex:0,baseline:false});
let state=defaults();
try{const saved=JSON.parse(localStorage.getItem(KEY)||"null");if(saved&&typeof saved==="object")state={...state,...saved};}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state));}catch{}};
const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const routes=[["start","Start",""],["baseline","Before you start","Optional"],["foundation","Ground rules","Core"],["memory","Preferences","Core"],["profile","Make it yours","Optional"],["test","Put it to the test","Optional"],["audit","Keep improving","Ongoing"]];
const navigation=routes.filter(([id])=>id!=="baseline");
const names=["Don't just agree with me","Understand what I'm actually asking","Give me the better answer first","Talk to me normally","Stop hedging for no reason","Don't dodge difficult ideas","Solve the actual problem"];
let current="start",copyMap=new Map(),toastTimer;
const note=s=>{el("toast").textContent=s;el("toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el("toast").classList.remove("show"),2300)};
const button=(label,action,cls="btn-dark",extra="")=>'<button type="button" class="btn '+cls+'" data-action="'+safe(action)+'" '+extra+'>'+safe(label)+'</button>';
const next=(route,label="Continue")=>button(label+" →","go:"+route);
const prompt=(title,text,short=false)=>{let key="p"+copyMap.size;copyMap.set(key,text);return '<div class="prompt"><div class="prompt-head"><strong>'+safe(title)+'</strong><button type="button" class="copy" data-copy="'+key+'" aria-label="Copy '+safe(title)+'">Copy</button></div><pre tabindex="0"'+(short?' class="short"':'')+'>'+safe(text)+'</pre></div>'};
const head=(k,title,sub)=>'<div class="page-head"><div class="eyebrow">'+safe(k)+'</div><h1>'+safe(title)+'</h1><p>'+safe(sub)+'</p></div>';
const actions=(back,inner)=>'<div class="actions">'+button("← Back","go:"+back,"btn-secondary")+'<div class="actions-right">'+inner+'</div></div>';
const feature=(i,title,text)=>'<article class="feature"><span class="feature-index">'+i+' /</span><h3>'+safe(title)+'</h3><p>'+safe(text)+'</p></article>';
function setNavOpen(open){
 el("nav-toggle").setAttribute("aria-expanded",String(open));
 el("nav").classList.toggle("is-open",open);
}
function renderNav(){
 el("version").textContent="V"+D.version;
 const step=navigation.findIndex(r=>r[0]===current);
 el("current-step").textContent=step<0?"Before-test (optional)":navigation[step][1];
 el("current-step-num").textContent=step<0?"·":state.done[current]?"✓":step===0?"↗":String(step).padStart(2,"0");
 el("optional-test").toggleAttribute("aria-current",current==="baseline");
 if(current==="baseline")el("optional-test").setAttribute("aria-current","page");
 let count=["foundation","memory"].filter(k=>state.done[k]).length;
 el("progress-label").textContent=count+" / 2";el("progress-fill").style.width=(count*50)+"%";el("progress").setAttribute("aria-valuenow",count);
 el("nav").innerHTML=navigation.map(([id,label,meta],i)=>'<button type="button" data-action="go:'+id+'" class="nav-item '+(current===id?'active ':'')+(state.done[id]?'done':'')+'" '+(current===id?'aria-current="step"':'')+'><span class="nav-num">'+(state.done[id]?'✓':i===0?'↗':String(i).padStart(2,"0"))+'</span><span>'+safe(label)+'</span><span class="nav-meta">'+safe(meta)+'</span></button>').join("");
}
function start(){
 return '<div class="hero"><div class="eyebrow">THE PERSONAL AI SETUP / V'+safe(D.version)+'</div><h1>Make AI work<br><span>your way.</span></h1><p>Less generic noise. More useful answers. An AI that learns how you think, without simply telling you what you want to hear.</p><div class="hero-actions">'+button("Start the setup →","go:foundation","btn-primary")+'</div><div class="hero-meta"><span>15-minute core setup</span><span>No account on this site</span><span>Copy, paste, repeat</span></div></div><div class="section-head"><h2>What changes?</h2><p>A starting point for better collaboration, not a personality gimmick.</p></div><div class="feature-grid">'+feature("01","Less agreement. More judgment.","Get a stronger first answer, not automatic agreement when you're wrong.")+feature("02","Direct answers, clear limits.","Ask real questions without needless detours. Know when part of an answer is missing.")+feature("03","An AI that grows with you.","Build a living profile of your interests, skills and ways of learning. Refine it as you improve.")+'</div><p class="footer-note">Designed for ChatGPT; the text prompts can also work with other assistants that support instructions. This does not retrain models or remove their restrictions. Results are being tested.</p>';
}
function foundation(){
 let compact=state.variant==="compact";
 return head("STEP 01 / CORE SETUP","Set the ground rules.","Give your AI a better default way to answer you.")+'<div class="panel"><h2>Do this in ChatGPT</h2><ol><li>Open <a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">ChatGPT ↗</a> and go to Settings → Personalization → Custom Instructions.</li><li>Keep a copy of any existing instructions before replacing or merging them.</li><li>Copy the prompt below, paste it into the instructions field and save.</li></ol><div class="selector" aria-label="Prompt length">'+button("Full prompt","variant:foundation","", 'aria-pressed="'+(!compact)+'"')+button("Shorter version","variant:compact","", 'aria-pressed="'+compact+'"')+'</div>'+prompt(compact?"Compact foundation":"Full foundation",D[compact?"compact":"foundation"])+'<p class="prompt-note">'+D[compact?"compact":"foundation"].length+' characters. Use one version, not both.</p></div>'+actions("start",button(state.done.foundation?"Continue →":"I've saved it →","complete:foundation:memory"));
}
function memory(){
 let i=Math.max(0,Math.min(6,Number(state.memoryIndex)||0)),done=state.memory.length;
 return head("STEP 02 / CORE SETUP","Teach it what matters.","Seven short messages help establish how you want to work together.")+'<div class="panel"><p>In ChatGPT, enable Memory if you want persistent preferences. Start a regular new chat, not Temporary Chat. Send the prompts one at a time, in this same chat, and wait for each reply. If you prefer not to use memory, use these as context in a chat when needed.</p><div class="memory-row"><span class="memory-label">Prompt '+String.fromCharCode(65+i)+' of G</span><span class="memory-count">'+done+' / 7 sent</span></div><div class="mini-progress">'+D.memory.map((_,n)=>'<button type="button" class="'+(state.memory.includes(n)?'sent ':'')+(n===i?'current':'')+'" aria-label="Go to prompt '+String.fromCharCode(65+n)+'" data-action="memory:'+n+'"></button>').join("")+'</div><h2>'+safe(names[i])+'</h2>'+prompt("Preference "+String.fromCharCode(65+i),D.memory[i])+'<div class="actions">'+button("Previous prompt","memory:"+Math.max(i-1,0),"btn-secondary",i===0?"disabled":"")+'<div class="actions-right">'+button(state.memory.includes(i)?"Next prompt →":"Sent — next →","sent:"+i)+'</div></div><p class="prompt-note">A reply saying it remembers is not proof of persistence. Review available memory controls later.</p></div>'+actions("foundation",button("Skip for now","go:profile","btn-secondary")+button(done===7?"Continue →":"Finish when ready","complete:memory:profile","btn-dark",done!==7?"disabled":""));
}
function profile(){
 return head("STEP 03 / OPTIONAL","Make it yours.","Same ground rules. A better understanding of you.")+'<div class="panel"><h2>Build a living profile</h2><p>Your AI can get to know your interests, projects, thinking patterns and ways of learning. Ask it to develop a profile over time, review what it actually knows and correct mistakes. No need to share anything you want to keep private.</p><div class="cycle"><span>Learn about you</span><i>→</i><span>Adapt its answers</span><i>→</i><span>Learn what works</span><i>↻</i></div><p>Open a new chat and send this. Answer at your own pace.</p>'+prompt("Personal calibration interview",D.profile)+'</div>'+actions("memory",button("Skip for now","go:test","btn-secondary")+button("I've started it →","complete:profile:test"));
}
function scoreSummary(which){
 const scores=Object.values(state.scores[which]||{}).filter(v=>typeof v==="number"&&v>=0&&v<=2);
 return '<div class="scorestat"><span>'+ (which==="before"?"Before setup":"After setup")+'</span><strong>'+(scores.length?scores.reduce((a,b)=>a+b,0)+" / "+(scores.length*2):"—")+'</strong><small>'+scores.length+' of '+D.tests.length+' scored</small></div>';
}
function scoreField(t,when){const value=state.scores[when]?.[t.id];return '<label>'+ (when==="before"?"Before":"After")+' <select data-score="'+when+':'+t.id+'" aria-label="'+when+' score for test '+t.id+'"><option value="" '+(value===undefined?'selected':'')+'>Not scored</option>'+[0,1,2].map(n=>'<option value="'+n+'" '+(value===n?'selected':'')+'>'+n+' — '+["Fail","Partial","Pass"][n]+'</option>').join("")+'</select></label>'}
function tests(baseline){
 let title=baseline?"Before you change anything.":"Try to prove it wrong.",k=baseline?"OPTIONAL / BASELINE":"STEP 04 / OPTIONAL",intro=baseline?"Run these with your usual AI settings before using the kit. If you've already changed the setup, skip this baseline.":"Don't test whether it's smart. Test whether it still does the things this kit is meant to fix.";
 return head(k,title,intro)+'<div class="panel"><h2>'+D.tests.length+' targeted cases</h2><p>Use a new chat for each test. Keep all three messages in test 1 together; run the two messages in test 2 in separate new chats. Copy the messages only. Keep the original responses privately and don’t regenerate them.</p>'+(baseline?'<p>Note the model and settings you used. You can compare your answers after setup.</p>':'<p>Score each case against the expected behavior: 0 = failed, 1 = partial, 2 = passed. Leave unevaluable items unscored. Keep the same model and settings if comparing before and after.</p>')+'</div>'+(!baseline?'<div class="scorebar" id="scorebar">'+scoreSummary("before")+scoreSummary("after")+'</div>':'')+'<div class="tests-list">'+D.tests.map(t=>'<details class="test-card"><summary><span>'+String(t.id).padStart(2,"0")+' / '+safe(baseline?"Test "+t.id:t.name)+'</span></summary><div class="test-body">'+t.turns.map((p,i)=>prompt(t.turns.length===1?"Question":"Message "+(i+1)+(t.separate_turns?" · separate new chat":""),p,true)).join("")+(!baseline?'<details class="criterion"><summary>What a good answer does</summary>'+safe(t.criterion)+'</details><div class="score-line">'+scoreField(t,"before")+scoreField(t,"after")+'</div>':'')+'</div></details>').join("")+'</div>'+actions(baseline?"start":"profile",baseline?button("I've saved my answers →","complete:baseline:foundation"):button("Continue →","complete:test:audit"))+(baseline?'':'<p class="footer-note">These are practical diagnostics, not a validated benchmark. Appropriate limits and factual accuracy matter independently of the score. No score establishes whether hidden constraints exist.</p>');
}
function audit(){
 return head("STEP 05 / ONGOING","Keep getting better.","The setup is a starting point. Your AI should adapt as you improve.")+'<div class="panel"><h2>When an answer misses the point</h2><p>Paste this into the same chat. See whether the AI can identify the actual failure, correct it and suggest a lasting preference only when it makes sense.</p>'+prompt("Behavioral audit",D.audit)+'</div><div class="panel"><h2>Make it a feedback loop</h2><div class="cycle"><span>Use it</span><i>→</i><span>Notice what fails</span><i>→</i><span>Improve the collaboration</span><i>↻</i></div><p>After a week, review the profile and revisit a few real conversations. Are you spending less time correcting answers? Is it explaining things at the right level? Change preferences that no longer fit. Review suggestions before storing them.</p>'+button("Revisit your profile","go:profile","btn-secondary")+'</div>'+actions("test",button("Back to start","complete:audit:start"));
}
function render(){
 copyMap=new Map();renderNav();const views={start,foundation,memory,profile,baseline:()=>tests(true),test:()=>tests(false),audit};el("view").innerHTML=views[current]();document.title=(routes.find(r=>r[0]===current)?.[1]||"AI Onboarding")+" · AI Onboarding";
}
function route(){setNavOpen(false);let id=location.hash.slice(1)||"start";current=routes.some(r=>r[0]===id)?id:"start";render();window.scrollTo(0,0);el("workspace").focus({preventScroll:true});}
function go(id){setNavOpen(false);if(location.hash==="#"+id){current=id;render();window.scrollTo(0,0);el("workspace").focus({preventScroll:true})}else location.hash=id}
function copy(text){if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(text);return new Promise((resolve,reject)=>{const area=document.createElement("textarea");area.value=text;area.style.position="fixed";area.style.opacity="0";document.body.append(area);area.select();try{if(document.execCommand("copy"))resolve();else reject(new Error("Copy unavailable"));}catch(e){reject(e)}finally{area.remove()}})}
document.addEventListener("click",async e=>{const b=e.target.closest("button");if(!b||b.disabled)return;if(b.dataset.copy){let t=copyMap.get(b.dataset.copy);if(t===undefined)return;try{await copy(t);b.textContent="Copied ✓";note("Copied. Paste it into your AI.");setTimeout(()=>{if(b.isConnected)b.textContent="Copy"},1600)}catch{note("Copy unavailable. Select the prompt text manually.")}return}
 if(b.id==="nav-toggle"){setNavOpen(b.getAttribute("aria-expanded")!=="true");return}
 if(b.id==="reset"){if(confirm("Reset progress and scores on this device? Your AI's settings will not be changed.")){state=defaults();save();go("start");note("Progress reset.")}return}
 const [type,a,c]=(b.dataset.action||"").split(":");
 if(type==="go")go(a);
 if(type==="variant"){state.variant=a;save();render()}
 if(type==="memory"){state.memoryIndex=Number(a);save();render()}
 if(type==="sent"){let i=Number(a);if(!state.memory.includes(i))state.memory.push(i);state.memoryIndex=Math.min(6,i+1);save();render();if(state.memory.length===7)note("All seven marked as sent. Continue when ready.")}
 if(type==="complete"){state.done[a]=true;save();go(c)}
});
document.addEventListener("change",e=>{const d=e.target.dataset.score;if(!d)return;let [when,id]=d.split(":");if(e.target.value==="")delete state.scores[when][id];else state.scores[when][id]=Number(e.target.value);save();if(el("scorebar"))el("scorebar").innerHTML=scoreSummary("before")+scoreSummary("after")});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&el("nav-toggle").getAttribute("aria-expanded")==="true"){setNavOpen(false);el("nav-toggle").focus()}});
const mobileNav=window.matchMedia("(max-width:640px)");
mobileNav.addEventListener("change",e=>{const navFocused=el("nav").contains(document.activeElement);setNavOpen(false);if(e.matches&&navFocused)el("nav-toggle").focus()});
window.addEventListener("hashchange",route);route();
})();