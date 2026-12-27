/* Career Discovery R3: shortened, local-only interaction preview.
   No data is sent, stored, matched to jobs or persisted. */
(() => {
"use strict";
const steps=[
{title:"Starting point",description:"Understand the experience and circumstances you bring.",questions:[
["reason","Why are you exploring a change?",["Need income soon","Lost my job or role ended","Want different work","Returning to work","Want independence","Just exploring"],true],
["strength","What kinds of work do you do well?",["Leading or coaching","Solving problems","Organizing or operating","Selling or communicating","Working with technology","Creating or making","Research or analysis","Helping others"],true]]},
{title:"Work you like",description:"Separate what you can do from what you want to do.",questions:[
["enjoy","What gives you energy?",["Building something","Helping others","Creative work","Data and research","Hands-on tasks","Improving processes","Learning or teaching","Building relationships"],true],
["drain","What would you rather avoid?",["Repetitive work","Constant deadlines","High-volume customer contact","Office politics","Too many meetings","Heavy physical work","Unpredictable hours","Not sure"],true]]},
{title:"Work style",description:"Picture the day-to-day conditions where you do your best work.",questions:[
["style","How do you prefer to work?",["Mostly independently","Mostly with others","A mix","Not sure"],false],
["rhythm","What rhythm feels sustainable?",["Predictable structure","Different tasks most days","A mix","Not sure"],false]]},
{title:"Priorities",description:"Consider financial needs and what matters for the next chapter.",questions:[
["urgency","How soon do you need meaningful income?",["Immediately or this month","Within 1–2 months","Within 3–6 months","No urgent income need","Prefer not to say"],false],
["priority","What matters most?",["Stable income","Higher income","Flexibility","Autonomy","Purpose","Low stress","Advancement","Creativity"],true],
["bridge","Would you consider temporary income while building a longer-term path?",["Yes","Maybe, depending on the work","Only if necessary","No","Not sure"],false]]},
{title:"Real-life fit",description:"Explore practical conditions without sharing personal or medical details.",questions:[
["workmode","Which ways of working would you consider?",["Full-time","Part-time","Contract or temporary","Consulting or freelance","Small business","Reselling or gig work"],true],
["fit","What work conditions matter?",["Remote work","Local commute","Flexible schedule","Limited hours","Accessibility needs","Limited travel","No major restrictions","Prefer not to say"],true],
["learning","How much learning time could you consider before earning?",["Almost none","A few weeks","1–3 months","3–6 months or more","If I can earn while learning","Not sure"],false]]},
{title:"Beyond your résumé",description:"Explore interests and skills that may not show up in work history.",questions:[
["hobby","What can you lose yourself in?",["Collecting or restoring things","Making or building","Researching deeply","Learning technology","Helping others","Creating or writing","Finding deals","Sports, history or culture"],true],
["informal","What do people come to you for?",["Solving problems","Tech help","Explaining things","Organizing chaos","Finding resources","Creative ideas","Planning projects","Not sure"],true]]},
{title:"Risk & ownership",description:"Consider how you feel about earning outside a conventional paycheck.",questions:[
["ownership","Would you consider building your own income stream?",["Yes, I would explore it","Maybe alongside a job","Only with low upfront costs","No, I prefer employment","Not sure"],false],
["risk","How much uncertainty could you tolerate?",["Prefer predictable income","Some uncertainty is fine","Comfortable experimenting","Not sure"],false]]},
{title:"AI & future",description:"Understand current use, attitudes and interests.",questions:[
["ai","How do you currently use AI?",["Rarely or never","Personal tasks or research","Occasional work assistance","Regular work or automation","Build AI workflows"],false],
["aidirection","How would you like AI to fit into future work?",["Avoid AI-heavy work","Use it to improve my skills","Explore AI-enabled roles","Build AI tools or automations","Not sure"],false]]},
{title:"Willingness to change",description:"Identify which changes are worth exploring and which boundaries to respect.",questions:[
["change","What would you consider changing?",["My industry","My role or tasks","My work schedule","Training or credentials","My employment type","Starting a business","Not ready to change"],true],
["nonneg","What would you want to protect?",["Financial stability","Family or personal time","Health and accessibility","Work I enjoy","Location","Autonomy","Not sure"],true]]}
];
const list=document.querySelector("#assessment-steps");
const fields=document.querySelector("#assessment-fields");
const form=document.querySelector("#assessment-form");
const result=document.querySelector("#assessment-result");
const count=document.querySelector("#assessment-count");
const progress=document.querySelector("#assessment-progress");
const next=document.querySelector("#assessment-next");
const back=document.querySelector("#assessment-back");
if(!list||!fields||!form||!result||!count||!progress||!next||!back)return;
const answers={};let step=0;
const el=(tag, text, cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const get=(key)=>answers[key]||[];
const display=(key)=>get(key).length?get(key).join(", "):"Not answered";
function sidebar(finished=false){
 list.replaceChildren();
 steps.forEach((s,i)=>{const li=el("li",(i+1)+". "+s.title);if(!finished&&i===step)li.setAttribute("aria-current","step");if(i<step||finished)li.className="done";list.append(li);});
}
function render(focus=false){
 form.hidden=false;result.hidden=true;result.replaceChildren();
 sidebar();
 count.textContent="Section "+(step+1)+" of "+steps.length;
 progress.max=steps.length;progress.value=step+1;
 back.disabled=step===0;next.textContent=step===steps.length-1?"Preview my results":"Next";
 const cfg=steps[step], heading=el("h3",cfg.title);heading.tabIndex=-1;
 fields.replaceChildren(heading,el("p",cfg.description+" You can skip any question."));
 cfg.questions.forEach(([key,label,options,multiple])=>{
  const fs=el("fieldset",undefined,"fly-question"), legend=el("legend",label+(multiple?" (choose all that apply)":" (choose one)")), group=el("div",undefined,"fly-choices");
  fs.append(legend,group);
  options.forEach((option,i)=>{const lab=el("label",undefined,"fly-choice"),inp=el("input");inp.type=multiple?"checkbox":"radio";inp.name=key;inp.value=option;inp.id=key+"-"+i;inp.checked=get(key).includes(option);lab.append(inp,el("span",option));group.append(lab);});
  if(!multiple){const lab=el("label",undefined,"fly-choice"),inp=el("input");inp.type="radio";inp.name=key;inp.value="";inp.checked=get(key).length===0;lab.append(inp,el("span","Skip"));group.append(lab);}
  fields.append(fs);
 });
 if(focus)heading.focus({preventScroll:true});
}
function capture(){
 steps[step].questions.forEach(([key])=>{
  answers[key]=Array.from(fields.querySelectorAll('input[name="'+key+'"]:checked')).map(x=>x.value).filter(Boolean);
 });
}
function summary(){
 form.hidden=true;result.hidden=false;sidebar(true);count.textContent="Preview complete";progress.value=steps.length;
 const heading=el("h3","Your starting point");heading.tabIndex=-1;
 result.replaceChildren(heading,el("p","This preview summarizes your selections. No occupation matches, salary estimates or income promises have been generated."));
 const dl=el("dl",undefined,"fly-summary");
 [["Strengths","strength"],["Activities you enjoy","enjoy"],["Work to avoid","drain"],["Priorities","priority"],["Work conditions","fit"],["Interests outside work","hobby"],["AI direction","aidirection"]].forEach(([name,key])=>{
  const d=el("div");d.append(el("dt",name),el("dd",display(key)));dl.append(d);
 });
 result.append(dl);
 const cards=el("div",undefined,"fly-result-grid");
 const now=el("article"), future=el("article");
 const urgency=display("urgency"), bridge=display("bridge"), types=display("workmode");
 now.append(el("h4","Income Now"),el("p","Income timing: "+urgency+". Bridge work: "+bridge+". Work arrangements: "+types+". The full assessment would compare realistic earning routes against these choices and verified current opportunities."));
 future.append(el("h4","Build Toward"),el("p","Change you would consider: "+display("change")+". Ownership: "+display("ownership")+". Learning time: "+display("learning")+". The full assessment would investigate career or business paths, what transfers, what is missing and the evidence behind each option."));
 cards.append(now,future);result.append(cards);
 result.append(el("p","Pay, hiring demand, entry requirements, training costs and AI exposure need evidence before any recommendation can be made."));
 const actions=el("div",undefined,"fly-wizard-actions");
 const edit=el("button","Edit answers","fly-button");edit.type="button";edit.addEventListener("click",()=>{step=0;render(true);});
 const reset=el("button","Clear preview","fly-button");reset.type="button";reset.addEventListener("click",()=>{Object.keys(answers).forEach(k=>delete answers[k]);step=0;render(true);});
 actions.append(edit,reset);result.append(actions);
 heading.focus({preventScroll:true});
}
next.addEventListener("click",()=>{capture();if(step<steps.length-1){step++;render(true);}else summary();});
back.addEventListener("click",()=>{capture();if(step>0){step--;render(true);}});
form.addEventListener("submit",e=>{e.preventDefault();next.click();});
render();
})();