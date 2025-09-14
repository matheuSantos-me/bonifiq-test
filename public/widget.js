(function () {
  console.log("widget instalado");

  const widgetContainer = document.createElement("div");
  widgetContainer.id = "meu-widget";
  widgetContainer.style.position = "fixed";
  widgetContainer.style.bottom = "20px";
  widgetContainer.style.right = "20px";
  widgetContainer.style.zIndex = "99999";
  widgetContainer.style.fontFamily = "Arial, sans-serif";

  const style = document.createElement("style");
  style.innerHTML = `
    #meu-widget {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
    }

    #meu-widget .widget-card {
      width: 320px;
      max-height: 500px;
      background: linear-gradient(180deg, #6a11cb 0%, #2575fc 100%);
      color: white;
      border-radius: 12px;
      padding: 16px;
      box-shadow: 0 8px 16px rgba(0,0,0,0.25);
      display: none; /* começa fechado */
      flex-direction: column;
      gap: 12px;
      overflow-y: auto;
      margin-bottom: 10px;
    }
      
    #meu-widget .widget-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: bold;
      font-size: 14px;
    }
      
    #meu-widget .close-btn {
      cursor: pointer;
      font-size: 18px;
      font-weight: bold;
    }
        
    #meu-widget .widget-posts {
      display: flex;
      flex-direction: column;
      gap: 10px;
      overflow-y: auto;
    }

    #meu-widget .widget-posts::-webkit-scrollbar {
      width: 8px; 
    }

    #meu-widget .widget-posts::-webkit-scrollbar-track {
      background: rgba(255, 255, 255, 0.1);
      border-radius: 10px;
    }

    #meu-widget .widget-posts::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.5); 
      border-radius: 10px;
    }

    #meu-widget .widget-posts::-webkit-scrollbar-thumb:hover {
      background: rgba(255, 255, 255, 0.8); 
    }

    #meu-widget .widget-posts {
      scrollbar-width: thin;
      scrollbar-color: rgba(255, 255, 255, 0.5) rgba(255, 255, 255, 0.1);
    }

    #meu-widget .widget-item {
      padding: 12px;
      border-radius: 8px;
      font-size: 14px;
      background: linear-gradient(135deg, #8e2de2, #4a00e0);
      text-overflow: ellipsis;
    }

    #meu-widget .widget-item:nth-child(3) {
      background: linear-gradient(135deg, #6a11cb, #2575fc);
    }

    #meu-widget .widget-item:nth-child(4) {
      background: linear-gradient(135deg, #00c6ff, #0072ff);
    }

    #meu-widget .toggle-btn {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: linear-gradient(180deg, #6a11cb 0%, #2575fc 100%);
      border: none;
      color: white;
      font-size: 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 6px 12px rgba(0,0,0,0.25);
      cursor: pointer;
      transition: transform 0.3s ease;
    }
  `;
  document.head.appendChild(style);

  const card = document.createElement("div");
  card.className = "widget-card";
  card.innerHTML = `
    <div class="widget-header">
      <div>
        <div class="user-name">Nome: -</div>
        <div class="user-email">E-mail: -</div>
      </div>
      <div class="close-btn">&times;</div>
    </div>

    <div class="widget-posts"></div>
  `;

  const toggleBtn = document.createElement("button");
  toggleBtn.className = "toggle-btn";
  toggleBtn.innerHTML = "↑";

  toggleBtn.addEventListener("click", () => {
    if (card.style.display === "none") {
      card.style.display = "flex";
      toggleBtn.innerHTML = "↓";
    } else {
      card.style.display = "none";
      toggleBtn.innerHTML = "↑";
    }
  });

  card.querySelector(".close-btn").addEventListener("click", () => {
    card.style.display = "none";
    toggleBtn.innerHTML = "↑";
  });

  widgetContainer.appendChild(card);
  widgetContainer.appendChild(toggleBtn);
  document.body.appendChild(widgetContainer);

  window.addEventListener("updateWidgetUser", (event) => {
    const user = event.detail;
    card.querySelector(".user-name").textContent = `Nome: ${user.name}`;
    card.querySelector(".user-email").textContent = `E-mail: ${user.email}`;
  });

  window.addEventListener("updateWidgetPosts", (event) => {
    const posts = event.detail;

    let postsContainer = card.querySelector(".widget-posts");
    if (!postsContainer) {
      postsContainer = document.createElement("div");
      postsContainer.className = "widget-posts";
      card.appendChild(postsContainer);
    }

    postsContainer.innerHTML = "";

    posts.forEach((post) => {
      const item = document.createElement("div");
      item.className = "widget-item";
      item.innerHTML = `
      <strong>${post.title}</strong>
      <p>${post.body}</p>
    `;
      postsContainer.appendChild(item);
    });
  });
})();
