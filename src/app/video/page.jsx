'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  LiveKitRoom,
  VideoConference,
  RoomAudioRenderer,
} from '@livekit/components-react';
import '@livekit/components-styles';
import styles from './video.module.css';
import Link from 'next/link';

function VideoChatContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [room, setRoom] = useState('');
  const [username, setUsername] = useState('');
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const roomFromUrl = searchParams.get('room');
    if (roomFromUrl) {
      setRoom(roomFromUrl);
    } else {
      setRoom('room-' + Math.random().toString(36).substring(2, 7));
    }
  }, [searchParams]);

  const handleJoin = async (e) => {
    e.preventDefault();
    if (!room.trim() || !username.trim()) return;

    setLoading(true);
    try {
      const resp = await fetch(
        `/api/token?room=${encodeURIComponent(room)}&username=${encodeURIComponent(username)}`
      );
      const data = await resp.json();
      if (data.token) {
        router.replace(`/video?room=${encodeURIComponent(room)}`);
        setToken(data.token);
      } else {
        alert(data.error || 'Ошибка получения токена');
      }
    } catch (err) {
      console.error(err);
      alert('Не удалось подключиться к серверу');
    } finally {
      setLoading(false);
    }
  };

  const copyInviteLink = () => {
    const inviteUrl = `${window.location.origin}/video?room=${encodeURIComponent(room)}`;
    navigator.clipboard.writeText(inviteUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!token) {
    return (
      <div className={styles.container}>
        <form onSubmit={handleJoin} className={styles.form}>
          <h2 className={styles.title}>Вход в видеочат</h2>

          <input
            type="text"
            placeholder="Ваше имя"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className={styles.input}
          />

          <input
            type="text"
            placeholder="Название комнаты"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            required
            className={styles.input}
          />

          <button
            type="button"
            onClick={copyInviteLink}
            className={styles.copyBtn}
          >
            {copied ? '✅ Ссылка скопирована!' : '🔗 Скопировать ссылку для друга'}
          </button>

          <button
            type="submit"
            disabled={loading}
            className={styles.submitBtn}
          >
            {loading ? 'Подключение...' : 'Войти в комнату'}
          </button>

          <Link href='/' className={styles.lnk_v}>
          на главную
          </Link>
        </form>
      </div>
    );
  }

  return (
    <div className={styles.roomWrapper}>
      <button
        onClick={copyInviteLink}
        className={`${styles.inviteBtn} ${copied ? styles.inviteBtnCopied : ''}`}
      >
        {copied ? '✅ Ссылка скопирована!' : '🔗 Пригласить по ссылке'}
      </button>

      <LiveKitRoom
        video={true}
        audio={true}
        token={token}
        serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_URL}
        onDisconnected={() => setToken('')}
        data-lk-theme="default"
        className={styles.liveKitRoom}
      >
        <VideoConference />
        <RoomAudioRenderer />
      </LiveKitRoom>
    </div>
  );
}

export default function VideoChatPage() {
  return (
    <Suspense fallback={<div className={styles.loading}>Загрузка...</div>}>
      <VideoChatContent />
    </Suspense>
  );
}