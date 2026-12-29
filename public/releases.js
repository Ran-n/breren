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
    gl: { portable: 'Versión portátil', notes: 'Notas das versións', english: 'As notas están escritas en inglés.', loading: 'Cargando as notas…', failed: 'Non se puideron cargar as notas.', forge: 'Velas en GitHub', missing: 'Non hai notas da versión {v}.', added: 'Engadido', changed: 'Cambiado', deprecated: 'Obsoleto', removed: 'Eliminado', fixed: 'Corrixido', security: 'Seguridade' },
    en: { portable: 'Portable version', notes: 'Release notes', english: '', loading: 'Loading the notes…', failed: 'The notes couldn’t be loaded.', forge: 'See them on GitHub', missing: 'There are no notes for version {v}.', added: 'Added', changed: 'Changed', deprecated: 'Deprecated', removed: 'Removed', fixed: 'Fixed', security: 'Security' },
    eo: { portable: 'Portebla versio', notes: 'Eldonnotoj', english: 'La notoj estas verkitaj en la angla.', loading: 'La notoj ŝargiĝas…', failed: 'La notoj ne povis esti ŝargitaj.', forge: 'Vidi ilin en GitHub', missing: 'Ne estas notoj por la versio {v}.', added: 'Aldonita', changed: 'Ŝanĝita', deprecated: 'Evitinda', removed: 'Forigita', fixed: 'Korektita', security: 'Sekureco' },
    es: { portable: 'Versión portátil', notes: 'Notas de las versiones', english: 'Las notas están escritas en inglés.', loading: 'Cargando las notas…', failed: 'No se han podido cargar las notas.', forge: 'Verlas en GitHub', missing: 'No hay notas de la versión {v}.', added: 'Añadido', changed: 'Cambiado', deprecated: 'Obsoleto', removed: 'Eliminado', fixed: 'Corregido', security: 'Seguridad' },
    pt: { portable: 'Versão portátil', notes: 'Notas das versões', english: 'As notas estão escritas em inglês.', loading: 'A carregar as notas…', failed: 'Não foi possível carregar as notas.', forge: 'Ver no GitHub', missing: 'Não há notas da versão {v}.', added: 'Adicionado', changed: 'Alterado', deprecated: 'Obsoleto', removed: 'Removido', fixed: 'Corrigido', security: 'Segurança' },
    fr: { portable: 'Version portable', notes: 'Notes de version', english: 'Les notes sont rédigées en anglais.', loading: 'Chargement des notes…', failed: 'Impossible de charger les notes.', forge: 'Les voir sur GitHub', missing: 'Aucune note pour la version {v}.', added: 'Ajouté', changed: 'Modifié', deprecated: 'Obsolète', removed: 'Supprimé', fixed: 'Corrigé', security: 'Sécurité' },
    it: { portable: 'Versione portatile', notes: 'Note di versione', english: 'Le note sono scritte in inglese.', loading: 'Caricamento delle note…', failed: 'Impossibile caricare le note.', forge: 'Vedile su GitHub', missing: 'Non ci sono note per la versione {v}.', added: 'Aggiunto', changed: 'Modificato', deprecated: 'Obsoleto', removed: 'Rimosso', fixed: 'Corretto', security: 'Sicurezza' },
    de: { portable: 'Portable Version', notes: 'Versionshinweise', english: 'Die Hinweise sind auf Englisch verfasst.', loading: 'Hinweise werden geladen…', failed: 'Die Hinweise konnten nicht geladen werden.', forge: 'Auf GitHub ansehen', missing: 'Für Version {v} gibt es keine Hinweise.', added: 'Hinzugefügt', changed: 'Geändert', deprecated: 'Veraltet', removed: 'Entfernt', fixed: 'Behoben', security: 'Sicherheit' },
    ru: { portable: 'Портативная версия', notes: 'Примечания к версиям', english: 'Примечания написаны на английском языке.', loading: 'Загрузка примечаний…', failed: 'Не удалось загрузить примечания.', forge: 'Посмотреть на GitHub', missing: 'Для версии {v} примечаний нет.', added: 'Добавлено', changed: 'Изменено', deprecated: 'Устарело', removed: 'Удалено', fixed: 'Исправлено', security: 'Безопасность' },
    zh: { portable: '便携版', notes: '版本说明', english: '版本说明以英文撰写。', loading: '正在加载版本说明…', failed: '无法加载版本说明。', forge: '在 GitHub 上查看', missing: '没有版本 {v} 的说明。', added: '新增', changed: '变更', deprecated: '弃用', removed: '移除', fixed: '修复', security: '安全' },
    ja: { portable: 'ポータブル版', notes: 'リリースノート', english: 'リリースノートは英語で書かれています。', loading: 'リリースノートを読み込んでいます…', failed: 'リリースノートを読み込めませんでした。', forge: 'GitHub で見る', missing: 'バージョン {v} のリリースノートはありません。', added: '追加', changed: '変更', deprecated: '非推奨', removed: '削除', fixed: '修正', security: 'セキュリティ' },
    ko: { portable: '포터블 버전', notes: '릴리스 노트', english: '릴리스 노트는 영어로 작성되어 있습니다.', loading: '릴리스 노트를 불러오는 중…', failed: '릴리스 노트를 불러오지 못했습니다.', forge: 'GitHub에서 보기', missing: '버전 {v}의 릴리스 노트가 없습니다.', added: '추가', changed: '변경', deprecated: '사용 중단 예정', removed: '제거', fixed: '수정', security: '보안' },
    ar: { portable: 'النسخة المحمولة', notes: 'ملاحظات الإصدارات', english: 'الملاحظات مكتوبة بالإنجليزية.', loading: 'جارٍ تحميل الملاحظات…', failed: 'تعذّر تحميل الملاحظات.', forge: 'عرضها على GitHub', missing: 'لا توجد ملاحظات للإصدار {v}.', added: 'إضافات', changed: 'تغييرات', deprecated: 'ميزات مهملة', removed: 'إزالات', fixed: 'إصلاحات', security: 'الأمان' },
    hi: { portable: 'पोर्टेबल संस्करण', notes: 'रिलीज़ नोट्स', english: 'नोट्स अंग्रेज़ी में लिखे गए हैं।', loading: 'नोट्स लोड हो रहे हैं…', failed: 'नोट्स लोड नहीं हो सके।', forge: 'GitHub पर देखें', missing: 'संस्करण {v} के लिए कोई नोट्स नहीं हैं।', added: 'जोड़ा गया', changed: 'बदला गया', deprecated: 'अप्रचलित', removed: 'हटाया गया', fixed: 'ठीक किया गया', security: 'सुरक्षा' },
    bn: { portable: 'পোর্টেবল সংস্করণ', notes: 'রিলিজ নোট', english: 'নোটগুলো ইংরেজিতে লেখা।', loading: 'নোট লোড হচ্ছে…', failed: 'নোট লোড করা যায়নি।', forge: 'GitHub-এ দেখুন', missing: 'সংস্করণ {v}-এর কোনো নোট নেই।', added: 'যোগ করা হয়েছে', changed: 'পরিবর্তিত', deprecated: 'অপ্রচলিত', removed: 'সরানো হয়েছে', fixed: 'ঠিক করা হয়েছে', security: 'নিরাপত্তা' },
    ur: { portable: 'پورٹیبل ورژن', notes: 'ریلیز نوٹس', english: 'نوٹس انگریزی میں لکھے گئے ہیں۔', loading: 'نوٹس لوڈ ہو رہے ہیں…', failed: 'نوٹس لوڈ نہیں ہو سکے۔', forge: 'GitHub پر دیکھیں', missing: 'ورژن {v} کے لیے کوئی نوٹس نہیں ہیں۔', added: 'شامل کیا گیا', changed: 'تبدیل کیا گیا', deprecated: 'متروک', removed: 'ہٹایا گیا', fixed: 'درست کیا گیا', security: 'سیکیورٹی' },
    fa: { portable: 'نسخهٔ قابل‌حمل', notes: 'یادداشت‌های انتشار', english: 'یادداشت‌ها به انگلیسی نوشته شده‌اند.', loading: 'در حال بارگذاری یادداشت‌ها…', failed: 'بارگذاری یادداشت‌ها ممکن نشد.', forge: 'دیدن در GitHub', missing: 'برای نسخهٔ {v} یادداشتی وجود ندارد.', added: 'افزوده‌شده', changed: 'تغییریافته', deprecated: 'منسوخ', removed: 'حذف‌شده', fixed: 'رفع‌شده', security: 'امنیت' },
    id: { portable: 'Versi portabel', notes: 'Catatan rilis', english: 'Catatan ditulis dalam bahasa Inggris.', loading: 'Memuat catatan…', failed: 'Catatan tidak dapat dimuat.', forge: 'Lihat di GitHub', missing: 'Tidak ada catatan untuk versi {v}.', added: 'Ditambahkan', changed: 'Diubah', deprecated: 'Usang', removed: 'Dihapus', fixed: 'Diperbaiki', security: 'Keamanan' },
    sw: { portable: 'Toleo linalobebeka', notes: 'Maelezo ya matoleo', english: 'Maelezo yameandikwa kwa Kiingereza.', loading: 'Inapakia maelezo…', failed: 'Maelezo hayakuweza kupakiwa.', forge: 'Yaone kwenye GitHub', missing: 'Hakuna maelezo ya toleo {v}.', added: 'Vilivyoongezwa', changed: 'Vilivyobadilishwa', deprecated: 'Vilivyopitwa na wakati', removed: 'Vilivyoondolewa', fixed: 'Vilivyorekebishwa', security: 'Usalama' },
    tr: { portable: 'Taşınabilir sürüm', notes: 'Sürüm notları', english: 'Notlar İngilizce yazılmıştır.', loading: 'Notlar yükleniyor…', failed: 'Notlar yüklenemedi.', forge: 'GitHub’da gör', missing: '{v} sürümü için not yok.', added: 'Eklendi', changed: 'Değiştirildi', deprecated: 'Kullanımdan kalkıyor', removed: 'Kaldırıldı', fixed: 'Düzeltildi', security: 'Güvenlik' },
    vi: { portable: 'Bản di động', notes: 'Ghi chú phát hành', english: 'Ghi chú được viết bằng tiếng Anh.', loading: 'Đang tải ghi chú…', failed: 'Không tải được ghi chú.', forge: 'Xem trên GitHub', missing: 'Không có ghi chú cho phiên bản {v}.', added: 'Đã thêm', changed: 'Đã thay đổi', deprecated: 'Không còn khuyến khích dùng', removed: 'Đã gỡ bỏ', fixed: 'Đã sửa', security: 'Bảo mật' },
    th: { portable: 'เวอร์ชันพกพา', notes: 'บันทึกประจำรุ่น', english: 'บันทึกเขียนเป็นภาษาอังกฤษ', loading: 'กำลังโหลดบันทึก…', failed: 'โหลดบันทึกไม่สำเร็จ', forge: 'ดูบน GitHub', missing: 'ไม่มีบันทึกสำหรับเวอร์ชัน {v}', added: 'เพิ่ม', changed: 'เปลี่ยนแปลง', deprecated: 'เลิกแนะนำให้ใช้', removed: 'นำออก', fixed: 'แก้ไข', security: 'ความปลอดภัย' },
    te: { portable: 'పోర్టబుల్ వెర్షన్', notes: 'విడుదల గమనికలు', english: 'గమనికలు ఆంగ్లంలో రాయబడ్డాయి.', loading: 'గమనికలు లోడ్ అవుతున్నాయి…', failed: 'గమనికలను లోడ్ చేయడం సాధ్యం కాలేదు.', forge: 'GitHub‌లో చూడండి', missing: 'వెర్షన్ {v} కోసం గమనికలు లేవు.', added: 'జోడించినవి', changed: 'మార్చినవి', deprecated: 'వాడుక తగ్గించినవి', removed: 'తొలగించినవి', fixed: 'సరిచేసినవి', security: 'భద్రత' },
    ta: { portable: 'கையடக்கப் பதிப்பு', notes: 'வெளியீட்டுக் குறிப்புகள்', english: 'குறிப்புகள் ஆங்கிலத்தில் எழுதப்பட்டுள்ளன.', loading: 'குறிப்புகள் ஏற்றப்படுகின்றன…', failed: 'குறிப்புகளை ஏற்ற முடியவில்லை.', forge: 'GitHub இல் பார்க்கவும்', missing: 'பதிப்பு {v} க்கான குறிப்புகள் இல்லை.', added: 'சேர்க்கப்பட்டவை', changed: 'மாற்றப்பட்டவை', deprecated: 'வழக்கொழிந்தவை', removed: 'நீக்கப்பட்டவை', fixed: 'சரிசெய்யப்பட்டவை', security: 'பாதுகாப்பு' },
    pa: { portable: 'ਪੋਰਟੇਬਲ ਵਰਜਨ', notes: 'ਰਿਲੀਜ਼ ਨੋਟਸ', english: 'ਨੋਟਸ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਲਿਖੇ ਗਏ ਹਨ।', loading: 'ਨੋਟਸ ਲੋਡ ਹੋ ਰਹੇ ਹਨ…', failed: 'ਨੋਟਸ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੇ।', forge: 'GitHub ’ਤੇ ਵੇਖੋ', missing: 'ਵਰਜਨ {v} ਲਈ ਕੋਈ ਨੋਟਸ ਨਹੀਂ ਹਨ।', added: 'ਜੋੜਿਆ ਗਿਆ', changed: 'ਬਦਲਿਆ ਗਿਆ', deprecated: 'ਪੁਰਾਣਾ', removed: 'ਹਟਾਇਆ ਗਿਆ', fixed: 'ਠੀਕ ਕੀਤਾ ਗਿਆ', security: 'ਸੁਰੱਖਿਆ' }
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
    var row = document.createElement('p');
    row.className = 'downloads';
    downloads.forEach(function (file) {
      var link = append(row, 'a');
      link.href = file.url;
      link.title = file.name;
      link.dataset.system = file.system;
      link.dataset.portable = file.kind === 'portable' ? 'yes' : '';
      // The processor is only worth saying when there is a choice.
      link.dataset.arch = downloads.some(function (other) {
        return other.system === file.system && other.arch !== file.arch;
      }) ? file.arch : '';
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
          return { name: a.name, url: a.browser_download_url || a.direct_asset_url || a.url };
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
    document.querySelectorAll('.downloads a').forEach(function (el) {
      el.textContent = [el.dataset.system, el.dataset.arch, el.dataset.portable && t('portable')]
        .filter(Boolean).join(' · ');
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
