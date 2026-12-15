import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Info, Send } from 'lucide-react';

interface ContactFormProps {
  mode?: 'contact' | 'admissions';
  title?: string;
  subtitle?: string;
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

interface SubmittedRecord extends FormValues {
  id: string;
  submittedAt: string;
  mode: 'contact' | 'admissions';
}

const STORAGE_KEY = 'keu_demo_submissions_v1';

export const ContactForm: React.FC<ContactFormProps> = ({
  mode = 'contact',
  title = 'Форма обратной связи',
  subtitle = 'Задайте вопрос администрации или отправьте обращение в приёмную комиссию.',
}) => {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    subject: mode === 'admissions' ? 'Консультация по поступлению' : '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedRecord | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.fullName.trim() || values.fullName.trim().length < 3) {
      nextErrors.fullName = 'Пожалуйста, укажите имя и фамилию (не менее 3 символов).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(values.email.trim())) {
      nextErrors.email = 'Введите корректный адрес электронной почты (например, user@example.kg).';
    }

    const digits = values.phone.replace(/\D/g, '');
    if (digits.length < 9 || digits.length > 15) {
      nextErrors.phone = 'Введите корректный номер телефона (от 9 до 15 цифр).';
    }

    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Укажите тему обращения.';
    }

    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Текст сообщения должен содержать не менее 10 символов.';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const record: SubmittedRecord = {
      ...values,
      id: `DEMO-${Date.now().toString().slice(-6)}`,
      submittedAt: new Date().toLocaleString('ru-RU'),
      mode,
    };

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing: SubmittedRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing.slice(0, 9)]));
    } catch {
      // Ignore storage quota errors in restricted environments
    }

    setSubmittedRecord(record);
    setValues({
      fullName: '',
      email: '',
      phone: '',
      subject: mode === 'admissions' ? 'Консультация по поступлению' : '',
      message: '',
    });
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
      <div className="mb-6">
        <h3 className="font-[var(--font-display)] text-2xl font-semibold text-[#0B1F3A]">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{subtitle}</p>
      </div>

      <div className="mb-6 flex items-start gap-3 rounded-md border border-[#C89B3C]/40 bg-[#F8F1E1]/60 p-4 text-xs leading-relaxed text-[#0B1F3A]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7421]" aria-hidden="true" />
        <div>
          <span className="font-semibold">Демонстрационный режим:</span> серверная отправка не подключена. После проверки формы данные сохраняются локально в вашем браузере и не передаются на внешний почтовый сервер университета.
        </div>
      </div>

      {submittedRecord ? (
        <div
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-6 text-slate-800"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
            <div className="space-y-2">
              <h4 className="text-base font-semibold text-emerald-950">
                Обращение успешно оформлено (демонстрационный режим)
              </h4>
              <p className="text-sm leading-relaxed text-emerald-900">
                Спасибо, <span className="font-semibold">{submittedRecord.fullName}</span>! Ваша форма прошла проверку и зафиксирована локально под номером{' '}
                <span className="font-mono font-semibold">{submittedRecord.id}</span> от {submittedRecord.submittedAt}.
              </p>
              <p className="text-xs text-emerald-800">
                Обратите внимание: в демонстрационной версии данные никуда не отправляются.
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="inline-flex min-h-[40px] items-center rounded-md bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#132E53]"
                >
                  Отправить ещё одно сообщение
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label htmlFor={`fullName-${mode}`} className="mb-1.5 block text-sm font-medium text-[#0B1F3A]">
              Имя и фамилия <span className="text-red-600">*</span>
            </label>
            <input
              id={`fullName-${mode}`}
              name="fullName"
              type="text"
              value={values.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              placeholder="Например: Асанов Бектур"
              aria-invalid={Boolean(errors.fullName)}
              className={`w-full rounded-md border px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C89B3C]/50 ${
                errors.fullName ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
              }`}
            />
            {errors.fullName && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={`email-${mode}`} className="mb-1.5 block text-sm font-medium text-[#0B1F3A]">
                Электронная почта <span className="text-red-600">*</span>
              </label>
              <input
                id={`email-${mode}`}
                name="email"
                type="email"
                value={values.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="name@example.kg"
                aria-invalid={Boolean(errors.email)}
                className={`w-full rounded-md border px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C89B3C]/50 ${
                  errors.email ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
                }`}
              />
              {errors.email && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor={`phone-${mode}`} className="mb-1.5 block text-sm font-medium text-[#0B1F3A]">
                Номер телефона <span className="text-red-600">*</span>
              </label>
              <input
                id={`phone-${mode}`}
                name="phone"
                type="tel"
                value={values.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="+996 (700) 00-00-00"
                aria-invalid={Boolean(errors.phone)}
                className={`w-full rounded-md border px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C89B3C]/50 ${
                  errors.phone ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
                }`}
              />
              {errors.phone && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor={`subject-${mode}`} className="mb-1.5 block text-sm font-medium text-[#0B1F3A]">
              Тема обращения <span className="text-red-600">*</span>
            </label>
            <input
              id={`subject-${mode}`}
              name="subject"
              type="text"
              value={values.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              placeholder="Например: Поступление на бакалавриат / Вопрос по расписанию"
              aria-invalid={Boolean(errors.subject)}
              className={`w-full rounded-md border px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C89B3C]/50 ${
                errors.subject ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
              }`}
            />
            {errors.subject && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.subject}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`message-${mode}`} className="mb-1.5 block text-sm font-medium text-[#0B1F3A]">
              Текст сообщения <span className="text-red-600">*</span>
            </label>
            <textarea
              id={`message-${mode}`}
              name="message"
              rows={4}
              value={values.message}
              onChange={(e) => handleChange('message', e.target.value)}
              placeholder="Опишите ваш вопрос или интересующее направление подготовки..."
              aria-invalid={Boolean(errors.message)}
              className={`w-full rounded-md border px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C89B3C]/50 ${
                errors.message ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
              }`}
            />
            {errors.message && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.message}</span>
              </p>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0B1F3A] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#132E53] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
          >
            <Send className="h-4 w-4 text-[#DFB961]" aria-hidden="true" />
            <span>Отправить</span>
          </button>
        </form>
      )}
    </div>
  );
};
