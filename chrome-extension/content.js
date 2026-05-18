// Content script: Injects the GitHub Chat widget toggle button and iframe
(function () {
  // Prevent duplicate injection
  if (document.getElementById("github-chat-extension-root")) return;

  // Create toggle button
  const toggleBtn = document.createElement("div");
  toggleBtn.id = "github-chat-toggle";
  toggleBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z"/><path d="M7 9h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2z"/></svg>';
  toggleBtn.title = "Toggle GitHub Chat";

  // Create chat container (hidden by default)
  const chatContainer = document.createElement("div");
  chatContainer.id = "github-chat-container";

  // Create iframe for the chat widget
  const iframe = document.createElement("iframe");
  iframe.id = "github-chat-iframe";
  iframe.src = chrome.runtime.getURL("chat-widget.html");
  iframe.style.width = "100%";
  iframe.style.height = "100%";
  iframe.style.border = "none";
  iframe.title = "GitHub Chat";

  chatContainer.appendChild(iframe);

  // Create root element
  const root = document.createElement("div");
  root.id = "github-chat-extension-root";
  root.appendChild(toggleBtn);
  root.appendChild(chatContainer);

  document.body.appendChild(root);

  // Toggle chat visibility
  let chatVisible = false;
  toggleBtn.addEventListener("click", () => {
    chatVisible = !chatVisible;
    chatContainer.style.display = chatVisible ? "flex" : "none";
    toggleBtn.classList.toggle("active", chatVisible);
  });
})();
