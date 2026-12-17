# Гайд: сайт ресторана с видео, привязанным к скроллу

Пошаговый процесс, по которому сделан сайт **Ember & Tide**: от идеи до готового HTML.
Подходит для любого ресторана, бренда или продукта. Меняются только тема и промпты.

**Итог:** пользователь открывает сайт и видит первый кадр (блюдо). Пока он прокручивает страницу, видео плавно проигрывается, а при прокрутке вверх идёт назад. Поверх идут заголовки сцен, в конце появляется кнопка «Забронировать».

---

## Этап 0. Что понадобится

| Инструмент | Для чего |
|---|---|
| ChatGPT / Claude | сценарий, промпты, код сайта |
| Nano Banana, Midjourney или Flux | первый кадр (картинка) |
| Kling (версия 2.x+) | видео из картинки |
| Референс сайта (скриншот) | стиль, шрифты, настроение |
| ffmpeg (бесплатно) | нарезка видео на кадры |

---

## Этап 1. Сценарий скролла

Сначала придумай историю, которую увидит пользователь при прокрутке. Это 5–7 сцен, связанных одним движением камеры.

**Промпт для ИИ:**
```
Я хочу создать сайт ресторана [тип кухни, город] с вау-эффектом: видео на фоне, привязанное к скроллу.
Предложи 3 варианта сценария видео для скролла страницы по такой структуре:
Клиент, Идея, Scroll experience (5–7 сцен по порядку), Коммерческая ценность.
Для каждой сцены укажи процент скролла, что в кадре и текст на экране. Отметь главный вау-момент.
```

**Сценарий, который мы выбрали («Путь одного блюда»):**
1. Крупный план фирменного блюда выходит из темноты.
2. Блюдо «разлетается» на ингредиенты в невесомости (вау-момент).
3. Ингредиенты падают на доску на кухне: огонь, нож.
4. Шеф завершает подачу.
5. Официант выносит тарелку в зал.
6. День за окнами сменяется вечером, загораются свечи.
7. Финал: столик у окна, кнопка «Забронировать».

---

## Этап 2. Длительность видео

- **8 секунд мало** для 7 сцен: они мелькают, модель путает переходы.
- **Оптимально 15–24 секунды.** Мы сделали **15 сек** (около 2 сек на сцену).
- При скролле важна не длина, а **количество кадров**: чем их больше, тем плавнее анимация.

---

## Этап 3. Первый кадр (картинка)

Видео начинается с этой картинки, она же станет первым экраном сайта. Пиши промпт на английском.

**Промпт (Nano Banana / Midjourney):**
```
Ultra-realistic macro food photography, cinematic still frame. A signature fine-dining dish emerging from deep darkness: three perfectly seared golden-brown scallops on a matte black ceramic plate, glossy dark cherry and port wine reduction drawn in an elegant swoosh, tiny drops of herb oil, micro-greens and edible flower petals placed with tweezers, flakes of sea salt glistening.

Low-key lighting: a single narrow warm spotlight from above-left, soft rim light catching the caramelized crust and the glossy sauce, 90% of the frame falls into pure black shadow. Subtle wisp of steam rising and lit by the backlight.

Camera: 100mm macro lens, f/2.8, eye-level 15° angle, very shallow depth of field, focus on the front scallop, plate edge fading into black. Composition centered with generous negative space at the top for website headline text.

Mood: luxurious, mysterious, Michelin-star restaurant, moody chiaroscuro, rich warm tones (amber, deep burgundy, black). Hyper-detailed textures, 8K, photorealistic, editorial style, no text, no logos, no hands, no cutlery, 16:9.
```

**Negative prompt:**
```
cartoon, illustration, bright background, cluttered table, plastic look, oversaturated, blurry subject, text, watermark, extra plates, people
```

> Совет: оставляй тёмное пустое место сверху, туда встанет заголовок сайта.

---

## Этап 4. Видео в Kling

### Настройки
| Параметр | Значение |
|---|---|
| Режим | **Key Frames** (не Omni Reference!) |
| Start frame | картинка из этапа 3 |
| End frame | **пусто** |
| Качество | Standard, 720p |
| Пропорция | 16:9 |
| Длительность | 15 сек (если нет — 10 сек + Extend на 5 сек) |
| Creativity | 0.5 |

**Почему Key Frames:** картинка становится точным первым кадром. Omni Reference берёт её только как образец стиля, и видео начнётся с другого кадра.

### Промпт на всё видео (15 сек)
```
One continuous cinematic camera move, seamless morphing transitions between scenes, no hard cuts. Luxury fine-dining restaurant commercial, photorealistic.

0–2s: Starting from the three seared scallops on a black plate with dark cherry sauce, the warm spotlight slowly brightens from darkness, steam gently rises. Very slow push-in.

2–4.5s: The dish deconstructs in elegant zero-gravity slow motion: the scallops lift off the plate and float apart, micro-greens, red edible flower, cherry and salt crystals hover in the air, glossy sauce droplets suspended like beads, sparkling in the light.

4.5–6.5s: The floating ingredients drift down onto a dark wooden board in a professional kitchen; flames flare softly in the background, steam rises, a chef's knife slices in slow motion.

6.5–8.5s: A chef's hands with black apron sleeves carefully assemble the dish on the black plate with tweezers, placing micro-greens and a final drop of cherry sauce on the scallops.

8.5–10.5s: The camera pulls back and follows the finished plate as a waiter carries it through swinging kitchen doors into an elegant, warmly lit restaurant dining room with white tablecloths.

10.5–13s: The camera glides through the dining room as daylight in the large windows fades into evening; candles light up on the tables, warm golden glow, softly blurred guests, city lights appear outside.

13–15s: The camera slowly descends to an empty table by the window set for two, wine glasses and a single flickering candle, a closed menu on the table. Calm final frame, holding still.

Smooth constant camera speed throughout, steady, no shake. Low-key chiaroscuro lighting, warm amber, deep burgundy and black tones, shallow depth of field, hyper-detailed textures, 16:9.
```

**Negative prompt:**
```
camera shake, abrupt cuts, fast motion, flickering, color shift, deformed food, melting objects, distorted faces, extra fingers, extra limbs, text, logos, watermark, cartoon, CGI look, overexposed, bright flat lighting
```

### Проверь результат
- Блюдо в начале не «плавится».
- Переходы между сценами плавные, без вспышек.
- Камера движется **равномерно** (рывки станут заметны при скролле).
- Последняя секунда почти статична: туда встанет кнопка.

### Если видео «развалилось»: план Б
Генерируй каждую сцену отдельно по 5 сек. **Последний кадр предыдущего ролика = первый кадр следующего.** Затем обрежь и склей ролики в CapCut. Это дольше, но качество выше.

---

## Этап 5. Референс дизайна

Найди сайт или макет, который нравится по стилю (мы взяли тёмный винный сайт с золотом и шрифтом с засечками). Из него берём:
- тёмный фон, золотые акценты;
- заголовки — классический шрифт с засечками (Cormorant Garamond, Cinzel для логотипа);
- мелкие подписи и кнопки — заглавными буквами с разрядкой (Montserrat);
- кнопки с тонкой рамкой.

**Цвета бери из своего видео**, тогда сайт и ролик выглядят как одно целое. У нас: угольно-чёрный `#0b0908`, золото огня `#d4a86a`, бордовый соус `#6e1a24`, кремовый свет свечей `#f1e7d6`.

---

## Этап 6. Сборка сайта

**Промпт для ИИ (Claude Code и т. п.):**
```
Нужно разработать сайт ресторана [тип кухни] для [город].
В первом блоке: хедер, по центру заголовок, описание и призыв к действию «Забронировать столик».
Используй прикреплённый скриншот референса для стиля, шрифтов и дизайн-направления.
Цвета подбери по видео.
На фон вставь видео [имя файла] и привяжи его к скроллу: изначально виден первый кадр,
во время скролла видео плавно проигрывается.
Структура ниже: о шефе / философия, меню с ценами, форма бронирования, футер с адресом и часами.
```

### Как это работает технически
1. Видео режется на кадры-картинки (браузер не умеет плавно перематывать mp4 по скроллу):
   ```bash
   ffmpeg -i video.mp4 -vf "fps=15,scale=1280:-2" -c:v libwebp -quality 72 frames/f%03d.webp
   ```
   15 сек × 15 кадров/сек = около 226 кадров, около 7 МБ.
2. Кадры рисуются на `<canvas>` на весь экран.
3. Блок с видео высотой ~6 экранов, сам canvas «прилипает» (`position: sticky`).
4. Процент прокрутки = номер кадра. Плавность даёт небольшое «догоняние» кадра за скроллом.
5. Сначала грузится первый кадр, остальные подгружаются в фоне.
6. По ходу прокрутки показываются подписи сцен, в конце — кнопка бронирования.

### Структура страницы
1. **Видео-блок:** хедер, заголовок, описание, кнопка → 4 подписи сцен → финальная кнопка.
2. **Философия / шеф:** фото (кадр из видео), текст, цифры.
3. **Меню:** 3 колонки, фирменное блюдо отмечено.
4. **Бронирование:** форма на фоне вечернего кадра.
5. **Футер:** адрес, часы, контакты.

---

## Этап 7. Перед запуском

- [ ] Заменить заглушки: название, имя шефа, адрес, телефон, меню, цены.
- [ ] Подключить форму к сервису бронирования (OpenTable, Resy) или к почте.
- [ ] Убрать водяной знак Kling: скачать видео без знака на платном тарифе.
- [ ] Для мобильных сделать вертикальную версию видео 9:16 или меньше кадров (8 кадров/сек).
- [ ] Проверить скорость загрузки на телефоне.
- [ ] Для хостинга использовать версию с отдельными файлами (`index.html`, `style.css`, `app.js`, `frames/`), а не одиночный HTML: она грузится быстрее.

---

## Короткая шпаргалка

1. Сценарий из 5–7 сцен одним движением камеры.
2. Видео 15–24 сек.
3. Первый кадр: картинка с пустым местом под заголовок.
4. Kling: **Key Frames**, end frame пустой, 720p, 16:9, равномерное движение.
5. Референс стиля + цвета из видео.
6. Видео → кадры → canvas + скролл.
7. Заглушки → реальные данные, форма → сервис бронирования.
