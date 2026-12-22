// ==========================================
// VISIT ALGERIA - MAIN DATA
// ==========================================

const destinations = [
  {
    id: 1,
    name: 'Jardin d’Essai',
    region: 'Nord',
    wilaya: 'Alger',
    category: 'Nature',
    duration: '2–3 heures',
    season: 'Printemps · Automne',
    desc: 'Un jardin botanique historique au cœur d’Alger, idéal pour une promenade au calme.',
    image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1000&q=85',
    reason: 'Pour une pause nature et une découverte urbaine.'
  },
  {
    id: 2,
    name: 'Casbah d’Alger',
    region: 'Nord',
    wilaya: 'Alger',
    category: 'Patrimoine',
    duration: 'Demi-journée',
    season: 'Printemps · Automne',
    desc: 'Un quartier historique aux ruelles, aux maisons traditionnelles et aux récits multiples.',
    image: 'https://images.unsplash.com/photo-1562835155-9c9b4f2f9c7d?auto=format&fit=crop&w=1000&q=85',
    reason: 'Pour les amateurs d’histoire et d’architecture.'
  },
  {
    id: 3,
    name: 'Tassili n’Ajjer',
    region: 'Sud',
    wilaya: 'Djanet',
    category: 'Désert',
    duration: 'Plusieurs jours',
    season: 'Automne · Hiver',
    desc: 'Un vaste paysage saharien connu pour ses formations rocheuses et son patrimoine rupestre.',
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&q=85',
    reason: 'Pour une expérience nature et aventure.'
  },
  {
    id: 4,
    name: 'Ponts de Constantine',
    region: 'Est',
    wilaya: 'Constantine',
    category: 'Patrimoine',
    duration: 'Une journée',
    season: 'Printemps · Automne',
    desc: 'Une ville spectaculaire où les ponts relient les quartiers au-dessus des gorges.',
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1000&q=85',
    reason: 'Pour les panoramas et le patrimoine urbain.'
  },
  {
    id: 5,
    name: 'Santa Cruz',
    region: 'Ouest',
    wilaya: 'Oran',
    category: 'Ville',
    duration: '2–3 heures',
    season: 'Toute l’année',
    desc: 'Un site emblématique dominant la baie d’Oran et offrant une vue remarquable.',
    image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85',
    reason: 'Pour combiner découverte urbaine et beaux points de vue.'
  },
  {
    id: 6,
    name: 'Parc national du Djurdjura',
    region: 'Nord',
    wilaya: 'Tizi Ouzou',
    category: 'Nature',
    duration: 'Une journée',
    season: 'Printemps · Été',
    desc: 'Montagnes, forêts et paysages pour les amoureux de plein air.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85',
    reason: 'Pour les activités de plein air et les paysages.'
  }
];


// ==========================================
// EVENT TRACKER DATA
// ==========================================

const events = [
  {
    id: 1,
    title: 'Rencontres du patrimoine',
    type: 'Culture',
    wilaya: 'Alger',
    day: '18',
    month: 'JAN',
    date: '18 janvier 2027',
    place: 'Alger — lieu à confirmer',
    desc: 'Une rencontre autour des récits, des métiers et du patrimoine vivant.'
  },
  {
    id: 2,
    title: 'Semaine des arts sahariens',
    type: 'Festival',
    wilaya: 'Tamanrasset',
    day: '06',
    month: 'FÉV',
    date: '6 février 2027',
    place: 'Tamanrasset — lieu à confirmer',
    desc: 'Une programmation de démonstrations artisanales et de découvertes culturelles.'
  },
  {
    id: 3,
    title: 'Regards sur la ville',
    type: 'Exposition',
    wilaya: 'Constantine',
    day: '22',
    month: 'FÉV',
    date: '22 février 2027',
    place: 'Constantine — lieu à confirmer',
    desc: 'Une exposition photographique consacrée aux villes algériennes.'
  },
  {
    id: 4,
    title: 'Soirée musiques du monde',
    type: 'Musique',
    wilaya: 'Oran',
    day: '14',
    month: 'MARS',
    date: '14 mars 2027',
    place: 'Oran — lieu à confirmer',
    desc: 'Une soirée musicale mettant à l’honneur les influences et les rencontres.'
  },
  {
    id: 5,
    title: 'Festival des oasis',
    type: 'Festival',
    wilaya: 'Tamanrasset',
    day: '03',
    month: 'AVR',
    date: '3 avril 2027',
    place: 'Sud algérien — lieu à confirmer',
    desc: 'Un rendez-vous fictif autour des oasis, des paysages et des traditions.'
  },
  {
    id: 6,
    title: 'Ateliers créatifs',
    type: 'Culture',
    wilaya: 'Alger',
    day: '19',
    month: 'AVR',
    date: '19 avril 2027',
    place: 'Alger — lieu à confirmer',
    desc: 'Des ateliers de découverte artistique pour petits et grands.'
  }
];


// ==========================================
// SELECTORS AND LOCAL STORAGE
// ==========================================

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

let currentDestination = null;

let savedFavorites = JSON.parse(
  localStorage.getItem('va-favorites') || '[]'
);

let savedEvents = JSON.parse(
  localStorage.getItem('va-events') || '[]'
);

let albums = JSON.parse(
  localStorage.getItem('va-albums') || '[]'
);


// ==========================================
// MAIN NAVIGATION
// ==========================================

function go(screen) {
  $$('.screen').forEach(element => {
    element.classList.toggle('active', element.id === screen);
  });

  $$('[data-screen]').forEach(element => {
    element.classList.toggle(
      'active',
      element.dataset.screen === screen
    );
  });

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

  if (screen === 'space') {
    renderSpace('favorites');
  }
}

$$('[data-screen]').forEach(button => {
  button.addEventListener('click', () => {
    go(button.dataset.screen);
  });
});


// ==========================================
// DESTINATION CARDS
// ==========================================

function card(destination) {
  return `
    <article class="destination-card" data-id="${destination.id}">

      <div
        class="destination-image"
        style="background-image:url('${destination.image}')"
      >

        <span class="tag">${destination.category}</span>

        <button
          class="heart ${savedFavorites.includes(destination.id) ? 'saved' : ''}"
          data-fav="${destination.id}"
          aria-label="Ajouter aux favoris"
        >
          ${savedFavorites.includes(destination.id) ? '♥' : '♡'}
        </button>

      </div>

      <div class="card-body">

        <small>
          ${destination.wilaya.toUpperCase()}
          ·
          ${destination.region.toUpperCase()}
        </small>

        <h3>${destination.name}</h3>

        <p>${destination.desc}</p>

        <div class="card-bottom">
          <span>Découvrir</span>
          <span>↗</span>
        </div>

      </div>
    </article>
  `;
}

function bindCards(root) {

  root.querySelectorAll('.destination-card').forEach(cardElement => {

    cardElement.addEventListener('click', event => {

      if (event.target.closest('[data-fav]')) {
        return;
      }

      openDetail(+cardElement.dataset.id);

    });

  });

  root.querySelectorAll('[data-fav]').forEach(button => {

    button.addEventListener('click', event => {

      event.stopPropagation();

      toggleFavorite(+button.dataset.fav);

    });

  });

}


// ==========================================
// RENDER DESTINATIONS
// ==========================================

function renderDestinations() {

  const featured = $('#featuredDestinations');

  featured.innerHTML = destinations
    .slice(0, 3)
    .map(card)
    .join('');

  bindCards(featured);

  filterDestinations();

}

function filterDestinations() {

  const query = ($('#destinationSearch')?.value || '').toLowerCase();

  const category = $('#categoryFilter')?.value || 'all';

  const region = $('#regionFilter')?.value || 'all';

  const filtered = destinations.filter(destination => {

    const searchableText = (
      destination.name +
      ' ' +
      destination.wilaya +
      ' ' +
      destination.desc
    ).toLowerCase();

    return (
      searchableText.includes(query) &&
      (category === 'all' || destination.category === category) &&
      (region === 'all' || destination.region === region)
    );

  });

  $('#allDestinations').innerHTML = filtered.length
    ? filtered.map(card).join('')
    : '<div class="space-empty">Aucune destination ne correspond à votre recherche.</div>';

  bindCards($('#allDestinations'));

}


// ==========================================
// FAVORITES
// ==========================================

function toggleFavorite(id) {

  savedFavorites = savedFavorites.includes(id)
    ? savedFavorites.filter(item => item !== id)
    : [...savedFavorites, id];

  localStorage.setItem(
    'va-favorites',
    JSON.stringify(savedFavorites)
  );

  renderDestinations();

  if ($('#space').classList.contains('active')) {
    renderSpace('favorites');
  }

}


// ==========================================
// DESTINATION DETAILS
// ==========================================

function openDetail(id) {

  const destination = destinations.find(item => item.id === id);

  if (!destination) return;

  currentDestination = destination;

  $('#destinationDetail').innerHTML = `

    <button class="back-link" data-screen="explore">
      ← Retour à l'exploration
    </button>

    <div
      class="detail-hero"
      style="background-image:url('${destination.image}')"
    ></div>

    <div class="detail-info">

      <div>

        <span class="eyebrow">
          ${destination.wilaya.toUpperCase()}
          ·
          ${destination.category.toUpperCase()}
        </span>

        <h1>${destination.name}</h1>

        <p>${destination.desc}</p>

        <p>
          <b>Pourquoi découvrir ce lieu ?</b>
          ${destination.reason}
        </p>

        <p>
          <b>Meilleure période indicative :</b>
          ${destination.season}
        </p>

        <p>
          <b>Durée indicative :</b>
          ${destination.duration}
        </p>

        <p class="data-note">
          Informations de démonstration — conditions d’accès et horaires
          à confirmer auprès de sources officielles.
        </p>

      </div>

      <aside class="info-box">

        <h3>Ajouter à votre voyage</h3>

        <p>
          Gardez ce lieu dans vos favoris ou ajoutez-le à votre
          prochaine proposition d’itinéraire.
        </p>

        <button class="btn primary" id="detailFav">
          ${savedFavorites.includes(id) ? '♥ Enregistré' : '♡ Ajouter aux favoris'}
        </button>

        <button
          class="btn"
          id="detailPlan"
          style="background:#edf1e9;color:#174b3d;margin-top:10px;width:100%"
        >
          Ajouter à mon itinéraire →
        </button>

      </aside>

    </div>
  `;

  go('detail');

  $('#detailFav').onclick = () => {

    toggleFavorite(id);

    $('#detailFav').textContent = savedFavorites.includes(id)
      ? '♥ Enregistré'
      : '♡ Ajouter aux favoris';

  };

  $('#detailPlan').onclick = () => {

    go('planner');

    $('#itineraryResult').innerHTML = `
      <p class="data-note">
        Destination sélectionnée :
        <b>${destination.name}</b>.
        Complétez vos préférences pour générer une proposition.
      </p>
    `;

  };

  $('#destinationDetail [data-screen]').onclick = () => go('explore');

}


// ==========================================
// EVENT TRACKER
// ==========================================

function renderEvent(event) {

  return `
    <article class="event-card">

      <div class="date-block">
        <b>${event.day}</b>
        ${event.month}
      </div>

      <div>

        <small>
          ${event.type.toUpperCase()}
          ·
          ${event.wilaya.toUpperCase()}
        </small>

        <h3>${event.title}</h3>

        <p>
          ${event.date}<br>
          ${event.place}
        </p>

        <p>${event.desc}</p>

        <button data-event="${event.id}">
          ${savedEvents.includes(event.id)
            ? '♥ Enregistré'
            : '♡ Enregistrer l’événement'}
        </button>

      </div>

    </article>
  `;

}

function bindEvents(root) {

  root.querySelectorAll('[data-event]').forEach(button => {

    button.onclick = () => {

      const id = +button.dataset.event;

      savedEvents = savedEvents.includes(id)
        ? savedEvents.filter(item => item !== id)
        : [...savedEvents, id];

      localStorage.setItem(
        'va-events',
        JSON.stringify(savedEvents)
      );

      renderEvents();

      if ($('#space').classList.contains('active')) {
        renderSpace('savedEvents');
      }

    };

  });

}

function renderEvents() {

  const query = ($('#eventSearch')?.value || '').toLowerCase();

  const category = $('#eventCategory')?.value || 'all';

  const region = $('#eventRegion')?.value || 'all';

  const filtered = events.filter(event => {

    const searchableText = (
      event.title +
      ' ' +
      event.wilaya +
      ' ' +
      event.desc
    ).toLowerCase();

    return (
      searchableText.includes(query) &&
      (category === 'all' || event.type === category) &&
      (region === 'all' || event.wilaya === region)
    );

  });

  $('#allEvents').innerHTML = filtered.length
    ? filtered.map(renderEvent).join('')
    : '<div class="space-empty">Aucun événement trouvé.</div>';

  bindEvents($('#allEvents'));

  $('#homeEvents').innerHTML = events
    .slice(0, 3)
    .map(event => `
      <div class="event-mini">

        <div class="date-block">
          <b>${event.day}</b>
          ${event.month}
        </div>

        <div>
          <h3>${event.title}</h3>
          <p>${event.wilaya} · ${event.type}</p>
        </div>

      </div>
    `)
    .join('');

}


// ==========================================
// SEARCH AND FILTER LISTENERS
// ==========================================

$('#homeSearchBtn').onclick = () => {

  $('#destinationSearch').value = $('#homeSearch').value;

  go('explore');

  filterDestinations();

};

$('#homeSearch').addEventListener('keydown', event => {

  if (event.key === 'Enter') {
    $('#homeSearchBtn').click();
  }

});

[
  'destinationSearch',
  'categoryFilter',
  'regionFilter'
].forEach(id => {

  $('#' + id).addEventListener('input', filterDestinations);

});

[
  'eventSearch',
  'eventCategory',
  'eventRegion'
].forEach(id => {

  $('#' + id).addEventListener('input', renderEvents);

});


// ==========================================
// AI PLANNER SIMULATION
// ==========================================

$('#plannerForm').addEventListener('submit', event => {

  event.preventDefault();

  const formData = new FormData(event.target);

  const interests = formData.getAll('interest');

  const chosen = destinations
    .filter(destination => {

      return (
        !interests.length ||
        interests.includes(destination.category) ||
        (
          interests.includes('Aventure') &&
          destination.category === 'Désert'
        )
      );

    })
    .slice(0, 3);

  $('#itineraryResult').innerHTML = `

    <div class="itinerary-card">

      <span class="eyebrow">
        PROPOSITION DE DÉMONSTRATION
      </span>

      <h2>Votre escapade en Algérie</h2>

      <p>
        Départ : <b>${formData.get('start')}</b>
        · Durée : ${formData.get('duration')}
        · Budget : ${formData.get('budget')}
        · Voyage : ${formData.get('companions')}
      </p>

      ${chosen.map((destination, index) => `

        <div class="itinerary-day">

          <b>
            Étape ${index + 1} — ${destination.name}
          </b>

          <br>

          <span>
            ${destination.wilaya} · ${destination.duration}
          </span>

          <br>

          <small>${destination.reason}</small>

        </div>

      `).join('')}

      <p class="data-note">
        Cette proposition est une simulation basée sur vos choix,
        pas une recommandation IA ni un itinéraire vérifié.
      </p>

      <button class="btn primary" id="saveTrip">
        Enregistrer cette proposition
      </button>

    </div>

  `;

  $('#saveTrip').onclick = () => {

    const trips = JSON.parse(
      localStorage.getItem('va-trips') || '[]'
    );

    trips.push({

      start: formData.get('start'),

      duration: formData.get('duration'),

      items: chosen.map(destination => destination.name),

      created: new Date().toLocaleDateString('fr-FR')

    });

    localStorage.setItem(
      'va-trips',
      JSON.stringify(trips)
    );

    $('#saveTrip').textContent = '✓ Proposition enregistrée';

  };

});


// ==========================================
// PERSONAL SPACE
// ==========================================

function renderSpace(tab) {

  $$('.tab').forEach(button => {

    button.classList.toggle(
      'active',
      button.dataset.tab === tab
    );

  });

  const panel = $('#spacePanel');

  // FAVORITES

  if (tab === 'favorites') {

    const favorites = destinations.filter(destination =>
      savedFavorites.includes(destination.id)
    );

    panel.innerHTML = favorites.length
      ? `<div class="destination-grid">${favorites.map(card).join('')}</div>`
      : '<div class="space-empty">♡<br><br>Vos destinations favorites apparaîtront ici.</div>';

    bindCards(panel);

  }

  // TRAVEL ALBUM

  else if (tab === 'albums') {

    panel.innerHTML = `

      <div class="album-tools">

        <div>
          <b>Mes souvenirs de voyage</b>
          <p class="data-note">
            Créez des albums pour conserver vos moments préférés.
          </p>
        </div>

        <button class="btn primary" id="newAlbum">
          + Créer un album
        </button>

      </div>

      <div class="album-grid">

        ${albums.map(album => `

          <div class="album-tile">

            <span>▧</span>

            <b>${escapeHtml(album.name)}</b>

            <small>
              ${escapeHtml(album.place || 'Destination à préciser')}
              · Album privé
            </small>

          </div>

        `).join('')}

      </div>

      ${albums.length
        ? ''
        : '<div class="space-empty">Aucun album pour le moment. Créez votre premier album de voyage.</div>'}

    `;

    $('#newAlbum').onclick = () => {

      const name = prompt('Nom de votre album :');

      if (name?.trim()) {

        const place = prompt('Destination (facultatif) :') || '';

        albums.push({
          name: name.trim(),
          place
        });

        localStorage.setItem(
          'va-albums',
          JSON.stringify(albums)
        );

        renderSpace('albums');

      }

    };

  }

  // SAVED EVENTS

  else if (tab === 'savedEvents') {

    const saved = events.filter(event =>
      savedEvents.includes(event.id)
    );

    panel.innerHTML = saved.length
      ? `<div class="event-grid">${saved.map(renderEvent).join('')}</div>`
      : '<div class="space-empty">Aucun événement sauvegardé pour le moment.</div>';

    bindEvents(panel);

  }

  // PRIVACY

  else {

    panel.innerHTML = `

      <div class="privacy-card">

        <b>Vos données dans cette démonstration</b>

        <p>
          Les favoris, albums, événements sauvegardés et propositions
          sont conservés localement dans le navigateur via localStorage.
          Aucune donnée n’est envoyée à un serveur.
        </p>

      </div>

      <div class="privacy-card">

        <b>Personnalisation</b>

        <p>
          Vous gardez le contrôle des préférences saisies dans le
          planificateur. Cette maquette ne réalise aucun profilage réel.
        </p>

        <label>
          <input type="checkbox" id="privacyConsent">
          Autoriser la mémorisation locale de mes préférences de démonstration.
        </label>

      </div>

      <div class="privacy-card">

        <b>Effacer mes données de démonstration</b>

        <p>
          Cette action supprime les favoris, albums, événements et
          itinéraires enregistrés dans ce navigateur.
        </p>

        <button
          class="btn"
          id="clearData"
          style="background:#f6e9e4;color:#9c4e3b"
        >
          Effacer mes données locales
        </button>

      </div>

    `;

    $('#clearData').onclick = () => {

      if (confirm('Effacer toutes les données locales de démonstration ?')) {

        [
          'va-favorites',
          'va-events',
          'va-albums',
          'va-trips'
        ].forEach(key => localStorage.removeItem(key));

        savedFavorites = [];
        savedEvents = [];
        albums = [];

        renderSpace('privacy');

      }

    };

  }

  $$('.tab').forEach(button => {

    button.onclick = () => renderSpace(button.dataset.tab);

  });

}


// ==========================================
// HTML ESCAPING
// ==========================================

function escapeHtml(text) {

  return text.replace(/[&<>"']/g, character => ({

    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'

  })[character]);

}


// ==========================================
// FENNAK CHATBOT
// ==========================================

const chat = $('#chatPanel');

function openChat() {

  chat.classList.add('open');

  chat.setAttribute('aria-hidden', 'false');

  $('#chatInput').focus();

}

function closeChat() {

  chat.classList.remove('open');

  chat.setAttribute('aria-hidden', 'true');

}

$('#chatFab').onclick = openChat;

$('#openChat').onclick = openChat;

$('#closeChat').onclick = closeChat;


// Fennak's simulated answers

function replyFor(message) {

  const text = message.toLowerCase();

  if (/alger|casbah/.test(text)) {

    return 'À Alger, vous pouvez commencer par la Casbah, le Jardin d’Essai et les promenades du front de mer. Vous préférez patrimoine, nature ou gastronomie ?';

  }

  if (/famille|enfant/.test(text)) {

    return 'Pour une sortie en famille, privilégiez des activités adaptées à l’âge des enfants, des trajets raisonnables et des lieux accessibles. Je peux vous aider à préparer une liste selon votre wilaya.';

  }

  if (/sahara|désert|djanet/.test(text)) {

    return 'Le Sahara offre des paysages extraordinaires. Pensez à vérifier la saison, les conditions d’accès, les autorisations et à organiser la sortie avec des professionnels locaux.';

  }

  if (/budget|prix|coût/.test(text)) {

    return 'Le budget dépend de la saison, du transport, de l’hébergement et des activités. Je peux vous aider à comparer des options économiques, modérées ou confort.';

  }

  if (/salam|azul|bonjour/.test(text)) {

    return 'Azul ! Marhba bik 😊 Dites-moi ce que vous aimez découvrir et je vous proposerai quelques pistes.';

  }

  return 'Très bonne question ! Je suis la version de démonstration de Fennak. Essayez de me demander une destination, une idée de sortie en famille ou des conseils pour organiser votre voyage.';

}


// Add chat messages

function addMessage(text, type) {

  const message = document.createElement('div');

  message.className = 'message ' + type;

  message.textContent = text;

  $('#chatMessages').append(message);

  $('#chatMessages').scrollTop =
    $('#chatMessages').scrollHeight;

}


// Submit chatbot message

$('#chatForm').onsubmit = event => {

  event.preventDefault();

  const input = $('#chatInput');

  const message = input.value.trim();

  if (!message) return;

  addMessage(message, 'user');

  input.value = '';

  setTimeout(() => {

    addMessage(replyFor(message), 'bot');

  }, 350);

};


// Quick chatbot prompts

$$('.quick-prompts button').forEach(button => {

  button.onclick = () => {

    $('#chatInput').value = button.textContent;

    $('#chatForm').requestSubmit();

  };

});


// ==========================================
// INITIALIZE APPLICATION
// ==========================================

renderDestinations();

renderEvents();