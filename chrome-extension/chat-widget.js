// Chat Widget Logic - runs inside iframe on GitHub pages
(function () {
  // Firebase config (from original inquid/github-chat)
  var firebaseConfig = {
    apiKey: "AIzaSyCIW4NPOTP6L2AZDJyZEkd9PkdNLLp8gbA",
    authDomain: "inquid-chat.firebaseapp.com",
    databaseURL: "https://inquid-chat-default-rtdb.firebaseio.com",
    projectId: "inquid-chat",
    storageBucket: "inquid-chat.appspot.com",
    messagingSenderId: "771474336667",
    appId: "1:771474336667:web:819d6a6fe187018f0a0f3e",
    measurementId: "G-2SRNLJ8J2X"
  };

  firebase.initializeApp(firebaseConfig);
  var db = firebase.firestore();

  var myName = localStorage.getItem("github-chat-username") || "";
  var myUid = localStorage.getItem("github-chat-uid") || "";
  if (!myUid) {
    myUid = "uid-" + Math.random().toString(36).substr(2, 9) + "-" + Date.now().toString(36);
    localStorage.setItem("github-chat-uid", myUid);
  }
  var messagesEl = document.getElementById("messages");
  var inputEl = document.getElementById("messageInput");
  var sendBtn = document.getElementById("sendBtn");

  // Show name prompt if no username set
  if (!myName) {
    showNamePrompt();
  } else {
    initChat();
  }

  function showNamePrompt() {
    messagesEl.innerHTML =
      '<div class="name-prompt">' +
      '<h2>Welcome to GitHub Chat</h2>' +
      '<p>Enter a display name to start chatting</p>' +
      '<input type="text" id="nameInput" placeholder="Your name..." maxlength="30">' +
      '<button id="nameBtn">Join Chat</button>' +
      "</div>";

    document.getElementById("nameBtn").addEventListener("click", function () {
      var name = document.getElementById("nameInput").value.trim();
      if (name) {
        myName = name;
        localStorage.setItem("github-chat-username", name);
        initChat();
      }
    });

    document.getElementById("nameInput").addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        document.getElementById("nameBtn").click();
      }
    });
  }

  function initChat() {
    messagesEl.innerHTML = "";
    loadMessages();
    setupListeners();
  }

  function loadMessages() {
    db.collection("messages")
      .orderBy("timestamp", "asc")
      .onSnapshot(function (snapshot) {
        snapshot.docChanges().forEach(function (change) {
          if (change.type === "added") {
            addMessageToUI(change.doc.id, change.doc.data());
          }
          if (change.type === "removed") {
            var el = document.getElementById("message-" + change.doc.id);
            if (el) {
              el.innerHTML = "<em>This message has been deleted</em>";
            }
          }
        });
        scrollToBottom();
      });
  }

  function addMessageToUI(id, data) {
    if (document.getElementById("message-" + id)) return;

    var isSent = data.uid === myUid;
    var msgEl = document.createElement("div");
    msgEl.id = "message-" + id;
    msgEl.className = "message " + (isSent ? "sent" : "received");

    var senderHtml = data.sender ? '<div class="sender">' + escapeHtml(data.sender) + "</div>" : "";
    var deleteBtnHtml = isSent
      ? '<button class="delete-btn" data-id="' + id + '" title="Delete message">x</button>'
      : "";

    msgEl.innerHTML = senderHtml + escapeHtml(data.message) + deleteBtnHtml;
    messagesEl.appendChild(msgEl);

    // Delete button handler
    if (isSent) {
      msgEl.querySelector(".delete-btn").addEventListener("click", function () {
        deleteMessage(id);
      });
    }
  }

  function setupListeners() {
    sendBtn.addEventListener("click", sendMessage);
    inputEl.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        sendMessage();
      }
    });
  }

  function sendMessage() {
    var message = inputEl.value.trim();
    if (!message) return;

    db.collection("messages")
      .add({
        message: message,
        sender: myName,
        uid: myUid,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
      })
      .then(function () {
        inputEl.value = "";
      })
      .catch(function (error) {
        console.error("Error sending message: ", error);
      });
  }

  function deleteMessage(id) {
    db.collection("messages")
      .doc(id)
      .delete()
      .then(function () {
        console.log("Message deleted");
      })
      .catch(function (error) {
        console.error("Error deleting message: ", error);
      });
  }

  function scrollToBottom() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function escapeHtml(text) {
    var div = document.createElement("div");
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
  }
})();
