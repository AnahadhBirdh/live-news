"use strict";

const newsPool = [
  {
    title: "Global leaders meet to discuss climate action",
    category: "World",
    source: "World Desk",
    description: "New targets for clean energy and public transport were discussed in the summit.",
    breaking: true
  },
  {
    title: "New smartphone chip promises faster performance",
    category: "Technology",
    source: "Tech Wire",
    description: "The chip is designed to improve battery life and support advanced mobile apps.",
    breaking: false
  },
  {
    title: "Local team wins final match after close finish",
    category: "Sports",
    source: "Sports Daily",
    description: "Fans celebrated as the team scored in the last few minutes of the match.",
    breaking: true
  },
  {
    title: "Markets open higher after strong company results",
    category: "Business",
    source: "Market Watch",
    description: "Investors responded positively to growth in banking and technology shares.",
    breaking: false
  },
  {
    title: "Scientists test safer battery recycling method",
    category: "Technology",
    source: "Science Today",
    description: "The process may reduce waste and recover useful metals from old devices.",
    breaking: false
  },
  {
    title: "International aid reaches flood affected areas",
    category: "World",
    source: "Global Report",
    description: "Relief teams delivered food, medicines and temporary shelters to families.",
    breaking: true
  },
  {
    title: "Young athletes selected for national training camp",
    category: "Sports",
    source: "Arena News",
    description: "The selected players will receive coaching support before the tournament.",
    breaking: false
  },
  {
    title: "Small businesses adopt digital payment systems",
    category: "Business",
    source: "Finance Line",
    description: "Shop owners say online payments make daily sales tracking easier.",
    breaking: false
  }
];

let newsList = [];
let activeCategory = "All";
let searchText = "";
let feedTimer = null;
let isPaused = false;
let nextNewsIndex = 0;

const newsFeed = document.querySelector("#newsFeed");
const searchInput = document.querySelector("#searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const refreshBtn = document.querySelector("#refreshBtn");
const pauseBtn = document.querySelector("#pauseBtn");
const clock = document.querySelector("#clock");
const totalNews = document.querySelector("#totalNews");
const visibleNews = document.querySelector("#visibleNews");
const latestCategory = document.querySelector("#latestCategory");
const feedMessage = document.querySelector("#feedMessage");

function updateClock() {
  const now = new Date();
  clock.innerText = now.toLocaleTimeString();
}

function createNewsItem() {
  const item = newsPool[nextNewsIndex];
  nextNewsIndex = (nextNewsIndex + 1) % newsPool.length;

  return {
    title: item.title,
    category: item.category,
    source: item.source,
    description: item.description,
    breaking: item.breaking,
    time: new Date().toLocaleTimeString()
  };
}

function addNewsItem() {
  const news = createNewsItem();
  newsList.unshift(news);

  if (newsList.length > 12) {
    newsList.pop();
  }

  feedMessage.innerText = "Latest update added at " + news.time;
  renderNews();
}

function getFilteredNews() {
  return newsList.filter(function(news) {
    const categoryMatch = activeCategory === "All" || news.category === activeCategory;
    const searchValue = searchText.toLowerCase().trim();
    const titleMatch = news.title.toLowerCase().includes(searchValue);
    const sourceMatch = news.source.toLowerCase().includes(searchValue);

    return categoryMatch && (titleMatch || sourceMatch);
  });
}

function renderNews() {
  const filteredNews = getFilteredNews();
  newsFeed.innerHTML = "";

  totalNews.innerText = newsList.length;
  visibleNews.innerText = filteredNews.length;
  latestCategory.innerText = activeCategory;

  if (filteredNews.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty";
    emptyMessage.innerText = "No news found for the selected search or category.";
    newsFeed.appendChild(emptyMessage);
    return;
  }

  filteredNews.forEach(function(news) {
    const card = document.createElement("article");
    card.className = "news-card";

    if (news.breaking) {
      card.classList.add("breaking");
    }

    card.innerHTML = `
      <div class="news-meta">
        <span class="tag">${news.category}</span>
        <span>${news.source}</span>
        <span>${news.time}</span>
      </div>
      <h3>${news.title}</h3>
      <p>${news.description}</p>
    `;

    newsFeed.appendChild(card);
  });
}

function setActiveCategory(category) {
  activeCategory = category;

  filterButtons.forEach(function(button) {
    button.classList.remove("active");

    if (button.getAttribute("data-category") === category) {
      button.classList.add("active");
    }
  });

  renderNews();
}

function startLiveFeed() {
  feedTimer = setInterval(function() {
    if (!isPaused) {
      addNewsItem();
    }
  }, 5000);
}

searchInput.addEventListener("input", function(event) {
  searchText = event.target.value;
  renderNews();
});

filterButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    setActiveCategory(button.getAttribute("data-category"));
  });
});

refreshBtn.addEventListener("click", function() {
  addNewsItem();
});

pauseBtn.addEventListener("click", function() {
  isPaused = !isPaused;
  pauseBtn.classList.toggle("paused");
  pauseBtn.innerText = isPaused ? "Resume Live Feed" : "Pause Live Feed";
  feedMessage.innerText = isPaused ? "Live updates are paused." : "Live updates are running.";
});

updateClock();
setInterval(updateClock, 1000);

addNewsItem();
addNewsItem();
addNewsItem();
startLiveFeed();
