/**
 * CityMETER · Car Service — the names a reader of this page may type (js/shell/finder.js; the entries are those of every page about
 * shops, js/shell/find-shops.js). What is its own: the words before a name, what a brand is called here, what is counted.
 */
import {PROVINCES, SEGMENTS, SEGMENT_SHORT, isAdditive} from './model.js';
import {LANG} from './shell/i18n.js';
import {shopRegister, joinGroups} from './shell/find-shops.js';

const register = shopRegister({
  heads: ["ศูนย์บริการ", "อู่", "ร้านยาง", "ร้าน"],
  hint: "ลองชื่อศูนย์บริการ แบรนด์ ย่าน หรือพื้นที่",
  words: {"brand": ["แบรนด์", "Brand"], "unit": ["สาขา", "branches"]},
  provinces: PROVINCES, segments: SEGMENTS, segmentShort: SEGMENT_SHORT, isAdditive, lang: LANG,
});
export const {SEARCH_KINDS, SEARCH_HEADS, SEARCH_HINT, searchEntries, searchNote, searchAddress} = register;

/** The files the names come from, and how they are read, for the pictures and titles of shared links. */
export const SEARCH_FILES = Object.freeze({data: 'data/shops.json', neighborhoods: 'data/neighborhoods.geojson', groups: 'data/brand-groups.json'});
export const searchContext = files => { joinGroups(files.data, files.groups); return files; };
