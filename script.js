const $ = (s) => document.querySelector(s);
const nav = $('#mainNav');
$('#menuToggle').addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
$('#year').textContent = new Date().getFullYear();

function updateClocks(){
  document.querySelectorAll('.clock-card').forEach(card => {
    const time = new Intl.DateTimeFormat('pt-BR',{timeZone:card.dataset.zone,hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date());
    card.querySelector('strong').textContent = time;
  });
}
updateClocks(); setInterval(updateClocks,1000);

function youtubeId(raw){
  try {
    const u = new URL(raw);
    if (u.hostname.includes('youtu.be')) return u.pathname.slice(1);
    if (u.hostname.includes('youtube.com')) {
      if (u.pathname === '/watch') return u.searchParams.get('v');
      if (u.pathname.startsWith('/embed/')) return u.pathname.split('/')[2];
      if (u.pathname.startsWith('/shorts/')) return u.pathname.split('/')[2];
    }
  } catch(e){}
  return null;
}
$('#musicForm').addEventListener('submit', e => {
  e.preventDefault();
  const id = youtubeId($('#musicUrl').value.trim());
  const box = $('#musicPlayer');
  if (!id || !/^[\w-]{11}$/.test(id)) { box.textContent = 'Link não reconhecido. Cole um link válido de vídeo ou playlist do YouTube.'; return; }
  const url = new URL('https://www.youtube-nocookie.com/embed/' + id);
  const original = new URL($('#musicUrl').value.trim());
  const list = original.searchParams.get('list');
  if (list) url.searchParams.set('list', list);
  box.classList.remove('empty-state');
  box.innerHTML = '';
  const frame = document.createElement('iframe');
  frame.src = url.toString(); frame.title = 'Player de música do YouTube';
  frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  frame.allowFullscreen = true; box.appendChild(frame);
});

// Chat demonstrativo local. Para chat compartilhado, consulte README.md e configure Firebase.
$('#chatForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#chatName').value.trim();
  const message = $('#chatInput').value.trim();
  if (!name || !message) return;
  const item = document.createElement('div'); item.className = 'message';
  const who = document.createElement('b'); who.textContent = name;
  const body = document.createElement('span'); body.textContent = message;
  item.append(who, body); $('#chatMessages').appendChild(item);
  $('#chatMessages').scrollTop = $('#chatMessages').scrollHeight;
  $('#chatInput').value = '';
});
