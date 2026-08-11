document.addEventListener('DOMContentLoaded', () => {

  // スムーススクロール
  const navLinks = document.querySelectorAll('.nav a, .hero .btn');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // フォーム送信のアラート処理（簡易動作確認用）
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      alert(`${name} 様\nお問い合わせありがとうございます。内容を確認次第ご連絡いたします。`);
      contactForm.reset();
    });
  }

});