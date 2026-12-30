const KEY="istiqomah40_v1";
const tasks=["Menunaikan solat 5 waktu","Solat pada awal waktu","Tasbih Fatimah","Zikir harian","Doa harian","Al-Ma’thurat pagi","Al-Ma’thurat petang","Al-Quran sekurang-kurangnya 1 muka surat"];
const prayers=["Subuh","Zohor","Asar","Maghrib","Isyak"];
let data=load(),day=1,session="pagi",zikirName="Subhanallah";
function blank(){return {days:{},prayers:{},mathurat:{},mathuratDone:{},zikir:{},quran:{},hadithNotes:{}}}
function renderHadith(){
 const selectedDay = Number(document.getElementById("hadithDay").value || day);
 const h = hadis40.find(x => x.nombor === selectedDay);
 if(!h) return;

 document.getElementById("hadithTitle").textContent = "Hadis "+h.nombor+": "+h.tajuk;
 document.getElementById("hadithNarrator").textContent = "Perawi: "+h.perawi;
 document.getElementById("hadithArabic").textContent = h.arab;
 document.getElementById("hadithRumi").textContent = h.rumi;
 document.getElementById("hadithMeaning").textContent = h.maksud;
 document.getElementById("hadithLesson").textContent = h.pengajaran;
 document.getElementById("hadithPractice").textContent = h.amalan;
 document.getElementById("hadithSource").textContent = "Sumber: "+h.sumber+" | Status: "+h.status;
}
function renderMathurat(){
  const container = document.getElementById("mathuratList");
  if(!container) return;

  const tajukSesi = session === "pagi"
    ? "Al-Ma’thurat Pagi"
    : "Al-Ma’thurat Petang";

  const key = day + "_" + session;
  const completed = data.mathuratDone[key] || [];
  const total = mathuratData.length;
  const percentage = Math.round((completed.length / total) * 100);
  const progressText = `${completed.length} daripada ${total} bacaan selesai`;
const completionMessage = completed.length >= total
  ? "🌷 Alhamdulillah! Tahniah. Anda telah menyempurnakan bacaan Al-Ma’thurat. Semoga Allah menerima amalan kita. 🤲"
  : "";
  container.innerHTML = `
    <h3>${tajukSesi}</h3>
    <div class="card">
  <p><b>Kemajuan ${tajukSesi}</b></p>
  <p>${progressText}</p>
  <div style="background:#e5e7eb;border-radius:20px;height:12px;">
    <div style="background:#6b9b72;width:${percentage}%;height:12px;border-radius:20px;"></div>
  </div>
  <p>${percentage}% selesai</p>
  <p style="color:#4f8057;font-weight:bold;text-align:center;">
  ${completionMessage}
</p>
</div>
    ${mathuratData.map(item => `
      <div class="card">
        <h3>${item.nombor}. ${item.tajuk}</h3>
       <p class="arabic" dir="rtl">${session === "pagi" ? (item.arabPagi || item.arab) : (item.arabPetang || item.arab)}</p>
        <p><b>Bacaan Rumi:</b></p>
        <p>${session === "pagi" ? (item.rumiPagi || item.rumi) : (item.rumiPetang || item.rumi)}</p>
        <p><b>Maksud:</b></p>
        <p>${session === "pagi" ? (item.maksudPagi || item.maksud) : (item.maksudPetang || item.maksud)}</p>
        <p class="tiny">Bilangan bacaan: ${item.ulangan} kali</p>
        <label class="check">
          <input type="checkbox"
            data-mathurat="${item.nombor}"
            ${completed.includes(item.nombor) ? "checked" : ""}>
          <span>Selesai dibaca</span>
        </label>
      </div>
    `).join("")}
  `;
}
function load(){try{return {...blank(),...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{return blank()}}
function save(){localStorage.setItem(KEY,JSON.stringify(data));render()}
function arr(obj,k){return obj[k]||[]}
function render(){
 document.getElementById("dayStat").textContent=`${day}/40`;
 const complete=Object.values(data.days).filter(a=>a.length===8).length;
 document.getElementById("completeStat").textContent=complete;
 document.getElementById("percentStat").textContent=Math.round(complete/40*100)+"%";
 document.getElementById("overallBar").style.width=(complete/40*100)+"%";
 document.getElementById("dayLabel").textContent=String(day).padStart(2,"0")+" / 40";
 const checked=arr(data.days,day);
 document.getElementById("dailyCount").textContent=checked.length+"/8";
 document.getElementById("taskList").innerHTML=tasks.map((t,i)=>`<label class="check"><input type="checkbox" data-task="${i}" ${checked.includes(i)?"checked":""}><span>${t}</span></label>`).join("");
 document.getElementById("prayerList").innerHTML=prayers.map((p,i)=>`<label class="check"><input type="checkbox" data-prayer="${i}" ${arr(data.prayers,day).includes(i)?"checked":""}><span>${p}</span></label>`).join("");
 document.getElementById("zikirCount").textContent=(data.zikir[zikirName]||0);
 document.getElementById("mathuratCount").textContent=(data.mathurat[day+"_"+session]||0);
 document.getElementById("historyGrid").innerHTML=Array.from({length:40},(_,i)=>{let n=i+1,done=arr(data.days,n).length===8;return `<div class="history-item ${done?"done":""}"><strong>${done?"✓":String(n).padStart(2,"0")}</strong>${done?"Selesai":arr(data.days,n).length+"/8"}</div>`}).join("");
 document.getElementById("quranPage").value=data.quran[day]||"";
 document.getElementById("quranSaved").textContent=data.quran[day]?`Rekod hari ${day}: muka surat ${data.quran[day]}`:"";
 document.getElementById("hadithDay").value=String(day);
 document.getElementById("hadithNote").value=data.hadithNotes[day]||"";
 document.getElementById("hadithSaved").textContent=data.hadithNotes[day]?"Catatan disimpan untuk hari ini.":"";
  renderHadith();
  renderMathurat();
}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tab,.panel").forEach(x=>x.classList.remove("active"));b.classList.add("active");document.getElementById(b.dataset.tab).classList.add("active")}));
document.getElementById("prevDay").onclick=()=>{day=Math.max(1,day-1);render()};
document.getElementById("nextDay").onclick=()=>{day=Math.min(40,day+1);render()};
document.getElementById("taskList").addEventListener("change",e=>{if(e.target.dataset.task!==undefined){let a=arr(data.days,day),i=+e.target.dataset.task;data.days[day]=e.target.checked?[...new Set([...a,i])]:a.filter(x=>x!==i);save()}});
document.getElementById("prayerList").addEventListener("change",e=>{if(e.target.dataset.prayer!==undefined){let a=arr(data.prayers,day),i=+e.target.dataset.prayer;data.prayers[day]=e.target.checked?[...new Set([...a,i])]:a.filter(x=>x!==i);save()}});
document.getElementById("zikirSelect").onchange=e=>{zikirName=e.target.value;render()};
document.getElementById("mathuratList").addEventListener("change",e=>{
  if(e.target.dataset.mathurat !== undefined){
    const key = day + "_" + session;
    const nombor = Number(e.target.dataset.mathurat);
    const completed = data.mathuratDone[key] || [];

    data.mathuratDone[key] = e.target.checked
      ? [...new Set([...completed,nombor])]
      : completed.filter(x=>x !== nombor);

    localStorage.setItem(KEY,JSON.stringify(data));
    renderMathurat();
  }
});
document.getElementById("zikirPlus").onclick=()=>{data.zikir[zikirName]=(data.zikir[zikirName]||0)+1;save()};
document.getElementById("zikirMinus").onclick=()=>{data.zikir[zikirName]=Math.max(0,(data.zikir[zikirName]||0)-1);save()};
document.getElementById("zikirReset").onclick=()=>{if(confirm("Set semula kaunter zikir ini?")){data.zikir[zikirName]=0;save()}};
document.querySelectorAll(".segment").forEach(b=>b.onclick=()=>{session=b.dataset.session;document.querySelectorAll(".segment").forEach(x=>x.classList.toggle("selected",x===b));render()});
document.getElementById("mathuratPlus").onclick=()=>{let k=day+"_"+session;data.mathurat[k]=(data.mathurat[k]||0)+1;save()};
document.getElementById("mathuratMinus").onclick=()=>{let k=day+"_"+session;data.mathurat[k]=Math.max(0,(data.mathurat[k]||0)-1);save()};
document.getElementById("mathuratReset").onclick=()=>{if(confirm("Set semula kaunter sesi ini?")){data.mathurat[day+"_"+session]=0;save()}};
document.getElementById("saveQuran").onclick=()=>{let v=Number(document.getElementById("quranPage").value);if(!v||v<1||v>604){alert("Masukkan nombor muka surat antara 1 hingga 604.");return}data.quran[day]=v;save();alert("Rekod Al-Quran disimpan.")};
const hd=document.getElementById("hadithDay");for(let i=1;i<=40;i++){let o=document.createElement("option");o.value=i;o.textContent=`Hari ${i} · Hadis ${i}`;hd.appendChild(o)}
hd.onchange=()=>{
 document.getElementById("hadithNote").value=data.hadithNotes[hd.value]||"";
 renderHadith();
};
document.getElementById("saveHadith").onclick=()=>{data.hadithNotes[hd.value]=document.getElementById("hadithNote").value.trim();save();alert("Catatan hadis disimpan.")};
document.getElementById("exportData").onclick=()=>{let blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="sandaran-istiqomah-40-hari.json";a.click();URL.revokeObjectURL(a.href)};
document.getElementById("importButton").onclick=()=>document.getElementById("importFile").click();
document.getElementById("importFile").onchange=async e=>{let f=e.target.files[0];if(!f)return;try{let x=JSON.parse(await f.text());if(!x.days||!x.prayers)throw Error();data={...blank(),...x};save();alert("Sandaran berjaya dimuat naik.")}catch{alert("Fail sandaran tidak sah.")}e.target.value=""};
document.getElementById("clearData").onclick=()=>{if(confirm("Padam SEMUA rekod pada peranti ini? Tindakan ini tidak boleh dibatalkan.")){data=blank();save()}};
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();
