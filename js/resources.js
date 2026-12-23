// Create an element with some text inside it
function createElement(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

// Resources page: list the chapters of one class as links
function showChapterList(className) {
  const list = document.querySelector("#" + className + "-list");
  if (!list) return;

  if (chapters[className].length === 0) {
    list.appendChild(createElement("p", "Coming soon."));
  }

  let lastUnit = "";

  chapters[className].forEach(function (chapter) {
    // Add a heading each time a new unit starts
    if (chapter.unit !== lastUnit) {
      list.appendChild(createElement("h3", chapter.unit));
      lastUnit = chapter.unit;
    }

    let label = chapter.title;
    if (chapter.videos.length === 0 && !chapter.pdf) {
      label = label + " (coming soon)";
    }

    const link = createElement("a", label);
    link.href = "chapter.html?class=" + className + "&chapter=" + chapter.id;
    link.className = "chapter-link";
    list.appendChild(link);
  });
}

// Chapter page: show the chapter named in the address bar
function showChapter() {
  const box = document.querySelector("#chapter");
  if (!box) return;

  const params = new URLSearchParams(window.location.search);
  const classChapters = chapters[params.get("class")] || [];
  const chapter = classChapters.find(function (item) {
    return item.id === params.get("chapter");
  });

  if (!chapter) {
    box.appendChild(createElement("h1", "Chapter not found"));
    return;
  }

  document.title = chapter.title + " | GoalX";
  box.appendChild(createElement("h1", chapter.title));

  if (chapter.videos.length === 0) {
    box.appendChild(createElement("p", "Videos coming soon."));
  }

  chapter.videos.forEach(function (video) {
    box.appendChild(createElement("h3", video.title));
    const player = document.createElement("iframe");

    if (video.playlist) {
      player.src = "https://www.youtube.com/embed/videoseries?list=" + video.playlist;
    } else {
      player.src = "https://www.youtube.com/embed/" + video.id;
    }

    player.title = video.title;
    player.referrerPolicy = "strict-origin-when-cross-origin";
    player.allowFullscreen = true;
    player.loading = "lazy";
    box.appendChild(player);
  });

  if (chapter.pdf) {
    const download = createElement("a", "Download Notes");
    download.href = chapter.pdf;
    download.download = "";
    download.className = "button";
    box.appendChild(download);
  }
}

showChapterList("class11");
showChapterList("class12");
showChapter();
