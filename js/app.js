const chat=document.getElementById('chat');
function add(text,cls){const d=document.createElement('div');d.className='msg '+cls;d.textContent=text;chat.appendChild(d);chat.scrollTop=chat.scrollHeight;}
add('Hello Gowtham! I am Jarvis, your AI Personal Assistant. Ask me time, date, tasks, reminders, notes, or just chat.','bot');
function reply(raw){const q=raw.toLowerCase().trim();
if(q.includes('time'))return 'Current time: '+new Date().toLocaleTimeString('en-IN');
if(q.includes('date')||q.includes('today'))return 'Today is '+new Date().toDateString();
if(q.includes('my name'))return 'Your name is Gowtham Palaniswamy.';
if(q.includes('your name')||q.includes('who are you'))return 'I am Jarvis, your AI Personal Assistant created by Gowtham.';
if(q.includes('hello')||q==='hi'||q.includes('hey'))return 'Hello Gowtham! How can I help you today?';
if(q.includes('how are you'))return 'I am doing great. How are you?';
if(q.includes('task'))return 'Add your task in the Tasks box on the right. Click a task to mark it done.';
if(q.includes('remind'))return 'Tell me what to remind and when, for example: remind me to drink water.';
if(q.includes('note'))return 'Write your note in the Notes box. I will keep it there for you.';
if(q.includes('thank'))return 'You are welcome, Gowtham!';
if(q.includes('bye'))return 'Goodbye Gowtham. Take care!';
if(q.includes('job'))return 'Keep applying to big companies in Coimbatore. Your LinkedIn and GitHub profiles are growing well.';
if(q.includes('linkedin'))return 'Your LinkedIn: linkedin.com/in/gowtham-palaniswamy';
if(q.includes('github'))return 'Your GitHub: github.com/gauthamcherry';
const m=q.match(/(\d+)\s*([+\-*/])\s*(\d+)/);if(m){const a=+m[1],b=+m[3];const r=m[2]==='+'?a+b:m[2]==='-'?a-b:m[2]==='*'?a*b:a/b;return 'Answer: '+r;}
return 'I understood "'+raw+'". I am learning. Try asking time, date, tasks, job, LinkedIn or a calculation like 25+30.';}
function send(){const i=document.getElementById('msg');if(!i.value.trim())return;add(i.value,'user');const q=i.value;i.value='';setTimeout(()=>add(reply(q),'bot'),400);}
document.getElementById('msg').addEventListener('keydown',e=>{if(e.key==='Enter')send();});
function addTask(){const i=document.getElementById('task');if(!i.value.trim())return;const li=document.createElement('li');li.className='list-group-item';li.textContent=i.value;li.onclick=()=>li.classList.toggle('text-decoration-line-through');document.getElementById('tasks').appendChild(li);i.value='';add('Task added.','bot');}
function voice(){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){alert('Voice not supported in this browser');return;}const r=new R();r.lang='en-IN';r.onresult=e=>{document.getElementById('msg').value=e.results[0][0].transcript;send();};r.start();}
