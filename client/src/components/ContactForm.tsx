import { FormEvent, useState } from 'react';

export const ContactForm = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<string>('');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!name.trim() || phone.trim().length < 7 || message.trim().length < 10) {
      setStatus('Проверьте данные: имя, телефон и сообщение не короче 10 символов.');
      return;
    }

    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, message })
    });

    setStatus(response.ok ? 'Спасибо! Мы свяжемся с вами.' : 'Ошибка отправки формы.');

    if (response.ok) {
      setName('');
      setPhone('');
      setMessage('');
    }
  };

  return (
    <form className="glass space-y-4 rounded-2xl p-6" onSubmit={handleSubmit}>
      <input
        className="w-full rounded-lg border border-white/15 bg-white/5 p-3"
        placeholder="Имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="w-full rounded-lg border border-white/15 bg-white/5 p-3"
        placeholder="Телефон"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <textarea
        className="h-28 w-full rounded-lg border border-white/15 bg-white/5 p-3"
        placeholder="Сообщение"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button className="rounded-lg bg-accent px-5 py-3 font-semibold text-black">Отправить</button>
      {status && <p className="text-sm text-white/80">{status}</p>}
    </form>
  );
};
