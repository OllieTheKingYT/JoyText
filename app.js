async function login() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const { error, user } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return alert(error.message);
  showChat(user);
}

async function signup() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const { error, user } = await supabase.auth.signUp({ email, password });
  if (error) return alert(error.message);
  showChat(user);
}

function showChat(user) {
  document.getElementById('auth-section').style.display = 'none';
  document.getElementById('chat-section').style.display = 'block';
  document.getElementById('user-email').textContent = user.email;
  loadMessages();
}

async function sendMessage() {
  const input = document.getElementById('message-input');
  const content = input.value;
  const user = await supabase.auth.getUser();
  await supabase.from('messages').insert([{ content, user_email: user.data.user.email }]);
  input.value = '';
  loadMessages();
}

async function loadMessages() {
  const { data } = await supabase.from('messages').select('*').order('created_at', { ascending: true });
  const container = document.getElementById('messages');
  container.innerHTML = '';
  data.forEach(msg => {
    const div = document.createElement('div');
    div.textContent = `${msg.user_email}: ${msg.content}`;
    container.appendChild(div);
  });
}

async function logout() {
  await supabase.auth.signOut();
  location.reload();
}