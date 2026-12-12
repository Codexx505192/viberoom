'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import styles from './check.module.css';
import Header from '../components/Header/Header';

export default function CheckPage() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const audioCtxRef = useRef(null);
  const rafRef = useRef(null);

  const [isTesting, setIsTesting] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [error, setError] = useState('');

  const stopDevices = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    setIsTesting(false);
    setMicLevel(0);
  };

  const startTest = async () => {
    setError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      // Анализ громкости микрофона
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      audioCtxRef.current = audioContext;
      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      const updateVolume = () => {
        analyser.getByteFrequencyData(dataArray);
        const avg = dataArray.reduce((sum, val) => sum + val, 0) / dataArray.length;
        setMicLevel(Math.min(100, Math.round(avg * 1.8)));
        rafRef.current = requestAnimationFrame(updateVolume);
      };
      updateVolume();
      setIsTesting(true);
    } catch {
      setError('Не удалось получить доступ к камере или микрофону. Проверьте разрешения в настройках браузера.');
    }
  };

  const playTestSound = () => {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime); // Нота До
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
  };

  useEffect(() => {
    return () => stopDevices();
  }, []);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Header/>
        <h1 className={styles.title}>Проверка камеры и звука</h1>
        <p className={styles.subtitle}>
          Убедитесь, что изображение и микрофон работают корректно перед входом в комнату.
        </p>

        {error && <div className={styles.error}>{error}</div>}

        <div className={styles.videoCard}>
          {isTesting ? (
            <video ref={videoRef} autoPlay playsInline muted className={styles.video} />
          ) : (
            <div className={styles.placeholder}>
              Нажмите «Включить камеру и микрофон», чтобы увидеть превью
            </div>
          )}
        </div>

        <div className={styles.controls}>
          <div className={styles.controlBox}>
            <h2 className={styles.controlTitle}>Индикатор микрофона</h2>
            <div className={styles.meterTrack}>
              <div className={styles.meterFill} style={{ width: `${micLevel}%` }} />
            </div>
            <div className={styles.hint}>
              {isTesting ? 'Скажите что-нибудь — полоска должна двигаться' : 'Микрофон не активен'}
            </div>
          </div>

          <div className={styles.controlBox}>
            <h2 className={styles.controlTitle}>Проверка динамиков</h2>
            <button type="button" onClick={playTestSound} className={styles.secondaryBtn}>
              🔊 Воспроизвести тестовый сигнал
            </button>
          </div>
        </div>

        <div className={styles.btnRow}>
          {!isTesting ? (
            <button type="button" onClick={startTest} className={styles.secondaryBtn}>
              Включить камеру и микрофон
            </button>
          ) : (
            <button type="button" onClick={stopDevices} className={styles.secondaryBtn}>
              Остановить проверку
            </button>
          )}

          <Link href="/video" className={styles.primaryBtn}>
            Всё работает, перейти к звонку →
          </Link>
        </div>
      </div>
    </div>
  );
}