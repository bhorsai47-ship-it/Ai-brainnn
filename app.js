
function uploadDoc() {
  const file = document.getElementById('fileInput').files[0];
  const storageRef = firebase.storage().ref('documents/' + file.name);
  storageRef.put(file).then(() => {
    alert('Uploaded successfully!');
  });
}

function askAI() {
  const question = document.getElementById('question').value;
  document.getElementById('answerBox').innerText = "AI is thinking...";
  setTimeout(() => {
    document.getElementById('answerBox').innerText = "🔮 (Mock AI Answer) This is a response to: " + question;
  }, 1500);
}
