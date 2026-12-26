// ADD YOUR LINKS HERE
const LINKS={github:'',linkedin:'https://www.linkedin.com/in/nisrine-benaissa-7379a02a3',email:'Benissanissrine@gmail.com'};
const DATA={"about": "I am a first-year Digital Infrastructure student at OFPPT in Morocco. I am passionate about information technology, computer networks, Linux systems, cybersecurity, and cloud computing.\n\nI enjoy learning new technologies, exploring technical solutions, and developing my practical skills through academic projects and hands-on exercises.", "skills": "Networking: Cisco Packet Tracer, IPv4 / IPv6, VLAN & Inter-VLAN Routing, DHCP, RIP Routing, Network Configuration\nOperating Systems: Linux (Ubuntu / Debian), Windows 11, CMD, PowerShell\nVirtualization: VMware, Virtual Machines\nCybersecurity: Basic Cybersecurity Concepts, Network Security Fundamentals\nCloud Computing: Basic Cloud Computing Concepts, IaaS, PaaS, SaaS Fundamentals\nProgramming & Office: Python, Word, Excel, PowerPoint, Google Sheets", "edu": "OFPPT \u00b7 2026 to present: Digital Infrastructure, 1st year\nAmendis \u00b7 07/2026 to 09/2026: Observation internship: customer reception, archiving, cash desk operations, telecom activities\nFSJES \u00b7 2025 to 2026: Management studies, first year validated\nAl Wijdane Center \u00b7 07/2024 to 09/2024: Office computing course: Word, Excel, PowerPoint\nLyc\u00e9e Imam Al Ghazali \u00b7 2024 to 2025: Baccalaureate in Physical Sciences (Physics and Chemistry)", "tags": ["Cisco Packet Tracer", "IPv4 / IPv6", "VLAN & Inter-VLAN Routing", "DHCP", "RIP Routing", "Network Configuration", "Linux (Ubuntu / Debian)", "Windows 11", "CMD", "PowerShell", "VMware", "Virtual Machines", "Network Security Fundamentals", "IaaS, PaaS, SaaS Fundamentals", "Python", "Word", "Excel", "PowerPoint", "Google Sheets"]},$=i=>document.getElementById(i);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.social').forEach(a=>{const k=a.dataset.key,v=LINKS[k];
 if(v){a.href=k==='email'?'mailto:'+v:v;if(k==='linkedin'){a.target='_blank';a.rel='noopener'}}else a.onclick=e=>{e.preventDefault();$('note').textContent=k+' link coming soon.'}});
document.querySelectorAll('.cv').forEach(btn=>btn.onclick=()=>{
 const a=document.createElement('a');a.href='cv.pdf';a.download='CV Nisrine Benaissa.pdf';a.click()});

// terminal
const ANSWERS={about:DATA.about,skills:DATA.skills,education:DATA.edu,help:'Commands: about, skills, education, help, clear'};
function run(c){c=c.trim().toLowerCase();if(!c)return;const out=$('out');if(c==='clear'){out.textContent='';return}
 const b=document.createElement('b'),p=document.createElement('p');b.textContent='nisrine@lab:~$ '+c;p.textContent=Object.hasOwn(ANSWERS,c)?ANSWERS[c]:'Command not found. Type "help".';
 out.append(b,p);out.scrollTop=b.offsetTop-out.offsetTop}
document.querySelectorAll('.cmds button').forEach(b=>b.onclick=()=>run(b.textContent));
$('form').onsubmit=e=>{e.preventDefault();run($('cmd').value);$('cmd').value=''};

// skill galaxy
const box=$('sphere'),tags=DATA.tags.map((t,i)=>{const s=document.createElement('span');s.textContent=t;box.append(s);const y=1-2*(i+.5)/DATA.tags.length,r=Math.sqrt(1-y*y),a=i*2.39996;return{s,x:Math.cos(a)*r,y,z:Math.sin(a)*r}});
let vx=.004,vy=.001;
function rot(){const R=Math.min(box.clientWidth*.36,box.clientHeight*.44);
 for(const t of tags){let{x,y,z}=t;[x,z]=[x*Math.cos(vx)-z*Math.sin(vx),x*Math.sin(vx)+z*Math.cos(vx)];[y,z]=[y*Math.cos(vy)-z*Math.sin(vy),y*Math.sin(vy)+z*Math.cos(vy)];Object.assign(t,{x,y,z});
  t.s.style.transform=`translate(-50%,-50%) translate(${x*R}px,${y*R}px) scale(${.7+(z+1)*.25})`;t.s.style.opacity=.25+(z+1)*.375;t.s.style.zIndex=Math.round(z*10)+10}
 if(!still)requestAnimationFrame(rot)}
box.onpointermove=e=>{const r=box.getBoundingClientRect();vx=((e.clientX-r.left)/r.width-.5)*.03;vy=((e.clientY-r.top)/r.height-.5)*.02};
box.onpointerleave=()=>{vx=.004;vy=.001};
rot();

// data tunnel
const c=$('tunnel'),x=c.getContext('2d');let T=0,mx=0,my=0;
function size(){c.width=innerWidth;c.height=innerHeight}
function tunnel(){x.clearRect(0,0,c.width,c.height);const cx=c.width/2+mx*90,cy=c.height*.42+my*90,M=Math.max(c.width,c.height);
 for(let i=0;i<14;i++){const z=((i/14-T)%1+1)%1,r=M*.04/(z+.04),o=(1-z)*.45;
  x.strokeStyle=i%2?`rgba(157,92,255,${o})`:`rgba(61,107,255,${o})`;x.lineWidth=1+(1-z);x.beginPath();
  for(let k=0;k<=6;k++){const a=k*Math.PI/3+z*2;x[k?'lineTo':'moveTo'](cx+Math.cos(a)*r,cy+Math.sin(a)*r)}x.stroke()}
 for(let i=0;i<60;i++){const a=i*2.39996,z=((i*.137-T*3)%1+1)%1,r=M*.05/(z+.05);
  x.strokeStyle=`rgba(94,242,255,${(1-z)*.8})`;x.beginPath();x.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);x.lineTo(cx+Math.cos(a)*r*1.08,cy+Math.sin(a)*r*1.08);x.stroke()}
 if(!still){T+=.0012;requestAnimationFrame(tunnel)}}
addEventListener('resize',()=>{size();if(still){tunnel();rot()}});
addEventListener('pointermove',e=>{if(still)return;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;$('id').style.setProperty('--ry',mx*30+'deg');$('id').style.setProperty('--rx',-my*30+'deg')});
size();tunnel();

const links=document.querySelectorAll('.dock a');
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50%'});
document.querySelectorAll('section').forEach(s=>spy.observe(s));
if(!still){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
 document.querySelectorAll('h2,.term,.groups article,.cable li,.projects article').forEach(s=>io.observe(s));
 const words=['> connecting the world, one packet at a time','> ping 127.0.0.1 ... success','Router(config)# router rip'],el=$('type');
 let w=0,n=words[0].length,d=-1;
 (function type(){n+=d;el.textContent=words[w].slice(0,n);let t=d>0?60:30;if(n===words[w].length){d=-1;t=1800}else if(n===0){d=1;w=(w+1)%words.length}setTimeout(type,t)})();
}
