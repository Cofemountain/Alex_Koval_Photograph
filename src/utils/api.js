const API_BASE = '/api/inquiries';
const STORAGE_KEY = 'alex_koval_demo_inquiries';

// Локальное хранилище используется автоматически на статическом хостинге (GitHub Pages),
// когда Express-бэкенд не запущен
function readDemoInquiries() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveDemoInquiries(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export async function submitInquiry(inquiryData) {
  try {
    const response = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inquiryData),
    });

    if (response.ok) {
      return await response.json();
    }

    // Если бэкенд ответил валидационной ошибкой (400) — показываем её пользователю
    if (response.status === 400) {
      const payload = await response.json().catch(() => ({}));
      throw new Error(payload.error || 'Проверьте заполнение обязательных полей.');
    }
  } catch (error) {
    if (error.message && error.message.includes('обязательные поля')) {
      throw error;
    }
  }

  // Фолбэк для демо на GitHub Pages
  const existing = readDemoInquiries();
  const nextId = existing.length ? Math.max(...existing.map((i) => i.id)) + 1 : 1;
  const created = {
    id: nextId,
    name: inquiryData.name.trim(),
    email: inquiryData.email.trim(),
    service: inquiryData.service,
    budget: inquiryData.budget || '',
    details: inquiryData.details?.trim() || '',
    created_at: new Date().toLocaleString('ru-RU'),
  };
  saveDemoInquiries([created, ...existing]);
  return created;
}

export async function fetchInquiries() {
  try {
    const response = await fetch(API_BASE);
    if (response.ok) {
      return await response.json();
    }
  } catch {
    // Статический режим (GitHub Pages)
  }
  return readDemoInquiries();
}

export async function deleteInquiry(id) {
  try {
    const response = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
    if (response.ok) {
      return await response.json();
    }
  } catch {
    // Статический режим (GitHub Pages)
  }
  const updated = readDemoInquiries().filter((item) => item.id !== id);
  saveDemoInquiries(updated);
  return { deletedId: id };
}
