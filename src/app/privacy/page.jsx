import Header from '../components/Header/Header';
import styles from './privacy.module.css';

export const metadata = {
  title: 'Конфиденциальность — VibeRoom',
};

export default function PrivacyPage() {
  return (
    <div className={styles.page}>
      <Header/>
      <div className={styles.container}>
        <h1 className={styles.title}>Конфиденциальность и безопасность</h1>
        <p className={styles.updated}>Актуальная редакция правил сервиса VibeRoom</p>

        <div className={styles.block}>
          <h2 className={styles.blockTitle}>1. Отсутствие записи звонков</h2>
          <p className={styles.text}>
            VibeRoom не записывает и не сохраняет ваши аудио- и видеопотоки, демонстрацию экрана
            или текстовые сообщения на серверах. Все данные передаются только в реальном времени
            между участниками активной комнаты.
          </p>
        </div>

        <div className={styles.block}>
          <h2 className={styles.blockTitle}>2. Минимальный сбор данных</h2>
          <p className={styles.text}>
            Сервис не требует регистрации, номера телефона или электронной почты. Указанное вами
            имя используется исключительно для отображения другим участникам в рамках текущей
            встречи и удаляется после завершения сессии.
          </p>
        </div>

        <div className={styles.block}>
          <h2 className={styles.blockTitle}>3. Доступ к комнатам</h2>
          <p className={styles.text}>
            Для входа в каждую комнату генерируется индивидуальный временный ключ доступа.
            Рекомендуем использовать сложные названия комнат и делиться ссылкой только с
            участниками вашей встречи.
          </p>
        </div>
      </div>
    </div>
  );
}