const movies = [
  {
    img: "https://img.youtube.com/vi/aJ-HZuLcKeA/sddefault.jpg",
    title: "Growcast #00 | Conheça a Growdev",
    link: "https://www.youtube.com/embed/aJ-HZuLcKeA",
    category: "growcast",
  },
  {
    img: "https://img.youtube.com/vi/7OWT3lfHYvE/sddefault.jpg",
    title: "Growcast #01 | Carreira em tecnologia",
    link: "https://www.youtube.com/embed/7OWT3lfHYvE",
    category: "growcast",
  },
  {
    img: "https://img.youtube.com/vi/ci1eQGPK89o/sddefault.jpg",
    title: "Growcast #02 | Como ingressar na área tech",
    link: "https://www.youtube.com/embed/ci1eQGPK89o",
    category: "growcast",
  },
  {
    img: "https://img.youtube.com/vi/WM7pGG7OicQ/sddefault.jpg",
    title: "Growcast #03 | Superando desafios",
    link: "https://www.youtube.com/embed/WM7pGG7OicQ",
    category: "growcast",
  },

  {
    img: "https://img.youtube.com/vi/QsuhYgsSYQo/sddefault.jpg",
    title: "Webinar Flutter",
    link: "https://www.youtube.com/embed/QsuhYgsSYQo",
    category: "webinar-flutter",
  },
  {
    img: "https://img.youtube.com/vi/ouDn8z3PSqs/sddefault.jpg",
    title: "Flutter na prática",
    link: "https://www.youtube.com/embed/ouDn8z3PSqs",
    category: "webinar-flutter",
  },
  {
    img: "https://img.youtube.com/vi/cxDqLZt4m4U/sddefault.jpg",
    title: "Webinar Desenvolvimento Mobile",
    link: "https://www.youtube.com/embed/cxDqLZt4m4U",
    category: "webinar-flutter",
  },

  {
    img: "https://img.youtube.com/vi/FiZMowbaiJA/sddefault.jpg",
    title: "Jornada UX/UI",
    link: "https://www.youtube.com/embed/FiZMowbaiJA",
    category: "ux-ui",
  },
  {
    img: "https://img.youtube.com/vi/cwqDu0ZzbYE/sddefault.jpg",
    title: "Como trabalhar com UX/UI",
    link: "https://www.youtube.com/embed/cwqDu0ZzbYE",
    category: "ux-ui",
  },
  {
    img: "https://img.youtube.com/vi/ZMZjQ9aRuIY/sddefault.jpg",
    title: "UX/UI para iniciantes",
    link: "https://www.youtube.com/embed/ZMZjQ9aRuIY",
    category: "ux-ui",
  },

  {
    img: "https://img.youtube.com/vi/GWd1Nq7Sofc/sddefault.jpg",
    title: "Vídeo especial Growdev",
    link: "https://www.youtube.com/embed/GWd1Nq7Sofc",
    category: "diversos",
  },
  {
    img: "https://img.youtube.com/vi/dJ6y1zMjVXU/sddefault.jpg",
    title: "Tecnologia e carreira",
    link: "https://www.youtube.com/embed/dJ6y1zMjVXU",
    category: "diversos",
  },
  {
    img: "https://img.youtube.com/vi/Mw3q0gqD0xQ/sddefault.jpg",
    title: "Dicas para devs",
    link: "https://www.youtube.com/embed/Mw3q0gqD0xQ",
    category: "diversos",
  },
];

function createVideoCard(movie) {
  const card = document.createElement("div");
  card.classList.add("video-card");

  card.innerHTML = `
    <img src="${movie.img}" alt="${movie.title}">
    <div class="video-card-overlay">
      <button class="play-button" type="button">▶</button>
      <p>${movie.title}</p>
    </div>
  `;

  card.addEventListener("click", () => {
    const videoFrame = document.getElementById("videoFrame");
    videoFrame.src = `${movie.link}?autoplay=1`;

    const modal = new bootstrap.Modal(document.getElementById("videoModal"));
    modal.show();
  });

  return card;
}

function renderMovies() {
  const sections = {
    growcast: document.getElementById("growcast"),
    "webinar-flutter": document.getElementById("webinar-flutter"),
    "ux-ui": document.getElementById("ux-ui"),
    diversos: document.getElementById("diversos"),
  };

  movies.forEach((movie) => {
    const section = sections[movie.category];

    if (section) {
      section.appendChild(createVideoCard(movie));
    }
  });
}

const videoModal = document.getElementById("videoModal");

if (videoModal) {
  videoModal.addEventListener("hidden.bs.modal", () => {
    document.getElementById("videoFrame").src = "";
  });
}

renderMovies();