document.addEventListener('DOMContentLoaded', () => {
  const style = document.createElement('style');
  style.textContent = `
    .chatbot-float { position: fixed; bottom: 30px; right: 30px; width: 60px; height: 60px; background: #00D9FF; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 0 20px rgba(0,217,255,0.4); z-index: 9999; transition: transform 0.3s; }
    .chatbot-float:hover { transform: scale(1.1); }
    .chatbot-icon { font-size: 30px; }
  `;
  document.head.appendChild(style);

  const btn = document.createElement('div');
  btn.className = 'chatbot-float';
  btn.innerHTML = '<div class="chatbot-icon">💬</div>';
  btn.onclick = () => alert("Assistente Brandvakt: Posso ajudar com a Certificação ou a Assinatura?");
  document.body.appendChild(btn);
});