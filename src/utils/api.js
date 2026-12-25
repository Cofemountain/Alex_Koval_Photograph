const API_BASE = '/api/inquiries';

// Отправляет заявку на бэкенд (Express + SQLite) и возвращает сохранённую запись
export async function submitInquiry(inquiryData) {
  const response = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(inquiryData),
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.error || 'Не удалось отправить заявку. Попробуйте позже.');
  }

  return payload;
}

// Загружает список сохранённых заявок из SQLite для админ-панели
export async function fetchInquiries() {
  const response = await fetch(API_BASE);
  if (!response.ok) {
    throw new Error('Сервер заявок не отвечает. Запустите npm run server.');
  }
  return response.json();
}

// Удаляет заявку по ID из SQLite
export async function deleteInquiry(id) {
  const response = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
  if (!response.ok) {
    throw new Error('Не удалось удалить заявку.');
  }
  return response.json();
}

