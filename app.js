"use strict";
/* ================= SAMPLE DATA (real text extracted from the 3 attached PDFs) ================= */
const SAMPLE_DOCS = {"sample1-photosynthesis.pdf":["Photosynthesis — Class Notes Photosynthesis is the process by which green plants make their own food using sunlight, water and carbon dioxide. The green pigment chlorophyll in leaves captures sunlight and gives plants their green colour, because chlorophyll absorbs red and blue light and reflects green light. During photosynthesis, plants absorb carbon dioxide from the air through tiny pores called stomata in the leaves. Plants absorb water from the soil through their roots and transport it to the leaves. The products of photosynthesis are glucose, which the plant uses for energy and growth, and oxygen, which is released into the air. In short, plants take in carbon dioxide and water, use sunlight energy trapped by chlorophyll, and release oxygen while making glucose food.", "Photosynthesis and Respiration Cellular respiration is the process by which living cells break down glucose to release energy for life activities. Photosynthesis and respiration are opposite processes: photosynthesis stores energy in glucose and releases oxygen, while respiration releases energy from glucose and takes in oxygen. Together, photosynthesis in plants produces most of the oxygen in Earth's atmosphere and forms the base of almost all food chains. Factors affecting photosynthesis include light intensity, carbon dioxide concentration, temperature and water availability. When light intensity increases, the rate of photosynthesis increases up to a saturation point, after which other factors become limiting.", "Why Photosynthesis Matters Herbivores eat plants to obtain the glucose energy originally produced during photosynthesis. Decomposers and consumers ultimately depend on photosynthesis for food and oxygen. Fossil fuels such as coal and oil formed from ancient plants that carried out photosynthesis millions of years ago."],"sample3-python-basics.pdf":["Python Programming Basics Python is a popular, easy-to-learn programming language widely used for websites, data science, automation and artificial intelligence. A Python list is an ordered collection of items that can hold numbers, text or mixed types. Lists are written with square brackets, for example scores = [10, 20, 30], and individual items are accessed by their index starting from zero. You can loop over every item in a list with a for loop: for score in scores: print(score). A function in Python is defined using the def keyword, followed by the function name and arguments in parentheses. Example: def greet(name): return 'Hello ' + name. Calling greet('Asha') returns the text Hello Asha. Appending to a list uses the append method: marks.append(95) adds 95 to the end of the list called marks.", "Working with Lists and Functions Functions help programmers reuse code by grouping steps under a name that can be called many times with different inputs. Looping over a list together with functions makes it easy to compute totals, averages and maximum values from stored data. Strings in Python are sequences of characters written inside single or double quotes, and they can also be looped over character by character. Good Python programs break a big problem into small functions, each doing one clear job, which makes debugging easier."],"sample2-glucose-insulin-and-constitution.pdf":["Glucose, Insulin and Health Glucose is a simple sugar that travels in the blood and provides energy to cells throughout the body. After eating food rich in carbohydrates, blood glucose level rises because digestion breaks food down into glucose. The pancreas is an organ behind the stomach that produces the hormone insulin. Insulin lowers blood sugar by helping cells absorb glucose from the blood and convert it into energy or storage. When the body does not produce enough insulin, or cells do not respond to insulin, blood sugar stays high. This condition is diabetes mellitus. Regular exercise helps cells use glucose better and helps control blood sugar levels.", "The Indian Constitution The Constitution of India is the supreme law of the country and sets out the framework for government and citizens' rights. Dr B. R. Ambedkar was the chairman of the Drafting Committee that prepared the Constitution of India. The Indian Constitution came into force on 26 January 1950, a date celebrated every year as Republic Day. Part III of the Constitution guarantees Fundamental Rights to citizens, including the right to equality, freedom of speech and expression, and the right to life and personal liberty. The Constitution divides government powers between the Union and the States through the Union List, State List and Concurrent List. The Preamble declares India a sovereign, socialist, secular and democratic republic and promises justice, liberty, equality and fraternity to all citizens."]};
/* ================= UTILITIES ================= */
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const STOP=new Set("the a an and or of to in is are was were be been for on with as at by from what which who whom when where why how do does did can could should would may might this that these those it its into about between during using used uses use".split(" "));
const words=t=>(String(t||"").toLowerCase().match(/[a-z0-9][a-z0-9\-']{1,}/g)||[]).filter(w=>!STOP.has(w)&&w.length>2);
function sentencesOf(text){return String(text||"").replace(/\s+/g," ").split(/(?<=[.!?])\s+/).map(s=>s.trim()).filter(s=>s.length>25);}
function keyTerms(text,n=12){const c={};words(text).forEach(w=>c[w]=(c[w]||0)+1);return Object.entries(c).sort((a,b)=>b[1]-a[1]||b[0].length-a[0].length).slice(0,n).map(x=>x[0]);}
function todayKey(d=new Date()){return d.toISOString().slice(0,10);}
function fmtDate(d){return d.toLocaleDateString([],{weekday:"short",day:"numeric",month:"short"});}
/* ================= NEXI MASCOT (original inline SVG: orange squirrel, grad cap, book) ================= */
function nexiSVG(size){
return `<svg class="neXimain" style="width:${size||'100%'}" viewBox="0 0 320 330" role="img" aria-label="NEXI the orange squirrel tutor wearing a graduation cap and holding a book">
<defs><linearGradient id="nxg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFB347"/><stop offset=".55" stop-color="#F58220"/><stop offset="1" stop-color="#C65D28"/></linearGradient></defs>
<path d="M232 292c58-8 84-58 74-112-8-44-40-70-74-76 26 30 34 66 22 102-10 32-34 58-66 70z" fill="#C65D28"/>
<path d="M238 280c40-6 60-42 54-84-4-26-18-46-38-58 14 26 16 54 6 80-8 20-22 36-42 46z" fill="#FFE0BD" opacity=".9"/>
<ellipse cx="158" cy="292" rx="96" ry="34" fill="#38221A" opacity=".14"/>
<path d="M96 196c-24 8-40 28-42 52 18 20 46 26 68 14z" fill="url(#nxg)"/>
<path d="M218 200c22 6 38 24 42 46-16 22-44 30-66 18z" fill="url(#nxg)"/>
<rect x="104" y="176" width="108" height="104" rx="34" fill="url(#nxg)"/>
<path d="M104 210c0-20 16-34 34-34h40c18 0 34 14 34 34v8H104z" fill="#FFE0BD" opacity=".85"/>
<rect x="150" y="222" width="16" height="44" rx="8" fill="#211611"/>
<path d="M150 240c-12-10-30-4-30 10 0 10 12 14 30 22 18-8 30-12 30-22 0-14-18-20-30-10z" fill="#FFF4E6"/>
<rect x="118" y="246" width="88" height="10" rx="5" fill="#FFB347"/>
<path d="M92 96c-16-24-14-52 2-72 14 8 20 22 20 38 8-16 22-26 38-28 4 16-2 30-12 40z" fill="url(#nxg)"/>
<path d="M104 88c-8-16-6-34 4-46 8 8 12 16 12 28zM146 74c-2-14 4-28 14-36 6 10 6 22 0 32z" fill="#FFE0BD"/>
<ellipse cx="158" cy="120" rx="74" ry="66" fill="url(#nxg)"/>
<ellipse cx="96" cy="116" rx="16" ry="22" fill="url(#nxg)"/><ellipse cx="220" cy="116" rx="16" ry="22" fill="url(#nxg)"/>
<ellipse cx="96" cy="118" rx="8" ry="13" fill="#FFB347"/><ellipse cx="220" cy="118" rx="8" ry="13" fill="#FFB347"/>
<ellipse cx="158" cy="146" rx="42" ry="34" fill="#FFF4E6"/>
<circle cx="130" cy="112" r="9" fill="#211611"/><circle cx="186" cy="112" r="9" fill="#211611"/>
<circle cx="133" cy="108" r="3" fill="#fff"/><circle cx="189" cy="108" r="3" fill="#fff"/>
<ellipse cx="158" cy="134" rx="9" ry="6" fill="#C65D28"/>
<path d="M158 140v8M144 158c8 8 20 8 28 0" stroke="#7A3410" stroke-width="4" fill="none" stroke-linecap="round"/>
<circle cx="112" cy="136" r="9" fill="#FFB347" opacity=".7"/><circle cx="204" cy="136" r="9" fill="#FFB347" opacity=".7"/>
<path d="M84 66l74-28 74 28-74 28z" fill="#211611"/>
<path d="M112 78v26c0 12 92 12 92 0V78l-46 18z" fill="#38221A"/>
<path d="M232 66v26" stroke="#FFB347" stroke-width="6" stroke-linecap="round"/><circle cx="232" cy="98" r="8" fill="#FFB347"/>
<rect x="196" y="188" width="64" height="48" rx="8" fill="#211611" transform="rotate(8 228 212)"/>
<path d="M204 196h48M204 208h48M204 220h34" stroke="#FFB347" stroke-width="5" stroke-linecap="round" transform="rotate(8 228 212)"/>
</svg>`;}
$("heroArt").innerHTML=nexiSVG("min(380px,82vw)");
$("dashBot").innerHTML=nexiSVG("130px"); $("sideBot").innerHTML=nexiSVG("110px");
/* ================= STATE ================= */
const LSKEY="nexus_studymate_v2";
let S;
function seedSamples(){
  const names=Object.keys(SAMPLE_DOCS);
  return names.map((n,i)=>({id:"sample-"+i,name:n.replace(".pdf","").replace(/-/g," "),fileName:n,pages:SAMPLE_DOCS[n],size:Math.round(SAMPLE_DOCS[n].join(" ").length*1.4),sample:true,added:Date.now()-i*60000,selected:true}));
}
function loadState(){
  try{ S=JSON.parse(localStorage.getItem(LSKEY)) }catch(e){ S=null }
  if(!S||!S.docs){
    S={docs:seedSamples(),convs:[],activeConv:null,settings:{name:"",backendUrl:"",model:"gemini-2.0-flash"},chatMode:"auto",activity:{},quizAttempts:[],focus:{total:0,byDay:{}},cards:{},planner:[],challengeDone:{},theme:"light"};
  }
  if(!S.docs.length && !S.seeded){ S.docs=seedSamples(); }
  if(S.settings&&S.settings.apiKey){ delete S.settings.apiKey; } S.settings.backendUrl=S.settings.backendUrl||""; S.chatMode=S.chatMode||"auto"; S.convs.forEach(c=>c.mode=c.mode||S.chatMode);
  S.seeded=true; save();
}
function save(){ try{localStorage.setItem(LSKEY,JSON.stringify(S))}catch(e){} }
function markActivity(kind){ const k=todayKey(); S.activity[k]=S.activity[k]||{chats:0,quizzes:0,focus:0,cards:0}; S.activity[k][kind]=(S.activity[k][kind]||0)+1; save(); }
function streakDays(){ let n=0; const d=new Date(); for(let i=0;i<365;i++){ const k=todayKey(new Date(d.getTime()-i*864e5)); if(S.activity[k]) n++; else break; } return n; }
/* ================= THEME ================= */
function applyTheme(t){ S.theme=t; document.documentElement.dataset.theme=t; $("themeBtn").textContent=t==="dark"?"☀️":"🌙"; const lt=$("landingTheme"); if(lt) lt.textContent=t==="dark"?"☀️ Theme":"🌙 Theme"; save(); }
$("themeBtn").onclick=()=>applyTheme(S.theme==="dark"?"light":"dark");
$("landingTheme").onclick=()=>applyTheme(S.theme==="dark"?"light":"dark");
/* ================= NAVIGATION ================= */
const NAV=[["dashboard","🏠","Dashboard"],["chat","💬","AI Chat with NEXI"],["documents","📚","Documents"],["notes","📝","Notes Studio"],["flashcards","🃏","Flashcards"],["quiz","🧪","Quiz Arena"],["exam","📋","Exam Simulator"],["mindmap","🗺️","Mind Map"],["voice","🎧","Voice Tutor"],["planner","🗓️","Revision Planner"],["focus","🍅","Focus Zone"],["analytics","📊","Analytics"],["settings","⚙️","Settings"]];
$("navList").innerHTML=NAV.map(n=>`<button class="navbtn" data-go="${n[0]}" aria-label="${n[2]}"><span aria-hidden="true">${n[1]}</span><span class="lbl">${n[2]}</span></button>`).join("");
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
const FEATURES=[["💬","AI Chat with citations","Ask questions; NEXI retrieves matching passages from your PDFs and cites document + page. Follow-ups keep context."],["📚","Real PDF reading","Text-based PDFs are extracted page-by-page right in your browser. TXT works too. Scanned PDFs say so honestly."],["📝","Smart Notes & Study Pack","Exam answers, key points, summaries, practice questions and a revision checklist — generated from your text."],["🃏","Flashcard Studio","Cloze flashcards built from your sentences, with flip animation, mastery and revision tracking."],["🧪","Quiz Arena & Exam Simulator","Timed MCQs with explanations, review marking, score reports and weak-topic detection."],["🗺️","Mind Maps & Knowledge Galaxy","See how concepts in your document connect, then explore key terms visually."],["🎧","Voice Tutor","Listen to answers and speak your questions where your browser supports it — clearly labelled."],["🗓️","Planner & Focus Zone","A day-by-day revision plan to your exam date, plus a Pomodoro timer that counts real sessions."],["⭐","Daily NEXI Challenge","One fresh question every day from your documents, with hints and an explanation."],["👨‍🏫","Code Learning Lab","Line-by-line code explanations, debugging help and interview prep prompts built in."],["📊","Honest analytics","Streaks and scores come only from what you actually did in this browser."],["🤖","Optional live Gemini","Paste your own key in Settings for generated explanations layered on the same cited passages."]];
$("featGrid").innerHTML=FEATURES.map(f=>`<div class="card feat"><div class="ico">${f[0]}</div><h3>${f[1]}</h3><p class="muted">${f[2]}</p></div>`).join("");
$("dashTools").innerHTML=NAV.filter(n=>n[0]!=="dashboard"&&n[0]!=="settings").map(n=>`<button class="card feat" style="text-align:left;cursor:pointer;font-family:inherit;color:var(--ink)" onclick="go('${n[0]}')"><div style="font-size:26px">${n[1]}</div><b>${n[2]}</b></button>`).join("");
function openApp(view){ $("landing").classList.add("hidden"); $("appView").classList.remove("hidden"); go(view||"dashboard"); window.scrollTo(0,0); }
function go(view){
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.dataset.view===view));
  document.querySelectorAll(".navbtn").forEach(b=>b.classList.toggle("active",b.dataset.go===view));
  $("appView").classList.remove("open");
  ({dashboard:renderDashboard,chat:renderChat,documents:renderDocs,notes:renderNotes,flashcards:renderFlashcardsHome,quiz:()=>fillDocSelects(),exam:()=>fillDocSelects(),mindmap:()=>fillDocSelects(),voice:voiceSupport,planner:renderPlanner,focus:renderFocus,analytics:renderAnalytics,settings:renderSettings}[view]||(()=>{}))();
  $("mainContent").focus({preventScroll:true}); window.scrollTo(0,0);
}
$("homeBtn").onclick=()=>{ $("appView").classList.add("hidden"); $("landing").classList.remove("hidden"); window.scrollTo(0,0); };
$("menuBtn").onclick=()=>{ if(window.innerWidth<=900){ $("appView").classList.toggle("open"); } else { $("appView").classList.toggle("collapsed"); } };
/* ================= DOCUMENT SELECTS ================= */
function fillDocSelects(){
  const opts=S.docs.length?S.docs.map(d=>`<option value="${esc(d.id)}">${esc(d.name)}</option>`).join(""):`<option value="">No documents yet — upload one first</option>`;
  ["notesDoc","fcDoc","quizDoc","examDoc","mmDoc"].forEach(id=>{ const el=$(id); if(el) el.innerHTML=opts; });
}
function docById(id){ return S.docs.find(d=>d.id===id); }
function selectedDocs(){ const s=S.docs.filter(d=>d.selected!==false); return s.length?s:S.docs; }
/* ================= RETRIEVAL (real passage search with citations) ================= */
function allPassages(docs){
  const out=[];
  (docs&&docs.length?docs:selectedDocs()).forEach(d=>{
    (d.pages||[]).forEach((pg,pi)=>{
      sentencesOf(pg).forEach((s,si)=>out.push({doc:d.name,docId:d.id,page:pi+1,text:s}));
    });
  });
  return out;
}
function retrieve(query,docs,topN=4){
  const ps=allPassages(docs); if(!ps.length) return [];
  const q=words(query); if(!q.length) return [];
  const df={}; ps.forEach(p=>{ [...new Set(words(p.text))].forEach(w=>df[w]=(df[w]||0)+1); });
  const idf=w=>Math.log(1+ps.length/((df[w]||0)+1));
  const scored=ps.map(p=>{ const pw=new Set(words(p.text)); let sc=0; q.forEach(w=>{ if(pw.has(w)) sc+=idf(w); }); return {...p,score:sc}; });
  scored.sort((a,b)=>b.score-a.score);
  const best=scored[0]; if(!best||best.score<1.2) return [];
  return scored.slice(0,topN).filter(p=>p.score>0);
}
/* ================= MARKDOWN (small safe renderer) ================= */
function hlCode(c){
  return c.replace(/(^|\n)(\s*#[^\n]*)/g,'$1<span class="tok-c">$2</span>')
    .replace(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g,'<span class="tok-s">$1</span>')
    .replace(/\b(def|return|for|if|elif|else|while|print|import|from|class|function|const|let|var|SELECT|FROM|WHERE|INSERT|UPDATE|DELETE|JOIN|GROUP BY|ORDER BY|public|static|void|int|new|try|except|with|as|in|not|and|or|True|False|None)\b/g,'<span class="tok-k">$1</span>')
    .replace(/\b(\d+(?:\.\d+)?)\b/g,'<span class="tok-n">$1</span>');
}
function md(text){
  let t=esc(text);
  t=t.replace(/```(\w*)\n([\s\S]*?)```/g,(m,l,c)=>`<pre>${hlCode(c)}</pre>`);
  t=t.replace(/^### (.*)$/gm,"<h3>$1</h3>").replace(/^## (.*)$/gm,"<h3>$1</h3>");
  t=t.replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/`([^`]+)`/g,"<code>$1</code>");
  t=t.replace(/^- (.*)$/gm,"• $1");
  return t.replace(/\n/g,"<br>");
}
/* ================= CHAT ================= */
const QUICK=["Explain like I am a beginner","Explain step by step","Give a real-world example","Explain in Tanglish","Prepare a 2-mark answer","Prepare a 5-mark answer","Prepare a 13-mark answer","Create a comparison table","Generate interview questions","Generate aptitude questions","Explain code line by line","Debug my code","Create a study plan"];
let chatAbort=null, streaming=false, lastQuestion="", pendingAction="";
$("quickActions").innerHTML=QUICK.map(q=>`<button class="chip" data-q="${esc(q)}">${esc(q)}</button>`).join("");
document.querySelectorAll("#quickActions .chip").forEach(c=>c.onclick=()=>{ pendingAction=c.dataset.q; $("chatInput").value=(lastQuestion?lastQuestion+" — ":"")+c.dataset.q; $("chatInput").focus(); });
$("quickActionsBelow").innerHTML=QUICK.map(q=>`<button class="chip" data-qb="${esc(q)}">${esc(q)}</button>`).join("");
document.querySelectorAll("[data-qb]").forEach(c=>c.onclick=()=>{ pendingAction=c.dataset.qb; const cur=$("chatInput").value.trim(); $("chatInput").value=(cur?cur+" — ":"")+(lastQuestion&&!cur?lastQuestion+" — ":"")+c.dataset.qb; $("chatInput").focus(); });
document.querySelectorAll("#modeSeg button").forEach(b=>b.onclick=()=>setChatMode(b.dataset.mode));
function setChatMode(m){
  S.chatMode=m; const c=activeConv(); if(c) c.mode=m; save();
  document.querySelectorAll("#modeSeg button").forEach(b=>b.classList.toggle("active",b.dataset.mode===m));
  $("modeHint").textContent= m==="general" ? (backendConfigured()?"General AI only — your documents are ignored for this chat.":"General AI needs a connected backend (Settings). Until then NEXI will show the setup message instead of guessing.")
    : m==="docs" ? "Documents only — every answer is retrieved from your selected files, with page citations, or an honest “not found”."
    : (backendConfigured()?"Auto: NEXI picks documents, general knowledge, or both — and labels each source.":"Auto without a backend: document questions are answered from your files; general questions show a setup message (see Settings).");
  $("modelTag").textContent=b_text(m);
  $("modePill").textContent= m==="docs"?"📄 Documents only · cited answers":m==="general"?(backendConfigured()?"🤖 General AI · any topic":"🤖 General AI · backend not connected"):(backendConfigured()?"⚖️ Hybrid · documents + general AI":"⚖️ Hybrid · documents now, general AI via backend");
}
function b_text(m){ return m==="general"?"🤖 General AI":m==="docs"?"📄 Ask My Documents":"⚖️ Auto / Hybrid"; }
document.querySelectorAll(".sugg").forEach(c=>c.onclick=()=>{ $("chatInput").value=c.textContent.trim(); sendChat(); });
function activeConv(){ return S.convs.find(c=>c.id===S.activeConv)||null; }
function newConversation(title){
  const c={id:"c"+Date.now(),title:title||"New conversation",msgs:[],mode:S.chatMode||"auto",ts:Date.now()};
  S.convs.unshift(c); S.activeConv=c.id; save(); return c;
}
function renderChat(){
  fillDocSelects();
  $("chatDocPick").innerHTML=S.docs.length?S.docs.map(d=>`<label style="display:flex;gap:8px;align-items:center;font-weight:500;margin:6px 0"><input type="checkbox" data-docsel="${esc(d.id)}" ${d.selected!==false?"checked":""} style="width:auto"> ${esc(d.name)} <span class="muted">(${d.pages.length}p)</span></label>`).join(""):'<span class="muted">No documents yet.</span>';
  document.querySelectorAll("[data-docsel]").forEach(cb=>cb.onchange=()=>{ const d=docById(cb.dataset.docsel); if(d){d.selected=cb.checked; save();} });
  $("convList").innerHTML=S.convs.length?S.convs.map(c=>`<div class="convItem ${c.id===S.activeConv?"active":""}" data-conv="${c.id}" tabindex="0" role="button"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(c.title)}</span><span class="row"><button class="btn ghost small" data-ren="${c.id}" title="Rename">✎</button><button class="btn ghost small" data-del="${c.id}" title="Delete">🗑</button></span></div>`).join(""):'<p class="muted small">No conversations yet.</p>';
  document.querySelectorAll("[data-conv]").forEach(el=>{ el.onclick=e=>{ if(e.target.closest("button"))return; S.activeConv=el.dataset.conv; save(); renderChat(); }; el.onkeydown=e=>{if(e.key==="Enter"){S.activeConv=el.dataset.conv;save();renderChat();}}; });
  document.querySelectorAll("[data-ren]").forEach(b=>b.onclick=e=>{ e.stopPropagation(); const c=S.convs.find(x=>x.id===b.dataset.ren); const t=prompt("Rename conversation:",c.title); if(t){c.title=t.trim()||c.title; save(); renderChat();} });
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=e=>{ e.stopPropagation(); S.convs=S.convs.filter(x=>x.id!==b.dataset.del); if(S.activeConv===b.dataset.del) S.activeConv=S.convs[0]?.id||null; save(); renderChat(); });
  const c=activeConv();
  $("convTitle").textContent=c?c.title:"New conversation";
  const hasBackend=!!(S.settings.backendUrl||"").trim();
  const curMode=(c&&c.mode)||S.chatMode||"auto";
  document.querySelectorAll("#modeSeg button").forEach(b=>b.classList.toggle("active",b.dataset.mode===curMode));
  $("modelTag").textContent=$("#modeSeg button.active")?$("#modeSeg button.active").textContent.trim():"Auto / Hybrid";
  $("modeHint").textContent=
    curMode==="general" ? (hasBackend?"General AI only — your documents are ignored for this chat.":"General AI needs a connected backend (Settings). Until then NEXI will show the setup message instead of guessing.")
    : curMode==="docs" ? "Documents only — every answer is retrieved from your selected files, with page citations, or an honest “not found”."
    : (hasBackend?"Auto: NEXI picks documents, general knowledge, or both — and labels each source.":"Auto without a backend: document questions are answered from your files; general questions show a setup message (see Settings).");
  $("modePill").textContent=curMode==="docs"?"📄 Documents only · cited answers":curMode==="general"?(hasBackend?"🤖 General AI · any topic":"🤖 General AI · backend not connected"):(hasBackend?"⚖️ Hybrid · documents + general AI":"⚖️ Hybrid · documents now, general AI via backend");
  $("sideMode").textContent=hasBackend?"Hybrid AI connected":"Document mode ready";
  const wrap=$("messages"); wrap.innerHTML="";
  if(c) c.msgs.forEach(m=>wrap.appendChild(msgEl(m)));
  $("chatEmpty").style.display=(c&&c.msgs.length)?"none":"block";
  wrap.scrollTop=wrap.scrollHeight;
}
function msgEl(m,streamingText){
  const d=document.createElement("div"); d.className="msg "+(m.role==="user"?"user":"bot");
  if(m.role==="user"){ d.textContent=m.text; }
  else{
    const tools=`<div class="msgTools"><button type="button" data-copy>📋 Copy</button><button type="button" data-speak>🔊 Listen</button></div>`;
    const srcs=(m.sources&&m.sources.length)?m.sources.map(s=>`<span class="srcBadge ${s.cls||""}">${esc(s.label)}</span>`).join(""):"";
    d.innerHTML=md(m.text||"")+(m.cites&&m.cites.length?m.cites.map(c=>`<span class="cite">📄 ${esc(c.doc)} · p.${c.page}</span>`).join(" "):"")+srcs+(streamingText?` <span class="typing"><i></i><i></i><i></i></span>`:"")+tools;
    const cp=d.querySelector("[data-copy]"), sp=d.querySelector("[data-speak]");
    if(cp) cp.onclick=async()=>{ const done=()=>{cp.textContent="✓ Copied"; setTimeout(()=>cp.textContent="📋 Copy",1400);};
      try{ await navigator.clipboard.writeText(m.text||""); done(); }
      catch(e){ try{ const ta=document.createElement("textarea"); ta.value=m.text||""; ta.style.position="fixed"; ta.style.opacity="0"; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); done(); }catch(e2){ cp.textContent="Copy failed — select text manually"; } } };
    if(sp) sp.onclick=()=>speak(m.text||"");
  }
  return d;
}
$("newChatBtn").onclick=()=>{ newConversation(); renderChat(); $("chatInput").focus(); };
$("chatInput").addEventListener("keydown",e=>{ if(e.key==="Enter"&&!e.shiftKey){ e.preventDefault(); sendChat(); } });
$("chatInput").addEventListener("input",e=>{ e.target.rows=e.target.value.split("\n").length>4?4:2; });
$("sendBtn").onclick=()=>sendChat();
$("stopBtn").onclick=()=>{ if(chatAbort) chatAbort.abort(); streaming=false; };
$("regenBtn").onclick=()=>{ if(!lastQuestion){ $("chatErr").innerHTML='<p class="err">Ask a question first, then regenerate.</p>'; return; } const c=activeConv(); if(c&&c.msgs.length&&c.msgs[c.msgs.length-1].role==="bot"){ c.msgs.pop(); save(); } sendChat(lastQuestion,true); };
$("speakBtn").onclick=()=>{ const c=activeConv(); const last=c&&[...c.msgs].reverse().find(m=>m.role==="bot"); if(!last){ $("chatErr").innerHTML='<p class="err">No bot answer to read yet.</p>'; return; } speak(last.text); };
function cleanQuestion(q,action){
  if(action) return q.replace(action,"").replace(/[—\-:]\s*$/,"").trim()||q;
  return q;
}
function offlineAnswer(question,action,hits,allDocs){
  const intro={
    "Explain like I am a beginner":"Let’s take it slowly, step by step — like chatting with a friend:",
    "Explain step by step":"Here it is, broken into simple steps:",
    "Give a real-world example":"Here’s the idea from your document, with a real-world way to picture it:",
    "Explain in Tanglish":"Sollava? Konjam Tamil-English mix la simple-a solluren, pinnadi document oda exact lines iruku:",
    "Prepare a 2-mark answer":"**2-mark answer (concise):**",
    "Prepare a 5-mark answer":"**5-mark answer (structured):**",
    "Prepare a 13-mark answer":"**13-mark answer (detailed, exam-ready structure):**",
    "Create a comparison table":"",
    "Generate interview questions":"Here are interview-style questions drawn directly from your document passages:",
    "Generate aptitude questions":"Here are practice questions built from your document:",
    "Explain code line by line":"Here is your code explained line by line:",
    "Debug my code":"Let’s debug it calmly — first, what the code does, then likely issues to check:",
    "Create a study plan":"Here’s a study plan built from your document topics:"
  };
  const head=intro[action]||"From your uploaded documents:";
  const passages=hits.map(h=>h.text);
  let body="";
  if(action==="Create a comparison table"){
    const rows=passages.map((p,i)=>{ const m=p.match(/^([^.]{3,60}?)\s+(is|are|means|refers to)\s+(.*)$/i); return m?`| ${m[1].trim()} | ${m[3].trim()} |`:`| Point ${i+1} | ${p} |`; });
    body="| Concept | Meaning (from your document) |\n|---|---|\n"+rows.join("\n");
  } else if(action==="Generate interview questions"||action==="Generate aptitude questions"){
    body=passages.map((p,i)=>`${i+1}. Based on: “${p}”\n   → Ask yourself: Can I explain this in 30 seconds without looking?`).join("\n\n");
  } else if(action==="Explain code line by line"||action==="Debug my code"){
    const code=(question.match(/```([\s\S]*?)```/)||[])[1]||question;
    const lines=code.split("\n").filter(l=>l.trim());
    const explainLine=l=>{
      const t=l.trim();
      if(/^\s*#/.test(l)) return "a comment — notes for humans, ignored by Python";
      if(/^def\s/.test(t)) return "defines a function (a reusable block) here";
      if(/^for\s/.test(t)) return "starts a loop — repeats for every item";
      if(/^if\s/.test(t)) return "checks a condition before continuing";
      if(/^return/.test(t)) return "returns a value from the function";
      if(/print\(/.test(t)) return "prints output to the screen";
      if(/\.append\(/.test(t)) return "adds an item to the end of a list";
      if(/^\w+\s*=\s*\[/.test(t)) return "creates a list (ordered items in square brackets)";
      if(/^\w+\s*=/.test(t)) return "assigns a value to a variable";
      if(/^\s/.test(l)) return "an indented block — it runs inside the loop/function above";
      return "executes this statement";
    };
    body=lines.length>2&&lines.length<40?lines.map(l=>`\`${l.trim()}\` → ${explainLine(l)}`).join("\n"):passages.join("\n\n")+"\n\nTip: in Python, indentation matters — a line with wrong spacing is the #1 beginner bug. Check brackets/quotes are closed too.";
  } else if(action==="Create a study plan"){
    const topics=keyTerms(hits.map(h=>h.text).join(" "),8);
    body=passages.slice(0,2).join("\n\n")+"\n\n**Your plan:**\n• Day 1–2: Read and underline these topics: "+topics.join(", ")+"\n• Day 3: Write a 5-mark answer for each from memory\n• Day 4: Take a Quiz Arena round\n• Day 5: Revise flashcards marked “for revision”\n• Exam eve: Re-read only the key-points notes";
  } else if(action==="Prepare a 13-mark answer"){
    body="**Introduction:** "+passages[0]+"\n\n**Main points:**\n"+passages.map(p=>"• "+p).join("\n")+"\n\n**Conclusion:** Revise the bold terms above and practise writing this in your own words within the time limit.";
  } else {
    body=passages.join("\n\n");
    if(action==="Explain like I am a beginner") body+="\n\n💡 Beginner tip: Remember the bold key words — if you can say them in your own words, you truly understand it.";
    if(action==="Give a real-world example") body+="\n\n🌍 Picture it in daily life: plants making food in sunlight is like a tiny solar-powered kitchen in every leaf — ingredients in (water + CO₂), cooked by sunlight, food (glucose) made, and fresh air (oxygen) shared out.";
    if(action==="Explain in Tanglish") body+="\n\nTanglish summary: indha concept-ai document-la clear-a sollirukanga — mela irukura lines padichu, ungaloda words-la oru 2-line answer ezhudha pazhagunga. Exam-la adhae style dhaan marks vaangum!";
  }
  return (head?head+"\n\n":"")+body;
}
const SETUP_MSG = "🤖 **General AI is not connected yet — and I won’t pretend otherwise.**\n\nThis static page contains no Gemini key (by design — keys must never ship in browser code). To enable answers on *any* topic, connect your own secure backend in **Settings → AI backend endpoint**. That server keeps `GEMINI_API_KEY` in its environment and calls Gemini for you.\n\nMeanwhile, switch to **📄 Ask My Documents** above and I’ll happily answer from your uploaded PDFs/TXTs with page citations.";
function backendConfigured(){ return !!((S.settings.backendUrl||"").trim()); }
async function backendAnswer(question,action,hits,conv,mode,docPriority,streamBubble){
  const url=(S.settings.backendUrl||"").trim();
  const ctrl=new AbortController(); chatAbort=ctrl;
  const timeout=setTimeout(()=>ctrl.abort(),45000);
  const passages=(mode==="general")?[]:hits.map(h=>({doc:h.doc,page:h.page,text:h.text}));
  const history=(conv.msgs||[]).slice(-8).map(m=>({role:m.role,text:m.text}));
  let resp;
  try{
    resp=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},signal:ctrl.signal,body:JSON.stringify({
      question, action:action||"", mode, docPriority,
      model:S.settings.model||"gemini-2.0-flash",
      passages, history,
      instructions:"You are NEXI, a friendly orange-squirrel tutor for students. Answer helpfully on any topic when mode is general/auto. When passages are provided, cite document claims as [Document name p.X] using ONLY the given doc/page values — never invent citations. Clearly separate sources with headings '📄 From your documents' and '🤖 General explanation' when both are used. Never claim general knowledge came from a document. If docPriority is true and passages don't answer it, say the information is not found in the uploaded documents first, then optionally add a clearly-labelled general note. Use Markdown and fenced code blocks."
    })});
  }catch(e){ clearTimeout(timeout); throw new Error("Could not reach your AI backend at "+url+" ("+(e.name==="AbortError"?"timed out after 45s — try again or check the server":e.message)+"). Check the endpoint in Settings, then Retry."); }
  clearTimeout(timeout);
  if(!resp.ok){ const tx=await resp.text(); throw new Error("AI backend error ("+resp.status+"): "+tx.slice(0,240)); }
  // SSE stream (Gemini-style data: ... or raw text chunks) or JSON {text}
  const ct=(resp.headers.get("content-type")||"");
  if(ct.includes("application/json")){
    const j=await resp.json().catch(()=>({}));
    const txt=j.text||j.answer||j.candidates?.[0]?.content?.parts?.map(x=>x.text||"").join("")||"";
    if(!txt) throw new Error("AI backend returned an empty JSON response. Expected {\"text\":\"...\"}.");
    return txt.trim();
  }
  if(!resp.body) { const tx=await resp.text(); return tx.trim(); }
  const reader=resp.body.getReader(), dec=new TextDecoder(); let full="";
  while(true){ const {done,value}=await reader.read(); if(done)break; const chunk=dec.decode(value,{stream:true});
    chunk.split("\n").forEach(line=>{ const s=line.trim(); if(s.startsWith("data:")){ try{ const j=JSON.parse(s.slice(5)); full+=j.text||j.answer||j.candidates?.[0]?.content?.parts?.map(x=>x.text||"").join("")||""; }catch(e){ full+=s.slice(5); } } });
    if(streamBubble&&streamBubble.isConnected) streamBubble.innerHTML=md(full)+` <span class="typing"><i></i><i></i><i></i></span>`;
    $("messages").scrollTop=1e6;
  }
  return full.trim();
}
async function sendChat(preset,retry){
  const input=$("chatInput");
  if(typeof preset!=="string") preset=""; const raw=(preset||input.value||"").trim(); if(!raw) return;
  const action=pendingAction; pendingAction="";
  const question=cleanQuestion(raw,action);
  let conv=activeConv(); if(!conv) conv=newConversation(question.slice(0,42));
  if(!conv.mode) conv.mode=S.chatMode||"auto";
  const mode=conv.mode||"auto";
  if(conv.msgs.length===0) conv.title=question.slice(0,42);
  conv.msgs.push({role:"user",text:raw}); save();
  lastQuestion=raw;
  $("chatErr").innerHTML=""; $("chatEmpty").style.display="none";
  renderChatMsgsOnly(conv);
  input.value=""; input.rows=2;
  markActivity("chats");
  const docPriority=/according to (my|the) (document|pdf|notes|file)|in (my|the) (document|pdf|notes|uploaded)|from (my|the) (document|pdf|notes)|my (uploaded )?(document|pdf|notes)/i.test(question);
  const hits=(mode==="general")?[]:retrieve(question,selectedDocs(),4);
  const hasBackend=backendConfigured();
  streaming=true; $("sendBtn").disabled=true; $("stopBtn").classList.remove("hidden");
  let streamText="", stopped=false, sources=[];
  const bubble=document.createElement("div"); bubble.className="msg bot"; bubble.id="streamBubble";
  bubble.innerHTML=`<span class="typing"><i></i><i></i><i></i></span>`; $("messages").appendChild(bubble); $("messages").scrollTop=1e6;
  const typewriter=(full)=>new Promise(resolve=>{
    const arr=full.split(" "); let i=0;
    const iv=setInterval(()=>{ if(!streaming){ stopped=true; clearInterval(iv); resolve(); return; } i+=4; const partial=arr.slice(0,i).join(" "); if(bubble.isConnected) bubble.innerHTML=md(partial)+` <span class="typing"><i></i><i></i><i></i></span>`; $("messages").scrollTop=1e6; if(i>=arr.length){ clearInterval(iv); resolve(); } },30);
  });
  try{
    if(mode==="docs"){
      if(!hits.length){
        streamText="I couldn't find this in your selected documents. Try rephrasing, select the document that covers it, or upload one that does. I won't invent an answer or a page number.";
        sources=[{label:"📄 Documents only · no matching passage",cls:"srcNone"}];
      } else {
        if(hasBackend){
          streamText=await backendAnswer(question,action,hits,conv,mode,docPriority,bubble);
          if(!streamText) throw new Error("AI backend returned an empty response. Check Settings → Test connection, then Retry.");
          sources=[{label:"📄 From your documents (backend-grounded)",cls:"srcDoc"}];
        } else {
          streamText=offlineAnswer(question,action,hits,selectedDocs());
          sources=[{label:"📄 From your documents",cls:"srcDoc"}];
        }
      }
      if(!hasBackend||!hits.length) await typewriter(streamText);
    }
    else if(mode==="general"){
      if(!hasBackend){
        streamText=SETUP_MSG;
        sources=[{label:"🤖 General AI · setup required",cls:"srcNone"}];
        await typewriter(streamText);
      } else {
        streamText=await backendAnswer(question,action,[],conv,mode,false,bubble);
        if(!streamText) throw new Error("AI backend returned an empty response. Check Settings → Test connection, then Retry.");
        sources=[{label:"🤖 General AI (Gemini via your backend)",cls:"srcGen"}];
      }
    }
    else { /* AUTO / HYBRID */
      if(docPriority && !hits.length){
        streamText="You asked about your document specifically, and I couldn't find that information in your selected documents — so I won't invent a citation for it.\n\n"+(hasBackend?"🤖 **General note (not from your document):** connect — see below. Switch to General AI mode if you'd like a general explanation without document claims.":"Switch to General AI mode (once a backend is connected in Settings) if you'd like a general explanation clearly separated from your documents.");
        if(hasBackend){
          try{ const gen=await backendAnswer(question,action,[],conv,"general",false,bubble);
            if(gen){ streamText="I couldn't find that information in your selected documents — no citation can be given for it.\n\n🤖 **General explanation (not from your document):**\n\n"+gen; }
          }catch(e){ /* fall through with honest message + surface error below */ throw e; }
        }
        sources=[{label:"📄 Documents: not found",cls:"srcNone"},{label:"🤖 General AI (labelled, no doc citation)",cls:"srcGen"}];
        if(!hasBackend) await typewriter(streamText);
      }
      else if(hits.length){
        if(hasBackend){
          streamText=await backendAnswer(question,action,hits,conv,mode,docPriority,bubble);
          if(!streamText) throw new Error("AI backend returned an empty response. Check Settings → Test connection, then Retry.");
          sources=[{label:"📄 From your documents",cls:"srcDoc"},{label:"🤖 + General AI explanation",cls:"srcGen"}];
        } else {
          streamText=offlineAnswer(question,action,hits,selectedDocs());
          const wantsCompare=/difference|compare|both|vs\.?|versus|general/i.test(question);
          streamText+="\n\n🤖 **General explanation:** "+(wantsCompare?"(A side-by-side general comparison needs the AI backend — connect it in Settings and Auto mode will present 📄 document facts and 🤖 general knowledge under separate headings, each labelled.)":"(Connect the secure AI backend in Settings and Auto mode will add a clearly-labelled general explanation alongside these cited document facts — it will never present general knowledge as if it came from your PDF.)");
          sources=[{label:"📄 From your documents",cls:"srcDoc"},{label:"🤖 General AI · backend not connected",cls:"srcNone"}];
          await typewriter(streamText);
        }
      }
      else {
        if(hasBackend){
          streamText=await backendAnswer(question,action,[],conv,"general",false,bubble);
          if(!streamText) throw new Error("AI backend returned an empty response. Check Settings → Test connection, then Retry.");
          sources=[{label:"🤖 General AI (Gemini via your backend)",cls:"srcGen"},{label:"📄 Documents: no relevant passage",cls:"srcDoc"}];
        } else {
          streamText=SETUP_MSG+"\n\nYou asked: “"+question+"” — no matching passage was found in your selected documents either, so there is nothing honest I can cite for it.\n\nExamples you *can* ask right now in Documents/Auto mode: “What gas is released during photosynthesis?”, “What does insulin do?”, “Explain Python lists”, “When did the Constitution come into force?”";
          sources=[{label:"🤖 General AI · setup required",cls:"srcNone"},{label:"📄 Documents: no relevant passage",cls:"srcDoc"}];
          await typewriter(streamText);
        }
      }
    }
  }catch(e){
    if(e.name==="AbortError"){ streamText=(streamText||"Generation stopped."); stopped=true; sources.push({label:"⏹ Stopped",cls:"srcNone"}); }
    else{
      $("chatErr").innerHTML=`<div class="notice"><b>Something went wrong:</b> ${esc(e.message)}<br><button class="btn small" style="margin-top:10px" onclick="document.getElementById('regenBtn').click()">↻ Retry</button></div>`;
      bubble.remove(); streaming=false; $("sendBtn").disabled=false; $("stopBtn").classList.add("hidden"); return;
    }
  }
  streaming=false; $("sendBtn").disabled=false; $("stopBtn").classList.add("hidden");
  const cites=(mode==="general")?[]:hits.slice(0,3).map(h=>({doc:h.doc,page:h.page}));
  conv.msgs.push({role:"bot",text:streamText,cites,sources}); save();
  renderChat();
}
function renderChatMsgsOnly(conv){ const w=$("messages"); w.innerHTML=""; conv.msgs.forEach(m=>w.appendChild(msgEl(m))); $("chatEmpty").style.display="none"; w.scrollTop=w.scrollHeight; }
/* ================= SPEECH ================= */
function speak(text){ try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(String(text).replace(/[*`#|]/g,"").slice(0,900)); u.rate=0.98; speechSynthesis.speak(u); }catch(e){ alert("Text-to-speech is not available in this browser."); } }
function stopSpeak(){ try{speechSynthesis.cancel()}catch(e){} }
function voiceSupport(){
  const sr=window.SpeechRecognition||window.webkitSpeechRecognition;
  $("ttsNote").textContent=("speechSynthesis" in window)?"Text-to-speech is supported in this browser.":"Text-to-speech is NOT supported in this browser — try Chrome or Edge.";
  $("sttNote").textContent=sr?"Speech-to-text is available. Tap the mic and speak your question.":"Speech-to-text (SpeechRecognition) is not available in this browser. Chrome on desktop supports it best — you can still type questions normally.";
  $("voiceNote").textContent=sr?"🎤 Speaking works in this browser.":"🎤 Speaking is unavailable here — typing works everywhere.";
}
let recog=null;
function startListening(targetEl,after){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){ if(targetEl) targetEl.textContent="Speech recognition isn't supported in this browser. Please type instead."; return; }
  try{
    recog=new SR(); recog.lang="en-IN"; recog.interimResults=true;
    recog.onresult=e=>{ let t=""; for(const r of e.results) t+=r[0].transcript; targetEl.value=t; if(after) after(t); };
    recog.onerror=e=>{ if(targetEl) targetEl.textContent="Voice error: "+e.error+". You can type instead."; };
    recog.start();
    if(targetEl) targetEl.textContent="Listening… speak now.";
  }catch(e){ if(targetEl) targetEl.textContent="Could not start the microphone: "+e.message; }
}
$("micBtn").onclick=()=>startListening($("chatInput"));
$("ttsPlay").onclick=()=>speak($("ttsText").value);
$("ttsStop").onclick=stopSpeak;
$("sttBtn").onclick=()=>startListening($("sttText"));
$("sttAskBtn").onclick=()=>{ const t=$("sttText").value.trim(); if(!t) return; $("chatInput").value=t; go("chat"); setTimeout(()=>sendChat(),60); };
/* ================= DOCUMENTS ================= */
const drop=$("dropZone"), fileInput=$("fileInput");
drop.onclick=()=>fileInput.click();
drop.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); fileInput.click(); } };
["dragover","dragleave","drop"].forEach(ev=>drop.addEventListener(ev,e=>{ e.preventDefault(); drop.style.borderColor=ev==="dragover"?"#C65D28":""; if(ev==="drop"&&e.dataTransfer.files.length) handleFiles(e.dataTransfer.files); }));
fileInput.onchange=()=>handleFiles(fileInput.files);
async function handleFiles(files){
  const err=$("docErr"); err.innerHTML="";
  const list=[...files];
  for(const f of list){
    const isPdf=f.type==="application/pdf"||/\.pdf$/i.test(f.name);
    const isTxt=f.type.startsWith("text/")||/\.txt$/i.test(f.name);
    if(!isPdf&&!isTxt){ err.innerHTML=`<p class="err">“${esc(f.name)}” was skipped — only PDF and TXT files are accepted.</p>`; continue; }
    if(f.size>10*1024*1024){ err.innerHTML=`<p class="err">“${esc(f.name)}” is over the 10 MB limit and was skipped.</p>`; continue; }
    $("upBarWrap").classList.remove("hidden");
    try{
      let pages=[];
      if(isTxt){ const t=await f.text(); pages=[t]; $("upStatus").textContent=`Read ${f.name} (${t.length} characters)`; }
      else{
        if(!window.pdfjsLib){ $("upStatus").textContent="PDF library failed to load — check your internet connection and retry."; continue; }
        pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        const buf=await f.arrayBuffer();
        const pdf=await pdfjsLib.getDocument({data:buf}).promise;
        for(let i=1;i<=pdf.numPages;i++){
          $("upBar").style.width=Math.round(i/pdf.numPages*100)+"%";
          $("upStatus").textContent=`Extracting page ${i} of ${pdf.numPages} from ${f.name}…`;
          const page=await pdf.getPage(i); const tc=await page.getTextContent();
          pages.push(tc.items.map(it=>it.str).join(" "));
        }
      }
      const joined=pages.join(" ").trim();
      if(joined.length<40){ err.innerHTML=`<div class="notice">⚠️ <b>“${esc(f.name)}” contains no extractable text.</b> This usually means it is a scanned/image PDF. OCR is not available in this static edition, so this file was not added. Try a text-based PDF or a TXT file.</div>`; continue; }
      S.docs.unshift({id:"doc"+Date.now()+Math.random().toString(36).slice(2,6),name:f.name.replace(/\.[^.]+$/,"").replace(/[-_]/g," "),fileName:f.name,pages:pages.map(p=>p.replace(/\s+/g," ").trim()).filter(Boolean),size:f.size,added:Date.now(),selected:true});
      save(); $("upStatus").textContent=`✓ Added “${f.name}” with ${pages.length} page(s).`;
    }catch(e){ err.innerHTML=`<p class="err">Could not read “${esc(f.name)}”: ${esc(e.message)}</p>`; }
  }
  fileInput.value=""; setTimeout(()=>$("upBarWrap").classList.add("hidden"),800);
  renderDocs(); fillDocSelects(); renderDashboard();
}
function renderDocs(){
  fillDocSelects();
  $("docCount").textContent=S.docs.length+" document(s)";
  $("docGrid").innerHTML=S.docs.length?S.docs.map(d=>`
    <div class="card docCard">
      <div class="row spread"><b>${esc(d.name)}</b>${d.sample?'<span class="tag">Sample</span>':""}</div>
      <p class="muted small">${d.pages.length} page(s) · ${(d.size/1024).toFixed(1)} KB · ${sentencesOf(d.pages.join(" ")).length} extractable sentences</p>
      <p class="small" style="margin:0">${esc(sentencesOf(d.pages[0]||"")[0]||"").slice(0,150)}…</p>
      <div class="row">
        <label style="display:flex;gap:6px;align-items:center;margin:0;font-weight:500"><input type="checkbox" data-dsel="${esc(d.id)}" ${d.selected!==false?"checked":""} style="width:auto"> Use in chat</label>
        <button class="btn ghost small" data-preview="${esc(d.id)}">Preview</button>
        <button class="btn ghost small" data-dsum="${esc(d.id)}">Summarise</button>
        <button class="btn ghost small" data-dpack="${esc(d.id)}">🎒 Study Pack</button>
        <button class="btn ghost small" data-ddel="${esc(d.id)}">Delete</button>
      </div>
    </div>`).join(""):'<div class="card"><p class="muted">No documents yet. Upload a PDF or TXT above — or they will appear here.</p></div>';
  document.querySelectorAll("[data-dsel]").forEach(cb=>cb.onchange=()=>{ const d=docById(cb.dataset.dsel); if(d){d.selected=cb.checked; save();} });
  document.querySelectorAll("[data-preview]").forEach(b=>b.onclick=()=>previewDoc(b.dataset.preview));
  document.querySelectorAll("[data-dsum]").forEach(b=>b.onclick=()=>{ $("notesDoc").value=b.dataset.dsum; go("notes"); setTimeout(genNotes,30); });
  document.querySelectorAll("[data-dpack]").forEach(b=>b.onclick=()=>smartPack(b.dataset.dpack));
  document.querySelectorAll("[data-ddel]").forEach(b=>b.onclick=()=>{ if(confirm("Delete this document and its extracted text?")){ S.docs=S.docs.filter(d=>d.id!==b.dataset.ddel); save(); renderDocs(); fillDocSelects(); } });
}
function previewDoc(id){
  const d=docById(id); if(!d) return;
  openModal(`<h2>${esc(d.name)}</h2><p class="muted">${d.pages.length} page(s) · text as extracted in your browser</p>`+d.pages.map((p,i)=>`<h3>Page ${i+1}</h3><p>${esc(p)}</p>`).join(""));
}
function openModal(html){ $("modalRoot").innerHTML=`<div class="modal" role="dialog" aria-modal="true"><div class="modalBox">${html}<button class="btn" style="margin-top:16px" onclick="document.getElementById('modalRoot').innerHTML=''">Close</button></div></div>`; }
function summaryOf(doc,n=5){
  const sents=sentencesOf(doc.pages.join(" "));
  const terms=new Set(keyTerms(doc.pages.join(" "),14));
  const scored=sents.map((s,i)=>({s,i,sc:words(s).filter(w=>terms.has(w)).length+ (i<2?1:0)})).sort((a,b)=>b.sc-a.sc||a.i-b.i).slice(0,n).sort((a,b)=>a.i-b.i).map(x=>x.s);
  return scored.join(" ");
}
function smartPack(docId){
  const d=docById(docId)||docById($("notesDoc")?.value); if(!d){ alert("Upload or select a document first."); return; }
  const summary=summaryOf(d,5);
  const sents=sentencesOf(d.pages.join(" ")).slice(0,5);
  const pack=`NEXUS STUDYMATE AI — Smart Study Pack\nDocument: ${d.name}\n\nSUMMARY\n${summary}\n\nKEY POINTS\n${sents.map(s=>"• "+s).join("\n")}\n\n5 PRACTICE QUESTIONS\n${sents.map((s,i)=>`${i+1}. Explain / answer from memory: ${s.slice(0,90)}…`).join("\n")}\n\nFLASHCARDS\n${buildCards(d,6).map(c=>`Q: ${c.front}\nA: ${c.back}`).join("\n\n")}\n\nREVISION CHECKLIST\n☐ Read the summary aloud\n☐ Write key points from memory\n☐ Flip every flashcard\n☐ Take a 5-question quiz\n☐ Re-read pages you got wrong`;
  const blob=new Blob([pack],{type:"text/plain"}); const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=d.name.replace(/\s+/g,"-")+"-study-pack.txt"; a.click();
  openModal(`<h2>🎒 Smart Study Pack ready</h2><p>Downloaded as a text file for “${esc(d.name)}”. It contains a summary, key points, 5 practice questions, flashcards and a revision checklist — all from your document’s real text.</p><pre class="out">${esc(pack.slice(0,1600))}</pre>`);
}
/* ================= NOTES ================= */
function renderNotes(){ fillDocSelects(); }
function genNotes(){
  const d=docById($("notesDoc").value); if(!d){ $("notesOut").innerHTML='<p class="err">Upload a document first.</p>'; return; }
  const style=$("notesStyle").value, sents=sentencesOf(d.pages.join(" "));
  let title="", body="";
  if(style==="summary"){ title="Summary — "+d.name; body=summaryOf(d,6); }
  else if(style==="keypoints"){ title="Key points — "+d.name; body=sents.slice(0,10).map(s=>"• "+s).join("\n"); }
  else if(style==="simple"){ title="Simplified notes — "+d.name; body=sents.slice(0,8).map(s=>"• "+s).join("\n")+"\n\nBeginner tip: say each point in your own words before moving on."; }
  else { title="Exam-oriented answer — "+d.name; body="**Introduction:** "+(sents[0]||"")+"\n\n**Main points:**\n"+sents.slice(1,8).map(s=>"• "+s).join("\n")+"\n\n**Conclusion:** "+(sents[sents.length-1]||""); }
  // page citations for top sentences
  const cites=[]; sents.slice(0,3).forEach(s=>{ const hits=retrieve(s,[d],1); if(hits[0]) cites.push({doc:d.name,page:hits[0].page}); });
  $("notesOut").innerHTML=`<div class="card"><div class="row spread"><b>${esc(title)}</b><span class="tag">from ${esc(d.name)}</span></div><div style="margin-top:12px">${md(body)}</div>${cites.map(c=>`<span class="cite">📄 ${esc(c.doc)} · p.${c.page}</span>`).join(" ")}<div class="row" style="margin-top:14px"><button class="btn small" id="copyNotesBtn">Copy notes</button><button class="btn ghost small" id="dlNotesBtn">Download .txt</button><button class="btn ghost small" id="notesCardsBtn">Make flashcards →</button></div></div>`;
  $("copyNotesBtn").onclick=()=>{ navigator.clipboard.writeText(title+"\n\n"+body).then(()=>$("copyNotesBtn").textContent="✓ Copied"); };
  $("dlNotesBtn").onclick=()=>{ const b=new Blob([title+"\n\n"+body],{type:"text/plain"}); const a=document.createElement("a"); a.href=URL.createObjectURL(b); a.download=d.name.replace(/\s+/g,"-")+"-notes.txt"; a.click(); };
  $("notesCardsBtn").onclick=()=>{ $("fcDoc").value=d.id; go("flashcards"); setTimeout(genFlashcards,30); };
  markActivity("chats");
}
$("genNotesBtn").onclick=genNotes;
$("smartPackBtn").onclick=()=>smartPack($("notesDoc").value);
$("simplifyBtn").onclick=()=>{
  const t=$("simplifyIn").value.trim(); if(t.length<30){ $("simplifyOut").innerHTML='<p class="err">Paste a longer paragraph first.</p>'; return; }
  const sents=sentencesOf(t); const terms=keyTerms(t,6);
  $("simplifyOut").innerHTML=`<div class="notice"><b>🤖 NEXI says it simply:</b><br><br>${esc(sents.slice(0,3).join(" "))}</div><p><b>Key words to remember:</b> ${terms.map(esc).join(", ")}</p><p class="muted">Analogy: think of this concept like a well-organised toolbox — each tool (key word) has one clear job, and together they solve the problem. Now explain it back in one sentence of your own.</p><button class="btn ghost small" onclick="speak(document.getElementById('simplifyOut').innerText)">🔊 Listen</button>`;
};
$("codeExplainBtn").onclick=()=>codeHelp("Explain code line by line");
$("codeDebugBtn").onclick=()=>codeHelp("Debug my code");
$("codeInterviewBtn").onclick=()=>codeHelp("Generate interview questions");
function codeHelp(action){
  const code=$("codeIn").value.trim(); if(!code){ $("codeOut").innerHTML='<p class="err">Paste some code first.</p>'; return; }
  $("chatInput").value=code+"\n"+action; go("chat"); setTimeout(()=>sendChat(code+"\n"+action),60);
}
/* ================= FLASHCARDS ================= */
let deck=[], deckDocId=null, cardIdx=0, flipped=false;
function buildCards(doc,n=10){
  const sents=sentencesOf(doc.pages.join(" ")).filter(s=>s.length>45);
  const allTerms=keyTerms(doc.pages.join(" "),30);
  const cards=sents.slice(0,n).map(s=>{
    const cand=words(s).filter(w=>allTerms.includes(w)&&w.length>4);
    const term=cand.sort((a,b)=>b.length-a.length)[0];
    if(term){ const front=s.replace(new RegExp("\\b"+term+"\\b","i"),"______"); const q=front.length<s.length+2?"What word is missing? “"+front+"”":"Explain: "+term; return {front:q,back:s,term}; }
    return {front:"Explain this: "+s.slice(0,80)+"…",back:s,term:""};
  });
  return cards;
}
function renderFlashcardsHome(){ fillDocSelects(); renderFlashArea(); }
function genFlashcards(){
  const d=docById($("fcDoc").value); if(!d){ $("flashArea").innerHTML='<p class="err">Upload a document first.</p>'; return; }
  deck=buildCards(d,12); deckDocId=d.id; cardIdx=0; flipped=false;
  if(!deck.length){ $("flashArea").innerHTML='<p class="err">Not enough extractable text in this document to build cards.</p>'; return; }
  markActivity("cards"); renderFlashArea();
}
$("genCardsBtn").onclick=genFlashcards;
function cardState(i){ const k=(deckDocId||"")+"#"+i; return S.cards[k]||""; }
function setCardState(v){ const k=(deckDocId||"")+"#"+cardIdx; if(v) S.cards[k]=v; else delete S.cards[k]; save(); markActivity("cards"); }
function renderFlashArea(){
  const mastered=Object.values(S.cards).filter(v=>v==="mastered").length;
  const revision=Object.values(S.cards).filter(v=>v==="revision").length;
  $("fcProgressTag").textContent=`${mastered} mastered · ${revision} for revision`;
  if(!deck.length){ $("flashArea").innerHTML='<p class="muted" style="text-align:center;padding:24px">Generate a deck above. Click a card to flip it.</p>'; return; }
  const c=deck[cardIdx], st=cardState(cardIdx);
  $("flashArea").innerHTML=`
    <p class="muted" style="text-align:center">Card ${cardIdx+1} of ${deck.length} ${st?`· <b>${st==="mastered"?"✓ Mastered":"↺ For revision"}</b>`:""}</p>
    <div class="flashWrap"><div class="flash ${flipped?"flipped":""}" id="flashCard" tabindex="0" role="button" aria-label="Flashcard, press Enter to flip">
      <div class="face front"><span class="tag">Question — click to flip</span><h3 style="color:#fff">${esc(c.front)}</h3></div>
      <div class="face back"><span class="tag">Answer</span><p>${esc(c.back)}</p></div>
    </div></div>
    <div class="row" style="justify-content:center">
      <button class="btn ghost" id="fcPrev" ${cardIdx===0?"disabled":""}>← Previous</button>
      <button class="btn ghost" id="fcMaster">✓ Mark mastered</button>
      <button class="btn ghost" id="fcRevise">↺ Mark for revision</button>
      <button class="btn" id="fcNext" ${cardIdx===deck.length-1?"disabled":""}>Next →</button>
    </div>
    <div class="progressbar" style="max-width:640px;margin:16px auto"><i style="width:${Math.round((cardIdx+1)/deck.length*100)}%"></i></div>`;
  const flip=()=>{ flipped=!flipped; renderFlashArea(); };
  $("flashCard").onclick=flip; $("flashCard").onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); flip(); } };
  $("fcPrev").onclick=()=>{ cardIdx--; flipped=false; renderFlashArea(); };
  $("fcNext").onclick=()=>{ cardIdx++; flipped=false; renderFlashArea(); };
  $("fcMaster").onclick=()=>{ setCardState("mastered"); flipped=false; renderFlashArea(); };
  $("fcRevise").onclick=()=>{ setCardState("revision"); flipped=false; renderFlashArea(); };
}
/* ================= QUIZ + EXAM ENGINE ================= */
function buildQuiz(doc,count,diff){
  let sents=sentencesOf(doc.pages.join(" ")).filter(s=>s.length>40);
  if(diff==="easy") sents=sents.slice(0,Math.max(count*2,6));
  if(diff==="hard") sents=[...sents].reverse();
  const pool=[...new Set(keyTerms(doc.pages.join(" "),60))];
  const qs=[];
  for(const s of sents){
    if(qs.length>=count) break;
    const cand=words(s).filter(w=>w.length>4&&pool.includes(w)&&s.toLowerCase().indexOf(w)>25);
    if(!cand.length) continue;
    const answer=cand.sort((a,b)=>b.length-a.length)[0];
    const distractors=pool.filter(w=>w.toLowerCase()!==answer.toLowerCase()).sort(()=>Math.random()-.5).slice(0,3);
    if(distractors.length<3) continue;
    const opts=[answer,...distractors].sort(()=>Math.random()-.5);
    const hits=retrieve(s,[doc],1);
    qs.push({q:"Fill in the blank: “"+s.replace(new RegExp("\\b"+answer+"\\b","i"),"______")+"”",options:opts,answer:answer,explain:s,page:hits[0]?hits[0].page:1,doc:doc.name});
  }
  return qs;
}
let quizState=null;
function shuffle(a){ return a.sort(()=>Math.random()-.5); }
$("startQuizBtn").onclick=()=>{
  const d=docById($("quizDoc").value); if(!d){ $("quizArea").innerHTML='<p class="err">Upload a document first.</p>'; return; }
  const qs=buildQuiz(d,parseInt($("quizCount").value),$("quizDiff").value);
  if(!qs.length){ $("quizArea").innerHTML='<p class="err">Not enough text to build questions from this document.</p>'; return; }
  quizState={qs,idx:0,answers:{},mode:$("quizMode").value,started:Date.now(),doc:d.name,docId:d.id,submitted:false,timer:null,secondsLeft:parseInt($("quizTimer").value||"0")*60};
  if(quizState.secondsLeft>0) startClock("quizClock",quizState,()=>submitQuiz());
  renderQuizQ();
};
function startClock(id,st,onDone){
  const el=$(id); el.classList.remove("hidden");
  clearInterval(st.timer);
  const tick=()=>{ const m=Math.floor(st.secondsLeft/60), s=st.secondsLeft%60; el.textContent="⏱ "+String(m).padStart(2,"0")+":"+String(s).padStart(2,"0"); if(st.secondsLeft<=0){ clearInterval(st.timer); onDone(); } st.secondsLeft--; };
  tick(); st.timer=setInterval(tick,1000);
}
function renderQuizQ(){
  const st=quizState; if(!st) return;
  const q=st.qs[st.idx]; const picked=st.answers[st.idx];
  $("quizArea").innerHTML=`<div class="card">
    <div class="row spread"><span class="tag">${st.mode==="battle"?"⚔️ Study Battle · target 80%":"Quiz Arena"} · ${esc(st.doc)}</span><span class="muted small">Question ${st.idx+1} of ${st.qs.length}</span></div>
    <div class="progressbar" style="margin:12px 0"><i style="width:${(st.idx)/st.qs.length*100}%"></i></div>
    <h3>${esc(q.q)}</h3>
    ${q.options.map((o,i)=>{ let cls="opt"; if(picked!==undefined){ if(o===q.answer) cls+=" correct"; else if(o===picked) cls+=" wrong"; } return `<button class="${cls}" data-opt="${esc(o)}" ${picked!==undefined?"disabled":""}>${"ABCD"[i]}. ${esc(o)}</button>`; }).join("")}
    ${picked!==undefined?`<div class="notice">${picked===q.answer?"✅ <b>Correct!</b>":"❌ Not quite — the answer is <b>"+esc(q.answer)+"</b>."}<br><span class="small">${esc(q.explain)} <span class="cite">📄 ${esc(q.doc)} · p.${q.page}</span></span></div>`:""}
    <div class="row" style="margin-top:10px">
      <button class="btn ghost" id="qPrev" ${st.idx===0?"disabled":""}>← Previous</button>
      ${st.idx<st.qs.length-1?`<button class="btn" id="qNext">Next →</button>`:`<button class="btn" id="qFinish">Finish & see score</button>`}
    </div></div>`;
  document.querySelectorAll("[data-opt]").forEach(b=>b.onclick=()=>{ st.answers[st.idx]=b.dataset.opt; renderQuizQ(); });
  if($("qPrev")) $("qPrev").onclick=()=>{ st.idx--; renderQuizQ(); };
  if($("qNext")) $("qNext").onclick=()=>{ st.idx++; renderQuizQ(); };
  if($("qFinish")) $("qFinish").onclick=submitQuiz;
}
function submitQuiz(){
  const st=quizState; if(!st||st.submitted) return; st.submitted=true; clearInterval(st.timer); $("quizClock").classList.add("hidden");
  let score=0; const wrongTopics=[];
  st.qs.forEach((q,i)=>{ if(st.answers[i]===q.answer) score++; else wrongTopics.push(st.doc); });
  const pct=Math.round(score/st.qs.length*100);
  S.quizAttempts.unshift({doc:st.doc,score,total:st.qs.length,pct,date:todayKey(),topic:st.doc,mode:st.mode});
  S.quizAttempts=S.quizAttempts.slice(0,60); markActivity("quizzes"); save();
  const mins=((Date.now()-st.started)/60000).toFixed(1);
  $("quizArea").innerHTML=`<div class="card" style="text-align:center">
    <div style="width:120px;margin:auto">${nexiSVG("120px")}</div>
    <h2>${score} / ${st.qs.length} · ${pct}%</h2>
    <p class="muted">${st.mode==="battle"?(pct>=80?"🏆 Battle won — you beat the 80% target!":"⚔️ Target missed — retry the battle and beat 80%."):"Finished in "+mins+" minutes."} ${score>=st.qs.length*0.7?"Great work!":score>=st.qs.length*0.4?"Good effort — review the explanations below.":"Keep going — review each explanation and retry."}</p>
    <div class="text-left" style="text-align:left;margin-top:16px">${st.qs.map((q,i)=>`<p><b>Q${i+1}.</b> ${esc(q.q)}<br><span class="${st.answers[i]===q.answer?"ok":"err"}">${st.answers[i]===q.answer?"✓ Correct":"✗ You chose “"+esc(st.answers[i]||"—")+"” · Correct: "+esc(q.answer)}</span><br><span class="small muted">${esc(q.explain)}</span> <span class="cite">p.${q.page}</span></p>`).join("")}</div>
    <div class="row" style="justify-content:center;margin-top:14px"><button class="btn" onclick="document.getElementById('startQuizBtn').click()">Play again</button><button class="btn ghost" onclick="go('analytics')">See my progress</button></div></div>`;
  window.scrollTo({top:document.getElementById("quizArea").offsetTop-80,behavior:"smooth"});
}
/* Exam */
let examState=null;
$("startExamBtn").onclick=()=>{
  const d=docById($("examDoc").value); if(!d){ $("examArea").innerHTML='<p class="err">Upload a document first.</p>'; return; }
  const qs=buildQuiz(d,parseInt($("examCount").value),"medium");
  if(!qs.length){ $("examArea").innerHTML='<p class="err">Not enough text to build an exam from this document.</p>'; return; }
  examState={qs,idx:0,answers:{},marked:{},doc:d.name,submitted:false,timer:null,secondsLeft:parseInt($("examMins").value||"10")*60};
  startClock("examClock",examState,()=>submitExam(true));
  renderExamQ();
};
function renderExamQ(){
  const st=examState; if(!st) return;
  const q=st.qs[st.idx]; const picked=st.answers[st.idx];
  $("examArea").innerHTML=`<div class="grid" style="grid-template-columns:1fr 240px;gap:16px" id="examGrid">
    <div class="card"><span class="tag">${esc(st.doc)} · Exam</span>
      <h3 style="margin-top:12px">Q${st.idx+1}. ${esc(q.q)}</h3>
      ${q.options.map((o,i)=>`<button class="opt" data-eopt="${esc(o)}" style="${picked===o?"border-color:var(--orange);background:var(--cream);font-weight:700":""}" ${st.submitted?"disabled":""}>${"ABCD"[i]}. ${esc(o)}</button>`).join("")}
      <div class="row" style="margin-top:12px">
        <button class="btn ghost" id="ePrev" ${st.idx===0?"disabled":""}>← Prev</button>
        <button class="btn ghost" id="eMark">${st.marked[st.idx]?"★ Marked for review":"☆ Mark for review"}</button>
        ${st.idx<st.qs.length-1?`<button class="btn" id="eNext">Next →</button>`:`<button class="btn danger" id="eSubmit">Submit exam</button>`}
      </div>
      ${st.submitted?`<div class="notice">${picked===q.answer?"✅ Correct":"❌ Correct answer: <b>"+esc(q.answer)+"</b>"}<br><span class="small">${esc(q.explain)} <span class="cite">📄 p.${q.page}</span></span></div>`:""}
    </div>
    <div class="card"><b>Questions</b><div class="qgrid" style="margin-top:12px">${st.qs.map((_,i)=>`<button class="qnum ${i===st.idx?"cur":""} ${st.marked[i]?"marked":""} ${st.answers[i]!==undefined?"done":""}" data-qn="${i}">${i+1}</button>`).join("")}</div>
      <p class="small muted" style="margin-top:10px">🟨 marked for review · 🟩 answered</p>
      ${!st.submitted?'<button class="btn danger small" id="eSubmit2" style="width:100%">Submit exam</button>':""}
    </div></div>`;
  document.querySelectorAll("[data-eopt]").forEach(b=>b.onclick=()=>{ st.answers[st.idx]=b.dataset.eopt; renderExamQ(); });
  document.querySelectorAll("[data-qn]").forEach(b=>b.onclick=()=>{ st.idx=parseInt(b.dataset.qn); renderExamQ(); });
  if($("ePrev")) $("ePrev").onclick=()=>{ st.idx--; renderExamQ(); };
  if($("eNext")) $("eNext").onclick=()=>{ st.idx++; renderExamQ(); };
  if($("eMark")) $("eMark").onclick=()=>{ st.marked[st.idx]=!st.marked[st.idx]; renderExamQ(); };
  const doSubmit=()=>{ if(confirm("Submit the exam now? Unanswered questions count as wrong.")) submitExam(false); };
  if($("eSubmit")) $("eSubmit").onclick=doSubmit;
  if($("eSubmit2")) $("eSubmit2").onclick=doSubmit;
  if(window.innerWidth<760) $("examGrid").style.gridTemplateColumns="1fr";
}
function submitExam(auto){
  const st=examState; if(!st||st.submitted) return; st.submitted=true; clearInterval(st.timer); $("examClock").classList.add("hidden");
  let score=0; st.qs.forEach((q,i)=>{ if(st.answers[i]===q.answer) score++; });
  const pct=Math.round(score/st.qs.length*100);
  S.quizAttempts.unshift({doc:st.doc,score,total:st.qs.length,pct,date:todayKey(),topic:st.doc,mode:"exam"});
  S.quizAttempts=S.quizAttempts.slice(0,60); markActivity("quizzes"); save();
  renderExamQ();
  const weak=st.qs.filter((q,i)=>st.answers[i]!==q.answer);
  $("examArea").insertAdjacentHTML("afterbegin",`<div class="card" style="margin-bottom:16px;text-align:center"><h2>Result: ${score}/${st.qs.length} (${pct}%)</h2><p class="muted">${auto?"Time expired — exam auto-submitted.":"Exam submitted."} ${weak.length?("Weak topic to revise: <b>"+esc(st.doc)+"</b> — "+weak.length+" missed question(s). Scroll through the questions below to read every explanation."):"Perfect score — no weak topics in this paper!"}</p></div>`);
  window.scrollTo({top:document.getElementById("examArea").offsetTop-80,behavior:"smooth"});
}
/* ================= MINDMAP + GALAXY ================= */
$("genMmBtn").onclick=()=>{
  const d=docById($("mmDoc").value); if(!d){ $("mmOut").innerHTML='<p class="err">Upload a document first.</p>'; return; }
  const sents=sentencesOf(d.pages.join(" "));
  const groups=[]; const per=Math.max(3,Math.ceil(sents.length/4));
  for(let i=0;i<sents.length&&groups.length<4;i+=per) groups.push({title:(keyTerms(sents[i],2).join(" · ")||("Branch "+(groups.length+1))),items:sents.slice(i,i+per)});
  $("mmOut").innerHTML=`<div class="card"><h3>🗺️ ${esc(d.name)}</h3><p class="muted small">Click a branch to expand or collapse it.</p>
    <div class="mmList">${groups.map((g,gi)=>`<div class="mmItem"><button class="chip" data-mm="${gi}" aria-expanded="true">🎯 ${esc(g.title)} <span id="mmArrow${gi}">▾</span></button><div id="mmBody${gi}">${g.items.map(s=>`<p style="margin:6px 0">↳ ${esc(s)}</p>`).join("")}</div></div>`).join("")}</div></div>`;
  document.querySelectorAll("[data-mm]").forEach(b=>b.onclick=()=>{ const body=$("mmBody"+b.dataset.mm), ar=$("mmArrow"+b.dataset.mm); const open=body.style.display!=="none"; body.style.display=open?"none":"block"; ar.textContent=open?"▸":"▾"; b.setAttribute("aria-expanded",String(!open)); });
};
function galaxyHTML(docId){
  const d=docId?docById(docId):S.docs[0]; if(!d) return '<p class="muted">Upload a document to see your Knowledge Galaxy.</p>';
  const terms=keyTerms(d.pages.join(" "),9);
  const cx=300,cy=170;
  let nodes=`<circle cx="${cx}" cy="${cy}" r="46" fill="#F58220"/><text x="${cx}" y="${cy+5}" text-anchor="middle" fill="#fff" font-weight="bold" font-size="13">${esc(d.name.slice(0,16))}</text>`;
  terms.forEach((t,i)=>{ const a=i/terms.length*Math.PI*2-Math.PI/2, r=118, x=cx+Math.cos(a)*r*1.55, y=cy+Math.sin(a)*r*.78; nodes+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#FFB347" stroke-width="2" stroke-dasharray="4 3"/><g class="mmNode" data-gal="${esc(t)}" tabindex="0" role="button" aria-label="Ask NEXI about ${esc(t)}"><circle cx="${x}" cy="${y}" r="27" fill="#38221A"/><text x="${x}" y="${y+4}" text-anchor="middle" fill="#FFE0BD" font-size="10" font-weight="bold">${esc(t.slice(0,11))}</text></g>`; });
  return `<svg viewBox="0 0 600 340" style="width:100%;max-width:720px" role="img" aria-label="Knowledge Galaxy graph for ${esc(d.name)}">${nodes}</svg><p class="small muted">Click any planet to ask NEXI about that term.</p>`;
}
$("genGalaxyBtn").onclick=()=>{ $("galaxyOut").innerHTML=`<div class="card"><h3>🌌 Knowledge Galaxy</h3>${galaxyHTML($("mmDoc").value)}</div>`; bindGalaxy(); };
function bindGalaxy(){ document.querySelectorAll("[data-gal]").forEach(el=>{ const ask=()=>{ $("chatInput").value="Explain "+el.dataset.gal; go("chat"); setTimeout(()=>sendChat(),60); }; el.onclick=ask; el.onkeydown=e=>{ if(e.key==="Enter") ask(); }; }); }
/* ================= PLANNER ================= */
function renderPlanner(){
  const inp=$("planDate"); if(!inp.value){ const d=new Date(); d.setDate(d.getDate()+7); inp.value=todayKey(d); }
  renderPlanList();
}
$("genPlanBtn").onclick=()=>{
  const subjects=$("planSubjects").value.split(",").map(s=>s.trim()).filter(Boolean);
  const hours=parseFloat($("planHours").value||"2");
  const exam=new Date($("planDate").value+"T09:00:00"); if(isNaN(exam)){ alert("Choose a valid exam date."); return; }
  const days=[]; const cur=new Date(); cur.setHours(9,0,0,0);
  let guard=0;
  while(cur<=exam&&guard<30){ days.push(new Date(cur)); cur.setDate(cur.getDate()+1); guard++; }
  S.planner=days.flatMap((d,di)=>{
    const subj=subjects[di%subjects.length];
    const mins=Math.round(hours*60);
    return [
      {id:"t"+d.getTime()+"a",date:todayKey(d),title:`${subj}: focused study (${mins} min)`,priority:di<2?"High":di<5?"Medium":"Low",done:false},
      {id:"t"+d.getTime()+"b",date:todayKey(d),title:`${subj}: recall + 5 flashcards / quiz questions`,priority:"Medium",done:false}
    ];
  });
  save(); renderPlanList();
  $("planOut").insertAdjacentHTML("afterbegin",'<div class="notice">🗓️ Plan generated in your browser from your real inputs (subjects, hours/day, exam date). Tick tasks off as you complete them — progress is saved.</div>');
};
function renderPlanList(){
  if(!S.planner.length){ $("planOut").innerHTML='<div class="card muted">No plan yet — set your subjects and exam date above.</div>'; return; }
  const byDay={}; S.planner.forEach(t=>{(byDay[t.date]=byDay[t.date]||[]).push(t);});
  $("planOut").innerHTML=Object.keys(byDay).sort().map(date=>{
    const d=new Date(date+"T09:00:00");
    return `<div class="card" style="margin-bottom:12px"><b>${fmtDate(d)}</b> <span class="tag">${date}</span>${byDay[date].map(t=>`<label style="display:flex;gap:10px;align-items:flex-start;font-weight:500;margin:8px 0"><input type="checkbox" data-task="${t.id}" ${t.done?"checked":""} style="width:auto;margin-top:3px"><span style="${t.done?"text-decoration:line-through;color:var(--muted)":""}">${esc(t.title)} <span class="tag">${t.priority}</span></span></label>`).join("")}</div>`;
  }).join("")+`<p class="muted">Completed: ${S.planner.filter(t=>t.done).length} of ${S.planner.length} tasks</p>`;
  document.querySelectorAll("[data-task]").forEach(cb=>cb.onchange=()=>{ const t=S.planner.find(x=>x.id===cb.dataset.task); if(t){ t.done=cb.checked; save(); renderPlanList(); } });
}
/* ================= FOCUS ================= */
let focusTimer=null, focusLeft=25*60, focusTotal=25*60, focusRunning=false, focusMode="study";
function renderFocus(){
  const byDay=S.focus.byDay||{}; $("focusCount").textContent=S.focus.total||0; $("focusToday").textContent=byDay[todayKey()]||0;
  updateFocusUI();
}
function updateFocusUI(){
  const m=Math.floor(focusLeft/60), s=focusLeft%60;
  $("focusTime").textContent=String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");
  const p=focusTotal?Math.round((1-focusLeft/focusTotal)*100):0;
  $("focusRing").style.setProperty("--p",p);
  if(!focusRunning) $("focusLabel").textContent=focusMode==="study"?"Ready — press Start":"Break time 🌿";
}
function focusTick(){
  focusLeft--;
  if(focusLeft<=0){
    clearInterval(focusTimer); focusRunning=false;
    if(focusMode==="study"){
      S.focus.total=(S.focus.total||0)+1; S.focus.byDay=S.focus.byDay||{}; S.focus.byDay[todayKey()]=(S.focus.byDay[todayKey()]||0)+1; markActivity("focus"); save();
      focusMode="break"; focusTotal=parseInt($("focusBreak").value||"5")*60; focusLeft=focusTotal;
      $("focusLabel").textContent="Session complete 🎉 — take your break!";
      try{ const u=new SpeechSynthesisUtterance("Focus session complete. Time for a break."); speechSynthesis.speak(u);}catch(e){}
    } else { focusMode="study"; focusTotal=parseInt($("focusStudy").value||"25")*60; focusLeft=focusTotal; $("focusLabel").textContent="Break over — ready for the next session?"; }
    renderFocus(); updateFocusUI(); return;
  }
  updateFocusUI();
}
$("focusStart").onclick=()=>{
  if(focusRunning) return;
  if(focusLeft>=focusTotal||!focusTimer){ focusTotal=parseInt($(focusMode==="study"?"focusStudy":"focusBreak").value||"25")*60; if(focusLeft>focusTotal) focusLeft=focusTotal; }
  focusRunning=true; $("focusLabel").textContent=focusMode==="study"?"Focusing… you’ve got this 🐿️":"On a break 🌿";
  focusTimer=setInterval(focusTick,1000); updateFocusUI();
};
$("focusPause").onclick=()=>{ clearInterval(focusTimer); focusRunning=false; $("focusLabel").textContent="Paused"; updateFocusUI(); };
$("focusReset").onclick=()=>{ clearInterval(focusTimer); focusRunning=false; focusMode="study"; focusTotal=parseInt($("focusStudy").value||"25")*60; focusLeft=focusTotal; renderFocus(); updateFocusUI(); };
$("focusStudy").onchange=$("focusBreak").onchange=()=>{ if(!focusRunning){ focusMode="study"; focusTotal=parseInt($("focusStudy").value||"25")*60; focusLeft=focusTotal; updateFocusUI(); } };
/* ================= DAILY CHALLENGE ================= */
function dailyChallenge(){
  const docs=S.docs; if(!docs.length) return null;
  const dayN=parseInt(todayKey().replace(/-/g,""),10);
  const doc=docs[dayN%docs.length];
  const sents=sentencesOf(doc.pages.join(" ")).filter(s=>s.length>45);
  if(!sents.length) return null;
  const s=sents[dayN%sents.length];
  const cand=words(s).filter(w=>w.length>4);
  const answer=cand.sort((a,b)=>b.length-a.length)[0]||"";
  const pool=[...new Set(keyTerms(doc.pages.join(" "),20))].filter(w=>w!==answer);
  const opts=[answer,...pool.slice(0,3)].sort(()=>Math.random()-.5);
  return {doc:doc.name,page:(retrieve(s,[doc],1)[0]||{}).page||1,q:s.replace(new RegExp("\\b"+answer+"\\b","i"),"______"),answer,explain:s,options:opts};
}
function renderChallengeInto(el){
  const ch=dailyChallenge(); if(!ch){ el.innerHTML='<p class="muted">Upload a document to unlock today’s challenge.</p>'; return; }
  const done=S.challengeDone[todayKey()];
  el.innerHTML=`<p><b>“${esc(ch.q)}”</b></p>
    ${ch.options.map(o=>`<button class="opt" data-ch="${esc(o)}" ${done?"disabled":""}>${esc(o)}</button>`).join("")}
    <div id="chResult">${done?`<div class="notice">⏳ Tomorrow brings a fresh challenge. Yesterday’s answer was revealed in your history.</div>`:`<button class="btn ghost small" id="chHintBtn" style="margin-top:8px">💡 Hint</button> <span id="chHint" class="small muted"></span>`}</div>`;
  const hb=$("chHintBtn"); if(hb) hb.onclick=()=>{ $("chHint").textContent="It’s in "+ch.doc+". The missing word is "+ch.answer.length+" letters and starts with “"+ch.answer[0]+"”."; };
  el.querySelectorAll("[data-ch]").forEach(b=>b.onclick=()=>{
    const right=b.dataset.ch===ch.answer;
    if(right){ S.challengeDone[todayKey()]={answer:ch.answer,right:true}; markActivity("quizzes"); }
    else { S.challengeDone[todayKey()]={answer:ch.answer,right:false}; }
    save();
    $("chResult").innerHTML=`<div class="notice">${right?"✅ Brilliant — correct!":"❌ Not quite — correct answer: <b>"+esc(ch.answer)+"</b>."}<br><span class="small">${esc(ch.explain)} <span class="cite">📄 ${esc(ch.doc)} · p.${ch.page}</span></span></div>`;
    el.querySelectorAll("[data-ch]").forEach(x=>x.disabled=true);
    renderDashboardStatsOnly();
  });
}
/* ================= DASHBOARD + ANALYTICS ================= */
function computedStats(){
  const att=S.quizAttempts;
  const avg=att.length?Math.round(att.reduce((a,x)=>a+x.pct,0)/att.length):null;
  const mastered=Object.values(S.cards).filter(v=>v==="mastered").length;
  const totalCards=Object.keys(S.cards).length?Math.max(Object.keys(S.cards).length,mastered):0;
  const byTopic={};
  att.forEach(a=>{ const t=a.topic||a.doc; byTopic[t]=byTopic[t]||{right:0,total:0}; byTopic[t].right+=a.score; byTopic[t].total+=a.total; });
  const topics=Object.entries(byTopic).map(([t,v])=>({topic:t,pct:Math.round(v.right/v.total*100),total:v.total})).sort((a,b)=>a.pct-b.pct);
  return {att:att.length,avg,mastered,totalCards,topics,chats:S.convs.reduce((a,c)=>a+c.msgs.filter(m=>m.role==="user").length,0),docs:S.docs.length,focus:S.focus.total||0,streak:streakDays()};
}
function renderDashboardStatsOnly(){
  const s=computedStats();
  const tile=(v,l)=>`<div class="card stat"><b>${v}</b><span class="muted">${l}</span></div>`;
  $("dashStats").innerHTML=tile(s.streak+" 🔥","study streak (days)")+tile(s.att,"quizzes attempted")+tile(s.avg===null?"—":s.avg+"%","avg quiz score")+tile(s.mastered,"flashcards mastered")+tile(s.chats,"questions asked")+tile(s.docs,"documents")+tile(s.focus,"focus sessions")+tile((S.planner.filter(t=>t.done).length)+"/"+(S.planner.length||0),"planner tasks done");
}
function renderDashboard(){
  const name=S.settings.name||"";
  $("dashGreet").textContent=name?("Welcome back, "+name+" 🐿️"):"Welcome to NEXUS STUDYMATE AI 🐿️";
  renderDashboardStatsOnly();
  const rec=S.convs.slice(0,4);
  $("dashRecent").innerHTML=rec.length?rec.map(c=>`<div class="convItem" onclick="openConv('${c.id}')"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(c.title)}</span><span class="muted small">${c.msgs.length} msgs</span></div>`).join(""):'<p class="muted">No conversations yet — ask NEXI your first question.</p>';
  const recentDocs=S.docs.slice(0,3);
  $("dashRecent").insertAdjacentHTML("beforeend",`<h3 style="margin-top:16px">📚 Recently added documents</h3>`+(recentDocs.length?recentDocs.map(d=>`<div class="row spread" style="padding:6px 0"><span>${esc(d.name)} ${d.sample?'<span class="tag">Sample</span>':""}</span><button class="btn ghost small" onclick="go('documents')">Open</button></div>`).join(""):'<p class="muted">None yet.</p>'));
  renderChallengeInto($("dashChallenge"));
  // Journey from real activity
  const items=[];
  const days=Object.keys(S.activity).sort().reverse().slice(0,8);
  days.forEach(d=>{ const a=S.activity[d]; const bits=[]; if(a.chats)bits.push(a.chats+" question(s) asked"); if(a.quizzes)bits.push(a.quizzes+" quiz/exam activity"); if(a.focus)bits.push(a.focus+" focus session(s)"); if(a.cards)bits.push(a.cards+" flashcard action(s)"); if(bits.length) items.push(`<p style="margin:6px 0"><span class="tag">${d}</span> ${bits.join(" · ")}</p>`); });
  S.quizAttempts.slice(0,3).forEach(a=>items.unshift(`<p style="margin:6px 0"><span class="tag">${a.date}</span> Quiz on “${esc(a.doc)}”: <b>${a.score}/${a.total} (${a.pct}%)</b></p>`));
  $("journeyList").innerHTML=items.length?items.join(""):'<span class="muted">No activity yet. Ask NEXI a question, finish a quiz, or complete a focus session and it will appear here.</span>';
}
window.openConv=id=>{ S.activeConv=id; save(); go("chat"); };
function renderAnalytics(){
  const s=computedStats();
  const tile=(v,l)=>`<div class="card stat"><b>${v}</b><span class="muted">${l}</span></div>`;
  $("anaStats").innerHTML=tile(s.streak+" 🔥","day streak")+tile(s.att,"quizzes/exams done")+tile(s.avg===null?"—":s.avg+"%","average score")+tile(s.mastered,"cards mastered")+tile(s.chats,"questions asked")+tile(s.focus,"focus sessions")+tile(s.docs,"documents")+tile(Object.keys(S.challengeDone).length,"daily challenges tried");
  $("anaTopics").innerHTML=s.topics.length?s.topics.map(t=>`<p style="margin:10px 0"><b>${esc(t.topic)}</b> <span class="muted small">(${t.total} questions)</span></p><div class="progressbar"><i style="width:${t.pct}%"></i></div><p class="small muted">${t.pct}% correct</p>`).join(""):'<p class="muted">No quiz results yet. Finish a quiz and your per-topic accuracy will appear here.</p>';
  const weak=s.topics.filter(t=>t.pct<60);
  $("anaWeak").innerHTML=weak.length?weak.map(t=>`<div class="notice">⚠️ <b>${esc(t.topic)}</b> — ${t.pct}% correct. Revise this topic, then retry a quiz.</div>`).join(""):(s.topics.length?'<p class="ok">🎉 No weak topics detected yet — all topics are at 60% or above.</p>':'<p class="muted">Take a quiz and NEXI will flag topics where you repeatedly miss questions.</p>');
  const week=[]; for(let i=6;i>=0;i--){ const d=new Date(Date.now()-i*864e5); const k=todayKey(d); week.push({label:d.toLocaleDateString([],{weekday:"narrow"}),active:!!S.activity[k]}); }
  $("anaStreak").innerHTML=`<p><b>${s.streak} day streak</b></p><div class="row">${week.map(w=>`<span class="tag" style="${w.active?"background:var(--grad);color:#fff;border:0":""}">${w.label}${w.active?" ✓":""}</span>`).join("")}</div><p class="small muted" style="margin-top:8px">Last 7 days, from your real activity.</p>`;
  $("galaxy2").innerHTML=galaxyHTML(null); bindGalaxy(); bindGalaxy();
}
/* ================= SETTINGS ================= */
function renderSettings(){
  $("setName").value=S.settings.name||""; $("setTheme").value=S.theme||"light";
  $("setBackend").value=S.settings.backendUrl||""; $("setModel").value=S.settings.model||"gemini-2.0-flash";
  $("deployNotes").textContent=
`THIS FILE (static edition)
• Open index.html in any browser — no server needed for document Guide Mode.
• Hybrid/General AI: deploy the tiny backend below; set GEMINI_API_KEY as a server env var (never in this HTML), then paste ONLY its URL into Settings.
• PDF extraction, retrieval, quizzes and timers all run locally.
• Data persists in the browser's local storage only.

FOR A PRODUCTION / INTERNSHIP-GRADE DEPLOYMENT
1. Move to Next.js (App Router) + TypeScript. Keep this UI; put Gemini calls in a server route (app/api/chat/route.ts) so the key stays server-side.
2. Set GEMINI_API_KEY as a server environment variable (never commit .env; ship .env.example with the name only). Minimal Next.js route: app/api/chat/route.ts reads process.env.GEMINI_API_KEY, calls Gemini server-side with the posted {question, passages, history, mode}, and returns {text} or streams SSE. The browser never sees the key.
3. Store documents in object storage (e.g. S3) + a database for users/conversations; chunk and embed passages for semantic retrieval, always returning document + page citations from real chunks.
4. Deploy the Next.js app to Vercel; add rate limiting, request timeouts and upload size/type validation server-side.
5. The retrieval + citation logic in this file ports directly: passages are sentences with (document, page) metadata, scored before answering.`;
  $("keyMsg").innerHTML=S.settings.backendUrl?'<p class="ok">✓ Backend connected: '+esc(S.settings.backendUrl)+' — General AI calls go to your server (key stays server-side).</p>':'<p class="muted">No backend connected — NEXI answers from your documents (Guide Mode) and shows a setup message for general questions. Connect a backend endpoint above to enable true Hybrid/General AI.</p>';
}
$("saveProfileBtn").onclick=()=>{ S.settings.name=$("setName").value.trim(); applyTheme($("setTheme").value); save(); $("setMsg").innerHTML='<p class="ok">✓ Saved.</p>'; renderDashboard(); };
$("saveBackendBtn").onclick=()=>{ const v=$("setBackend").value.trim(); if(v&&!/^https?:\/\//i.test(v)&&!/^\/api\//.test(v)){ $("keyMsg").innerHTML='<p class="err">Please enter a full http(s) URL or a same-origin path like /api/chat.</p>'; return; } S.settings.backendUrl=v; S.settings.model=$("setModel").value; save(); renderSettings(); renderChat(); };
$("clearBackendBtn").onclick=()=>{ S.settings.backendUrl=""; save(); renderSettings(); renderChat(); };
$("testBackendBtn").onclick=async()=>{
  const url=($("setBackend").value||S.settings.backendUrl||"").trim(); const msg=$("keyMsg");
  if(!url){ msg.innerHTML='<p class="err">Enter a backend endpoint first, then test.</p>'; return; }
  msg.innerHTML='<p class="muted">Testing '+esc(url)+' …</p>';
  const ctrl=new AbortController(); const to=setTimeout(()=>ctrl.abort(),15000);
  try{
    const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},signal:ctrl.signal,body:JSON.stringify({question:"Say hello in one short sentence.",mode:"general",passages:[],history:[],action:""})});
    clearTimeout(to);
    if(r.ok){ msg.innerHTML='<p class="ok">✓ Backend reachable (HTTP '+r.status+'). General AI is connected.</p>'; }
    else { const tx=await r.text(); msg.innerHTML='<p class="err">Backend responded HTTP '+r.status+': '+esc(tx.slice(0,200))+'</p>'; }
  }catch(e){ clearTimeout(to); msg.innerHTML='<p class="err">Could not reach backend: '+esc(e.name==="AbortError"?"timed out after 15s":e.message)+' — check the URL/server, then Retry.</p>'; }
};
$("exportBtn").onclick=()=>{ const b=new Blob([JSON.stringify(S,null,2)],{type:"application/json"}); const a=document.createElement("a"); a.href=URL.createObjectURL(b); a.download="nexus-studymate-my-data.json"; a.click(); };
$("wipeBtn").onclick=()=>{ if(confirm("Erase ALL locally stored data (documents text, chats, progress) and restore the 3 samples?")){ localStorage.removeItem(LSKEY); loadState(); applyTheme(S.theme); renderDocs(); renderChat(); renderDashboard(); $("wipeMsg").innerHTML='<p class="ok">✓ Data erased and samples restored.</p>'; } };
/* ================= INIT ================= */
loadState();
applyTheme(S.theme||"light");
renderDocs(); renderChat(); fillDocSelects(); renderFocus(); voiceSupport();
$("deployNotes") && renderSettings();
