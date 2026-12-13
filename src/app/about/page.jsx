'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './about.module.css';
import Header from '../components/Header/Header';

const FAQ_ITEMS = [
  {
    q: 'Нужно ли регистрироваться или скачивать приложение?',
    a: 'Нет. VibeRoom работает прямо в браузере на компьютере, планшете или смартфоне. Достаточно ввести имя и войти в комнату.',
  },
  {
    q: 'Как пригласить собеседника в комнату?',
    a: 'Скопируйте ссылку на экране входа или нажмите кнопку «Пригласить по ссылке» в левом верхнем углу во время звонка. При переходе по ней название комнаты подставится автоматически.',
  },
  {
    q: 'Что делать, если браузер не видит камеру или микрофон?',
    a: 'Нажмите на значок замка или настроек слева от адресной строки браузера и разрешите сайту доступ к камере и микрофону. После этого обновите страницу или проверьте устройства на странице «Проверка связи».',
  },
  {
    q: 'Сохраняются ли записи звонков?',
    a: 'Нет, мы не записываем видео и аудио и не храним историю ваших встреч.',
  },
];

export default function AboutPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className={styles.page}>
        <Header/>
      <div className={styles.container}>
        <h1 className={styles.title}>О сервисе VibeRoom</h1>
        <p className={styles.lead}>
          VibeRoom создан для быстрых и удобных онлайн-встреч без лишних шагов. Никаких сложных
          настроек, обязательных аккаунтов и ожиданий — вы создаёте комнату за секунду и сразу
          переходите к общению.
        </p>

        <h2 className={styles.sectionTitle}>Часто задаваемые вопросы</h2>
        <div className={styles.faqList}>
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className={styles.faqItem}>
                <button
                  type="button"
                  className={styles.faqQuestion}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <span>{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <div className={styles.faqAnswer}>{item.a}</div>}
              </div>
            );
          })}
        </div>

        <div className={styles.ctaBox}>
          <div>
            <strong>Готовы начать встречу?</strong>
            <div style={{ color: '#a3a3a3', fontSize: '14px', marginTop: '4px' }}>
              Создайте комнату прямо сейчас за один клик.
            </div>
          </div>
          <Link href="/video" className={styles.ctaBtn}>
            Создать комнату
          </Link>
        </div>
      </div>
    </div>
  );
}