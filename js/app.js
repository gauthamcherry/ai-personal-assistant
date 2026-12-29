const chat=document.getElementById('chat');
function add(text,cls){const d=document.createElement('div');d.className='msg '+cls;d.textContent=text;chat.appendChild(d);chat.scrollTop=chat.scrollHeight;}
add('Hello! I am your AI Personal Assistant. How can I help you today?','bot');
function reply(q){q=q.toLowerCase();if(q.includes('time'))return 'Current time: '+new Date().toLocaleTimeString();if(q.includes('date'))return 'Today: '+new Date().toDateString();if(q.includes('task'))return 'You can add tasks on the right side.';if(q.includes('hello')||q.includes('hi'))return 'Hello! How can I help you?';return 'I understood: "'+q+'". AI API integration can be connected here.';}
function send(){const i=document.getElementById('msg');if(!i.value.trim())return;add(i.value,'user');const q=i.value;i.value='';setTimeout(()=>add(reply(q),'bot'),500);}
document.getElementById('msg').addEventListener('keydown',e=>{if(e.key==='Enter')send();});
function addTask(){const i=document.getElementById('task');if(!i.value.trim())return;const li=document.createElement('li');li.className='list-group-item';li.textContent=i.value;li.onclick=()=>li.classList.toggle('text-decoration-line-through');document.getElementById('tasks').appendChild(li);i.value='';}
function voice(){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){alert('Voice not supported in this browser');return;}const r=new R();r.lang='en-IN';r.onresult=e=>{document.getElementById('msg').value=e.results[0][0].transcript;send();};r.start();}
