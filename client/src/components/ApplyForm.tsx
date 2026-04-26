import { FormEvent, useState } from 'react';

export const ApplyForm = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [resume, setResume] = useState<File | null>(null);
  const [status, setStatus] = useState('');

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!name.trim() || phone.trim().length < 7 || !resume) {
      setStatus('Заполните имя, телефон и приложите резюме.');
      return;
    }

    const formData = new FormData();
    formData.append('name', name);
    formData.append('phone', phone);
    formData.append('resume', resume);

    const response = await fetch('/api/apply', {
      method: 'POST',
      body: formData
    });

    setStatus(response.ok ? 'Отклик отправлен!' : 'Не удалось отправить отклик.');

    if (response.ok) {
      setName('');
      setPhone('');
      setResume(null);
    }
  };

  return (
    <form className="glass space-y-4 rounded-2xl p-6" onSubmit={onSubmit}>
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
      <input
        className="w-full rounded-lg border border-white/15 bg-white/5 p-3 file:mr-3 file:rounded file:border-0 file:bg-accent file:px-3 file:py-1 file:font-semibold file:text-black"
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) => setResume(e.target.files?.[0] ?? null)}
      />
      <button className="rounded-lg bg-accent px-5 py-3 font-semibold text-black">Отправить отклик</button>
      {status && <p className="text-sm text-white/80">{status}</p>}
    </form>
  );
};
