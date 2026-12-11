'use client';
import { useState } from 'react';
import {
  LiveKitRoom,
  VideoConference,
  RoomAudioRenderer,
} from '@livekit/components-react';
import '@livekit/components-styles';

export default function VideoChatPage() {
  const [room, setRoom] = useState('test-room');
  const [username, setUsername] = useState('');
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);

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

  // Экран подключения (пока не получен токен)
  if (!token) {
    return (
      <div
        style={{
          minHeight: '100dvh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#111',
          color: '#fff',
          fontFamily: 'sans-serif',
        }}
      >
        <form
          onSubmit={handleJoin}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            width: '100%',
            maxWidth: '360px',
            padding: '28px',
            borderRadius: '12px',
            backgroundColor: '#1e1e1e',
          }}
        >
          <h2 style={{ margin: 0, textAlign: 'center' }}>Вход в видеочат</h2>

          <input
            type="text"
            placeholder="Ваше имя"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={{
              padding: '10px 12px',
              borderRadius: '8px',
              border: '1px solid #333',
              backgroundColor: '#2a2a2a',
              color: '#fff',
              fontSize: '15px',
            }}
          />

          <input
            type="text"
            placeholder="Название комнаты"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            required
            style={{
              padding: '10px 12px',
              borderRadius: '8px',
              border: '1px solid #333',
              backgroundColor: '#2a2a2a',
              color: '#fff',
              fontSize: '15px',
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '12px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: '#0070f3',
              color: '#fff',
              fontSize: '15px',
              fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer',
            }}
          >
            {loading ? 'Подключение...' : 'Войти в комнату'}
          </button>
        </form>
      </div>
    );
  }

  // Экран активного видеозвонка
  return (
    <LiveKitRoom
      video={true}
      audio={true}
      token={token}
      serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_URL}
      onDisconnected={() => setToken('')}
      data-lk-theme="default"
      style={{ height: '100dvh' }}
    >
      <VideoConference />
      <RoomAudioRenderer />
    </LiveKitRoom>
  );
}