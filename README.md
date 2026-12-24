# DN Game Production

Локальная версия сайта студии для GitHub Pages.

Публикация и push в этот репозиторий выполняются только после согласования.

## Локальный запуск

```powershell
cd "F:\DN Game Production\Developer Website"
python -m http.server 8080
```

Адрес preview: http://127.0.0.1:8080/

Страницы игр:

- http://127.0.0.1:8080/galashooter/
- http://127.0.0.1:8080/monster-workshop/

## Что нельзя менять без отдельной команды

- `app-ads.txt`
- существующие URL политик GalaShooter на `https://dnicene.github.io/game-privacy/galashooter/`
- URL политик Monster Workshop: `https://dnicene.github.io/game-privacy/monster-workshop/` и `https://dnicene.github.io/game-privacy/monster-workshop/en.html`
- настройки GitHub Pages

## Как добавить игру

1. Положите оптимизированные изображения в `assets/games/<id>/`.
2. Добавьте карточку в `js/games.js`.
3. Создайте папку `<id>/index.html` по образцу существующих страниц игр.
4. Если появится политика конфиденциальности, укажите ссылки `privacy.ru` и `privacy.en`.
