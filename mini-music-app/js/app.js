// Mini Music App — Deezer search + central preview player (JSONP)
(function(){
  const form = document.getElementById('searchForm');
  const input = document.getElementById('query');
  const results = document.getElementById('results');
  const player = document.getElementById('player');
  const playerCover = document.getElementById('playerCover');
  const playerTitle = document.getElementById('playerTitle');
  const playerArtist = document.getElementById('playerArtist');
  const playerToggle = document.getElementById('playerToggle');

  let audio = new Audio();
  audio.preload = 'none';
  let lastScript = null;
  let currentPreview = null;
  let currentListButton = null;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const q = input.value.trim();
    if(!q) return;
    results.innerHTML = '<p style="color:#94a3b8;padding:12px">Recherche en cours…</p>';
    searchDeezer(q);
  });

  function searchDeezer(query){
    const cbName = 'handleDeezer_' + Date.now();
    window[cbName] = function(payload){
      try{
        renderResults(payload.data || []);
      }finally{
        delete window[cbName];
        if(lastScript && lastScript.parentNode) lastScript.parentNode.removeChild(lastScript);
      }
    };
    const url = 'https://api.deezer.com/search?q=' + encodeURIComponent(query) + '&output=jsonp&callback=' + cbName;
    const script = document.createElement('script');
    script.src = url;
    script.async = true;
    lastScript = script;
    document.body.appendChild(script);
  }

  function renderResults(items){
    if(!items || items.length === 0){
      results.innerHTML = '<p style="color:#94a3b8;padding:12px">Aucun résultat.</p>';
      return;
    }
    results.innerHTML = '';
    items.forEach(track => {
      const card = document.createElement('article');
      card.className = 'card';

      const img = document.createElement('img');
      img.className = 'cover';
      img.src = track.album && track.album.cover_medium ? track.album.cover_medium : '';
      img.alt = track.title;

      const meta = document.createElement('div');
      meta.className = 'meta';
      const title = document.createElement('h3');
      title.className = 'title';
      title.textContent = track.title;
      const subtitle = document.createElement('p');
      subtitle.className = 'subtitle';
      subtitle.textContent = (track.artist ? track.artist.name : '') + ' — ' + (track.album ? track.album.title : '');

      meta.appendChild(title);
      meta.appendChild(subtitle);

      const actions = document.createElement('div');
      actions.className = 'actions';

      const playBtn = document.createElement('button');
      playBtn.className = 'btn';
      playBtn.textContent = '▶︎ Écouter';
      playBtn.dataset.preview = track.preview || '';
      playBtn.dataset.title = track.title || '';
      playBtn.dataset.artist = track.artist ? track.artist.name : '';
      playBtn.dataset.cover = track.album && track.album.cover_small ? track.album.cover_small : '';

      playBtn.addEventListener('click', ()=>{
        const preview = playBtn.dataset.preview;
        if(!preview){
          alert('Aucun aperçu disponible pour ce morceau.');
          return;
        }

        if(currentPreview !== preview){
          audio.src = preview;
          audio.play();
          currentPreview = preview;
          if(currentListButton && currentListButton !== playBtn) currentListButton.textContent = '▶︎ Écouter';
          currentListButton = playBtn;
          playBtn.textContent = '❚❚ Pause';
          showPlayer(playBtn.dataset.cover, playBtn.dataset.title, playBtn.dataset.artist);
        } else {
          if(audio.paused){
            audio.play();
            playBtn.textContent = '❚❚ Pause';
            playerToggle.textContent = '❚❚';
          } else {
            audio.pause();
            playBtn.textContent = '▶︎ Écouter';
            playerToggle.textContent = '▶︎';
          }
        }
      });

      actions.appendChild(playBtn);

      card.appendChild(img);
      card.appendChild(meta);
      card.appendChild(actions);

      results.appendChild(card);
    });
  }

  function showPlayer(cover, title, artist){
    playerCover.src = cover || '';
    playerTitle.textContent = title || '';
    playerArtist.textContent = artist || '';
    player.classList.remove('hidden');
    player.setAttribute('aria-hidden','false');
    playerToggle.textContent = '❚❚';
  }

  function toggleAudio(){
    if(audio.paused){
      audio.play();
      playerToggle.textContent = '❚❚';
      if(currentListButton) currentListButton.textContent = '❚❚ Pause';
    } else {
      audio.pause();
      playerToggle.textContent = '▶︎';
      if(currentListButton) currentListButton.textContent = '▶︎ Écouter';
    }
  }

  playerToggle.addEventListener('click', toggleAudio);

  audio.addEventListener('ended', ()=>{
    playerToggle.textContent = '▶︎';
    if(currentListButton) currentListButton.textContent = '▶︎ Écouter';
    currentPreview = null;
  });

  // sample search on load
  document.addEventListener('DOMContentLoaded', ()=>{
    input.value = 'Daft Punk';
    form.dispatchEvent(new Event('submit', {cancelable:true}));
  });

})();
