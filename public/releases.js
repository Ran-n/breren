/*
 * The release-notes pages, breren.com/<app>/releases/: every released
 * version of an app, read from the CHANGELOG.md of its public repository
 * each time the page opens, so a new release shows without touching the
 * site. #vX.Y.Z opens one version; the apps link to those addresses, so
 * they must keep working.
 *
 * GitHub is asked first and GitLab, which holds the same file, when it
 * doesn't answer. raw.githubusercontent.com is used and not GitHub's API,
 * which allows only 60 requests an hour from one address.
 *
 * Each page gives its repository and the app's name in <body data-repo
 * data-app> and has the elements #notes-tagline, #notes-english,
 * #notes-status and #versions. Needs common.js.
 *
 * An app's own page (breren.com/<app>/) shows the same list inside its
 * "All releases" fold, <details id="release-list">, which holds
 * #notes-english, #notes-status, #versions and #notes-forge. There the page's
 * own script runs the toolbar, and the changelog is read when the fold is
 * first opened.
 */
(function () {
  var REPO = document.body.dataset.repo;
  var APP = document.body.dataset.app;
  var SOURCES = [
    'https://raw.githubusercontent.com/' + REPO + '/HEAD/CHANGELOG.md',
    'https://gitlab.com/api/v4/projects/' + encodeURIComponent(REPO) +
      '/repository/files/CHANGELOG.md/raw?ref=HEAD'
  ];
  var FOLD = document.getElementById('release-list'); // only on an app's own page
  var FORGE_PAGE = 'https://github.com/' + REPO + '/releases';

  // The Keep a Changelog headings, as keys of STRINGS. Any other heading is
  // shown as the changelog has it.
  var GROUPS = ['added', 'changed', 'deprecated', 'removed', 'fixed', 'security'];

  var STRINGS = {
    gl: { notes: 'Notas das versións', english: 'As notas están escritas en inglés.', loading: 'Cargando as notas…', failed: 'Non se puideron cargar as notas.', forge: 'Velas en GitHub', missing: 'Non hai notas da versión {v}.', added: 'Engadido', changed: 'Cambiado', deprecated: 'Obsoleto', removed: 'Eliminado', fixed: 'Corrixido', security: 'Seguridade' },
    en: { notes: 'Release notes', english: '', loading: 'Loading the notes…', failed: 'The notes couldn’t be loaded.', forge: 'See them on GitHub', missing: 'There are no notes for version {v}.', added: 'Added', changed: 'Changed', deprecated: 'Deprecated', removed: 'Removed', fixed: 'Fixed', security: 'Security' },
    eo: { notes: 'Eldonnotoj', english: 'La notoj estas verkitaj en la angla.', loading: 'La notoj ŝargiĝas…', failed: 'La notoj ne povis esti ŝargitaj.', forge: 'Vidi ilin en GitHub', missing: 'Ne estas notoj por la versio {v}.', added: 'Aldonita', changed: 'Ŝanĝita', deprecated: 'Evitinda', removed: 'Forigita', fixed: 'Korektita', security: 'Sekureco' },
    es: { notes: 'Notas de las versiones', english: 'Las notas están escritas en inglés.', loading: 'Cargando las notas…', failed: 'No se han podido cargar las notas.', forge: 'Verlas en GitHub', missing: 'No hay notas de la versión {v}.', added: 'Añadido', changed: 'Cambiado', deprecated: 'Obsoleto', removed: 'Eliminado', fixed: 'Corregido', security: 'Seguridad' },
    pt: { notes: 'Notas das versões', english: 'As notas estão escritas em inglês.', loading: 'A carregar as notas…', failed: 'Não foi possível carregar as notas.', forge: 'Ver no GitHub', missing: 'Não há notas da versão {v}.', added: 'Adicionado', changed: 'Alterado', deprecated: 'Obsoleto', removed: 'Removido', fixed: 'Corrigido', security: 'Segurança' },
    fr: { notes: 'Notes de version', english: 'Les notes sont rédigées en anglais.', loading: 'Chargement des notes…', failed: 'Impossible de charger les notes.', forge: 'Les voir sur GitHub', missing: 'Aucune note pour la version {v}.', added: 'Ajouté', changed: 'Modifié', deprecated: 'Obsolète', removed: 'Supprimé', fixed: 'Corrigé', security: 'Sécurité' },
    it: { notes: 'Note di versione', english: 'Le note sono scritte in inglese.', loading: 'Caricamento delle note…', failed: 'Impossibile caricare le note.', forge: 'Vedile su GitHub', missing: 'Non ci sono note per la versione {v}.', added: 'Aggiunto', changed: 'Modificato', deprecated: 'Obsoleto', removed: 'Rimosso', fixed: 'Corretto', security: 'Sicurezza' },
    de: { notes: 'Versionshinweise', english: 'Die Hinweise sind auf Englisch verfasst.', loading: 'Hinweise werden geladen…', failed: 'Die Hinweise konnten nicht geladen werden.', forge: 'Auf GitHub ansehen', missing: 'Für Version {v} gibt es keine Hinweise.', added: 'Hinzugefügt', changed: 'Geändert', deprecated: 'Veraltet', removed: 'Entfernt', fixed: 'Behoben', security: 'Sicherheit' },
    ru: { notes: 'Примечания к версиям', english: 'Примечания написаны на английском языке.', loading: 'Загрузка примечаний…', failed: 'Не удалось загрузить примечания.', forge: 'Посмотреть на GitHub', missing: 'Для версии {v} примечаний нет.', added: 'Добавлено', changed: 'Изменено', deprecated: 'Устарело', removed: 'Удалено', fixed: 'Исправлено', security: 'Безопасность' },
    zh: { notes: '版本说明', english: '版本说明以英文撰写。', loading: '正在加载版本说明…', failed: '无法加载版本说明。', forge: '在 GitHub 上查看', missing: '没有版本 {v} 的说明。', added: '新增', changed: '变更', deprecated: '弃用', removed: '移除', fixed: '修复', security: '安全' },
    ja: { notes: 'リリースノート', english: 'リリースノートは英語で書かれています。', loading: 'リリースノートを読み込んでいます…', failed: 'リリースノートを読み込めませんでした。', forge: 'GitHub で見る', missing: 'バージョン {v} のリリースノートはありません。', added: '追加', changed: '変更', deprecated: '非推奨', removed: '削除', fixed: '修正', security: 'セキュリティ' },
    ko: { notes: '릴리스 노트', english: '릴리스 노트는 영어로 작성되어 있습니다.', loading: '릴리스 노트를 불러오는 중…', failed: '릴리스 노트를 불러오지 못했습니다.', forge: 'GitHub에서 보기', missing: '버전 {v}의 릴리스 노트가 없습니다.', added: '추가', changed: '변경', deprecated: '사용 중단 예정', removed: '제거', fixed: '수정', security: '보안' },
    ar: { notes: 'ملاحظات الإصدارات', english: 'الملاحظات مكتوبة بالإنجليزية.', loading: 'جارٍ تحميل الملاحظات…', failed: 'تعذّر تحميل الملاحظات.', forge: 'عرضها على GitHub', missing: 'لا توجد ملاحظات للإصدار {v}.', added: 'إضافات', changed: 'تغييرات', deprecated: 'ميزات مهملة', removed: 'إزالات', fixed: 'إصلاحات', security: 'الأمان' },
    hi: { notes: 'रिलीज़ नोट्स', english: 'नोट्स अंग्रेज़ी में लिखे गए हैं।', loading: 'नोट्स लोड हो रहे हैं…', failed: 'नोट्स लोड नहीं हो सके।', forge: 'GitHub पर देखें', missing: 'संस्करण {v} के लिए कोई नोट्स नहीं हैं।', added: 'जोड़ा गया', changed: 'बदला गया', deprecated: 'अप्रचलित', removed: 'हटाया गया', fixed: 'ठीक किया गया', security: 'सुरक्षा' },
    bn: { notes: 'রিলিজ নোট', english: 'নোটগুলো ইংরেজিতে লেখা।', loading: 'নোট লোড হচ্ছে…', failed: 'নোট লোড করা যায়নি।', forge: 'GitHub-এ দেখুন', missing: 'সংস্করণ {v}-এর কোনো নোট নেই।', added: 'যোগ করা হয়েছে', changed: 'পরিবর্তিত', deprecated: 'অপ্রচলিত', removed: 'সরানো হয়েছে', fixed: 'ঠিক করা হয়েছে', security: 'নিরাপত্তা' },
    ur: { notes: 'ریلیز نوٹس', english: 'نوٹس انگریزی میں لکھے گئے ہیں۔', loading: 'نوٹس لوڈ ہو رہے ہیں…', failed: 'نوٹس لوڈ نہیں ہو سکے۔', forge: 'GitHub پر دیکھیں', missing: 'ورژن {v} کے لیے کوئی نوٹس نہیں ہیں۔', added: 'شامل کیا گیا', changed: 'تبدیل کیا گیا', deprecated: 'متروک', removed: 'ہٹایا گیا', fixed: 'درست کیا گیا', security: 'سیکیورٹی' },
    fa: { notes: 'یادداشت‌های انتشار', english: 'یادداشت‌ها به انگلیسی نوشته شده‌اند.', loading: 'در حال بارگذاری یادداشت‌ها…', failed: 'بارگذاری یادداشت‌ها ممکن نشد.', forge: 'دیدن در GitHub', missing: 'برای نسخهٔ {v} یادداشتی وجود ندارد.', added: 'افزوده‌شده', changed: 'تغییریافته', deprecated: 'منسوخ', removed: 'حذف‌شده', fixed: 'رفع‌شده', security: 'امنیت' },
    id: { notes: 'Catatan rilis', english: 'Catatan ditulis dalam bahasa Inggris.', loading: 'Memuat catatan…', failed: 'Catatan tidak dapat dimuat.', forge: 'Lihat di GitHub', missing: 'Tidak ada catatan untuk versi {v}.', added: 'Ditambahkan', changed: 'Diubah', deprecated: 'Usang', removed: 'Dihapus', fixed: 'Diperbaiki', security: 'Keamanan' },
    sw: { notes: 'Maelezo ya matoleo', english: 'Maelezo yameandikwa kwa Kiingereza.', loading: 'Inapakia maelezo…', failed: 'Maelezo hayakuweza kupakiwa.', forge: 'Yaone kwenye GitHub', missing: 'Hakuna maelezo ya toleo {v}.', added: 'Vilivyoongezwa', changed: 'Vilivyobadilishwa', deprecated: 'Vilivyopitwa na wakati', removed: 'Vilivyoondolewa', fixed: 'Vilivyorekebishwa', security: 'Usalama' },
    tr: { notes: 'Sürüm notları', english: 'Notlar İngilizce yazılmıştır.', loading: 'Notlar yükleniyor…', failed: 'Notlar yüklenemedi.', forge: 'GitHub’da gör', missing: '{v} sürümü için not yok.', added: 'Eklendi', changed: 'Değiştirildi', deprecated: 'Kullanımdan kalkıyor', removed: 'Kaldırıldı', fixed: 'Düzeltildi', security: 'Güvenlik' },
    vi: { notes: 'Ghi chú phát hành', english: 'Ghi chú được viết bằng tiếng Anh.', loading: 'Đang tải ghi chú…', failed: 'Không tải được ghi chú.', forge: 'Xem trên GitHub', missing: 'Không có ghi chú cho phiên bản {v}.', added: 'Đã thêm', changed: 'Đã thay đổi', deprecated: 'Không còn khuyến khích dùng', removed: 'Đã gỡ bỏ', fixed: 'Đã sửa', security: 'Bảo mật' },
    th: { notes: 'บันทึกประจำรุ่น', english: 'บันทึกเขียนเป็นภาษาอังกฤษ', loading: 'กำลังโหลดบันทึก…', failed: 'โหลดบันทึกไม่สำเร็จ', forge: 'ดูบน GitHub', missing: 'ไม่มีบันทึกสำหรับเวอร์ชัน {v}', added: 'เพิ่ม', changed: 'เปลี่ยนแปลง', deprecated: 'เลิกแนะนำให้ใช้', removed: 'นำออก', fixed: 'แก้ไข', security: 'ความปลอดภัย' },
    te: { notes: 'విడుదల గమనికలు', english: 'గమనికలు ఆంగ్లంలో రాయబడ్డాయి.', loading: 'గమనికలు లోడ్ అవుతున్నాయి…', failed: 'గమనికలను లోడ్ చేయడం సాధ్యం కాలేదు.', forge: 'GitHub‌లో చూడండి', missing: 'వెర్షన్ {v} కోసం గమనికలు లేవు.', added: 'జోడించినవి', changed: 'మార్చినవి', deprecated: 'వాడుక తగ్గించినవి', removed: 'తొలగించినవి', fixed: 'సరిచేసినవి', security: 'భద్రత' },
    ta: { notes: 'வெளியீட்டுக் குறிப்புகள்', english: 'குறிப்புகள் ஆங்கிலத்தில் எழுதப்பட்டுள்ளன.', loading: 'குறிப்புகள் ஏற்றப்படுகின்றன…', failed: 'குறிப்புகளை ஏற்ற முடியவில்லை.', forge: 'GitHub இல் பார்க்கவும்', missing: 'பதிப்பு {v} க்கான குறிப்புகள் இல்லை.', added: 'சேர்க்கப்பட்டவை', changed: 'மாற்றப்பட்டவை', deprecated: 'வழக்கொழிந்தவை', removed: 'நீக்கப்பட்டவை', fixed: 'சரிசெய்யப்பட்டவை', security: 'பாதுகாப்பு' },
    pa: { notes: 'ਰਿਲੀਜ਼ ਨੋਟਸ', english: 'ਨੋਟਸ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਲਿਖੇ ਗਏ ਹਨ।', loading: 'ਨੋਟਸ ਲੋਡ ਹੋ ਰਹੇ ਹਨ…', failed: 'ਨੋਟਸ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੇ।', forge: 'GitHub ’ਤੇ ਵੇਖੋ', missing: 'ਵਰਜਨ {v} ਲਈ ਕੋਈ ਨੋਟਸ ਨਹੀਂ ਹਨ।', added: 'ਜੋੜਿਆ ਗਿਆ', changed: 'ਬਦਲਿਆ ਗਿਆ', deprecated: 'ਪੁਰਾਣਾ', removed: 'ਹਟਾਇਆ ਗਿਆ', fixed: 'ਠੀਕ ਕੀਤਾ ਗਿਆ', security: 'ਸੁਰੱਖਿਆ' }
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
    blocks.forEach(function (block) {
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
      if (!FOLD && !details.open) history.replaceState(null, '', '#' + details.id);
    });
    var body = append(details, 'div', 'version-notes');
    body.lang = 'en';
    body.dir = 'ltr';
    drawBlocks(body, entry.blocks);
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

  function t(key, vars) {
    var str = (STRINGS[document.documentElement.lang] || STRINGS.gl)[key];
    return vars ? str.replace('{v}', vars.v) : str;
  }

  function applyListTexts() {
    var lang = document.documentElement.lang;
    var english = document.getElementById('notes-english');
    english.textContent = t('english');
    english.hidden = lang === 'en';
    document.querySelectorAll('#versions [data-group]').forEach(function (el) {
      el.textContent = t(el.dataset.group);
      el.lang = lang;
      el.dir = document.documentElement.dir;
    });
    document.querySelectorAll('#versions time').forEach(function (el) {
      el.textContent = formatDate(el.dateTime, lang);
    });
    showStatus();
  }

  function applyPageTexts() {
    document.title = APP + ' — ' + t('notes');
    document.querySelector('meta[name="description"]').content = document.title;
    document.getElementById('notes-tagline').textContent = t('notes');
    applyListTexts();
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

  function load(sources) {
    return BrerenCommon.fetchWithTimeout(sources[0], {}, 'text')
      .then(function (source) {
        var versions = parseChangelog(source);
        if (!versions.length) throw new Error(sources[0] + ' has no released version');
        return versions;
      })
      .catch(function (err) {
        console.warn(REPO + ': no release notes from this source:', err);
        if (sources.length < 2) throw err;
        return load(sources.slice(1));
      });
  }

  function show(whenReady) {
    load(SOURCES).then(function (versions) {
      versions.forEach(drawVersion);
      state = 'ready';
      applyListTexts();
      whenReady();
    }).catch(function (err) {
      console.error(REPO + ': the release notes could not be shown:', err);
      state = 'failed';
      showStatus();
    });
  }

  function startPage() {
    BrerenCommon.createPage(STRINGS, { applyTexts: applyPageTexts }).start();
    show(function () {
      openFromAddress();
      window.addEventListener('hashchange', openFromAddress);
    });
  }

  function startFold() {
    var forge = document.getElementById('notes-forge');
    var applyFoldTexts = function () {
      forge.textContent = t('forge');
      applyListTexts();
    };
    applyFoldTexts();
    // The language is changed by the page's own script.
    new MutationObserver(applyFoldTexts)
      .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    var begin = function () {
      show(function () {
        document.querySelector('#versions details').open = true;
        forge.hidden = false;
      });
    };
    // A browser may bring the page back with the fold already open.
    if (FOLD.open) begin();
    else FOLD.addEventListener('toggle', begin, { once: true });
  }

  if (FOLD) startFold();
  else startPage();
})();
