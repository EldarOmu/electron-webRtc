# Eldar Video Interview

Видеособеседования 1 на 1 через WebRTC, упакованные в Electron. Установщик для Windows собирается через NSIS.
Автор: Eldar Omurzakov. Signaling-сервер: `wss://inai-col3.fishrungames.com/signaling/`.

Внутри обычный сайт из прошлого задания (`src/`, React и TypeScript, без Babel). Новое только окно Electron: `electron/main.ts`.

## Название и автор

Меняются в `package.json`:

- `productName`: название приложения (окно, ярлыки, «Программы и компоненты»);
- `author.name`: автор (издатель в установщике);
- `build.appId`: уникальный идентификатор, например `com.ваша-фамилия.videointerview`;
- `build.copyright`: строка с авторскими правами;
- `build.nsis.artifactName`: имя файла установщика.

## Запуск без установки

```
npm install
npm start
```

## Сборка установщика

На Windows:

```
npm install
npm run dist
```

Готовый файл появится в папке `release`: `EldarVideoInterview-Setup-1.0.0.exe`.

## Выкладка на GitHub Releases

Вариант 1, автоматически. Workflow `.github/workflows/release.yml` собирает установщик на Windows-сервере GitHub и прикладывает его к релизу:

1. Создайте репозиторий и залейте содержимое папки в корень (должна попасть и папка `.github`).
2. В Settings → Actions → General → Workflow permissions выберите «Read and write permissions».
3. Поставьте тег, номер должен совпадать с `version` в `package.json`:

```
git tag v1.0.0
git push origin v1.0.0
```

4. Через пару минут установщик появится в разделе Releases справа на главной странице репозитория.

Вариант 2, вручную: соберите `npm run dist` на Windows, затем Releases → Draft a new release → тег `v1.0.0` → перетащите `.exe` в окно → Publish release.

Новая версия: поменяйте `version` в `package.json` и поставьте новый тег (`v1.0.1`).

## Что внутри

- Страница работает внутри окна как обычный сайт: доступа к Node.js у неё нет (`contextIsolation`, `sandbox`).
- Разрешены только камера и микрофон, остальные запросы разрешений блокируются.
- Установщик на русском языке, можно выбрать папку установки, ярлыки создаются на рабочем столе и в меню «Пуск».
- Установщик не подписан сертификатом, поэтому при первом запуске Windows SmartScreen может показать предупреждение: «Подробнее» → «Выполнить в любом случае».
