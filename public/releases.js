/*
 * The release-notes pages, breren.com/<app>/releases/: every released
 * version of an app, read from the CHANGELOG.md of its public repository
 * each time the page opens, so a new release shows without touching the
 * site. #vX.Y.Z opens one version; the apps link to those addresses, so
 * they must keep working.
 *
 * GitHub is asked first and GitLab, which holds the same, when it doesn't
 * answer. The notes come from raw.githubusercontent.com and not from GitHub's
 * API, which allows only 60 requests an hour from one address. Only the
 * download links need the API, and the notes show without waiting for them.
 *
 * Each page gives its repository and the app's name in <body data-repo
 * data-app> and has the elements #notes-tagline, #notes-english,
 * #notes-status and #versions. Needs common.js.
 */
(function () {
  var REPO = document.body.dataset.repo;
  var APP = document.body.dataset.app;
  var SOURCES = [
    'https://raw.githubusercontent.com/' + REPO + '/HEAD/CHANGELOG.md',
    'https://gitlab.com/api/v4/projects/' + encodeURIComponent(REPO) +
      '/repository/files/CHANGELOG.md/raw?ref=HEAD'
  ];
  var RELEASE_LISTS = [
    'https://api.github.com/repos/' + REPO + '/releases?per_page=100',
    'https://gitlab.com/api/v4/projects/' + encodeURIComponent(REPO) + '/releases?per_page=100'
  ];
  var FORGE_PAGE = 'https://github.com/' + REPO + '/releases';

  // The Keep a Changelog headings, as keys of STRINGS. Any other heading is
  // shown as the changelog has it.
  var GROUPS = ['added', 'changed', 'deprecated', 'removed', 'fixed', 'security'];

  var STRINGS = {
    gl: { installer: 'Instalador', portable: 'Versión portátil', notes: 'Notas das versións', english: 'As notas están escritas en inglés.', loading: 'Cargando as notas…', failed: 'Non se puideron cargar as notas.', forge: 'Velas en GitHub', missing: 'Non hai notas da versión {v}.', added: 'Engadido', changed: 'Cambiado', deprecated: 'Obsoleto', removed: 'Eliminado', fixed: 'Corrixido', security: 'Seguridade' },
    en: { installer: 'Installer', portable: 'Portable version', notes: 'Release notes', english: '', loading: 'Loading the notes…', failed: 'The notes couldn’t be loaded.', forge: 'See them on GitHub', missing: 'There are no notes for version {v}.', added: 'Added', changed: 'Changed', deprecated: 'Deprecated', removed: 'Removed', fixed: 'Fixed', security: 'Security' },
    eo: { installer: 'Instalilo', portable: 'Portebla versio', notes: 'Eldonnotoj', english: 'La notoj estas verkitaj en la angla.', loading: 'La notoj ŝargiĝas…', failed: 'La notoj ne povis esti ŝargitaj.', forge: 'Vidi ilin en GitHub', missing: 'Ne estas notoj por la versio {v}.', added: 'Aldonita', changed: 'Ŝanĝita', deprecated: 'Evitinda', removed: 'Forigita', fixed: 'Korektita', security: 'Sekureco' },
    es: { installer: 'Instalador', portable: 'Versión portátil', notes: 'Notas de las versiones', english: 'Las notas están escritas en inglés.', loading: 'Cargando las notas…', failed: 'No se han podido cargar las notas.', forge: 'Verlas en GitHub', missing: 'No hay notas de la versión {v}.', added: 'Añadido', changed: 'Cambiado', deprecated: 'Obsoleto', removed: 'Eliminado', fixed: 'Corregido', security: 'Seguridad' },
    pt: { installer: 'Instalador', portable: 'Versão portátil', notes: 'Notas das versões', english: 'As notas estão escritas em inglês.', loading: 'A carregar as notas…', failed: 'Não foi possível carregar as notas.', forge: 'Ver no GitHub', missing: 'Não há notas da versão {v}.', added: 'Adicionado', changed: 'Alterado', deprecated: 'Obsoleto', removed: 'Removido', fixed: 'Corrigido', security: 'Segurança' },
    fr: { installer: 'Installateur', portable: 'Version portable', notes: 'Notes de version', english: 'Les notes sont rédigées en anglais.', loading: 'Chargement des notes…', failed: 'Impossible de charger les notes.', forge: 'Les voir sur GitHub', missing: 'Aucune note pour la version {v}.', added: 'Ajouté', changed: 'Modifié', deprecated: 'Obsolète', removed: 'Supprimé', fixed: 'Corrigé', security: 'Sécurité' },
    it: { installer: 'Programma di installazione', portable: 'Versione portatile', notes: 'Note di versione', english: 'Le note sono scritte in inglese.', loading: 'Caricamento delle note…', failed: 'Impossibile caricare le note.', forge: 'Vedile su GitHub', missing: 'Non ci sono note per la versione {v}.', added: 'Aggiunto', changed: 'Modificato', deprecated: 'Obsoleto', removed: 'Rimosso', fixed: 'Corretto', security: 'Sicurezza' },
    de: { installer: 'Installationsprogramm', portable: 'Portable Version', notes: 'Versionshinweise', english: 'Die Hinweise sind auf Englisch verfasst.', loading: 'Hinweise werden geladen…', failed: 'Die Hinweise konnten nicht geladen werden.', forge: 'Auf GitHub ansehen', missing: 'Für Version {v} gibt es keine Hinweise.', added: 'Hinzugefügt', changed: 'Geändert', deprecated: 'Veraltet', removed: 'Entfernt', fixed: 'Behoben', security: 'Sicherheit' },
    ru: { installer: 'Установщик', portable: 'Портативная версия', notes: 'Примечания к версиям', english: 'Примечания написаны на английском языке.', loading: 'Загрузка примечаний…', failed: 'Не удалось загрузить примечания.', forge: 'Посмотреть на GitHub', missing: 'Для версии {v} примечаний нет.', added: 'Добавлено', changed: 'Изменено', deprecated: 'Устарело', removed: 'Удалено', fixed: 'Исправлено', security: 'Безопасность' },
    zh: { installer: '安装程序', portable: '便携版', notes: '版本说明', english: '版本说明以英文撰写。', loading: '正在加载版本说明…', failed: '无法加载版本说明。', forge: '在 GitHub 上查看', missing: '没有版本 {v} 的说明。', added: '新增', changed: '变更', deprecated: '弃用', removed: '移除', fixed: '修复', security: '安全' },
    ja: { installer: 'インストーラー', portable: 'ポータブル版', notes: 'リリースノート', english: 'リリースノートは英語で書かれています。', loading: 'リリースノートを読み込んでいます…', failed: 'リリースノートを読み込めませんでした。', forge: 'GitHub で見る', missing: 'バージョン {v} のリリースノートはありません。', added: '追加', changed: '変更', deprecated: '非推奨', removed: '削除', fixed: '修正', security: 'セキュリティ' },
    ko: { installer: '설치 프로그램', portable: '포터블 버전', notes: '릴리스 노트', english: '릴리스 노트는 영어로 작성되어 있습니다.', loading: '릴리스 노트를 불러오는 중…', failed: '릴리스 노트를 불러오지 못했습니다.', forge: 'GitHub에서 보기', missing: '버전 {v}의 릴리스 노트가 없습니다.', added: '추가', changed: '변경', deprecated: '사용 중단 예정', removed: '제거', fixed: '수정', security: '보안' },
    ar: { installer: 'مثبّت', portable: 'النسخة المحمولة', notes: 'ملاحظات الإصدارات', english: 'الملاحظات مكتوبة بالإنجليزية.', loading: 'جارٍ تحميل الملاحظات…', failed: 'تعذّر تحميل الملاحظات.', forge: 'عرضها على GitHub', missing: 'لا توجد ملاحظات للإصدار {v}.', added: 'إضافات', changed: 'تغييرات', deprecated: 'ميزات مهملة', removed: 'إزالات', fixed: 'إصلاحات', security: 'الأمان' },
    hi: { installer: 'इंस्टॉलर', portable: 'पोर्टेबल संस्करण', notes: 'रिलीज़ नोट्स', english: 'नोट्स अंग्रेज़ी में लिखे गए हैं।', loading: 'नोट्स लोड हो रहे हैं…', failed: 'नोट्स लोड नहीं हो सके।', forge: 'GitHub पर देखें', missing: 'संस्करण {v} के लिए कोई नोट्स नहीं हैं।', added: 'जोड़ा गया', changed: 'बदला गया', deprecated: 'अप्रचलित', removed: 'हटाया गया', fixed: 'ठीक किया गया', security: 'सुरक्षा' },
    bn: { installer: 'ইনস্টলার', portable: 'পোর্টেবল সংস্করণ', notes: 'রিলিজ নোট', english: 'নোটগুলো ইংরেজিতে লেখা।', loading: 'নোট লোড হচ্ছে…', failed: 'নোট লোড করা যায়নি।', forge: 'GitHub-এ দেখুন', missing: 'সংস্করণ {v}-এর কোনো নোট নেই।', added: 'যোগ করা হয়েছে', changed: 'পরিবর্তিত', deprecated: 'অপ্রচলিত', removed: 'সরানো হয়েছে', fixed: 'ঠিক করা হয়েছে', security: 'নিরাপত্তা' },
    ur: { installer: 'انسٹالر', portable: 'پورٹیبل ورژن', notes: 'ریلیز نوٹس', english: 'نوٹس انگریزی میں لکھے گئے ہیں۔', loading: 'نوٹس لوڈ ہو رہے ہیں…', failed: 'نوٹس لوڈ نہیں ہو سکے۔', forge: 'GitHub پر دیکھیں', missing: 'ورژن {v} کے لیے کوئی نوٹس نہیں ہیں۔', added: 'شامل کیا گیا', changed: 'تبدیل کیا گیا', deprecated: 'متروک', removed: 'ہٹایا گیا', fixed: 'درست کیا گیا', security: 'سیکیورٹی' },
    fa: { installer: 'نصب‌کننده', portable: 'نسخهٔ قابل‌حمل', notes: 'یادداشت‌های انتشار', english: 'یادداشت‌ها به انگلیسی نوشته شده‌اند.', loading: 'در حال بارگذاری یادداشت‌ها…', failed: 'بارگذاری یادداشت‌ها ممکن نشد.', forge: 'دیدن در GitHub', missing: 'برای نسخهٔ {v} یادداشتی وجود ندارد.', added: 'افزوده‌شده', changed: 'تغییریافته', deprecated: 'منسوخ', removed: 'حذف‌شده', fixed: 'رفع‌شده', security: 'امنیت' },
    id: { installer: 'Penginstal', portable: 'Versi portabel', notes: 'Catatan rilis', english: 'Catatan ditulis dalam bahasa Inggris.', loading: 'Memuat catatan…', failed: 'Catatan tidak dapat dimuat.', forge: 'Lihat di GitHub', missing: 'Tidak ada catatan untuk versi {v}.', added: 'Ditambahkan', changed: 'Diubah', deprecated: 'Usang', removed: 'Dihapus', fixed: 'Diperbaiki', security: 'Keamanan' },
    sw: { installer: 'Kisakinishi', portable: 'Toleo linalobebeka', notes: 'Maelezo ya matoleo', english: 'Maelezo yameandikwa kwa Kiingereza.', loading: 'Inapakia maelezo…', failed: 'Maelezo hayakuweza kupakiwa.', forge: 'Yaone kwenye GitHub', missing: 'Hakuna maelezo ya toleo {v}.', added: 'Vilivyoongezwa', changed: 'Vilivyobadilishwa', deprecated: 'Vilivyopitwa na wakati', removed: 'Vilivyoondolewa', fixed: 'Vilivyorekebishwa', security: 'Usalama' },
    tr: { installer: 'Yükleyici', portable: 'Taşınabilir sürüm', notes: 'Sürüm notları', english: 'Notlar İngilizce yazılmıştır.', loading: 'Notlar yükleniyor…', failed: 'Notlar yüklenemedi.', forge: 'GitHub’da gör', missing: '{v} sürümü için not yok.', added: 'Eklendi', changed: 'Değiştirildi', deprecated: 'Kullanımdan kalkıyor', removed: 'Kaldırıldı', fixed: 'Düzeltildi', security: 'Güvenlik' },
    vi: { installer: 'Trình cài đặt', portable: 'Bản di động', notes: 'Ghi chú phát hành', english: 'Ghi chú được viết bằng tiếng Anh.', loading: 'Đang tải ghi chú…', failed: 'Không tải được ghi chú.', forge: 'Xem trên GitHub', missing: 'Không có ghi chú cho phiên bản {v}.', added: 'Đã thêm', changed: 'Đã thay đổi', deprecated: 'Không còn khuyến khích dùng', removed: 'Đã gỡ bỏ', fixed: 'Đã sửa', security: 'Bảo mật' },
    th: { installer: 'ตัวติดตั้ง', portable: 'เวอร์ชันพกพา', notes: 'บันทึกประจำรุ่น', english: 'บันทึกเขียนเป็นภาษาอังกฤษ', loading: 'กำลังโหลดบันทึก…', failed: 'โหลดบันทึกไม่สำเร็จ', forge: 'ดูบน GitHub', missing: 'ไม่มีบันทึกสำหรับเวอร์ชัน {v}', added: 'เพิ่ม', changed: 'เปลี่ยนแปลง', deprecated: 'เลิกแนะนำให้ใช้', removed: 'นำออก', fixed: 'แก้ไข', security: 'ความปลอดภัย' },
    te: { installer: 'ఇన్‌స్టాలర్', portable: 'పోర్టబుల్ వెర్షన్', notes: 'విడుదల గమనికలు', english: 'గమనికలు ఆంగ్లంలో రాయబడ్డాయి.', loading: 'గమనికలు లోడ్ అవుతున్నాయి…', failed: 'గమనికలను లోడ్ చేయడం సాధ్యం కాలేదు.', forge: 'GitHub‌లో చూడండి', missing: 'వెర్షన్ {v} కోసం గమనికలు లేవు.', added: 'జోడించినవి', changed: 'మార్చినవి', deprecated: 'వాడుక తగ్గించినవి', removed: 'తొలగించినవి', fixed: 'సరిచేసినవి', security: 'భద్రత' },
    ta: { installer: 'நிறுவி', portable: 'கையடக்கப் பதிப்பு', notes: 'வெளியீட்டுக் குறிப்புகள்', english: 'குறிப்புகள் ஆங்கிலத்தில் எழுதப்பட்டுள்ளன.', loading: 'குறிப்புகள் ஏற்றப்படுகின்றன…', failed: 'குறிப்புகளை ஏற்ற முடியவில்லை.', forge: 'GitHub இல் பார்க்கவும்', missing: 'பதிப்பு {v} க்கான குறிப்புகள் இல்லை.', added: 'சேர்க்கப்பட்டவை', changed: 'மாற்றப்பட்டவை', deprecated: 'வழக்கொழிந்தவை', removed: 'நீக்கப்பட்டவை', fixed: 'சரிசெய்யப்பட்டவை', security: 'பாதுகாப்பு' },
    pa: { installer: 'ਇੰਸਟਾਲਰ', portable: 'ਪੋਰਟੇਬਲ ਵਰਜਨ', notes: 'ਰਿਲੀਜ਼ ਨੋਟਸ', english: 'ਨੋਟਸ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਲਿਖੇ ਗਏ ਹਨ।', loading: 'ਨੋਟਸ ਲੋਡ ਹੋ ਰਹੇ ਹਨ…', failed: 'ਨੋਟਸ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੇ।', forge: 'GitHub ’ਤੇ ਵੇਖੋ', missing: 'ਵਰਜਨ {v} ਲਈ ਕੋਈ ਨੋਟਸ ਨਹੀਂ ਹਨ।', added: 'ਜੋੜਿਆ ਗਿਆ', changed: 'ਬਦਲਿਆ ਗਿਆ', deprecated: 'ਪੁਰਾਣਾ', removed: 'ਹਟਾਇਆ ਗਿਆ', fixed: 'ਠੀਕ ਕੀਤਾ ਗਿਆ', security: 'ਸੁਰੱਖਿਆ' }
  };

  // Chromium ships no date names for these three and would write "2026 M12 29".
  var MONTHS = {
    gl: ['xaneiro', 'febreiro', 'marzo', 'abril', 'maio', 'xuño', 'xullo', 'agosto', 'setembro', 'outubro', 'novembro', 'decembro'],
    eo: ['januaro', 'februaro', 'marto', 'aprilo', 'majo', 'junio', 'julio', 'aŭgusto', 'septembro', 'oktobro', 'novembro', 'decembro'],
    pa: ['ਜਨਵਰੀ', 'ਫ਼ਰਵਰੀ', 'ਮਾਰਚ', 'ਅਪ੍ਰੈਲ', 'ਮਈ', 'ਜੂਨ', 'ਜੁਲਾਈ', 'ਅਗਸਤ', 'ਸਤੰਬਰ', 'ਅਕਤੂਬਰ', 'ਨਵੰਬਰ', 'ਦਸੰਬਰ']
  };

  // "2026-12-29" as the page's language writes it.
  function formatDate(iso, lang) {
    var parts = iso.split('-').map(Number);
    var month = MONTHS[lang] && MONTHS[lang][parts[1] - 1];
    if (lang === 'gl') return parts[2] + ' de ' + month + ' de ' + parts[0];
    if (lang === 'eo') return parts[2] + '-a de ' + month + ' ' + parts[0];
    if (lang === 'pa') return parts[2] + ' ' + month + ' ' + parts[0];
    if (!Intl.DateTimeFormat.supportedLocalesOf(lang).length) return iso;
    return new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));
  }

  // --- Reading the changelog -------------------------------------------

  // "## [1.2.3] - 2026-01-31", with or without the brackets, a "v" or the
  // date, and with either dash. [Unreleased] doesn't match: it isn't out.
  var VERSION_LINE = /^## \[?v?(\d[^\]\s]*)\]?(?:.*?(\d{4}-\d{2}-\d{2}))?/;

  // [{version, date, blocks}], newest first as the file has them. A block is
  // {type: 'heading' | 'text' | 'item', text, level}; lines that wrap are
  // joined to the block they continue.
  function parseChangelog(source) {
    var versions = [];
    var current = null;
    var open = null; // the block a following line would continue
    source.split(/\r?\n/).forEach(function (line) {
      var item = /^(\s*)[-*+] +(.*)$/.exec(line);
      var heading = /^###+ +(.*)$/.exec(line);
      if (/^## /.test(line)) {
        var found = VERSION_LINE.exec(line);
        current = found && { version: found[1], date: found[2], blocks: [] };
        if (current) versions.push(current);
        open = null;
      } else if (!current) {
        return;
      } else if (!line.trim() || /^\s*(-{3,}|\*{3,})\s*$/.test(line)) {
        open = null;
      } else if (heading) {
        current.blocks.push({ type: 'heading', text: heading[1].trim() });
        open = null;
      } else if (item) {
        open = { type: 'item', level: item[1].length > 1 ? 1 : 0, text: item[2] };
        current.blocks.push(open);
      } else if (open) {
        open.text += ' ' + line.trim();
      } else {
        open = { type: 'text', text: line.trim() };
        current.blocks.push(open);
      }
    });
    return versions;
  }

  // --- Drawing it -------------------------------------------------------

  // Writes Markdown's `code`, **bold**, *italics* and [links](https://…) into `el` as
  // DOM nodes, never innerHTML: the text comes from outside the site. A link
  // to a file of the repository would lead nowhere, so only its text stays.
  function writeInline(el, text) {
    var pattern = /(`+)(.+?)\1|\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|\*([^*\s](?:[^*]*[^*\s])?)\*/g;
    var last = 0;
    var m;
    while ((m = pattern.exec(text))) {
      el.appendChild(document.createTextNode(text.slice(last, m.index)));
      last = pattern.lastIndex;
      if (m[2] !== undefined) {
        append(el, 'code').textContent = m[2];
      } else if (m[3] !== undefined) {
        writeInline(append(el, 'strong'), m[3]);
      } else if (m[6] !== undefined) {
        writeInline(append(el, 'em'), m[6]);
      } else if (/^https?:\/\//.test(m[5])) {
        var link = append(el, 'a');
        link.href = m[5];
        link.rel = 'noopener';
        writeInline(link, m[4]);
      } else {
        writeInline(el, m[4]);
      }
    }
    el.appendChild(document.createTextNode(text.slice(last)));
  }

  function append(parent, tag, className) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    parent.appendChild(el);
    return el;
  }

  function drawBlocks(body, blocks) {
    var list = null;
    var lastItem = null;
    var sublist = null;
    // A heading with nothing under it is left out.
    blocks.filter(function (block, i) {
      return block.type !== 'heading' || (blocks[i + 1] && blocks[i + 1].type !== 'heading');
    }).forEach(function (block) {
      if (block.type === 'item') {
        if (!list) list = append(body, 'ul');
        if (block.level && lastItem) {
          if (!sublist) sublist = append(lastItem, 'ul');
          writeInline(append(sublist, 'li'), block.text);
        } else {
          sublist = null;
          lastItem = append(list, 'li');
          writeInline(lastItem, block.text);
        }
        return;
      }
      list = lastItem = sublist = null;
      var isGroup = block.type === 'heading' && GROUPS.indexOf(block.text.toLowerCase()) !== -1;
      var el = append(body, block.type === 'heading' ? 'h3' : 'p');
      if (isGroup) el.dataset.group = block.text.toLowerCase();
      else writeInline(el, block.text);
    });
  }

  function drawVersion(entry) {
    var details = append(document.getElementById('versions'), 'details', 'version');
    details.id = 'v' + entry.version;
    var summary = append(details, 'summary');
    append(summary, 'h2').textContent = entry.version;
    if (entry.date) append(summary, 'time').dateTime = entry.date;
    // Keeps the address bar on the version just opened, ready to copy.
    summary.addEventListener('click', function () {
      if (!details.open) history.replaceState(null, '', '#' + details.id);
    });
    var body = append(details, 'div', 'version-notes');
    body.lang = 'en';
    body.dir = 'ltr';
    drawBlocks(body, entry.blocks);
  }

  // --- The downloads ----------------------------------------------------

  var SYSTEMS = [
    { name: 'Windows', pattern: /windows|\.exe$/i },
    { name: 'Android', pattern: /\.apk$/i },
    { name: 'macOS', pattern: /macos|\.dmg$/i },
    { name: 'Linux', pattern: /linux/i }
  ];
  // Each system's own logo, and a USB stick for the portable versions.
  var ICONS = {
    Windows: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M0 3.45 9.75 2.1v9.45H0V3.45Zm10.95-1.5L24 0v11.4H10.95V1.95ZM0 12.6h9.75v9.45L0 20.7v-8.1Zm10.95 0H24V24l-13.05-1.8V12.6Z"/></svg>',
    Android: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.6 9.48 19.44 6.3a.38.38 0 0 0-.66-.38l-1.86 3.22a11.5 11.5 0 0 0-9.84 0L5.22 5.92a.38.38 0 0 0-.66.38L6.4 9.48A10.8 10.8 0 0 0 1 18h22a10.8 10.8 0 0 0-5.4-8.52ZM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z"/></svg>',
    macOS: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>',
    Linux: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071.771-.06 1.592-.536 2.257-1.306.631-.765 1.683-1.084 2.378-1.503.348-.199.629-.469.649-.853.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.357.357 0 00-.19-.064c.431-1.278.264-2.55-.173-3.694-.533-1.41-1.465-2.638-2.175-3.483-.796-1.005-1.576-1.957-1.56-3.368.026-2.152.236-6.133-3.544-6.139zm.529 3.405h.013c.213 0 .396.062.584.198.19.135.33.332.438.533.105.259.158.459.166.724 0-.02.006-.04.006-.06v.105a.086.086 0 01-.004-.021l-.004-.024a1.807 1.807 0 01-.15.706.953.953 0 01-.213.335.71.71 0 00-.088-.042c-.104-.045-.198-.064-.284-.133a1.312 1.312 0 00-.22-.066c.05-.06.146-.133.183-.198.053-.128.082-.264.088-.402v-.02a1.21 1.21 0 00-.061-.4c-.045-.134-.101-.2-.183-.333-.084-.066-.167-.132-.267-.132h-.016c-.093 0-.176.03-.262.132a.8.8 0 00-.205.334 1.18 1.18 0 00-.09.4v.019c.002.089.008.179.02.267-.193-.067-.438-.135-.607-.202a1.635 1.635 0 01-.018-.2v-.02a1.772 1.772 0 01.15-.768c.082-.22.232-.406.43-.533a.985.985 0 01.594-.2zm-2.962.059h.036c.142 0 .27.048.399.135.146.129.264.288.344.465.09.199.14.4.153.667v.004c.007.134.006.2-.002.266v.08c-.03.007-.056.018-.083.024-.152.055-.274.135-.393.2.012-.09.013-.18.003-.267v-.015c-.012-.133-.04-.2-.082-.333a.613.613 0 00-.166-.267.248.248 0 00-.183-.064h-.021c-.071.006-.13.04-.186.132a.552.552 0 00-.12.27.944.944 0 00-.023.33v.015c.012.135.037.2.08.334.046.134.098.2.166.268.01.009.02.018.034.024-.07.057-.117.07-.176.136a.304.304 0 01-.131.068 2.62 2.62 0 01-.275-.402 1.772 1.772 0 01-.155-.667 1.759 1.759 0 01.08-.668 1.43 1.43 0 01.283-.535c.128-.133.26-.2.418-.2zm1.37 1.706c.332 0 .733.065 1.216.399.293.2.523.269 1.052.468h.003c.255.136.405.266.478.399v-.131a.571.571 0 01.016.47c-.123.31-.516.643-1.063.842v.002c-.268.135-.501.333-.775.465-.276.135-.588.292-1.012.267a1.139 1.139 0 01-.448-.067 3.566 3.566 0 01-.322-.198c-.195-.135-.363-.332-.612-.465v-.005h-.005c-.4-.246-.616-.512-.686-.71-.07-.268-.005-.47.193-.6.224-.135.38-.271.483-.336.104-.074.143-.102.176-.131h.002v-.003c.169-.202.436-.47.839-.601.139-.036.294-.065.466-.065zm2.8 2.142c.358 1.417 1.196 3.475 1.735 4.473.286.534.855 1.659 1.102 3.024.156-.005.33.018.513.064.646-1.671-.546-3.467-1.089-3.966-.22-.2-.232-.335-.123-.335.59.534 1.365 1.572 1.646 2.757.13.535.16 1.104.021 1.67.067.028.135.06.205.067 1.032.534 1.413.938 1.23 1.537v-.043c-.06-.003-.12 0-.18 0h-.016c.151-.467-.182-.825-1.065-1.224-.915-.4-1.646-.336-1.77.465-.008.043-.013.066-.018.135-.068.023-.139.053-.209.064-.43.268-.662.669-.793 1.187-.13.533-.17 1.156-.205 1.869v.003c-.02.334-.17.838-.319 1.35-1.5 1.072-3.58 1.538-5.348.334a2.645 2.645 0 00-.402-.533 1.45 1.45 0 00-.275-.333c.182 0 .338-.03.465-.067a.615.615 0 00.314-.334c.108-.267 0-.697-.345-1.163-.345-.467-.931-.995-1.788-1.521-.63-.4-.986-.87-1.15-1.396-.165-.534-.143-1.085-.015-1.645.245-1.07.873-2.11 1.274-2.763.107-.065.037.135-.408.974-.396.751-1.14 2.497-.122 3.854a8.123 8.123 0 01.647-2.876c.564-1.278 1.743-3.504 1.836-5.268.048.036.217.135.289.202.218.133.38.333.59.465.21.201.477.335.876.335.039.003.075.006.11.006.412 0 .73-.134.997-.268.29-.134.52-.334.74-.4h.005c.467-.135.835-.402 1.044-.7zm2.185 8.958c.037.6.343 1.245.882 1.377.588.134 1.434-.333 1.791-.765l.211-.01c.315-.007.577.01.847.268l.003.003c.208.199.305.53.391.876.085.4.154.78.409 1.066.486.527.645.906.636 1.14l.003-.007v.018l-.003-.012c-.015.262-.185.396-.498.595-.63.401-1.746.712-2.457 1.57-.618.737-1.37 1.14-2.036 1.191-.664.053-1.237-.2-1.574-.898l-.005-.003c-.21-.4-.12-1.025.056-1.69.176-.668.428-1.344.463-1.897.037-.714.076-1.335.195-1.814.12-.465.308-.797.641-.984l.045-.022zm-10.814.049h.01c.053 0 .105.005.157.014.376.055.706.333 1.023.752l.91 1.664.003.003c.243.533.754 1.064 1.189 1.637.434.598.77 1.131.729 1.57v.006c-.057.744-.48 1.148-1.125 1.294-.645.135-1.52.002-2.395-.464-.968-.536-2.118-.469-2.857-.602-.369-.066-.61-.2-.723-.4-.11-.2-.113-.602.123-1.23v-.004l.002-.003c.117-.334.03-.752-.027-1.118-.055-.401-.083-.71.043-.94.16-.334.396-.4.69-.533.294-.135.64-.202.915-.47h.002v-.002c.256-.268.445-.601.668-.838.19-.201.38-.336.663-.336zm7.159-9.074c-.435.201-.945.535-1.488.535-.542 0-.97-.267-1.28-.466-.154-.134-.28-.268-.373-.335-.164-.134-.144-.333-.074-.333.109.016.129.134.199.2.096.066.215.2.36.333.292.2.68.467 1.167.467.485 0 1.053-.267 1.398-.466.195-.135.445-.334.648-.467.156-.136.149-.267.279-.267.128.016.034.134-.147.332a8.097 8.097 0 01-.69.468zm-1.082-1.583V5.64c-.006-.02.013-.042.029-.05.074-.043.18-.027.26.004.063 0 .16.067.15.135-.006.049-.085.066-.135.066-.055 0-.092-.043-.141-.068-.052-.018-.146-.008-.163-.065zm-.551 0c-.02.058-.113.049-.166.066-.047.025-.086.068-.14.068-.05 0-.13-.02-.136-.068-.01-.066.088-.133.15-.133.08-.031.184-.047.259-.005.019.009.036.03.03.05v.02h.003z"/></svg>',
    portable: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2" width="10" height="13" rx="1.5"/><path d="M9 15v5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-5"/><path d="M10 6h1M13 6h1"/></svg>'
  };
  // Checksums, signatures, and files that aren't for a person to install.
  var NOT_AN_APP = /\.(b3|blake3|sha256|minisig|sig|asc|whl|aab)$|-web\.zip$/i;
  var ARCHES = { 'arm64-v8a': 'ARM64', aarch64: 'ARM64', 'armeabi-v7a': 'ARMv7', x86_64: 'x64', x64: 'x64' };

  // What a file is, from its name; null when it isn't an app. The names have
  // changed over the years, so this looks for words and not for exact names.
  function describeFile(file) {
    var system = SYSTEMS.filter(function (s) { return s.pattern.test(file.name); })[0];
    if (!system || NOT_AN_APP.test(file.name)) return null;
    var arch = /arm64-v8a|armeabi-v7a|aarch64|x86_64|x64/.exec(file.name);
    var android = system.name === 'Android';
    return {
      name: file.name,
      url: file.url,
      system: system.name,
      arch: arch ? ARCHES[arch[0]] : android ? '' : 'x64',
      // Every Android file is an .apk to install, whatever its name says.
      kind: android ? 'setup' : /setup|\.dmg$/i.test(file.name) ? 'setup'
        : /portable|\.zip$/i.test(file.name) ? 'portable' : ''
    };
  }

  // How well a file's name fits, to choose between copies of the same thing:
  // some releases also carry it under an older name.
  function nameScore(file) {
    var slug = REPO.split('/')[1].replace(/_/g, '-');
    return (file.name.indexOf(slug + '-') === 0 ? 4 : 0) +
      (/windows|linux|macos/i.test(file.name) ? 2 : 0) +
      (/setup|portable/i.test(file.name) ? 1 : 0);
  }

  // One file for each system, processor and kind, in the order of SYSTEMS.
  function chooseDownloads(files) {
    var known = files.map(describeFile).filter(Boolean);
    // An app that is only a program file, beside an installer, is the portable one.
    known.forEach(function (file) {
      if (!file.kind && known.some(function (other) {
        return other.kind && other.system === file.system && other.arch === file.arch;
      })) file.kind = 'portable';
    });
    // The Android file for every phone makes the ones for one processor needless.
    if (known.some(function (f) { return f.system === 'Android' && !f.arch; })) {
      known = known.filter(function (f) { return f.system !== 'Android' || !f.arch; });
    }
    var best = {};
    known.forEach(function (file) {
      var key = [file.system, file.arch, file.kind].join();
      if (!best[key] || nameScore(file) > nameScore(best[key])) best[key] = file;
    });
    var order = function (f) {
      return SYSTEMS.findIndex(function (s) { return s.name === f.system; }) * 10 +
        (f.arch === 'x64' ? 0 : 2) + (f.kind === 'portable' ? 1 : 0);
    };
    return Object.keys(best).map(function (key) { return best[key]; })
      .sort(function (a, b) { return order(a) - order(b); });
  }

  function drawDownloads(version, files) {
    var details = document.getElementById('v' + version);
    var downloads = chooseDownloads(files);
    if (!details || !downloads.length) return;
    var row = document.createElement('div');
    row.className = 'downloads';
    downloads.forEach(function (file, i) {
      var link = append(row, 'a', 'btn btn-md ' + (i ? 'btn-plain' : 'btn-download'));
      link.href = file.url;
      link.title = file.name;
      link.innerHTML = ICONS[file.kind === 'portable' ? 'portable' : file.system];
      var text = append(link, 'span', 'btn-text');
      // The processor is only worth saying when there is a choice.
      var choice = downloads.some(function (other) {
        return other.system === file.system && other.arch !== file.arch;
      });
      append(text, 'span').textContent = file.system + (choice && file.arch ? ' ' + file.arch : '');
      if (file.system === 'Android') append(text, 'span', 'btn-hint').textContent = 'APK';
      else if (file.kind) append(text, 'span', 'btn-hint').dataset.kind = file.kind;
    });
    details.querySelector('summary').after(row);
  }

  // [{version, files: [{name, url}]}] from either forge's list of releases.
  function readReleases(list) {
    return list.map(function (release) {
      var assets = Array.isArray(release.assets) ? release.assets : release.assets.links;
      return {
        version: release.tag_name.replace(/^v/, ''),
        files: assets.map(function (a) {
          return { name: a.name, url: BrerenCommon.releaseFileUrl(REPO, release.tag_name, a.name) };
        })
      };
    });
  }

  // --- The page ---------------------------------------------------------

  var state = 'loading'; // then 'ready' or 'failed'
  var missing = null; // the version asked for, when there are no notes for it

  function showStatus() {
    var el = document.getElementById('notes-status');
    el.textContent = '';
    if (state === 'loading') {
      el.textContent = t('loading');
    } else if (state === 'failed') {
      el.textContent = t('failed') + ' ';
      var link = append(el, 'a');
      link.href = FORGE_PAGE;
      link.textContent = t('forge');
    } else if (missing) {
      el.textContent = t('missing', { v: missing });
    }
    el.hidden = !el.textContent;
  }

  // Under the list, when the download links couldn't be read.
  function drawForgeLink() {
    var link = append(document.querySelector('main'), 'a', 'notes-forge');
    link.id = 'notes-forge';
    link.href = FORGE_PAGE;
    document.getElementById('versions').after(link);
  }

  function applyTexts() {
    document.title = APP + ' — ' + t('notes');
    document.querySelector('meta[name="description"]').content = document.title;
    document.getElementById('notes-tagline').textContent = t('notes');
    var english = document.getElementById('notes-english');
    english.textContent = page.lang === 'en' ? '' : t('english');
    english.hidden = page.lang === 'en';
    var rtl = document.documentElement.dir === 'rtl';
    document.querySelectorAll('#versions [data-group]').forEach(function (el) {
      el.textContent = t(el.dataset.group);
      el.lang = page.lang;
      el.dir = rtl ? 'rtl' : 'ltr';
    });
    document.querySelectorAll('#versions time').forEach(function (el) {
      el.textContent = formatDate(el.dateTime, page.lang);
    });
    document.querySelectorAll('.downloads [data-kind]').forEach(function (el) {
      el.textContent = t(el.dataset.kind === 'portable' ? 'portable' : 'installer');
    });
    var forge = document.getElementById('notes-forge');
    if (forge) forge.textContent = t('forge');
    showStatus();
  }

  // Opens the version named in the address (#v1.2.3 or #1.2.3), or the
  // newest one when it names none or one without notes.
  function openFromAddress() {
    var asked = location.hash.slice(1).replace(/^v/i, '');
    var target = asked && document.getElementById('v' + asked);
    missing = asked && !target ? asked : null;
    showStatus();
    var details = target || document.querySelector('#versions details');
    if (!details) return;
    details.open = true;
    if (target) target.scrollIntoView();
  }

  // The first source that answers with something `read` accepts.
  function load(sources, as, read) {
    return BrerenCommon.fetchWithTimeout(sources[0], {}, as)
      .then(read)
      .catch(function (err) {
        console.warn(REPO + ': nothing usable from ' + sources[0] + ':', err);
        if (sources.length < 2) throw err;
        return load(sources.slice(1), as, read);
      });
  }

  function readNotes(source) {
    var versions = parseChangelog(source);
    if (!versions.length) throw new Error('no released version in the changelog');
    return versions;
  }

  function showDownloads(releases) {
    releases.forEach(function (release) { drawDownloads(release.version, release.files); });
    applyTexts();
  }

  var page = BrerenCommon.createPage(STRINGS, { applyTexts: applyTexts });
  var t = page.t;
  page.start();
  var releases = load(RELEASE_LISTS, 'json', readReleases);
  load(SOURCES, 'text', readNotes).then(function (versions) {
    versions.forEach(drawVersion);
    state = 'ready';
    applyTexts();
    openFromAddress();
    window.addEventListener('hashchange', openFromAddress);
    return releases.then(showDownloads, function () {
      drawForgeLink();
      applyTexts();
    });
  }).catch(function (err) {
    console.error(REPO + ': the release notes could not be shown:', err);
    state = 'failed';
    showStatus();
  });
  // Handled above once the notes are in; this keeps the console quiet until then.
  releases.catch(function () {});
})();
