/**
 * CityMETER · Car Service — what belongs to this dataset. Everything else in js/ is the code of the demo kind
 * (“branded shops”, docs/new-demo/STARTER.md of the demo hub) and reads its words from here.
 */

/** Identity. `key` is the dataset's name in the address (`d=`), a proposal until the dataset registry declares it. */
export const DATASET = Object.freeze({
  key: "carService",
  nameEn: "Car Service",
  nameTh: "ศูนย์บริการรถยนต์",
  nounTh: "ศูนย์บริการรถยนต์",
  nounEn: "car service centres",
  footName: "Car Service Thailand",
  sourceTh: 'ชีตวิจัย CityMETER',
  sourceEn: 'CityMETER research register',
  repository: 'https://github.com/montri-th/carservice',
});

/** The name the page uses to remember the reader's theme for this demo (index.html data-theme-key). */
export const THEME_KEY = "citymeter-carservice-theme";

/**
 * Groups of the page, in the order of the categorical series (series.01–.06): built by scripts/build-data.py from the
 * research master's own values (scripts/dataset.json `segments`). Thai is the source text (English: js/lang-en.js).
 */
export const SEGMENTS = Object.freeze({
  wash: "ล้างรถและเคลือบสี",
  film: "ฟิล์มกรองแสงและฟิล์มกันรอย",
  tyre: "ยางและ Fast-fit",
  maintenance: "ซ่อมบำรุง น้ำมันเครื่อง แบตเตอรี่",
  other: "บริการอื่นตามแหล่ง",
});

/** Short Thai labels for dense surfaces (matrix columns, chips). */
export const SEGMENT_SHORT = Object.freeze({
  wash: "ล้างรถ",
  film: "ฟิล์ม",
  tyre: "ยาง",
  maintenance: "ซ่อมบำรุง",
  other: "อื่น ๆ",
  __unclassified__: 'ยังไม่จัดกลุ่ม',
});

/** The area context the overview reads from CityMETER · Administrative Area (js/trend-view.js). */
export const CONTEXT = Object.freeze({"kind": "file", "file": "vehicles-new.json", "measure": "vehicles-new", "th": "รถจดทะเบียนใหม่ (รย.1–3)", "en": "New vehicle registrations (types 1–3)", "sourceTh": "กรมการขนส่งทางบก ผ่าน thai-auto-data", "sourceEn": "Department of Land Transport via thai-auto-data", "unitTh": "คัน", "grainTh": "รายเดือน", "path": "../administrativearea/data/trend/vehicles-new.json"});
