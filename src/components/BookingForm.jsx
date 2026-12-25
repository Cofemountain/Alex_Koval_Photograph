import { useState } from 'react';
import { BUDGET_OPTIONS, SERVICE_OPTIONS } from '../data/siteContent';
import { submitInquiry } from '../utils/api';

const INITIAL_FORM = {
  name: '',
  email: '',
  service: '',
  budget: '',
  details: '',
};

function validateInquiry(form) {
  if (!form.name.trim()) return 'Пожалуйста, укажите ваше имя.';
  if (!form.email.trim() || !form.email.includes('@')) {
    return 'Укажите корректный адрес электронной почты.';
  }
  if (!form.service) return 'Выберите интересующую услугу.';
  return null;
}

export function BookingForm({ onSuccess }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationError = validateInquiry(form);
    if (validationError) {
      setStatus({ type: 'error', message: validationError });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const saved = await submitInquiry(form);
      setForm(INITIAL_FORM);
      setStatus({
        type: 'success',
        message: `Заявка №${saved.id} сохранена! Отвечу на ${saved.email} в течение 24 часов.`,
      });
      if (onSuccess) onSuccess(saved);
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label className="field">
          <span className="field__label">Ваше имя *</span>
          <input
            type="text"
            name="name"
            className="field__input"
            placeholder="Анна Смирнова"
            value={form.name}
            onChange={handleFieldChange}
            required
          />
        </label>

        <label className="field">
          <span className="field__label">Электронная почта *</span>
          <input
            type="email"
            name="email"
            className="field__input"
            placeholder="anna@studio.ru"
            value={form.email}
            onChange={handleFieldChange}
            required
          />
        </label>
      </div>

      <div className="form-row">
        <label className="field">
          <span className="field__label">Услуга *</span>
          <select
            name="service"
            className="field__input"
            value={form.service}
            onChange={handleFieldChange}
            required
          >
            <option value="">Выберите услугу</option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="field__label">Бюджет</span>
          <select
            name="budget"
            className="field__input"
            value={form.budget}
            onChange={handleFieldChange}
          >
            <option value="">Выберите диапазон</option>
            {BUDGET_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="field">
        <span className="field__label">Детали проекта</span>
        <textarea
          name="details"
          className="field__input field__textarea"
          placeholder="Расскажите о проекте, желаемой дате и локации..."
          value={form.details}
          onChange={handleFieldChange}
        />
      </label>

      {status.message && (
        <div
          className={`form-alert ${
            status.type === 'success' ? 'form-alert--success' : 'form-alert--error'
          }`}
          role="status"
        >
          {status.message}
        </div>
      )}

      <div className="form-footer">
        <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
          {isSubmitting ? 'Отправка...' : 'Отправить заявку ↗'}
        </button>
        <span className="form-note">Ответ в течение 24 часов</span>
      </div>
    </form>
  );
}

