'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from './components/Header/Header';

export default function HomePage() {
  const [roomCode, setRoomCode] = useState('');
  const router = useRouter();

  const handleJoinRoom = (e) => {
    e.preventDefault();
    const trimmed = roomCode.trim();
    if (!trimmed) return;
    router.push(`/video?room=${encodeURIComponent(trimmed)}`);
  };

  return (
    <div className="page">
        <Header/> 
      <main className="main">
        <section className="hero">
          <span className="badge">Быстрые встречи онлайн</span>
          <h1 className="title">Видеозвонки без регистрации в один клик</h1>
          <p className="subtitle">
            Создайте комнату, отправьте ссылку собеседникам и начните общение прямо в браузере —
            с компьютера или смартфона.
          </p>

          <div className="actions">
            <Link href="/video" className="primaryBtn">
              Создать новую комнату
            </Link>

            <form onSubmit={handleJoinRoom} className="joinForm">
              <input
                type="text"
                placeholder="Введите код комнаты (например, room-123)"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value)}
                className="joinInput"
              />
              <button
                type="submit"
                disabled={!roomCode.trim()}
                className="joinBtn"
              >
                Войти
              </button>
            </form>
          </div>
        </section>

        <section className="features">
          <div className="card">
            <div className="cardIcon">⚡</div>
            <h2 className="cardTitle">Мгновенный старт</h2>
            <p className="cardText">
              Никаких аккаунтов, паролей и скачивания программ. Переход по ссылке сразу открывает
              готовую комнату.
            </p>
          </div>

          <div className="card">
            <div className="cardIcon">🖥️</div>
            <h2 className="cardTitle">Демонстрация экрана</h2>
            <p className="cardText">
              Делитесь рабочим столом, окном браузера или презентацией в высоком качестве с
              минимальной задержкой.
            </p>
          </div>

          <div className="card">
            <div className="cardIcon">🔒</div>
            <h2 className="cardTitle">Приватность</h2>
            <p className="cardText">
              Мы не записываем ваши звонки и не храним историю встреч. Доступ в комнату есть только
              у тех, у кого есть ссылка.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footerLinks">
          <Link href="/check" className="footerLink">
            Проверка камеры и звука
          </Link>
          <Link href="/about" className="footerLink">
            О проекте и FAQ
          </Link>
          <Link href="/privacy" className="footerLink">
            Конфиденциальность
          </Link>
        </div>
        <div>© {new Date().getFullYear()} VibeRoom</div>
      </footer>
    </div>
  );
}