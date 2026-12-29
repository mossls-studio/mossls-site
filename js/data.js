/* mossls — site data. Edit products here; the pages render from this file. */
window.MOSSLS = {
  "org": "https://github.com/mossls-studio",
  "orgLabel": "KOGGUA-EDIT",
  "categories": [
    {
      "id": "software",
      "accent": "#00C4CC",
      "soft": "#DDF8FA",
      "labelKey": "nav.software",
      "descKey": "sec.software.desc"
    },
    {
      "id": "scripts",
      "accent": "#3B7BFF",
      "soft": "#E1ECFF",
      "labelKey": "nav.scripts",
      "descKey": "sec.scripts.desc"
    },
    {
      "id": "plugins",
      "accent": "#22B89A",
      "soft": "#DDF7F1",
      "labelKey": "nav.plugins",
      "descKey": "sec.plugins.desc"
    }
  ],
  "products": [
    {
      "id": "effectcraft-m",
      "featured": true,
      "icon": "assets/icons/effectcraft-m.svg",
      "shots": [
        "assets/shots/effectcraft-m-1.webp",
        "assets/shots/effectcraft-m-2.webp",
        "assets/shots/effectcraft-m-3.webp"
      ],
      "name": "EffectCraft (M)",
      "names": {
        "zh": "EffectCraft (M)",
        "en": "EffectCraft (M)",
        "es": "EffectCraft (M)",
        "ru": "EffectCraft (M)",
        "fr": "EffectCraft (M)",
        "ar": "EffectCraft (M)"
      },
      "initial": "E",
      "repo": "effectcraft",
      "releasesPage": "https://github.com/KOGGUA-EDIT/effectcraft/releases",
      "category": "software",
      "version": "v0.27.1",
      "platform": "Linux / Windows / macOS",
      "license": "Apache-2.0",
      "tags": [
        "Linux",
        "Windows",
        "macOS",
        "Rust",
        "3D",
        "VFX"
      ],
      "c1": "#00C4CC",
      "c2": "#004EFF",
      "year": 2026,
      "tagline": {
        "zh": "基于 EffectCraft 深度定制的动效合成旗舰版，打通 Blender 3D 联动、图层组、Wasmtime 插件生态与简体中文工作流。",
        "en": "Custom-enhanced EffectCraft flagship with live Blender 3D integration, layer groups, Wasmtime plugins, and ROI rendering.",
        "es": "Versión avanzada de EffectCraft con integración Blender 3D en vivo, grupos de capas, plugins Wasmtime y renderizado ROI.",
        "ru": "Расширенная сборка EffectCraft с живой интеграцией Blender 3D, группами слоёв, плагинами Wasmtime и ROI-рендерингом.",
        "fr": "Édition enrichie d'EffectCraft avec intégration Blender 3D en direct, groupes de calques, plugins Wasmtime et rendu ROI.",
        "ar": "إصدار متطور من EffectCraft مع ربط مباشر بـ Blender 3D ومجموعات الطبقات وإضافات Wasmtime وتصيير ROI."
      },
      "desc": {
        "zh": "EffectCraft (M) 基于上游 storytold/effectcraft 二次开发，使用独立应用标识 ai.storyteller.effectcraft.m，可与官方版并存安装。围绕 Blender 3D 无头常驻与 Live Link 双向热编辑、图层组文件夹与 Auto Proxy 自动代理、效果蒙版引用与不透明度、Wasmtime Cranelift JIT + 多核 SIMD 插件引擎、声明式缓存池与独立外部编辑器会话、CPU/GPU 2D ROI 加速、13 种文本动画曲线、可停靠 Effect Manager 以及内置简体中文效果参数词典做了系统级增强，支持 Linux / Windows / macOS 三端发布。",
        "en": "EffectCraft (M) is a personal enhanced fork of storytold/effectcraft with an independent app ID (ai.storyteller.effectcraft.m) so it installs cleanly alongside upstream. It adds a headless + Live Link Blender 3D renderer, nested layer groups and per-layer Auto Proxy, effect mask references and opacity, Wasmtime Cranelift JIT + multi-core SIMD plugin runtime with declarative caches and external editors, CPU/GPU 2D ROI acceleration, 13 text animator curves, a dockable Effect Manager, and external localization packs across Linux, Windows, and macOS.",
        "es": "EffectCraft (M) es una edición mejorada de storytold/effectcraft con identificador independiente (ai.storyteller.effectcraft.m). Añade renderizador Blender 3D con Live Link bidireccional, grupos de capas y Auto Proxy, referencias de máscara por efecto, motor Wasmtime JIT con paralelismo multinúcleo, aceleración ROI CPU/GPU, 13 curvas de texto, Effect Manager y paquetes de idioma externos.",
        "ru": "EffectCraft (M) — расширенный форк storytold/effectcraft с независимым ID (ai.storyteller.effectcraft.m). Включает рендерер Blender 3D с двусторонним Live Link, группы слоёв и Auto Proxy, ссылки на маски эффектов, рантайм Wasmtime JIT с многоядерным SIMD, ускорение ROI на CPU/GPU, 13 кривых анимации текста, панель Effect Manager и внешние языковые пакеты.",
        "fr": "EffectCraft (M) est une version enrichie de storytold/effectcraft (ID indépendant ai.storyteller.effectcraft.m). Il intègre Blender 3D avec Live Link bidirectionnel, les groupes de calques et Auto Proxy, les références de masque par effet, Wasmtime JIT multicœur, l'accélération ROI CPU/GPU, 13 courbes de texte, Effect Manager et des packs de langue externes.",
        "ar": "EffectCraft (M) هو فرع مطوّر من storytold/effectcraft بمعرّف مستقل (ai.storyteller.effectcraft.m). يضيف محرك تصيير Blender 3D مع ربط مباشر، ومجموعات الطبقات وAuto Proxy، ومراجع أقنعة التأثيرات، ومحرك إضافات Wasmtime JIT متعدد الأنوية، وتسريع ROI، و13 منحنى لتحريك النص، ومدير التأثيرات وحزم ترجمة خارجية."
      },
      "features": [
        {
          "label": {
            "zh": "Blender 3D 联动",
            "en": "Blender 3D Live Link",
            "es": "Blender 3D Live Link",
            "ru": "Blender 3D Live Link",
            "fr": "Blender 3D Live Link",
            "ar": "ربط Blender 3D"
          },
          "text": {
            "zh": "内置无头常驻与 Live Link 双向热编辑，时间轴可直接为 Blender 属性打关键帧。",
            "en": "Headless persistent worker and bidirectional Live Link let you keyframe Blender controls on the timeline.",
            "es": "Worker sin interfaz y Live Link bidireccional para animar controles de Blender en la línea de tiempo.",
            "ru": "Фоновый воркер и двусторонний Live Link позволяют анимировать параметры Blender прямо на таймлайне.",
            "fr": "Worker headless et Live Link bidirectionnel pour animer les réglages Blender sur la timeline.",
            "ar": "ربط مباشر ثنائي الاتجاه لتحريك عناصر Blender مباشرة على الخط الزمني."
          }
        },
        {
          "label": {
            "zh": "图层组与自动代理",
            "en": "Layer Groups & Proxy",
            "es": "Grupos y Auto Proxy",
            "ru": "Группы и Auto Proxy",
            "fr": "Groupes et Auto Proxy",
            "ar": "المجموعات والوكيل التلقائي"
          },
          "text": {
            "zh": "支持嵌套图层组文件夹、开关继承、单层 Auto Proxy 透明代理与效果蒙版引用。",
            "en": "Nested folder groups with inherited switches, per-layer Auto Proxy, and per-effect mask references.",
            "es": "Carpetas de capas anidadas, Auto Proxy por capa y referencias de máscara por efecto.",
            "ru": "Вложенные папки слоёв, наследование переключателей, Auto Proxy и маски для отдельных эффектов.",
            "fr": "Dossiers de calques imbriqués, Auto Proxy par calque et références de masque par effet.",
            "ar": "مجلدات طبقات متداخلة ووكيل تلقائي لكل طبقة وأقنعة مخصصة للتأثيرات."
          }
        },
        {
          "label": {
            "zh": "Wasmtime 插件生态",
            "en": "Wasmtime JIT Plugins",
            "es": "Plugins Wasmtime JIT",
            "ru": "Плагины Wasmtime JIT",
            "fr": "Plugins Wasmtime JIT",
            "ar": "إضافات Wasmtime JIT"
          },
          "text": {
            "zh": "升级 Cranelift JIT + 多核 SIMD 渲染，支持曲线参数、自定义画布 UI 与声明式缓存。",
            "en": "Upgraded to Cranelift JIT with multi-core SIMD, curve params, custom canvas UI, and declarative caches.",
            "es": "Motor Cranelift JIT con SIMD multinúcleo, parámetros de curva, interfaz personalizada y caché declarativa.",
            "ru": "Движок Cranelift JIT с многоядерным SIMD, кривыми параметров, кастомным UI и декларативным кэшем.",
            "fr": "Moteur Cranelift JIT avec SIMD multicœur, paramètres de courbe, UI personnalisée et cache déclaratif.",
            "ar": "محرك Cranelift JIT متعدد الأنوية مع منحنيات وواجهة مخصصة وذاكرة تخزين مؤقت."
          }
        },
        {
          "label": {
            "zh": "ROI 渲染加速",
            "en": "CPU/GPU ROI Speed",
            "es": "Aceleración ROI",
            "ru": "Ускорение ROI",
            "fr": "Accélération ROI",
            "ar": "تسريع التصيير ROI"
          },
          "text": {
            "zh": "2D 效果裁剪区域计算与不可见图层剔除，修改后半段关键帧不失效前段缓存。",
            "en": "2D ROI region cropping and hidden-layer culling keep earlier cached frames valid during edits.",
            "es": "Recorte ROI 2D y descarte de capas ocultas para conservar la caché al editar fotogramas clave.",
            "ru": "Обрезка ROI 2D и отсечение скрытых слоёв сохраняют кэш предыдущих кадров при правках.",
            "fr": "Recadrage ROI 2D et masquage des calques invisibles préservant le cache des images précédentes.",
            "ar": "قص منطقة التأثير وإخفاء الطبقات غير المرئية للحفاظ على سرعة الذاكرة المؤقتة."
          }
        },
        {
          "label": {
            "zh": "文本曲线与根音频",
            "en": "Text Curves & Audio",
            "es": "Curvas de texto y audio",
            "ru": "Кривые текста и аудио",
            "fr": "Courbes texte et audio",
            "ar": "منحنيات النص والصوت"
          },
          "text": {
            "zh": "文本范围选择器扩展至 13 种弹性曲线，预览预合成时也可始终播放根合成音频。",
            "en": "13 range selector curves including Bounce/Elastic/Wave, plus continuous root-comp audio playback.",
            "es": "13 curvas de selección de texto y reproducción continua del audio de la composición raíz.",
            "ru": "13 кривых выделения текста (Bounce/Elastic/Wave) и сквозное воспроизведение аудио корневой композиции.",
            "fr": "13 courbes de texte (Bounce/Elastic/Wave) et lecture continue de l'audio de la composition racine.",
            "ar": "13 منحنى لتحريك النص مع تشغيل مستمر لصوت التركيب الرئيسي."
          }
        },
        {
          "label": {
            "zh": "效果管理与中文化",
            "en": "Effect Manager & i18n",
            "es": "Effect Manager e i18n",
            "ru": "Effect Manager и i18n",
            "fr": "Effect Manager et i18n",
            "ar": "مدير التأثيرات واللغات"
          },
          "text": {
            "zh": "内置可停靠 Effect Manager 目录树、外部语言包热重载与完整简体中文参数词典。",
            "en": "Dockable Effect Manager tree, hot-reloadable translation packs, and built-in Chinese effect dictionary.",
            "es": "Panel acoplable Effect Manager, paquetes de traducción en caliente y diccionario de efectos.",
            "ru": "Панель Effect Manager, горячая перезагрузка переводов и встроенный словарь параметров эффектов.",
            "fr": "Panneau ancrable Effect Manager, packs de langue à chaud et dictionnaire d'effets intégré.",
            "ar": "لوحة مدير التأثيرات القابلة للرسو مع حزم ترجمة قابلة للتحديث الفوري."
          }
        }
      ]
    },
    {
      "id": "fustimage",
      "icon": "assets/icons/fustimage.webp",
      "shots": [
        "assets/shots/fustimage-1.webp",
        "assets/shots/fustimage-2.webp"
      ],
      "name": "Fustimage",
      "initial": "F",
      "repo": "Fustimage",
      "category": "software",
      "version": "v2.0.0",
      "platform": "Windows",
      "license": null,
      "tags": [
        "Windows",
        "C17",
        "Direct2D"
      ],
      "c1": "#00C4CC",
      "c2": "#3B7BFF",
      "year": 2026,
      "tagline": {
        "zh": "快、小、干净的 Windows 图片编辑器。",
        "en": "A fast, small Windows image editor.",
        "es": "Un editor de imágenes para Windows rápido y ligero.",
        "ru": "Быстрый и лёгкий редактор изображений для Windows.",
        "fr": "Un éditeur d'images Windows rapide et léger.",
        "ar": "محرر صور سريع وخفيف لويندوز."
      },
      "desc": {
        "zh": "用 C17 + Win32 + Direct2D 从零写起，不背 Electron。启动快、占用小，界面按 Material 3 重新画过。",
        "en": "Written from scratch in C17 + Win32 + Direct2D — no Electron. Fast to launch, light on memory, with a Material 3 interface.",
        "es": "Escrito desde cero en C17 + Win32 + Direct2D, sin Electron. Arranca rápido, consume poca memoria y su interfaz está redibujada según Material 3.",
        "ru": "Написан с нуля на C17 + Win32 + Direct2D, без Electron. Быстрый запуск, мало памяти, интерфейс перерисован по Material 3.",
        "fr": "Écrit de zéro en C17 + Win32 + Direct2D, sans Electron. Démarrage rapide, empreinte légère et interface redessinée selon Material 3.",
        "ar": "مكتوب من الصفر بـ C17 + Win32 + Direct2D، دون Electron. يبدأ سريعًا ويستهلك ذاكرة قليلة، وواجهته أعيد رسمها وفق Material 3."
      }
    },
    {
      "id": "formatmos",
      "icon": "assets/icons/formatmos.webp",
      "shots": [
        "assets/shots/formatmos-1.webp",
        "assets/shots/formatmos-2.webp",
        "assets/shots/formatmos-3.webp"
      ],
      "name": "Formatmos",
      "initial": "F",
      "repo": "Formatmos",
      "category": "software",
      "version": "v0.2.0",
      "platform": "Windows",
      "license": "MIT",
      "tags": [
        "Windows",
        "Rust",
        "FFmpeg"
      ],
      "c1": "#00C4CC",
      "c2": "#004EFF",
      "year": 2026,
      "tagline": {
        "zh": "离线本地媒体格式转换台，基于 FFmpeg 与 Material 3 Expressive。",
        "en": "Local-first media converter powered by FFmpeg and Material 3 Expressive.",
        "es": "Conversor multimedia local con FFmpeg y Material 3 Expressive.",
        "ru": "Локальный конвертер медиафайлов на FFmpeg и Material 3 Expressive.",
        "fr": "Convertisseur multimédia local propulsé par FFmpeg et Material 3 Expressive.",
        "ar": "محوّل وسائط محلي بالكامل يعمل بـ FFmpeg وواجهة Material 3 Expressive."
      },
      "desc": {
        "zh": "基于 Rust + egui/wgpu 编写的全离线视频、音频、图片转换工作台，调用本机 FFmpeg 不上传任何文件；支持无损换封装、H.264/H.265/VP9/AV1/ProRes、硬件加速、EBU R128 响度标准化、任务队列与 5 国语言。",
        "en": "An offline video, audio, and image converter written in Rust + egui/wgpu powered by local FFmpeg — nothing leaves your PC. Supports stream copy, H.264/H.265/VP9/AV1/ProRes, hardware encoding, EBU R128 normalization, batch queue, and 5 UN languages.",
        "es": "Conversor sin conexión de vídeo, audio e imagen en Rust + egui/wgpu con FFmpeg local. Admite remux sin pérdida, H.264/H.265/VP9/AV1/ProRes, aceleración GPU, EBU R128, cola por lotes y 5 idiomas.",
        "ru": "Полностью офлайн-конвертер видео, аудио и изображений на Rust + egui/wgpu и локальном FFmpeg. Поддержка stream copy, H.264/H.265/VP9/AV1/ProRes, GPU-ускорения, EBU R128, очереди задач и 5 языков.",
        "fr": "Convertisseur hors ligne vidéo, audio et image en Rust + egui/wgpu avec FFmpeg local : remux sans perte, H.264/H.265/VP9/AV1/ProRes, accélération matérielle, EBU R128, file d'attente et 5 langues.",
        "ar": "محوّل فيديو وصوت وصور بدون إنترنت مكتوب بـ Rust وegui/wgpu مع FFmpeg المحلي، يدعم النسخ دون فقدان وH.264/H.265/VP9/AV1/ProRes والتسريع العتادي وقائمة المهام وخمس لغات."
      }
    },
    {
      "id": "mostamaa",
      "icon": "assets/icons/mostamaa.webp",
      "shots": [
        "assets/shots/mostamaa-1.webp",
        "assets/shots/mostamaa-2.webp"
      ],
      "name": "mostamaa",
      "initial": "M",
      "repo": "mostamaa",
      "org": "mossls-studio",
      "category": "software",
      "version": "v1.0.0",
      "platform": "Linux / macOS / Windows",
      "license": "MIT",
      "tags": [
        "Linux",
        "macOS",
        "Windows",
        "FFmpeg"
      ],
      "c1": "#38BDF8",
      "c2": "#2563EB",
      "year": 2026,
      "tagline": {
        "zh": "极简手动逐帧去重复帧与切点分段导出工具。",
        "en": "Minimal frame-accurate duplicate frame remover and segment cutter.",
        "es": "Herramienta minimalista para eliminar fotogramas duplicados y cortar segmentos.",
        "ru": "Минималистичный инструмент покадрового удаления дубликатов и нарезки сегментов.",
        "fr": "Outil minimaliste de suppression de doublons image par image et de découpe par segments.",
        "ar": "أداة بسيطة لإزالة الإطارات المكررة وتقطيع الفيديو بدقة الإطار."
      },
      "desc": {
        "zh": "专为动画、AI 生成视频与录屏打造的跨平台轻量工具（PyQt6 + FFmpeg + Pillow）：带缩略图胶片条时间轴、疑似重复帧琥珀提示、Ctrl+K 删帧跳过预览、Ctrl+M 切点分段与无弹窗一键音画同步导出，内置 6 国语言。",
        "en": "Built with PyQt6 + FFmpeg + Pillow for anime, AI video, and screencasts: zoomable thumbnail filmstrip, amber likely-duplicate hints, Ctrl+K delete with live skip playback, Ctrl+M segment markers, one-click A/V-synced export to source folder, and 6 languages.",
        "es": "Creado con PyQt6 + FFmpeg + Pillow para anime, vídeo IA y grabaciones: tira de miniaturas, aviso de duplicados, borrado Ctrl+K con reproducción sin pausas, marcadores Ctrl+M y exportación en un clic en 6 idiomas.",
        "ru": "Лёгкий кроссплатформенный инструмент (PyQt6 + FFmpeg + Pillow) для аниме, AI-видео и записей экрана: лента миниатюр, подсветка дубликатов, удаление по Ctrl+K, маркеры сегментов Ctrl+M и экспорт в один клик на 6 языках.",
        "fr": "Conçu avec PyQt6 + FFmpeg + Pillow pour l'animation, la vidéo IA et les captures : pellicule de miniatures, alerte de doublons, suppression Ctrl+K avec lecture sautée, marqueurs Ctrl+M et export en un clic en 6 langues.",
        "ar": "أداة خفيفة عبر الأنظمة بـ PyQt6 وFFmpeg وPillow لإزالة الإطارات المكررة وتقطيع المشاهد مع شريط مصغّرات وتنبيهات للتكرار وتصدير متزامن بنقرة واحدة وست لغات."
      }
    },
    {
      "id": "vismos",
      "icon": "assets/icons/vismos.webp",
      "shots": [
        "assets/shots/vismos-1.webp",
        "assets/shots/vismos-2.webp",
        "assets/shots/vismos-3.webp"
      ],
      "name": "Vismos",
      "initial": "V",
      "repo": "vismos",
      "org": "mossls-studio",
      "category": "software",
      "version": "v0.1.0",
      "platform": "Windows",
      "license": "MIT / Apache-2.0",
      "tags": [
        "Windows",
        "Rust",
        "Live2D",
        "MCP"
      ],
      "c1": "#00C4CC",
      "c2": "#3B7BFF",
      "year": 2026,
      "tagline": {
        "zh": "开源无水印的纯 Rust Live2D VTuber 编辑器与 VFX 工作室。",
        "en": "Open-source, watermark-free pure-Rust Live2D VTuber editor & VFX studio.",
        "es": "Estudio y editor Live2D VTuber de código abierto y sin marcas de agua en Rust puro.",
        "ru": "Открытая студия Live2D VTuber без водяных знаков на чистом Rust.",
        "fr": "Studio et éditeur Live2D VTuber open source sans filigrane en pur Rust.",
        "ar": "استوديو ومحرر Live2D VTuber مفتوح المصدر وبدون علامة مائية بلغة Rust."
      },
      "desc": {
        "zh": "采用 Material Design 3 深浅双色舞台与 Rust + wgpu/egui 编写，支持 6 国语言界面、55 项全操作 AI HTTP API / MCP 控制、实时 AI 深度/法线推理与 2.5D 光追节点合成器、非编时间轴录制工作台、OBS 透明直推插件及 VTS 协议兼容。",
        "en": "Built in pure Rust (wgpu + egui) with a Material Design 3 dark/light stage, 6-language UI, 55-tool AI HTTP API & MCP server, real-time AI depth/normal VFX node compositor, NLE recording studio, transparent OBS output, and VTube Studio API compatibility.",
        "es": "Escrito en Rust puro (wgpu + egui) con interfaz Material Design 3 clara/oscura, 6 idiomas, API/MCP con 55 herramientas para IA, compositor nodal VFX con profundidad y normales IA, estudio de grabación NLE y compatibilidad con OBS y VTS.",
        "ru": "Написан на чистом Rust (wgpu + egui) с тёмной и светлой сценой Material Design 3, 6 языками, AI API / MCP на 55 инструментов, нодовым VFX-композитором с AI-глубиной и нормалями, NLE-студией записи и поддержкой OBS / VTS.",
        "fr": "Écrit en pur Rust (wgpu + egui) avec scène claire/sombre Material Design 3, 6 langues, API/MCP IA de 55 outils, compositeur nodal VFX avec profondeur/normales IA, studio d'enregistrement NLE et compatibilité OBS / VTS.",
        "ar": "مبني بـ Rust الخالص (wgpu + egui) مع واجهة Material Design 3 داكنة وفاتحة و6 لغات و55 أداة AI API / MCP ومحرّر عقد VFX بالعمق والأسطح العمودية واستوديو تسجيل وتوافق مع OBS وVTube Studio."
      }
    },
    {
      "id": "muxvideo",
      "icon": "assets/icons/muxvideo.webp",
      "shots": [
        "assets/shots/muxvideo-1.webp",
        "assets/shots/muxvideo-2.webp",
        "assets/shots/muxvideo-3.webp"
      ],
      "name": "MuxVideo",
      "initial": "M",
      "repo": "MuxVideo",
      "category": "software",
      "version": "v0.1.47",
      "platform": "Windows",
      "license": "MIT",
      "tags": [
        "Windows",
        "Rust",
        "libmpv"
      ],
      "c1": "#00D4E0",
      "c2": "#2E6BFF",
      "year": 2026,
      "tagline": {
        "zh": "双画面视频对比，逐帧对齐。",
        "en": "Dual-view video compare, frame-aligned.",
        "es": "Comparación de vídeo en doble panel, alineada fotograma a fotograma.",
        "ru": "Сравнение видео в двух окнах, с точностью до кадра.",
        "fr": "Comparaison vidéo en double vue, alignée image par image.",
        "ar": "مقارنة فيديو بشاشتين، بمحاذاة الإطار."
      },
      "desc": {
        "zh": "进程内嵌 libmpv，两路视频同步播放、逐帧对齐，Material You 界面。对参考、做调色时很省事。",
        "en": "libmpv runs in-process; two videos play in sync, frame-aligned, in a Material You interface. Handy for reference and grading.",
        "es": "libmpv integrado en el proceso; dos vídeos se reproducen sincronizados, alineados fotograma a fotograma, en una interfaz Material You. Muy útil para referencias y etalonaje.",
        "ru": "libmpv работает внутри процесса: два видео идут синхронно, с точностью до кадра, в интерфейсе Material You. Удобно для референсов и цветокоррекции.",
        "fr": "libmpv tourne dans le processus ; deux vidéos se lisent en synchronisation, alignées image par image, dans une interface Material You. Pratique pour les références et l'étalonnage.",
        "ar": "يعمل libmpv داخل العملية؛ يُشغَّل فيديوهان بالتزامن وبمحاذاة الإطار في واجهة Material You. مفيد للمراجع وتصحيح الألوان."
      }
    },
    {
      "id": "colorms",
      "icon": "assets/icons/colorms.webp",
      "shots": [
        "assets/shots/colorms-1.webp",
        "assets/shots/colorms-2.webp"
      ],
      "name": "Colorms",
      "initial": "C",
      "repo": "colorms",
      "category": "software",
      "version": "v2.1.0",
      "platform": "Windows",
      "license": null,
      "tags": [
        "Windows",
        "Rust",
        "Developer"
      ],
      "c1": "#FFD84D",
      "c2": "#FF8A3D",
      "year": 2026,
      "tagline": {
        "zh": "只做一件事的开发者取色器：吸取颜色，复制即用。",
        "en": "A single-purpose developer color picker — pick a color, copy it, done.",
        "es": "Un selector de color para desarrolladores con una sola función: tomar un color y copiarlo.",
        "ru": "Лаконичная пипетка для разработчиков — только выбор цвета и копирование.",
        "fr": "Un sélecteur de couleur minimaliste pour développeurs : prélever et copier.",
        "ar": "أداة بسيطة للمطورين لاختيار الألوان — التقط اللون وانسخه فقط."
      },
      "desc": {
        "zh": "专为开发者准备的极简取色工具，功能只有吸取颜色：点一下吸管即可从屏幕取色，或直接在色盘与明度条上挑选颜色并复制 HEX 值，打开即用、没有多余功能。v2.1.0 使用自研 CPU 光栅器，冷启动约 65 ms。",
        "en": "A focused developer utility built to do just one thing: pick colors. Grab any pixel with the screen eyedropper or dial in a shade on the wheel and lightness bar, then copy the hex value. v2.1.0 uses a custom CPU rasterizer for ~65 ms cold start.",
        "es": "Una herramienta para desarrolladores centrada en una única función: obtener colores. Usa el cuentagotas en pantalla o ajusta el tono en el círculo cromático y copia el valor HEX. v2.1.0 arranca en ~65 ms con su rasterizador CPU propio.",
        "ru": "Утилита для разработчиков с одной задачей — взятие цвета. Снимите пиксель пипеткой с экрана или выберите оттенок на круге и скопируйте HEX. v2.1.0 использует свой CPU-растеризатор и запускается за ~65 мс.",
        "fr": "Un outil développeur dédié à une seule tâche : prélever des couleurs. Utilisez la pipette à l'écran ou ajustez la teinte sur la roue puis copiez le code HEX. v2.1.0 démarre en ~65 ms grâce à son rastériseur CPU maison.",
        "ar": "أداة مخصصة للمطورين بوظيفة واحدة فقط: التقاط الألوان. اسحب أي لون من الشاشة بالقطارة أو اختره من عجلة الألوان وانسخ قيمة HEX. يبدأ الإصدار v2.1.0 خلال نحو 65 مللي ثانية."
      }
    },
    {
      "id": "suko",
      "shots": [
        "assets/shots/suko-1.webp",
        "assets/shots/suko-2.webp"
      ],
      "name": "suko",
      "initial": "S",
      "repo": "suko",
      "category": "scripts",
      "version": "v1.1.0",
      "platform": "EffectCraft",
      "license": null,
      "tags": [
        "EffectCraft",
        "ScriptUI"
      ],
      "c1": "#D6FF4B",
      "c2": "#7FF0D4",
      "year": 2026,
      "tagline": {
        "zh": "EffectCraft 的预设管理器，.ecpreset 一键存取。",
        "en": "A preset manager for EffectCraft — save and load .ecpreset files in one click.",
        "es": "Un gestor de presets para EffectCraft: guarda y carga archivos .ecpreset en un clic.",
        "ru": "Менеджер пресетов для EffectCraft — сохранение и загрузка .ecpreset в один клик.",
        "fr": "Un gestionnaire de presets pour EffectCraft : enregistrez et chargez vos .ecpreset en un clic.",
        "ar": "مدير إعدادات مسبقة لـ EffectCraft — احفظ وحمّل ملفات .ecpreset بنقرة."
      },
      "desc": {
        "zh": "把预设放进面板里浏览、搜索、套用，不用再翻文件夹。ScriptUI 写的，支持三级分类、保存与删除，界面中英双语。",
        "en": "Browse, search and apply presets right in the panel — no more digging through folders. Written in ScriptUI with nested folders, quick save/delete, and a bilingual UI.",
        "es": "Explora, busca y aplica presets desde el panel, sin rebuscar en carpetas. Escrito en ScriptUI con carpetas anidadas e interfaz bilingüe.",
        "ru": "Просматривайте, ищите и применяйте пресеты прямо в панели — без поиска по папкам. Написано на ScriptUI, двуязычный интерфейс.",
        "fr": "Parcourez, recherchez et appliquez vos presets dans le panneau, sans fouiller les dossiers. Écrit en ScriptUI, interface bilingue.",
        "ar": "تصفّح الإعدادات المسبقة وابحث عنها وطبّقها من اللوحة، دون التنقيب في المجلدات. مكتوب بـ ScriptUI بواجهة ثنائية اللغة."
      }
    },
    {
      "id": "toolbox",
      "shots": [
        "assets/shots/toolbox-1.webp",
        "assets/shots/toolbox-2.webp"
      ],
      "name": "Toolbox Master",
      "names": {
        "zh": "工具箱大师",
        "en": "Toolbox Master",
        "es": "Toolbox Master",
        "ru": "Toolbox Master",
        "fr": "Toolbox Master",
        "ar": "Toolbox Master"
      },
      "initial": "T",
      "repo": "gongjuxiangdashi",
      "category": "scripts",
      "version": "v0.1.28",
      "platform": "EffectCraft",
      "license": null,
      "tags": [
        "EffectCraft",
        "ScriptUI"
      ],
      "c1": "#FF8A3D",
      "c2": "#FFD84D",
      "year": 2026,
      "tagline": {
        "zh": "「工具箱大师」EffectCraft 移植版，五页全矢量图标紧凑排版。",
        "en": "Toolbox Master ported to EffectCraft — five pages rebuilt with compact vector icons.",
        "es": "Toolbox Master portado a EffectCraft: cinco páginas con iconos vectoriales compactos.",
        "ru": "Toolbox Master для EffectCraft — пять страниц с компактными векторными иконками.",
        "fr": "Toolbox Master porté sur EffectCraft : cinq pages avec icônes vectorielles compactes.",
        "ar": "لوحة Toolbox Master منقولة إلى EffectCraft بخمس صفحات وأيقونات متجهة مدمجة."
      },
      "desc": {
        "zh": "五个常用页（锚点、常用工具、合成工具、重置、脚本信息）已全面统一为 164px 紧凑矢量图标栅格，新增一键清除缓存按钮，并精简英文导航适配窄停靠栏；还能把常用 .jsx 挂进侧栏一键运行。",
        "en": "All five pages (Anchor, Common, Comp, Reset, Info) now feature a compact 164px vector-icon grid, a one-click Purge Cache button, trimmed English labels for narrow docks, and a sidebar for your own .jsx scripts.",
        "es": "Sus cinco páginas (Ancla, Comunes, Composición, Reinicio e Info) estrenan una cuadrícula compacta de iconos vectoriales, botón para limpiar caché y barra lateral para lanzar tus .jsx en un clic.",
        "ru": "Все пять страниц переведены на компактную сетку векторных иконок, добавлена кнопка очистки кэша, укорочены подписи для узкой панели и осталась боковая панель для запуска .jsx.",
        "fr": "Les cinq pages adoptent une grille compacte d'icônes vectorielles, un bouton de purge du cache, des libellés anglais raccourcis et une barre latérale pour vos scripts .jsx.",
        "ar": "أعيد بناء الصفحات الخمس بشبكة أيقونات متجهة مدمجة مع زر لمسح الذاكرة المؤقتة وشريط جانبي لتشغيل ملفات .jsx بنقرة واحدة."
      }
    },
    {
      "id": "kcurve",
      "shots": [
        "assets/shots/kcurve-1.webp",
        "assets/shots/kcurve-2.webp"
      ],
      "name": "KCurve",
      "initial": "K",
      "repo": "KCurve",
      "org": "mossls-studio",
      "category": "scripts",
      "version": "v2.1.0",
      "platform": "EffectCraft",
      "license": "MIT",
      "tags": [
        "EffectCraft",
        "ScriptUI"
      ],
      "c1": "#FF5DA2",
      "c2": "#FF8A3D",
      "year": 2026,
      "tagline": {
        "zh": "EffectCraft 的 Material 3 缓动曲线编辑器，支持多点与弹跳预设。",
        "en": "A Material 3 curve editor for EffectCraft with multi-point and bounce presets.",
        "es": "Un editor de curvas Material 3 para EffectCraft con presets multipunto y rebote.",
        "ru": "Редактор кривых Material 3 для EffectCraft с мультиточечными и bounce-пресетами.",
        "fr": "Un éditeur de courbes Material 3 pour EffectCraft avec presets multipoints et rebond.",
        "ar": "محرر منحنيات Material 3 لـ EffectCraft مع إعدادات متعددة النقاط وارتداد."
      },
      "desc": {
        "zh": "v2.1.0 全面升级 Material Design 3 与 Material Symbols Rounded 矢量图标，采用无描边 Surface Container 分层与缓存渲染优化；支持贝塞尔手柄、允许超出边界、Material 3 / 经典 / 弹跳预设组与批量应用。",
        "en": "v2.1.0 brings a full Material Design 3 and Material Symbols Rounded UI refresh with borderless tonal surfaces and cached drawing, alongside Bezier handles, overshoot mode, Material 3 / Classic / Bounce presets, and batch apply.",
        "es": "La versión v2.1.0 renueva la interfaz con Material Design 3 e iconos Material Symbols Rounded, manejadores Bézier, modo de sobreimpulso, presets Material 3 / Clásico / Rebote y aplicación por lotes.",
        "ru": "В v2.1.0 интерфейс полностью обновлён в стиле Material Design 3 с иконками Material Symbols Rounded, ручками Безье, режимом overshoot, пресетами Material 3 / Classic / Bounce и пакетным применением.",
        "fr": "La version v2.1.0 adopte Material Design 3 et les icônes Material Symbols Rounded, avec poignées Bézier, dépassement, presets Material 3 / Classique / Rebond et application par lot.",
        "ar": "يقدّم الإصدار v2.1.0 واجهة Material Design 3 وأيقونات Material Symbols Rounded مع مقابض بيزييه ومجموعات إعدادات مسبقة للارتداد وتطبيق دفعة واحدة."
      }
    },
    {
      "id": "egroup",
      "shots": [
        "assets/shots/egroup-1.webp",
        "assets/shots/egroup-2.webp"
      ],
      "name": "Egroup",
      "initial": "E",
      "repo": "Egroup",
      "category": "scripts",
      "version": "v1.4.1",
      "platform": "EffectCraft",
      "license": "MIT",
      "tags": [
        "EffectCraft",
        "JavaScript"
      ],
      "c1": "#7FF0D4",
      "c2": "#2F5BFF",
      "year": 2026,
      "tagline": {
        "zh": "把图层当成一个整体管理：建组、联动、同步。",
        "en": "Treat a set of layers as one object: group, link, sync.",
        "es": "Trata un grupo de capas como un solo objeto: agrupa, vincula y sincroniza.",
        "ru": "Управляйте слоями как единым объектом: группы, связи, синхронизация.",
        "fr": "Traitez un ensemble de calques comme un objet : groupe, liens, synchronisation.",
        "ar": "تعامل مع مجموعة طبقات ككائن واحد: تجميع وربط ومزامنة."
      },
      "desc": {
        "zh": "组可见性、时间线 shy、效果同步、变换连接都能联动；成员关系记在空对象注释里，不依赖预合成。",
        "en": "Group visibility, timeline shy, effect sync and transform linking all stay in step — membership lives in a null's comment, no precomps needed.",
        "es": "Visibilidad del grupo, shy en la línea de tiempo, sincronización de efectos y enlace de transformaciones; la pertenencia vive en el comentario de un nulo, sin precomposiciones.",
        "ru": "Видимость группы, shy на таймлайне, синхронизация эффектов и связывание трансформаций — состав группы хранится в комментарии нулл-объекта, без прекомпов.",
        "fr": "Visibilité du groupe, shy dans la timeline, synchronisation des effets et liaison des transformations — l'appartenance vit dans le commentaire d'un nul, sans précompositions.",
        "ar": "ظهور المجموعة وتخفي الأشرطة ومزامنة التأثيرات وربط التحويلات — العضوية محفوظة في تعليق كائن فارغ، دون تراكيب مسبقة."
      }
    },
    {
      "id": "sayaka",
      "shots": [
        "assets/shots/sayaka-1.webp",
        "assets/shots/sayaka-2.webp"
      ],
      "name": "dsh-pet-sayaka",
      "initial": "D",
      "repo": "dsh-pet-sayaka",
      "category": "plugins",
      "version": "v1.1.1",
      "platform": "DeepSeek Harness",
      "license": "MIT",
      "tags": [
        "DSH",
        "JavaScript"
      ],
      "c1": "#9B6BFF",
      "c2": "#2F5BFF",
      "year": 2026,
      "tagline": {
        "zh": "会说话的美树沙耶香，住在 DSH 页面角落。",
        "en": "A talking Sayaka Miki who lives in the corner of your DSH page.",
        "es": "Una Sayaka Miki parlanchina que vive en la esquina de tu página DSH.",
        "ru": "Говорящая Саяка Мики, которая живёт в углу вашей страницы DSH.",
        "fr": "Une Sayaka Miki bavarde qui vit dans le coin de votre page DSH.",
        "ar": "ساياكا ميكي الناطقة التي تعيش في زاوية صفحة DSH."
      },
      "desc": {
        "zh": "状态驱动的立绘、即时切换，每个状态都有对应台词。装上之后她就住在页面角落里。",
        "en": "State-driven sprites, instant swaps, and a voice line for every state. She moves into the corner of your page.",
        "es": "Sprites según el estado, cambio instantáneo y una frase para cada estado. Se muda a la esquina de tu página.",
        "ru": "Спрайты по состоянию, мгновенная смена и реплика для каждого состояния. Она переезжает в угол вашей страницы.",
        "fr": "Des sprites selon l'état, un changement instantané et une réplique pour chaque état. Elle emménage dans le coin de votre page.",
        "ar": "رسوم متحركة حسب الحالة، وتبديل فوري، وجملة لكل حالة. تنتقل للعيش في زاوية صفحتك."
      }
    },
    {
      "id": "mos-suite",
      "shots": [
        "assets/shots/mos-suite-1.webp",
        "assets/shots/mos-suite-2.webp",
        "assets/shots/mos-suite-3.webp"
      ],
      "name": "MOS Suite",
      "names": {
        "zh": "MOS 套件",
        "en": "MOS Suite",
        "es": "MOS Suite",
        "ru": "MOS Suite",
        "fr": "MOS Suite",
        "ar": "MOS Suite"
      },
      "initial": "M",
      "repo": "mos-suite",
      "org": "mossls-studio",
      "category": "plugins",
      "version": "v2.0.0",
      "platform": "EffectCraft · Linux (Windows 待构建)",
      "license": "Apache-2.0",
      "tags": [
        "EffectCraft",
        "Linux",
        "MAD",
        "Rust",
        "WASM"
      ],
      "c1": "#1E9BF0",
      "c2": "#7FF0D4",
      "year": 2026,
      "tagline": {
        "zh": "为 MAD 而生的 43 款 EffectCraft 开源视效套件，八大分组一站配齐。",
        "en": "43 open-source EffectCraft effects for MAD across eight groups — Apache-2.0.",
        "es": "43 efectos de código abierto para EffectCraft en ocho grupos — Apache-2.0.",
        "ru": "43 открытых эффектов EffectCraft для MAD в восьми группах — Apache-2.0.",
        "fr": "43 effets open source EffectCraft pour le MAD en huit groupes — Apache-2.0.",
        "ar": "43 تأثيرًا مفتوح المصدر لـ EffectCraft لأجل MAD عبر ثماني مجموعات — Apache-2.0."
      },
      "desc": {
        "zh": "v2.0.0 将全部 43 款插件（38 个 Rust 外部助手 + 5 个 WASM 插件）整理为 8 大分组：MOS 3D、修复、光效、形变、模糊、视效、调色与风格化。原 mos_镜头光晕已合并进 mos_光工厂 v1.1.0；mos_光影重构与 mos_z模糊支持可选在线下载 Depth Anything V2 Small 深度模型；mos_particular / mos_looks / mos_调色台在 EffectCraft-m 下支持画布交互 UI。协议已统一切换为 Apache-2.0，现已发布 Linux M3 Expressive 向导与手动包（Windows v2.0.0 安装包待构建）。",
        "en": "v2.0.0 organizes 43 open-source plugins (38 Rust helpers + 5 WASM) into 8 groups: 3D, Repair, Light, Deform, Blur, VFX, Color, and Stylize. mos_opticalflares is merged into mos_lightfactory v1.1.0; mos_relight and mos_zblur support optional Depth Anything V2 Small AI auto-depth; mos_particular, mos_looks, and mos_colorista support interactive canvas UI in EffectCraft-m. Unified under Apache-2.0 with a Linux M3 Expressive wizard and manual pack (Windows v2.0.0 build pending).",
        "es": "La versión v2.0.0 agrupa 43 complementos de código abierto (38 helpers en Rust + 5 WASM) en 8 categorías: 3D, Reparación, Luz, Deformar, Desenfoque, VFX, Color y Estilizar. Unificada bajo Apache-2.0 con instalador M3 Expressive para Linux y paquete manual.",
        "ru": "В v2.0.0 собраны 43 открытых плагинов (38 Rust-хелпера + 5 WASM) в 8 группах: 3D, восстановление, свет, деформация, размытие, VFX, цвет и стилизация. Единая лицензия Apache-2.0, графический установщик M3 Expressive для Linux и ручной пакет.",
        "fr": "La version v2.0.0 rassemble 43 plugins open source (38 helpers Rust + 5 WASM) en 8 groupes : 3D, Réparation, Lumière, Déformation, Flou, VFX, Couleur et Stylisation. Licence Apache-2.0 unifiée avec installateur Linux M3 Expressive et paquet manuel.",
        "ar": "تنظّم النسخة v2.0.0 نحو 43 إضافة مفتوحة المصدر (38 مساعد Rust + 5 WASM) في 8 مجموعات تحت رخصة Apache-2.0، مع مثبّت M3 Expressive لنظام Linux وحزمة يدوية."
      },
      "suiteGroups": [
        {
          "id": "3d",
          "zh": "MOS 3D",
          "en": "MOS 3D",
          "accent": "#00B894"
        },
        {
          "id": "repair",
          "zh": "MOS 修复",
          "en": "MOS Repair",
          "accent": "#4D6BFE"
        },
        {
          "id": "light",
          "zh": "MOS 光效",
          "en": "MOS Light",
          "accent": "#FFB020"
        },
        {
          "id": "deform",
          "zh": "MOS 形变",
          "en": "MOS Deform",
          "accent": "#FF5DA2"
        },
        {
          "id": "blur",
          "zh": "MOS 模糊",
          "en": "MOS Blur",
          "accent": "#1E9BF0"
        },
        {
          "id": "vfx",
          "zh": "MOS 视效",
          "en": "MOS VFX",
          "accent": "#9B6BFF"
        },
        {
          "id": "color",
          "zh": "MOS 调色",
          "en": "MOS Color",
          "accent": "#FF6B6B"
        },
        {
          "id": "stylize",
          "zh": "MOS 风格化",
          "en": "MOS Stylize",
          "accent": "#2ED573"
        }
      ],
      "suitePlugins": [
        {
          "id": "mos.dissolve",
          "group": "3d",
          "name": {
            "zh": "消散 Dissolve",
            "en": "Dissolve"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/dissolve.webp",
          "repo": "https://github.com/mossls-studio/mos-dissolve",
          "highlights": {
            "zh": [
              "粒子生成 / 像素分离",
              "线性 / 杂色 / 自定义遮罩",
              "旋度风场与尾端变色"
            ],
            "en": [
              "Particles & pixel split",
              "Linear/noise/custom mask",
              "Curl wind & color fade"
            ]
          },
          "desc": {
            "zh": "高潮收尾与情绪退场大招：支持粒子飞散与像素块剥离双模式，内置旋度湍流风场、重力爆散与尾端发光变色，未消散区域保持 100% 锐利。",
            "en": "Cinematic disintegration for MAD climaxes and outros: dual particle-emission and pixel-separation modes with curl-noise wind, gravity burst, and glowing color-shifted trails."
          }
        },
        {
          "id": "mos.mir",
          "group": "3d",
          "name": {
            "zh": "地形网格 Mir",
            "en": "Mir"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/mir.webp",
          "repo": "https://github.com/mossls-studio/mos-mir",
          "highlights": {
            "zh": [
              "3D 分形网格光栅",
              "平滑 / 低模 / 线框 / 点阵",
              "雾效与图层贴图"
            ],
            "en": [
              "3D fractal mesh raster",
              "Smooth/low-poly/wire/points",
              "Fog & layer texture"
            ]
          },
          "desc": {
            "zh": "纯 Rust 软光栅 3D 程序化地形网格：支持山脊脉络、波浪起伏、弯曲扭转、镜面高光、景深雾与自定义图层 UV 贴图。",
            "en": "Pure-Rust Z-buffered 3D procedural terrain mesh with ridged/wave fractal modes, bend & twist, specular lighting, depth fog, and layer UV texturing."
          }
        },
        {
          "id": "mos.particular",
          "group": "3d",
          "name": {
            "zh": "3D 粒子 Particular",
            "en": "Particular"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/particular.webp",
          "repo": "https://github.com/mossls-studio/mos-particular",
          "highlights": {
            "zh": [
              "无状态 3D 粒子",
              "曲线 / 渐变色带 UI",
              "空气阻力与景深虚化"
            ],
            "en": [
              "Stateless 3D particles",
              "Curve & color-ramp UI",
              "Air drag & DOF blur"
            ]
          },
          "desc": {
            "zh": "确定性 3D 粒子系统：支持点/立方体/球体/圆环发射器、5 种粒子形态、湍流风场与景深虚化；在 EffectCraft-m 下支持曲线与色带画布交互。",
            "en": "Deterministic 3D particle system with point/box/sphere/ring emitters, 5 sprite types, turbulence, and DOF; supports interactive curve and color-ramp UI in EffectCraft-m."
          },
          "customUi": true
        },
        {
          "id": "mos.deband",
          "group": "repair",
          "name": {
            "zh": "去带 Deband",
            "en": "Deband"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/deband.webp",
          "repo": "https://github.com/mossls-studio/mos-deband",
          "highlights": {
            "zh": [
              "4 抽头随机去色带",
              "TPDF 抖动防断层",
              "保护文字与锐利边缘"
            ],
            "en": [
              "4-tap stochastic deband",
              "TPDF anti-banding dither",
              "Preserves sharp edges"
            ]
          },
          "desc": {
            "zh": "平滑消除 8-bit 渐变天空、深度图与压缩视频的色阶断层：多迭代对称采样配合 8/10/12-bit 抖动，边缘保护让文字与线条依旧锐利。",
            "en": "Smoothly eliminates gradient banding in 8-bit skies, depth maps, and compressed video via multi-iteration stochastic sampling and TPDF dithering with edge protection."
          }
        },
        {
          "id": "mos.deflicker",
          "group": "repair",
          "name": {
            "zh": "去闪烁 Deflicker",
            "en": "Deflicker"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/deflicker.webp",
          "repo": "https://github.com/mossls-studio/mos-deflicker",
          "highlights": {
            "zh": [
              "时序亮度稳定",
              "运动自适应保护",
              "高光防过曝"
            ],
            "en": [
              "Temporal exposure smoothing",
              "Motion-adaptive guard",
              "Highlight protection"
            ]
          },
          "desc": {
            "zh": "基于相邻帧时序采样的亮度去闪烁工具：提供全局曝光稳定与局部运动自适应双模式，并支持差异放大与运动遮罩预览。",
            "en": "Temporal deflicker powered by multi-frame sampling, offering global exposure stabilization, local motion-adaptive smoothing, and diff/mask preview modes."
          }
        },
        {
          "id": "mos.deepglow",
          "group": "light",
          "name": {
            "zh": "深层辉光 Deep Glow",
            "en": "Deep Glow"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/deepglow.webp",
          "repo": "https://github.com/mossls-studio/mos-deepglow",
          "highlights": {
            "zh": [
              "反平方多层金字塔",
              "RGB 色散与着色",
              "ACES / Unmult"
            ],
            "en": [
              "Inverse-square pyramid",
              "RGB spread & tinting",
              "ACES & Unmult alpha"
            ]
          },
          "desc": {
            "zh": "物理反平方衰减多层辉光：基于 6–8 层 Dual-Kawase 金字塔与 HDR 软拐点阈值提取，支持色散扩展、纵横比拉伸、Reinhard/ACES 色调映射与仅辉光输出。",
            "en": "Physically based inverse-square deep glow using a 6–8 level Dual-Kawase pyramid with HDR soft-knee thresholding, chromatic spread, ACES tone mapping, and Unmult output."
          }
        },
        {
          "id": "mos.lightfactory",
          "group": "light",
          "name": {
            "zh": "光工厂 Light Factory",
            "en": "Light Factory"
          },
          "version": "v1.1.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/lightfactory.webp",
          "repo": "https://github.com/mossls-studio/mos-lightfactory",
          "highlights": {
            "zh": [
              "已合并镜头光晕特性",
              "多元件光学耀斑",
              "彩虹弧 / 光环 / 鬼影"
            ],
            "en": [
              "Merged Optical Flares",
              "Multi-element lens flares",
              "Hoops, rings & ghosts"
            ]
          },
          "desc": {
            "zh": "clean-room 多元件光学耀斑引擎（v1.1.0 起已合并原 mos_镜头光晕特性）：内置多款经典与宽银幕预设，可叠加星刺、彩虹棱镜弧、光谱光环与鬼影链。",
            "en": "Multi-element optical lens flare engine (merged mos_opticalflares features since v1.1.0) with classic & anamorphic presets, star spikes, rainbow hoops, diffraction rings, and iris ghosts."
          }
        },
        {
          "id": "mos.lightsweep",
          "group": "light",
          "name": {
            "zh": "扫光 Light Sweep",
            "en": "Light Sweep"
          },
          "version": "v1.2.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/lightsweep.webp",
          "repo": "https://github.com/mossls-studio/mos-lightsweep",
          "highlights": {
            "zh": [
              "直线 / 径向扫光",
              "独立轮廓高光",
              "双色高速辉光"
            ],
            "en": [
              "Linear & radial sweep",
              "Edge highlight",
              "Dual-color fast glow"
            ]
          },
          "desc": {
            "zh": "标题与 Logo 闪耀标配：支持直线与径向循环扫光、双色偏移渐变与独立轮廓边缘提亮，配合高速发光让片头和转场卡片闪耀夺目。",
            "en": "Signature metallic sheen for titles and logos: linear or radial light sweeps with dual-color offset gradients, independent edge catchlights, and high-speed bloom."
          }
        },
        {
          "id": "mos.shine",
          "group": "light",
          "name": {
            "zh": "射光 Shine",
            "en": "Shine"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/shine.webp",
          "repo": "https://github.com/mossls-studio/mos-shine",
          "highlights": {
            "zh": [
              "体积放射光线",
              "三色渐变映射",
              "闪烁细纹与衰减"
            ],
            "en": [
              "Volumetric light rays",
              "3-color gradient mapping",
              "Shimmer & ray falloff"
            ]
          },
          "desc": {
            "zh": "放射状体积光束插件：支持任意光源点、通道阈值提取、三色高光/中间调/阴影着色、动态闪烁纹路以及仅光线叠加输出。",
            "en": "Volumetric radial light rays with movable source point, channel thresholding, 3-tone colorization, animated shimmer detail, and rays-only output."
          }
        },
        {
          "id": "mos.shake",
          "group": "deform",
          "name": {
            "zh": "抖动 Shake",
            "en": "Shake"
          },
          "version": "v1.2.0",
          "runtime": "WASM",
          "shot": "assets/shots/mos/shake.webp",
          "repo": "https://github.com/mossls-studio/mos-shake",
          "highlights": {
            "zh": [
              "三轴手持震动",
              "8 采样运动模糊",
              "边缘拼贴防穿帮"
            ],
            "en": [
              "3-axis camera shake",
              "8-sample motion blur",
              "Edge tiling"
            ]
          },
          "desc": {
            "zh": "MAD 卡点与节奏转场主力：噪声驱动的 X/Y/Z 三轴位移与旋转，频率与平滑度独立可调，内置运动模糊和边缘拼贴，不污染图层变换属性。",
            "en": "Essential for MAD beat-sync hits and transitions: noise-driven 3-axis displacement & rotation with independent rate/smoothness, 8-sample motion blur, and edge tiling."
          }
        },
        {
          "id": "mos.ae.warp",
          "group": "deform",
          "name": {
            "zh": "收缩 / 变形·白点 Warp",
            "en": "Warp"
          },
          "version": "v1.3.0",
          "runtime": "WASM",
          "shot": "assets/shots/mos/warp.webp",
          "repo": "https://github.com/mossls-studio/mos-shrink",
          "highlights": {
            "zh": [
              "四角钉住鱼眼形变",
              "可拖锚点中心",
              "三档抗锯齿画质"
            ],
            "en": [
              "Pinned-corner fisheye",
              "Draggable anchor",
              "3 quality modes"
            ]
          },
          "desc": {
            "zh": "复刻经典白点鱼眼张力感：纯多项式缩放让四条边与四角纹丝不动，适合 MAD 节奏吸放、冲击波膨胀和转场弹性形变，体积仅约 3 KB。",
            "en": "Classic pinned-corner fisheye punch for MAD beat swells and elastic transitions: pure polynomial scaling keeps all four edges locked with zero border gaps."
          }
        },
        {
          "id": "mos.ripple",
          "group": "deform",
          "name": {
            "zh": "涟漪 Ripple",
            "en": "Ripple"
          },
          "version": "v1.1.0",
          "runtime": "WASM",
          "shot": "assets/shots/mos/ripple.webp",
          "repo": "https://github.com/mossls-studio/mos-ripple",
          "highlights": {
            "zh": [
              "同心波纹折射",
              "波峰侧面高光",
              "羽化与边缘淡出"
            ],
            "en": [
              "Concentric refraction",
              "Crest highlights",
              "Soft edge fade"
            ]
          },
          "desc": {
            "zh": "水面同心波纹冲击效果：中心平静自然、波峰带柔和侧面高光与折射，告别硬边锯齿，轻松做出 MAD 鼓点扩散与水波转场。",
            "en": "Concentric water ripples with calm centers, soft crest side-lighting, and smooth refraction — ideal for MAD beat-drop shockwaves and dreamlike transitions."
          }
        },
        {
          "id": "mos.rain",
          "group": "deform",
          "name": {
            "zh": "雨滴 Rain",
            "en": "Rain"
          },
          "version": "v5.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/rain.webp",
          "repo": "https://github.com/mossls-studio/mos-rain",
          "highlights": {
            "zh": [
              "重力滑落水滴",
              "折射色散雾气",
              "自定义贴图图层"
            ],
            "en": [
              "Gravity raindrops",
              "Dispersion & fog",
              "Custom map layer"
            ]
          },
          "desc": {
            "zh": "情绪向 MAD 氛围神器：支持程序生成大/小/长条重力水滴与色散雾气，也可直接读取自定义图层亮度或 Alpha 提取液态折射边缘。",
            "en": "Atmospheric rain-on-glass shader for emotional MADs: procedural gravity droplets with dispersion and fog, plus custom layer input by luma or alpha."
          }
        },
        {
          "id": "mos.lens",
          "group": "deform",
          "name": {
            "zh": "透镜 Lens",
            "en": "Lens"
          },
          "version": "v2.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/lens.webp",
          "repo": "https://github.com/mossls-studio/mos-lens",
          "highlights": {
            "zh": [
              "6 种液态玻璃形状",
              "中心放大镜折射",
              "镜内过渡羽化"
            ],
            "en": [
              "6 glass shapes",
              "Center magnification",
              "Inner feathering"
            ]
          },
          "desc": {
            "zh": "多形态液态玻璃透镜：内置圆、椭圆、多边形、星形、心形及自定义图层 6 种形态，支持中心放大、镜内柔和过渡与高光折射。",
            "en": "Multi-shape liquid glass lens supporting circle, ellipse, polygon, star, heart, and custom layers — with center magnification, soft inner feathering, and specular refraction."
          }
        },
        {
          "id": "mos.linearwipe",
          "group": "deform",
          "name": {
            "zh": "线性擦除 Linear Wipe",
            "en": "Linear Wipe"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/linearwipe.webp",
          "repo": "https://github.com/mossls-studio/mos-linearwipe",
          "highlights": {
            "zh": [
              "边缘发光过渡",
              "正弦 / 三角 / 锯齿波边",
              "羽化与反向"
            ],
            "en": [
              "Glowing wipe edge",
              "Sine/triangle/jagged wave",
              "Feather & invert"
            ]
          },
          "desc": {
            "zh": "增强版线性擦除转场：在常规角度与羽化基础上加入可控波浪边缘动画与发光描边，让卡点转场更有速度感与光感。",
            "en": "Enhanced linear wipe transition featuring customizable angle, feathering, animated wave edges (sine/triangle/jagged), and glowing edge highlights."
          }
        },
        {
          "id": "mos.wipecircle",
          "group": "deform",
          "name": {
            "zh": "圆形擦除 Circle Wipe",
            "en": "Circle Wipe"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/wipecircle.webp",
          "repo": "https://github.com/mossls-studio/mos-wipecircle",
          "highlights": {
            "zh": [
              "可调中心与纵横比",
              "发光描边环",
              "羽化与反向"
            ],
            "en": [
              "Custom center & aspect",
              "Glowing border ring",
              "Feather & invert"
            ]
          },
          "desc": {
            "zh": "带发光圆环描边的圆形擦除转场：支持圆心拖拽、椭圆纵横比、边缘羽化与内外反转，适合聚焦转场与片头揭示。",
            "en": "Feathered circular/elliptical wipe transition with draggable center, aspect ratio control, glowing border ring, and invert mode."
          }
        },
        {
          "id": "mos.warpchroma",
          "group": "deform",
          "name": {
            "zh": "色散扭曲 Warp Chroma",
            "en": "Warp Chroma"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/warpchroma.webp",
          "repo": "https://github.com/mossls-studio/mos-warpchroma",
          "highlights": {
            "zh": [
              "多步光谱缩放旋转",
              "径向扭曲偏移",
              "色彩增益与包裹"
            ],
            "en": [
              "Spectral zoom & spin steps",
              "Radial warp distortion",
              "Color boost & wrap"
            ]
          },
          "desc": {
            "zh": "经典 RGB/全光谱色散拉镜扭曲：沿缩放、旋转、位移与径向弧度做多步色散采样，轻松制造冲击帧与爆发转场。",
            "en": "Spectral chromatic warp combining multi-step zoom, rotation, shift, and radial curvature for high-impact MAD drops and transitions."
          }
        },
        {
          "id": "mos.optics",
          "group": "deform",
          "name": {
            "zh": "光学补偿 Optics",
            "en": "Optics Compensation"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/optics.webp",
          "repo": "https://github.com/mossls-studio/mos-optics",
          "highlights": {
            "zh": [
              "FOV 桶形 / 枕形畸变",
              "最优像素中心保真",
              "4 种边缘与双三次采样"
            ],
            "en": [
              "FOV barrel/pincushion",
              "Optimal pixels mode",
              "4 wraps & bicubic"
            ]
          },
          "desc": {
            "zh": "基于视场角（FOV）的径向镜头畸变与反向拉伸（AE 光学补偿模型）：支持水平/垂直/对角线基准、最优像素、镜像/延展/平铺边缘与 Catmull-Rom 双三次采样。",
            "en": "FOV-driven radial barrel/pincushion lens distortion and reverse stretch with horizontal/vertical/diagonal basis, optimal pixels, 4 edge modes, and Catmull-Rom bicubic sampling."
          }
        },
        {
          "id": "mos.blur",
          "group": "blur",
          "name": {
            "zh": "模糊 Blur",
            "en": "Blur"
          },
          "version": "v0.1.0",
          "runtime": "WASM",
          "shot": "assets/shots/mos/blur.webp",
          "repo": "https://github.com/mossls-studio/mos-blur",
          "highlights": {
            "zh": [
              "矢量蒙版距离场",
              "真正内容边缘模糊",
              "保留原不透明度"
            ],
            "en": [
              "Vector mask SDF",
              "True edge resampling",
              "Keep original alpha"
            ]
          },
          "desc": {
            "zh": "按图层蒙版做「真·边缘模糊」：直接读取矢量蒙版计算距离场，让画面内容顺着边界真实重采样晕开而非简单降透明。",
            "en": "True mask-driven edge blur: computes a signed distance field directly from vector masks so edge pixels genuinely resample and soften instead of fading alpha."
          }
        },
        {
          "id": "mos.bokeh",
          "group": "blur",
          "name": {
            "zh": "散景 Bokeh",
            "en": "Bokeh"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/bokeh.webp",
          "repo": "https://github.com/mossls-studio/mos-bokeh",
          "highlights": {
            "zh": [
              "3–12 边形光圈叶片",
              "球差亮环与高光溢出",
              "焦点遮罩图层"
            ],
            "en": [
              "3–12 blade aperture",
              "Spherical ring & bloom",
              "Focus mask layer"
            ]
          },
          "desc": {
            "zh": "真实光学光圈散景模糊：支持圆形与多边形光圈、宽银幕椭圆拉伸、边缘亮环、高光增益、三档画质与外部焦点遮罩图层。",
            "en": "Optical aperture bokeh blur with round/polygonal irises, anamorphic squeeze, spherical bright rings, highlight gain, and optional focus mask layer."
          }
        },
        {
          "id": "mos.dirblur",
          "group": "blur",
          "name": {
            "zh": "方向模糊 Dir Blur",
            "en": "Directional Blur"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/dirblur.webp",
          "repo": "https://github.com/mossls-studio/mos-dirblur",
          "highlights": {
            "zh": [
              "双向 / 正向 / 反向",
              "高斯与三角衰减",
              "抖动防条纹"
            ],
            "en": [
              "Bi/forward/backward",
              "Gaussian & triangular falloff",
              "Jittered sampling"
            ]
          },
          "desc": {
            "zh": "线性方向运动模糊：支持任意角度、单双向模式、边缘镜像/延展/透明边界以及抖动采样，干净无拖影阶梯。",
            "en": "Linear directional motion blur with arbitrary angle, bi/uni-directional modes, clamp/mirror/transparent edges, and jittered anti-banding sampling."
          }
        },
        {
          "id": "mos.radialblur",
          "group": "blur",
          "name": {
            "zh": "径向模糊 Radial Blur",
            "en": "Radial Blur"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/radialblur.webp",
          "repo": "https://github.com/mossls-studio/mos-radialblur",
          "highlights": {
            "zh": [
              "缩放 / 旋转 / 混合",
              "中心保护与羽化",
              "自动扩展边界"
            ],
            "en": [
              "Zoom / spin / hybrid",
              "Center protection zone",
              "Auto expand bounds"
            ]
          },
          "desc": {
            "zh": "缩放与旋转二合一径向模糊：内置中心清晰保护圈与羽化、双向/单向控制及边缘镜像包裹，拉镜爆发与高速转场利器。",
            "en": "Combined zoom, spin, and hybrid radial blur featuring a feathered center protection zone, direction controls, and mirror wrapping for punchy camera rushes."
          }
        },
        {
          "id": "mos.zblur",
          "group": "blur",
          "name": {
            "zh": "景深模糊 Z-Blur",
            "en": "Z-Blur"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/zblur.webp",
          "repo": "https://github.com/mossls-studio/mos-zblur",
          "highlights": {
            "zh": [
              "AI 自动深度",
              "对焦平面与景深带宽",
              "防边缘渗色"
            ],
            "en": [
              "AI auto-depth",
              "Focal plane & DOF width",
              "Edge bleed protection"
            ]
          },
          "desc": {
            "zh": "景深虚化插件：支持外部深度图层或内置 Depth Anything V2 Small AI 自动估算深度，带弥散圆/深度图预览、多边形光圈与前景防渗色。",
            "en": "Z-depth field blur supporting external depth layers or AI auto-depth via Depth Anything V2 Small, with CoC/depth preview, iris blades, and foreground bleed protection."
          },
          "aiDepth": true
        },
        {
          "id": "mos.shadow",
          "group": "vfx",
          "name": {
            "zh": "阴影 Shadow",
            "en": "Shadow"
          },
          "version": "v0.6.2",
          "runtime": "WASM",
          "shot": "assets/shots/mos/shadow.webp",
          "repo": "https://github.com/mossls-studio/mos-shadow",
          "highlights": {
            "zh": [
              "长投影与弯曲变形",
              "柔和淡出模糊",
              "继承图层原色"
            ],
            "en": [
              "Long & curved shadow",
              "Smooth fade & blur",
              "Layer color inherit"
            ]
          },
          "desc": {
            "zh": "文字与立绘立体感利器：支持长阴影延展、平滑弯曲、距离模糊衰减与原图层色彩混合，让静止画 MAD 和标题排版瞬间跳出画面。",
            "en": "Stylized depth for typography and character cutouts: long shadows with smooth bending, distance blur falloff, and layer-color tinting."
          }
        },
        {
          "id": "mos.lightwrap",
          "group": "vfx",
          "name": {
            "zh": "灯光混合 Light Mix",
            "en": "Light Mix"
          },
          "version": "v1.5.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/lightmix.webp",
          "repo": "https://github.com/mossls-studio/mos-lightmix",
          "highlights": {
            "zh": [
              "真实背景溢光包裹",
              "多种混合模式",
              "人物融图专用"
            ],
            "en": [
              "Background light wrap",
              "Blend modes",
              "Seamless compositing"
            ]
          },
          "desc": {
            "zh": "抠图融进高光背景的秘密武器：提取背景光源并柔化包裹到前景边缘，消除生硬白边，让 MAD 人物立绘与光效背景浑然一体。",
            "en": "Blend character cutouts seamlessly into bright backdrops: samples background illumination and wraps soft rim spillover around foreground edges."
          }
        },
        {
          "id": "mos.rimlight",
          "group": "vfx",
          "name": {
            "zh": "打光 Rim Light",
            "en": "Rim Light"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/rimlight.webp",
          "repo": "https://github.com/mossls-studio/mos-rimlight",
          "highlights": {
            "zh": [
              "2D 偏移边缘打光",
              "四色渐变叠加",
              "独立轮廓发光"
            ],
            "en": [
              "2D offset rim light",
              "4-color gradient",
              "Independent glow"
            ]
          },
          "desc": {
            "zh": "动漫人物轮廓高光专属插件：基于 Alpha 边缘偏移生成锐利逆光轮廓，支持四色渐变映射、拼贴与独立发光，一键拉满高燃画面质感。",
            "en": "Anime-style backlit rim lighting: 2D alpha-offset edge light with 4-color gradient overlay, tiling, and independent bloom for dramatic character highlights."
          }
        },
        {
          "id": "mos.shadowstudio",
          "group": "vfx",
          "name": {
            "zh": "多层阴影 Shadow Studio",
            "en": "Shadow Studio"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/shadowstudio.webp",
          "repo": "https://github.com/mossls-studio/mos-shadowstudio",
          "highlights": {
            "zh": [
              "常规 / 内影 / 径向 / 长影",
              "多层平滑衰减",
              "近远双色过渡"
            ],
            "en": [
              "Soft/inner/radial/long",
              "Multi-layer falloff",
              "Near-to-far color gradient"
            ]
          },
          "desc": {
            "zh": "多层柔和衰减阴影工具：通过叠加多层阴影实现类似工作室级长投影与柔光落地影，支持近远双色渐变和仅阴影输出。",
            "en": "Multi-layer soft shadow studio supporting regular, inner, radial, and long shadows with smooth falloff, near/far color blending, and shadow-only output."
          }
        },
        {
          "id": "mos.normalmap",
          "group": "vfx",
          "name": {
            "zh": "法线贴图 Normal Map",
            "en": "Normal Map"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/normalmap.webp",
          "repo": "https://github.com/mossls-studio/mos-normalmap",
          "highlights": {
            "zh": [
              "Scharr / Sobel / Prewitt",
              "亮度或 Alpha 转法线",
              "预平滑与 XYZ 翻转"
            ],
            "en": [
              "Scharr/Sobel/Prewitt",
              "Luma/alpha to normals",
              "Pre-smooth & axis flip"
            ]
          },
          "desc": {
            "zh": "将高度图、深度图或画面亮度快速转换为切线空间法线贴图，方便配合重打光管线制作 2.5D 立体高光与浮雕质感。",
            "en": "Converts height, depth, luma, or alpha maps into tangent-space normal maps with selectable kernels, pre-smoothing, and axis flips for 2.5D relighting."
          }
        },
        {
          "id": "mos.relight",
          "group": "vfx",
          "name": {
            "zh": "光影重构 Relight",
            "en": "Relight"
          },
          "version": "v1.1.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/relight.webp",
          "repo": "https://github.com/mossls-studio/mos-relight",
          "highlights": {
            "zh": [
              "AI 自动深度重打光",
              "主光 / 补光 / 轮廓光",
              "软阴影与深度法线预览"
            ],
            "en": [
              "AI auto-depth relighting",
              "Key/fill/rim lights",
              "Soft shadows & previews"
            ]
          },
          "desc": {
            "zh": "基于 Depth Anything V2 Small AI 深度或外部深度/法线图层的伪 3D 重打光：支持点光/平行光/聚光灯、副补光、轮廓光与步进软阴影。",
            "en": "Pseudo-3D relighting driven by Depth Anything V2 Small AI depth or external depth/normal maps, complete with key/fill/rim lights and ray-marched soft shadows."
          },
          "aiDepth": true
        },
        {
          "id": "mos.ainormal",
          "group": "vfx",
          "name": {
            "zh": "AI 法线 AI Normal",
            "en": "AI Normal"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/ainormal.webp",
          "repo": "https://github.com/mossls-studio/mos-ainormal",
          "highlights": {
            "zh": [
              "Metric3D / Depth V2 后端",
              "球面时序去闪烁",
              "RNM 细节与边缘细化"
            ],
            "en": [
              "Metric3D / Depth V2",
              "Spherical deflicker",
              "RNM detail & edge refine"
            ]
          },
          "desc": {
            "zh": "独立 AI 表面法线估计插件：支持 Metric3D 直接预测与 Depth Anything V2 3D 反投影推导，内置 16 帧 LRU 缓存、球面向量时序去闪烁、RNM 细节增强及 OpenGL/DirectX 格式切换。",
            "en": "Standalone AI surface normal estimator supporting Metric3D and Depth Anything V2 back-projection with 16-frame LRU cache, spherical temporal deflicker, RNM detail enhancement, and GL/DX toggles."
          },
          "aiDepth": true
        },
        {
          "id": "mos.depthmap",
          "group": "vfx",
          "name": {
            "zh": "AI 深度图 Depth Map",
            "en": "AI Depth Map"
          },
          "version": "v1.1.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/depthmap.webp",
          "repo": "https://github.com/mossls-studio/mos-depthmap",
          "highlights": {
            "zh": [
              "Depth V2 Small / Base",
              "切镜保护两阶段去闪烁",
              "灰度 / Turbo 伪彩色"
            ],
            "en": [
              "Depth V2 Small / Base",
              "Cut-aware deflicker",
              "Gray / Turbo preview"
            ]
          },
          "desc": {
            "zh": "独立单目 AI 深度图插件：支持 Depth Anything V2 Small/Base 双模型与 16 槽 LRU 缓存，内置切镜保护、全局稳像与运动自适应双边去闪烁，输出灰度或 Turbo 伪彩色。",
            "en": "Standalone monocular AI depth generator with Depth Anything V2 Small/Base models, 16-slot LRU caching, cut-aware two-stage temporal deflicker, and Gray/Turbo false-color output."
          },
          "aiDepth": true
        },
        {
          "id": "mos.cutout",
          "group": "vfx",
          "name": {
            "zh": "AI 抠像 Cutout",
            "en": "AI Cutout"
          },
          "version": "v1.7.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/cutout.webp",
          "repo": "https://github.com/mossls-studio/mos-cutout",
          "highlights": {
            "zh": [
              "IS-Net / BiRefNet 防串色",
              "RLE 永久磁盘缓存",
              "仅边缘去溢色精修"
            ],
            "en": [
              "IS-Net / BiRefNet AI",
              "RLE persistent cache",
              "Edge-only despill"
            ]
          },
          "desc": {
            "zh": "语义防串色 AI 自动抠像插件：适配 IS-Net Anime / BiRefNet / U2Net，内置 RLE 无损永久磁盘缓存（一键预缓存整段、重启秒命中）与实时边缘羽化、收缩及去溢色。",
            "en": "Semantic AI cutout avoiding color bleed with IS-Net Anime / BiRefNet / U2Net support, lossless RLE persistent disk caching, one-click segment pre-cache, and real-time edge despill."
          }
        },
        {
          "id": "mos.colorista",
          "group": "color",
          "name": {
            "zh": "调色台 Colorista",
            "en": "Colorista"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/colorista.webp",
          "repo": "https://github.com/mossls-studio/mos-colorista",
          "highlights": {
            "zh": [
              "三路色轮与 HSL EQ",
              ".cube 3D LUT 四面体插值",
              "交互式色板 UI"
            ],
            "en": [
              "3-way wheels & HSL EQ",
              ".cube 3D LUT support",
              "Interactive panel UI"
            ]
          },
          "desc": {
            "zh": "综合调色台：包含曝光/对比度/白平衡主调色、线性光三路色轮（Lift/Gamma/Gain）、8 通道 HSL EQ 与 .cube 3D LUT 加载；在 EffectCraft-m 下支持画布交互。",
            "en": "All-in-one color grading suite featuring primary linear controls, 3-way Lift/Gamma/Gain wheels, 8-band HSL EQ, and tetrahedral .cube 3D LUT loading."
          },
          "customUi": true
        },
        {
          "id": "mos.looks",
          "group": "color",
          "name": {
            "zh": "电影调色栈 Looks",
            "en": "Looks"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/looks.webp",
          "repo": "https://github.com/mossls-studio/mos-looks",
          "highlights": {
            "zh": [
              "模块化调色管线",
              "8+ 电影感预设",
              "随附独立 ScriptUI 面板"
            ],
            "en": [
              "Modular look chain",
              "Cinematic presets",
              "Companion ScriptUI panel"
            ]
          },
          "desc": {
            "zh": "覆盖主体、色彩、镜头与胶片四阶段的模块化调色栈（青橙、赛博霓虹、漂白、胶片颗粒、红晕光渗等），并附带独立编辑器面板。",
            "en": "Modular film-look stack covering Subject, Color, Lens, and Film stages (split tone, diffusion, halation, grain, anamorphic flare) plus a companion ScriptUI editor."
          },
          "customUi": true,
          "companion": "Scripts/ScriptUI Panels/mos_looks_editor.jsx"
        },
        {
          "id": "mos.vibrance",
          "group": "color",
          "name": {
            "zh": "色彩鲜艳 Vibrance",
            "en": "Vibrance"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/vibrance.webp",
          "repo": "https://github.com/mossls-studio/mos-vibrance",
          "highlights": {
            "zh": [
              "目标色选择性提鲜",
              "亮度保持与肤色友好",
              "遮罩反选与 Alpha"
            ],
            "en": [
              "Targeted color boost",
              "Luminance preserving",
              "Invert & matte alpha"
            ]
          },
          "desc": {
            "zh": "轻巧精准的选择性鲜艳度调整：围绕指定目标色相增强饱和度与明度，内置亮度保持，适合二次元画面定向点色与氛围强调。",
            "en": "Targeted color vibrance booster around a selectable hue with luminance preservation, gamma tuning, and invert/matte-alpha options."
          }
        },
        {
          "id": "mos.halftone",
          "group": "stylize",
          "name": {
            "zh": "半调网点 Halftone",
            "en": "Halftone"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/halftone.webp",
          "repo": "https://github.com/mossls-studio/mos-halftone",
          "highlights": {
            "zh": [
              "单色 / CMYK / RGB / 原色",
              "圆点 / 菱形 / 线网 / 十字",
              "网点扩大与角度"
            ],
            "en": [
              "Mono/CMYK/RGB/pop",
              "5 dot screen shapes",
              "Dot gain & angles"
            ]
          },
          "desc": {
            "zh": "漫画感与印刷网点风格化神器：支持黑白单色、CMYK 四色分色、RGB 与原色网点及 5 种网点形状，适合静止画冲击帧与复古海报。",
            "en": "Print & manga halftone screen effect supporting Mono, CMYK, RGB, and pop-color modes with 5 dot shapes, independent CMYK angles, and dot gain."
          }
        },
        {
          "id": "mos.pixelsort",
          "group": "stylize",
          "name": {
            "zh": "像素排序 Pixel Sort",
            "en": "Pixel Sort"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/pixelsort.webp",
          "repo": "https://github.com/mossls-studio/mos-pixelsort",
          "highlights": {
            "zh": [
              "水平 / 垂直 / 任意角度",
              "亮度 / 色相 / 饱和度排序",
              "跨度随机与羽化"
            ],
            "en": [
              "H / V / custom angle",
              "Sort by luma/hue/sat",
              "Span randomness & feather"
            ]
          },
          "desc": {
            "zh": "阈值驱动的故障像素拉丝效果：按亮度、色相或 RGB 通道对像素区间排序，支持最大拉丝长度、动态随机种子与边缘羽化。",
            "en": "Threshold-driven pixel sorting glitch supporting horizontal, vertical, and custom angles, luma/hue/sat/channel sorting, span limits, and animation seeds."
          }
        },
        {
          "id": "mos.posterize",
          "group": "stylize",
          "name": {
            "zh": "色调分离 Posterize",
            "en": "Posterize"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/posterize.webp",
          "repo": "https://github.com/mossls-studio/mos-posterize",
          "highlights": {
            "zh": [
              "阶梯色彩量化",
              "自带描边轮廓线",
              "HDR 保留与相位"
            ],
            "en": [
              "Stepped tonal quantize",
              "Built-in edge outlines",
              "HDR preserve & phase"
            ]
          },
          "desc": {
            "zh": "带轮廓描边的风格化色调分离：可按不同色彩空间做色阶、饱和度与色相量化，并可选叠加漫画风硬边缘描边。",
            "en": "Stylized tonal posterization with configurable color spaces, hue/saturation quantization, HDR preservation, and optional comic-style edge outlines."
          }
        },
        {
          "id": "mos.psykoblobs",
          "group": "stylize",
          "name": {
            "zh": "液态斑块 Psyko Blobs",
            "en": "Psyko Blobs"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/psykoblobs.webp",
          "repo": "https://github.com/mossls-studio/mos-psykoblobs",
          "highlights": {
            "zh": [
              "有机折射融合球",
              "高光与边缘轮廓",
              "双色渐变混合"
            ],
            "en": [
              "Organic metaball refraction",
              "Specular & outlines",
              "Dual-color blending"
            ]
          },
          "desc": {
            "zh": "程序化有机液态斑块折射纹理：可调数量、尺寸、粘稠度与运动速度，配合高光反射和混合模式营造迷幻流动质感。",
            "en": "Procedural organic liquid blob texture with adjustable count, viscosity, specular highlights, dual-color gradients, and refractive screen blending."
          }
        },
        {
          "id": "mos.scanlines",
          "group": "stylize",
          "name": {
            "zh": "扫描线 Scanlines",
            "en": "Scanlines"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/scanlines.webp",
          "repo": "https://github.com/mossls-studio/mos-scanlines",
          "highlights": {
            "zh": [
              "CRT 扫描线与光栅",
              "磷光色散偏移",
              "辉光增强与闪烁"
            ],
            "en": [
              "CRT lines & grille",
              "Phosphor chroma shift",
              "Bloom & flicker"
            ]
          },
          "desc": {
            "zh": "复古 CRT 显示器质感：支持线数、暗度、占空比、旋转角度、红蓝磷光偏移、孔栅纹理与滚动闪烁。",
            "en": "Authentic CRT scanlines featuring line darkness, duty cycle, aperture grille texture, phosphor chroma shifting, bloom boost, and scrolling flicker."
          }
        },
        {
          "id": "mos.texturecells",
          "group": "stylize",
          "name": {
            "zh": "细胞纹理 Texture Cells",
            "en": "Texture Cells"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/texturecells.webp",
          "repo": "https://github.com/mossls-studio/mos-texturecells",
          "highlights": {
            "zh": [
              "F1 / F2 / 裂纹 / 平滑",
              "欧氏 / 曼哈顿 / 切比雪夫",
              "支持画面置换"
            ],
            "en": [
              "F1/F2/cracks/smooth",
              "3 distance metrics",
              "Displacement blend mode"
            ]
          },
          "desc": {
            "zh": "Voronoi 程序化细胞噪声生成器：可输出裂纹、网格细胞或有机纹理，也支持直接以置换模式扭曲底层画面。",
            "en": "Voronoi cellular noise generator supporting F1, F2, cracks (F2-F1), and smooth modes across 3 distance metrics, plus direct layer displacement."
          }
        },
        {
          "id": "mos.twitch",
          "group": "stylize",
          "name": {
            "zh": "卡点故障 Twitch",
            "en": "Twitch"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/twitch.webp",
          "repo": "https://github.com/mossls-studio/mos-twitch",
          "highlights": {
            "zh": [
              "滑动 / 缩放 / 模糊 / 闪光 / 变色",
              "平滑 / 阶跃 / 脉冲",
              "种子确定性随机"
            ],
            "en": [
              "Slide/scale/blur/light/color",
              "Smooth/step/burst",
              "Seeded deterministic FX"
            ]
          },
          "desc": {
            "zh": "一键多算子卡点综合故障：把位移切片、缩放抖动、瞬时模糊、闪光曝光与色相偏色整合进同一插件，轻松同步鼓点爆发。",
            "en": "Multi-operator beat-sync glitch combining slide, scale, blur, light flash, and color shift in one seeded effect with smooth, stepped, and burst modes."
          }
        },
        {
          "id": "mos.vignette",
          "group": "stylize",
          "name": {
            "zh": "暗角 Vignette",
            "en": "Vignette"
          },
          "version": "v1.0.0",
          "runtime": "Rust Helper",
          "shot": "assets/shots/mos/vignette.webp",
          "repo": "https://github.com/mossls-studio/mos-vignette",
          "highlights": {
            "zh": [
              "光学曝光压暗",
              "圆度 / 中心 / 纵横比",
              "多种混合与反转"
            ],
            "en": [
              "Optical exposure darken",
              "Roundness/center/aspect",
              "Blend modes & invert"
            ]
          },
          "desc": {
            "zh": "自然光学镜头暗角：除了正常/正片叠底/柔光混合外，提供真实物理曝光压暗模式，让暗部过渡干净不发灰。",
            "en": "Optical lens vignette offering normal, multiply, soft-light, and exposure-darken modes with draggable center, roundness, feathering, and invert control."
          }
        }
      ],
      "icon": "assets/icons/mos-suite.svg"
    }
  ],
  "members": [
    {
      "name": "koggua",
      "roleKey": "team.role",
      "avatar": "assets/avatar-koggua.webp",
      "github": "https://github.com/KOGGUA-EDIT",
      "note": {
        "zh": "写代码，也管设计。做工具的时候最在意「点下去的那一下」顺不顺手。",
        "en": "Codes, designs, and cares most about how that one click feels."
      }
    },
    {
      "name": "Lonelnx_BianJIe",
      "roleKey": "team.role2",
      "avatar": "https://avatars.githubusercontent.com/u/281612827?v=4&s=240",
      "github": "https://github.com/bingkunwang01-cmd"
    },
    {
      "name": "Gemini",
      "roleKey": "team.roleDev",
      "avatar": "assets/avatar-gemini.webp",
      "github": "https://gemini.google.com/",
      "linkLabel": "Gemini ↗"
    },
    {
      "name": "DeepSeek",
      "roleKey": "team.roleDev",
      "avatar": "assets/avatar-deepseek.webp",
      "github": "https://www.deepseek.com/",
      "linkLabel": "DeepSeek ↗"
    }
  ]
};
