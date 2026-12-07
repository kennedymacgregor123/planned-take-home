// Planned Inbox: v2, simple starting point.
// All people and companies are fictional.

// Lucide icons, 1.7 stroke: the same set as the Planned Badges prototype
const ICON = {
  newChat: '<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.4 2.6a2.1 2.1 0 1 1 3 3L12 15l-4 1 1-4Z"/>',
  expand: '<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/>',
  collapse: '<path d="M4 14h6v6"/><path d="M20 10h-6V4"/><path d="m14 10 7-7"/><path d="m3 21 7-7"/>',
  thumbUp: '<path d="M7 10v11"/><path d="M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.5l-2.3 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9Z"/>',
  thumbDown: '<path d="M17 14V2"/><path d="M9 18.1 10 14H4.2a2 2 0 0 1-1.9-2.5l2.3-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.8a2 2 0 0 0-1.8 1.1L12 22a3.1 3.1 0 0 1-3-3.9Z"/>',
  flask: '<path d="M10 2v7.53a2 2 0 0 1-.21.9L4.72 20.55A1 1 0 0 0 5.62 22h12.76a1 1 0 0 0 .9-1.45l-5.07-10.12a2 2 0 0 1-.21-.9V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
  book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3Z"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/>',
  pencil: '<path d="M21.2 6.8a2.6 2.6 0 0 0-3.7-3.7L4 16.6V20h3.4Z"/><path d="m15 5 4 4"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  arrowRight: '<path d="m12 5 7 7-7 7"/><path d="M5 12h14"/>',
  exit: '<path d="M15 21h4a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-4"/><path class="exit-arrow" d="M3 12h11M8 7l-5 5 5 5"/>',
  arrowUp: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',
  hash: '<line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>',
  home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  store: '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>',
  users: '<path d="M18 21a8 8 0 0 0-16 0"/><circle cx="10" cy="8" r="5"/><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/>',
  user: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  columns: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/><path d="M15 3v18"/>',
  contract: '<path d="m18 5-2.414-2.414A2 2 0 0 0 14.172 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2"/><path d="M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/><path d="M8 18h1"/>',
  dollar: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
  pin: '<path d="M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0"/><circle cx="12" cy="8" r="2"/><path d="M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712"/>',
  list: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
  calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  mails: '<rect x="6" y="4" width="16" height="13" rx="2"/><path d="m22 7-7.1 3.78c-.57.3-1.23.3-1.8 0L6 7"/><path d="M2 8v11c0 1.1.9 2 2 2h14"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  panel: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/>',
  chevdown: '<path d="m6 9 6 6 6-6"/>',
  chevright: '<path d="m9 6 6 6-6 6"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  sparkle: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  building: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
  ticket: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
  alertCircle: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  hourglass: '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  filter: '<path d="M3 6h18"/><path d="M7 12h10"/><path d="M10 18h4"/>',
};
const icon = (n) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICON[n]}</svg>`;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const initials = (name) => name.split(",")[0].split(/\s+/).filter((p) => /^[a-z]/i.test(p) && !/^(dr\.?|the)$/i.test(p)).map((p) => p[0]).join("").slice(0, 2).toUpperCase();
// A thread's mark: the sender's initials in a grey circle
const face = (c) => `<span class="avatar row-face face-pic">${senderPic(contact(c))}</span>`;
const agentFace = '<span class="avatar row-face agent-face"><span class="agent-orb look-right"></span></span>';

// ------------------------------------------------------------------ objects
// Small drawn objects for "what this is about", in the style of the About page.
const PAPER = 'fill="#fbf8f1" stroke="#e4ddcf" stroke-width="1"';
const OBJ = {
  food: `<ellipse cx="26" cy="34" rx="20" ry="14" ${PAPER}/><ellipse cx="26" cy="33" rx="13" ry="8.5" fill="#f3ead9"/><path d="M19 32c2-4 6-5 9-3 2-3 7-2 7 2 2 1 2 4-1 5H20c-3-1-3-3-1-4z" fill="#d9a35b"/><circle cx="24" cy="30" r="1.6" fill="#8fae7b"/><circle cx="30" cy="31" r="1.4" fill="#8fae7b"/><path d="M48 18v22M46 18v7a2 2 0 0 0 4 0v-7" stroke="#b9bcc0" stroke-width="1.6" stroke-linecap="round" fill="none"/>`,
  door: `<rect x="13" y="5" width="26" height="46" rx="2" fill="#a77a52"/><rect x="16" y="8" width="20" height="18" rx="1" fill="#b88a60"/><rect x="16" y="29" width="20" height="19" rx="1" fill="#b88a60"/><circle cx="33" cy="29" r="1.8" fill="#e3c98f"/><path d="M33 31v6" stroke="#cfd2d6" stroke-width="1"/><rect x="30" y="37" width="6" height="9" rx="1.5" fill="#e9e1cf" stroke="#d6ccb8" stroke-width=".6"/><path d="M8 52h36" stroke="#d9d4ca" stroke-width="2" stroke-linecap="round"/>`,
  glass: `<path d="M17 8h10l-1 12a4 4 0 0 1-8 0z" fill="#f4ecd8" stroke="#d9cfb9" stroke-width=".8"/><path d="M18.2 13h7.6l-.6 7a3.3 3.3 0 0 1-6.4 0z" fill="#e7c77d"/><path d="M22 24v20M17 45h10" stroke="#d9cfb9" stroke-width="1.4" stroke-linecap="round"/><path d="M27 12h10l-1 12a4 4 0 0 1-8 0z" fill="#f4ecd8" stroke="#d9cfb9" stroke-width=".8" transform="rotate(10 32 20)"/><path d="M28.4 17h7.4l-.6 6.6a3.2 3.2 0 0 1-6.2 0z" fill="#e7c77d" transform="rotate(10 32 20)"/><path d="M31 28l-3 19M25 48l9 1.5" stroke="#d9cfb9" stroke-width="1.4" stroke-linecap="round"/>`,
  card: `<rect x="5" y="15" width="42" height="27" rx="4" fill="#3f4b5c"/><rect x="5" y="20" width="42" height="5" fill="#2c3542"/><rect x="10" y="30" width="8" height="6" rx="1.2" fill="#e3c98f"/><path d="M23 33h14M23 37h9" stroke="#8a97a8" stroke-width="1.4" stroke-linecap="round"/>`,
  receipt: `<path d="M12 6h28v42l-3.5-2.5L33 48l-3.5-2.5L26 48l-3.5-2.5L19 48l-3.5-2.5L12 48z" ${PAPER}/><path d="M17 15h18M17 21h12M17 27h15" stroke="#cfc6b3" stroke-width="1.6" stroke-linecap="round"/><path d="M17 36h18" stroke="#9a8f78" stroke-width="1.8" stroke-linecap="round"/>`,
  contract: `<rect x="10" y="5" width="28" height="40" rx="2" ${PAPER}/><path d="M15 13h18M15 18h18M15 23h12" stroke="#cfc6b3" stroke-width="1.5" stroke-linecap="round"/><path d="M15 36c3-4 5 2 8-1s3 2 6 0" stroke="#3f4b5c" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M15 39h18" stroke="#d9d0bd" stroke-width="1"/><path d="M44 22 31 44l-2.5 4 4-2.5L45.5 23.5z" fill="#2f2f2c"/><path d="M44 22l1.5 1.5" stroke="#e3c98f" stroke-width="2"/>`,
  car: `<path d="M8 36v-6c0-2 1-3 3-4l5-7c1-1.5 2.5-2 4-2h12c1.5 0 3 .5 4 2l5 7c2 1 3 2 3 4v6z" fill="#7f95a8"/><path d="M18 20h7v7h-10zM28 20h6l4 7h-10z" fill="#dfe8ef"/><rect x="8" y="34" width="38" height="4" rx="2" fill="#6b8194"/><circle cx="16" cy="39" r="5" fill="#2f2f2c"/><circle cx="16" cy="39" r="2" fill="#b9bcc0"/><circle cx="38" cy="39" r="5" fill="#2f2f2c"/><circle cx="38" cy="39" r="2" fill="#b9bcc0"/>`,
  bus: `<rect x="6" y="14" width="40" height="26" rx="5" fill="#d9b25f"/><rect x="10" y="18" width="9" height="9" rx="1.5" fill="#eef3f6"/><rect x="21.5" y="18" width="9" height="9" rx="1.5" fill="#eef3f6"/><rect x="33" y="18" width="9" height="9" rx="1.5" fill="#eef3f6"/><path d="M6 32h40" stroke="#c29c4d" stroke-width="1.5"/><circle cx="15" cy="41" r="4.5" fill="#2f2f2c"/><circle cx="37" cy="41" r="4.5" fill="#2f2f2c"/>`,
  badge: `<path d="M22 2v14M30 2v14" stroke="#2f2f2c" stroke-width="3"/><rect x="23" y="14" width="6" height="5" rx="1.5" fill="#b9bcc0"/><rect x="12" y="18" width="28" height="34" rx="3" fill="#e9eef1" stroke="#d3dadf" stroke-width=".8"/><rect x="12" y="18" width="28" height="9" rx="3" fill="#7f95a8"/><path d="M17 36h18M17 41h12" stroke="#9aa6b1" stroke-width="1.8" stroke-linecap="round"/>`,
  mic: `<rect x="19" y="4" width="14" height="24" rx="7" fill="#3f4b5c"/><path d="M22 10h8M22 14h8M22 18h8" stroke="#6b7a8c" stroke-width="1.2" stroke-linecap="round"/><path d="M14 22a12 12 0 0 0 24 0" stroke="#b9bcc0" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M26 34v12M18 48h16" stroke="#b9bcc0" stroke-width="2.2" stroke-linecap="round"/>`,
  clipboard: `<rect x="10" y="8" width="32" height="42" rx="3" fill="#a77a52"/><rect x="14" y="13" width="24" height="33" rx="1.5" fill="#fbf8f1"/><rect x="19" y="5" width="14" height="7" rx="2" fill="#b9bcc0"/><path d="M18 22h16M18 28h16M18 34h10" stroke="#cfc6b3" stroke-width="1.6" stroke-linecap="round"/><path d="m18 40 2 2 4-4" stroke="#8fae7b" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  ticket: `<path d="M6 16h40v7a4 4 0 0 0 0 8v7H6v-7a4 4 0 0 0 0-8z" ${PAPER}/><path d="M34 17v20" stroke="#d9d0bd" stroke-dasharray="2 2"/><path d="M12 24h16M12 30h11" stroke="#cfc6b3" stroke-width="1.6" stroke-linecap="round"/>`,
};
const obj = (k) => `<svg class="obj" viewBox="0 0 52 56" aria-hidden="true">${OBJ[k] || OBJ.ticket}</svg>`;

// ------------------------------------------------------------------ data
// The inbox is the single place for anything about an event:
// attendee and supplier conversations (via the agent) and the notices Planned used to scatter
// (contracts, payments, registrations). Each item is either "needs you" or an update.
const EVENTS = [
  { id: "fw", name: "Fernway Forum", when: "in 6 days", swatch: "linear-gradient(135deg,#3a6fb8,#9cc0ec)" },
  { id: "md", name: "Meridian Days", when: "in 55 days", swatch: "linear-gradient(135deg,#5b7a6a,#b9d3c3)" },
  { id: "cs", name: "Cascade Retreat", when: "in 76 days", swatch: "linear-gradient(135deg,#8a6a4f,#e0c9a6)" },
];

// Every item is an email thread. "notice" items are emails that need a decision in another part of Planned
// (a contract or an invoice), so their footer holds an action instead of a reply box.
const ITEMS = [
  // ---------------- Needs you
  {
    id: "a1", dueShort: "Due tomorrow", dueRank: 3, due: "Due tomorrow 14:00", dueSoon: true, urg: "urgent", type: "attendees", ev: "fw", needs: true, kind: "chat", obj: "food",
    title: "Coeliac guest, safe meals", doneTitle: "Gluten-free meals confirmed",
    from: "Tomás Ibarra", fromRole: "Attendee", time: "18 min", why: "Only a person can promise a meal is safe",
    messages: [
      { from: "Tomás Ibarra", to: "Fernway Forum team", time: "Yesterday 18:05",
        body: "Hello,\n\nI have coeliac disease, so even a small amount of gluten makes me unwell. Will there be something I can eat at the forum?\n\nThanks,\nTomás" },
      { from: "Agent", out: true, time: "Yesterday 18:06",
        body: "Hi Tomás,\n\nThanks for letting us know. I've asked our caterer what they can do. To get it right: do you need meals made away from other food, or is a gluten-free dish from the same kitchen enough?" },
      { from: "Tomás Ibarra", to: "Fernway Forum team", time: "09:47",
        body: "It needs to be made separately. Shared toasters and fryers are a problem for me.\n\nTomás" },
    ],
    draft: "Hi Tomás,\n\nGood news. Saltbox Kitchen will make your lunches and the welcome dinner in a separate prep area, seal them, and label them with your name. Just let a server know who you are and they'll bring yours out.\n\nSee you next week,\nFernway Forum team",
  },
  {
    id: "a2", dueShort: "Due today", dueRank: 1, due: "Due today", dueSoon: true, urg: "week", type: "attendees", ev: "fw", needs: true, kind: "chat", obj: "card",
    title: "Charged in the wrong currency", doneTitle: "Currency difference refunded",
    from: "Hannah Okoye", fromRole: "Attendee", time: "2 h", why: "Refunds need your approval",
    messages: [
      { from: "Hannah Okoye", to: "Fernway Forum team", time: "08:22",
        body: "Hi there,\n\nMy ticket was listed at US$450 but my card was charged CA$615, which works out to about US$534. Could you refund the difference?\n\nBest,\nHannah" },
    ],
    draft: "Hi Hannah,\n\nSorry about that. Our checkout charged you in Canadian dollars by mistake. We've refunded CA$115, which brings your total back to US$450. You'll see it on your card in 3 to 5 business days.\n\nFernway Forum team",
  },
  {
    id: "p1", dueShort: "Due today", dueRank: 1.5, due: "Due today", dueSoon: true, urg: "urgent", type: "attendees", ev: "fw", needs: true, kind: "chat", obj: "ticket", pushback: true,
    title: "Ticket transfer to a colleague", doneTitle: "Ticket transferred to Owen",
    from: "Lena Brandt", fromRole: "Attendee", time: "40 min", why: "She says my reply didn't work",
    messages: [
      { from: "Lena Brandt", to: "Fernway Forum team", time: "Yesterday 16:20",
        body: "Hi,\n\nI can't make the forum any more. Can I transfer my ticket to my colleague Owen?\n\nLena" },
      { from: "Agent", out: true, time: "Yesterday 16:21",
        body: "Hi Lena,\n\nYes. Transfers are free up to 7 days before the event. Open your ticket in the event app, choose Transfer ticket and enter Owen's email.\n\nFernway Forum team" },
      { from: "Lena Brandt", to: "Fernway Forum team", time: "09:52",
        body: "I've just tried and the app says transfers are closed. Owen has already booked his train. What do I do?\n\nLena" },
    ],
  },
  {
    id: "n1", dueShort: "Due Friday", dueRank: 4, due: "Due Friday", dueSoon: false, urg: "week", type: "contracts", ev: "fw", needs: true, kind: "notice", obj: "contract",
    title: "AV quote change to approve", doneTitle: "AV quote change approved",
    from: "Kai Moreno", fromRole: "Lumen Stage & Sound", time: "3 h",
    why: "Contract changes need your OK", action: "Review agreement",
    messages: [
      { from: "Kai Moreno, Lumen Stage & Sound", to: "Fernway Forum team", time: "07:31",
        attach: ["Fernway_AV_agreement_v2.pdf"],
        body: "Hi Sam,\n\nAfter last week's walkthrough we've added a second screen and projector for the breakout room, as discussed with your venue lead. The updated agreement is attached. Nothing else has changed.\n\nThe new total is $14,280, up $640 from the signed version. Could you sign the update by Friday so we can lock in the extra kit?\n\nThanks,\nKai Moreno\nProduction Lead, Lumen Stage & Sound" },
    ],
  },
  {
    id: "s1", dueShort: "Due tomorrow", dueRank: 2, due: "Due tomorrow 12:00", dueSoon: true, urg: "urgent", type: "suppliers", ev: "md", needs: true, kind: "chat", obj: "door",
    title: "Hotel is 8 rooms short", doneTitle: "Night 2 rooms sorted",
    from: "Wharfside Hotel", fromRole: "Supplier", time: "40 min", why: "Hotel moves need your call",
    messages: [
      { from: "Agent", out: true, time: "Yesterday 16:20",
        body: "Hi Rosa,\n\nCould you confirm the room block for Meridian Days is still 60 rooms for both nights?" },
      { from: "Rosa Lindqvist, Wharfside Hotel", to: "Meridian Days team", time: "09:55",
        body: "Hi,\n\nApologies, we're 8 rooms short on the second night because of a booking error on our side. We can move 8 of your guests to our sister hotel, the Quayline, 300 m away, at the same rate, and we'll cover a car between the two.\n\nLet me know by tomorrow at noon and I'll make the changes.\n\nRosa Lindqvist\nGroup Sales, Wharfside Hotel" },
    ],
    draft: "Hi Rosa,\n\nThanks for flagging this early. Please go ahead and move 8 guests to the Quayline for the second night at the same rate, with the car between hotels. We'll send you the names by end of day.\n\nMeridian Days team",
  },
  {
    id: "a3", urg: "later", type: "attendees", ev: "md", needs: true, kind: "chat", obj: "mic",
    title: "Speaker asks to move her talk", doneTitle: "Speaker's talk moved",
    from: "Dr. Leila Haddad", fromRole: "Speaker", time: "5 h", why: "Agenda changes are yours to call",
    messages: [
      { from: "Dr. Leila Haddad", to: "Meridian Days team", time: "05:40",
        body: "Hello,\n\nMy flight home has been moved earlier, so I'll need to leave by lunchtime on Day 2. Is there any chance my session could move to the afternoon of Day 1?\n\nKind regards,\nLeila" },
    ],
    draft: "",
  },
  {
    id: "n2", dueShort: "Due Monday", dueRank: 5, due: "Due Monday", dueSoon: false, urg: "week", type: "payments", ev: "md", needs: true, kind: "notice", obj: "receipt",
    title: "Photographer deposit due", doneTitle: "Photographer deposit paid",
    from: "Iris & Oak Photography", fromRole: "Supplier", time: "Today",
    why: "Over your $1,000 payment limit", action: "Pay invoice",
    messages: [
      { from: "Mara Quinn, Iris & Oak Photography", to: "Meridian Days team", time: "06:58",
        attach: ["Invoice_IO-2291.pdf"],
        body: "Hi Sam,\n\nAttached is our deposit invoice for Meridian Days: 50% of the agreed fee, $2,150, due on Monday 2026-12-07.\n\nThanks so much, and looking forward to it.\n\nMara Quinn\nIris & Oak Photography" },
    ],
  },
  // ---------------- In progress (the agent is waiting on someone)
  {
    id: "w1", type: "suppliers", ev: "fw", needs: false, kind: "chat", obj: "food", title: "Final dietary counts",
    from: "Saltbox Kitchen", fromRole: "Supplier",
    waiting: { on: "Saltbox Kitchen", since: "yesterday 16:00", next: "tomorrow 09:00", stuck: "their Thursday cutoff" },
    messages: [
      { from: "Agent", out: true, time: "Yesterday 16:00",
        body: "Hi Jo,\n\nHere are the final dietary needs for Fernway Forum: 26 in total, including one coeliac guest who needs a separately prepared meal. Could you confirm you can cover them all by your Thursday cutoff?\n\nThanks,\nFernway Forum team" },
    ],
  },
  {
    id: "w2", type: "suppliers", ev: "md", needs: false, kind: "chat", obj: "door", title: "Rooming list for night 1",
    from: "Wharfside Hotel", fromRole: "Supplier",
    waiting: { on: "Wharfside Hotel", since: "08:10 today", next: "15:00 today", stuck: "tomorrow 12:00" },
    messages: [
      { from: "Agent", out: true, time: "08:10", attach: ["Meridian_rooming_list_night1.csv"],
        body: "Hi Rosa,\n\nAttached is the rooming list for the first night: 60 guests across 52 rooms. Could you confirm it's all loaded, and let us know if any names don't match?\n\nMeridian Days team" },
    ],
  },
  {
    id: "w3", type: "attendees", ev: "cs", needs: false, kind: "chat", obj: "car", title: "Flight details for pickup",
    from: "Oskar Lind", fromRole: "Attendee",
    waiting: { on: "Oskar Lind", since: "Monday", next: "tomorrow 09:00", stuck: "Friday 12:00" },
    messages: [
      { from: "Oskar Lind", to: "Cascade Retreat team", time: "Monday 09:58", body: "Hi, I'd like a pickup from the airport please.\n\nOskar" },
      { from: "Agent", out: true, time: "Monday 10:12", body: "Hi Oskar,\n\nHappy to arrange that. Could you send your flight number and arrival time? We'll book the transfer as soon as we have them." },
    ],
  },
  {
    id: "w4", type: "attendees", ev: "md", needs: false, kind: "chat", obj: "mic", title: "Speaker slides and AV needs",
    from: "Amara Osei", fromRole: "Speaker",
    waiting: { on: "Amara Osei", since: "07:05 today", next: "Friday 09:00", stuck: "a week before her session" },
    messages: [
      { from: "Agent", out: true, time: "07:05",
        body: "Hi Amara,\n\nLooking forward to your session at Meridian Days. Could you send your slides and let us know if you need anything beyond a lapel mic and clicker?\n\nMeridian Days team" },
    ],
  },
  // ---------------- Everything else
  {
    id: "h1", type: "attendees", ev: "fw", needs: false, kind: "chat", obj: "food", title: "Vegan breakfast added",
    from: "Noor Saleh", fromRole: "Attendee", time: "1 h", how: "Answered from the catering plan",
    messages: [
      { from: "Noor Saleh", to: "Fernway Forum team", time: "09:30", body: "Hi! I'm vegan. Will there be breakfast options for me?\n\nNoor" },
      { from: "Agent", out: true, time: "09:31", body: "Hi Noor,\n\nYes. There's a vegan option at every breakfast, and I've added your preference to your registration so the caterer knows to expect you." },
    ],
  },
  {
    id: "h2", type: "attendees", ev: "fw", needs: false, kind: "chat", obj: "car", title: "EV charging at the venue",
    from: "Jordan Whitlock", fromRole: "Attendee", time: "2 h", how: "Answered from the venue guide",
    messages: [
      { from: "Jordan Whitlock", to: "Fernway Forum team", time: "08:40", body: "Quick question: is there anywhere to charge an electric car at the venue?\n\nJordan" },
      { from: "Agent", out: true, time: "08:41", body: "Hi Jordan,\n\nYes. There are six chargers on level P1 of the venue car park. They're first come, first served, and charging is included with your parking." },
    ],
  },
  {
    id: "r1", type: "registrations", ev: "fw", needs: false, kind: "notice", obj: "ticket", title: "18 new registrations",
    from: "Planned", fromRole: "Registration", time: "4 h",
    messages: [
      { from: "Planned", to: "you", time: "06:00", body: "Hi Sam,\n\n18 people registered for Fernway Forum since yesterday. You're at 342 of 380 places, with 6 days to go." },
    ],
  },
  {
    id: "h3", type: "attendees", ev: "fw", needs: false, kind: "chat", obj: "badge", title: "Pronouns added to badge",
    from: "Jules Arden", fromRole: "Attendee", time: "Yesterday", how: "Updated their registration",
    messages: [
      { from: "Jules Arden", to: "Fernway Forum team", time: "Yesterday 15:12", body: "Hi, could my badge show my pronouns (they/them)?\n\nJules" },
      { from: "Agent", out: true, time: "Yesterday 15:13", body: "Hi Jules,\n\nDone. Your badge will show they/them under your name." },
    ],
  },
  {
    id: "h4", type: "attendees", ev: "md", needs: false, kind: "chat", obj: "bus", title: "Airport shuttle times",
    from: "Ben Carver", fromRole: "Attendee", time: "3 h", how: "Answered from the travel guide",
    messages: [
      { from: "Ben Carver", to: "Meridian Days team", time: "07:15", body: "Hello, I land at 11:40 on the first day. Is there a shuttle I can catch?\n\nBen" },
      { from: "Agent", out: true, time: "07:16", body: "Hi Ben,\n\nYes. Shuttles leave arrivals every 30 minutes from 09:00 to 15:00, so you'll catch the 12:00. Look for the Meridian sign by exit B." },
    ],
  },
  {
    id: "c2", type: "contracts", ev: "md", needs: false, kind: "notice", obj: "contract", title: "Florist agreement signed", owner: "Noa",
    from: "Petal & Stem", fromRole: "Supplier", time: "Yesterday",
    messages: [
      { from: "Ines Duarte, Petal & Stem", to: "Meridian Days team", time: "Yesterday 17:02", attach: ["Signed_agreement_Petal_Stem.pdf"],
        body: "Hi Sam,\n\nSigned copy attached. We'll be in touch two weeks out to confirm the table count.\n\nInes Duarte\nPetal & Stem" },
    ],
  },
  {
    id: "h5", type: "attendees", ev: "cs", needs: false, kind: "chat", obj: "door", title: "Late check-in arranged",
    from: "Marta Novak", fromRole: "Attendee", time: "Yesterday", how: "Arranged with the lodge",
    messages: [
      { from: "Marta Novak", to: "Cascade Retreat team", time: "Yesterday 11:20", body: "Hi, my flight gets in late and I won't reach the lodge until around 01:00. Is that OK?\n\nMarta" },
      { from: "Agent", out: true, time: "Yesterday 11:22", body: "Hi Marta,\n\nNo problem. I've let the lodge know, and the night manager will have your key ready at the front desk." },
    ],
  },
];

const TYPES = [
  { id: "attendees", name: "Attendee requests", short: "Attendees", icon: "user" },
  { id: "suppliers", name: "Suppliers", icon: "building" },
  { id: "contracts", name: "Contracts", icon: "contract" },
  { id: "payments", name: "Payments", icon: "dollar" },
  { id: "registrations", name: "Registrations", icon: "ticket" },
];
const HANDLERS = [
  { id: "me", name: "Me", who: "me" },
  { id: "agent", name: "Agent", who: "agent" },
  { id: "Noa", name: "Noa", who: "Noa" },
  { id: "Theo", name: "Theo", who: "Theo" },
];
const URGENCY = [
  { id: "urgent", name: "Urgent", icon: "alertCircle" },
  { id: "week", name: "This week", icon: "calendar" },
  { id: "later", name: "Later", icon: "clock" },
];
const UPDATES_EXTRA = 161; // older updates not listed in the prototype

// ------------------------------------------------------------------ state
const state = {
  setup: new URLSearchParams(location.search).has("live") ? null : "empty", // "empty" | "guide" | null (live)
  chatMenu: false, chatView: "setup", chatWide: false, newChat: null, newSeen: 0, guideStage: "inbox", inboxConnected: false, paused: false, revealing: false, reveal: 0, guideChat: [], guideReplies: [], guideTyping: false, guideMsg: "", docsAdded: false, reading: false,
  view: "needs",
  sel: "a1",
  ev: "all", // event filter
  type: "all", // type filter
  urg: "all", // urgency filter
  by: "all", // who's handling it
  inbox: "all", // which inbox it came in on
  q: null, // search text; null = search closed
  chat: [], // questions asked in Today so far
  menu: null, // 'ev' | 'type'
  settings: false, // "What comes to you" open in the right pane
  more: false, // thread More menu open
  topics: [
    { id: "health", name: "Dietary notes and access facts", where: "me" },
    { id: "money", name: "Money or anything final", where: "me" },
    { id: "unsure", name: "Upset guests, close deadlines", where: "me" },
    { id: "new", name: "New kinds of request", where: "me" },
    { id: "docs", name: "Answers in your event docs", where: "agent" },
    { id: "cascade", name: "Cascade Retreat attendees", where: "Theo" },
    { id: "parking", name: "Parking and charging", where: "agent" },
    { id: "airport", name: "Airport pickups", where: "Theo" },
    { id: "badges", name: "Badge changes", where: "agent" },
    { id: "late", name: "Late check-ins", where: "Theo" },
    { id: "wifi", name: "Old venue Wi-Fi", where: "agent" },
  ],
  showAll: false,
  holdAll: false, // "Send everything to me": a temporary rule over all the others
  stopLike: {}, // correcting a reply can also bring emails like it to you
  // Where emails arrive. Anything that needs a person goes to the inbox's owner, unless a rule names someone
  inboxes: [
    { id: "i1", addr: "events@tidewater.co", ev: ["fw", "md"], owners: ["me", "Noa"] },
    { id: "i2", addr: "cascade@tidewater.co", ev: ["cs"], owners: ["Theo"] },
    { id: "i3", addr: "suppliers@tidewater.co", ev: ["fw", "md", "cs"], owners: ["Noa"] },
  ],
  access: [
    { id: "email", name: "Email", sub: "Replies from your inboxes", icon: "mail", can: "act" },
    { id: "regs", name: "Registrations", sub: "Names, badges and dietary needs", icon: "ticket", can: "act" },
    { id: "payments", name: "Payments", sub: "Charges, refunds and invoices", icon: "dollar", can: "act" },
    { id: "hotel", name: "Hotel block", sub: "Rooms and rooming lists", icon: "building", can: "read" },
    { id: "contracts", name: "Contracts", sub: "Signed supplier agreements", icon: "contract", can: "read" },
    { id: "agenda", name: "Agenda", sub: "Sessions, rooms and speakers", icon: "calendar", can: "read" },
  ],
  limits: [
    { id: "L-safety", name: "Promises about safety", sub: "Allergies, medical needs and emergencies", where: "me", locked: "Always a person, never the agent" },
    { id: "L-refund", name: "Refunds", where: "me" },
    { id: "L-pay", name: "Payments over $1,000", where: "me" },
    { id: "L-contracts", name: "Contract changes", where: "me" },
    { id: "L-agenda", name: "Agenda changes", where: "me" },
  ],
  newLimit: null, // an action being added by hand: { name, where, group }
  test: null, // null | "running" | "done"
  testFilter: "diff", testOpen: null, testDraft: {}, testEdit: null, testChats: {}, testMine: [], learned: {}, testMode: "email", testMsg: "", testFix: {},
  testBanner: false, changes: 0, lastSig: null,
  briefTab: "know", briefEv: "fw", briefEvMenu: false, gapOpen: null, gapDraft: "", gapAnswers: {}, payLimit: "1,000",
  suggestions: [
    { id: "sg1", kind: "earn", ids: ["health"], name: "Dietary questions", where: "agent", why: "You approved my last 12 dietary drafts without changing them. Allergies still come to you." },
    { id: "sg2", kind: "tighten", ids: ["parking"], name: "Parking and charging", why: "You corrected 2 of my last 9 parking replies this week." },
    { id: "sg3", kind: "merge", ids: ["cascade", "airport", "late"], name: "Travel and arrivals", where: "Theo", why: "Cascade Retreat attendees, Airport pickups and Late check-ins all go to Theo." },
    { id: "sg4", kind: "remove", ids: ["wifi"], why: "No message has matched it in 30 days." },
  ],
  newRule: null, // a rule being added by hand: { name, where }
  elseOpen: false, // "Everything else" expanded to show the agent's instructions
  prompt: "Handle it myself when the answer is in your event docs and I'm confident it's right.\n\nBring it to you when I'd be guessing, when someone sounds upset or confused, or when a wrong answer could embarrass the event.\n\nKeep replies short and warm, in the event's voice, and say what I did.",
  topicMenu: null, // rule id whose action menu is open
  renaming: null, // rule id whose topic is being renamed
  aiBar: false, // side chat open: "rules" | "prompt"
  aiChat: { rules: [], prompt: [], know: [], can: [] },
  aiNote: "", // what the last AI edit changed
  flash: null, // topic id just moved or added
  checked: {}, // handled threads you've reviewed: id -> "checked" | "corrected"
  correcting: null, // id of a handled thread you're correcting
  choice: Object.fromEntries(Object.entries(RESPONSES).map(([id, r]) => [id, r.pick])),
  drafts: Object.fromEntries(Object.entries(RESPONSES).flatMap(([id, r]) => ["approve", "decline", "ask"].map((o) => [`${id}:${o}`, r[o].draft]))),
};
const revealOrder = () => [...ITEMS].sort((a, b) => recency(b) - recency(a));
const live = () => (state.revealing ? revealOrder().slice(0, state.reveal) : ITEMS);
const needs = () => live().filter((c) => c.needs);
const updates = () => live().filter((c) => !c.needs);
const evName = (id) => EVENTS.find((e) => e.id === id).name;
const matches = (c) => {
  const q = (state.q || "").trim().toLowerCase();
  if (!q) return true;
  return [c.title, c.from, c.fromRole, evName(c.ev), ...c.messages.map((m) => m.from + " " + m.body)].join(" ").toLowerCase().includes(q);
};
// Which inbox an email came in on: supplier mail has its own inbox, Cascade Retreat has its own, the rest share events@
const inboxOf = (c) => (["suppliers", "contracts", "payments"].includes(c.type) ? "i3" : c.ev === "cs" ? "i2" : "i1");
const INBOX_OPTS = () => state.inboxes.map((b) => ({ id: b.id, name: b.addr, icon: "mail" }));
const inFilters = (c) => matches(c) && (state.ev === "all" || c.ev === state.ev) && (state.type === "all" || c.type === state.type) && (state.urg === "all" || c.urg === state.urg) && (state.by === "all" || owner(c) === state.by) && (state.inbox === "all" || inboxOf(c) === state.inbox);
// newest first: "Just now", then today's clock times, then Yesterday, then older days
const recency = (c) => {
  const t = c.messages[c.messages.length - 1].time;
  if (t === "Just now") return 3000;
  const m = /^(\d{2}):(\d{2})$/.exec(t);
  if (m) return 2000 + +m[1] * 60 + +m[2];
  const y = /^Yesterday (\d{2}):(\d{2})$/.exec(t);
  if (y) return 1000 + +y[1] * 60 + +y[2];
  return 0;
};
const inProgress = () => live().filter((c) => (c.waiting || c.delegated) && !c.needs);
const byDeadline = (a, b) => (a.dueRank || 99) - (b.dueRank || 99) || recency(b) - recency(a);
const visible = () => (state.view === "needs" ? live().filter((c) => c.needs || c.id === state.settled) : state.view === "progress" ? inProgress() : live()).filter(inFilters).sort(state.view === "needs" ? byDeadline : (a, b) => recency(b) - recency(a));

// ------------------------------------------------------------------ views
function nav() {
  const item = (ic, label) => `<button class="nav-item ${ic === "chat" && state.aiBar === "guide" ? "on" : ""}" ${ic === "chat" ? 'data-navchat="1"' : ""}>${icon(ic)}<span>${label}</span></button>`;
  return `
  <nav class="nav">
    <div class="nav-top">
      <svg viewBox="44 42 104 114" width="20" height="22" aria-label="Planned" role="img"><path d="M55 100 C 66 88, 76 72, 82 60 C 86 52, 96 51, 99 57 C 101 62, 98 70, 95 76 L 66 131 C 62 140, 66 146, 73 145 C 80 144, 86 135, 89 128 L 103 92 C 108 80, 120 76, 128 79 C 140 84, 140 108, 130 118 C 122 126, 112 129, 106 130" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <div class="tools">${icon("grid").replace("<svg", '<svg width="16" height="16"')}${icon("panel").replace("<svg", '<svg width="16" height="16"')}</div>
    </div>
    <button class="ws"><span class="ws-swatch"></span><span style="flex:1;min-width:0;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Fernway Forum</span>${icon("chevdown").replace("<svg", '<svg width="14" height="14" style="color:var(--text-subtle)"')}</button>
    <div class="nav-scroll">
      ${item("home", "Overview")}${item("chat", "Chat")}
      <div class="nav-group"><div class="nav-label">Sourcing</div>${item("file", "Event brief")}${item("store", "Marketplace")}${item("users", "Suppliers")}${item("columns", "Proposal")}${item("contract", "Contracts")}${item("dollar", "Payments")}</div>
      <div class="nav-group"><div class="nav-label">Planner tools</div>${item("pin", "Where to meet")}${item("list", "Checklist")}${item("calendar", "Agenda")}</div>
      <div class="nav-group"><div class="nav-label">Attendee management</div>${item("grid", "Dashboard")}${item("user", "Attendees")}${item("mails", "Invites & reminders")}</div>
      <div class="nav-group"><div class="nav-label">Configurations</div>${item("palette", "Branding")}${item("globe", "Event site")}</div>
    </div>
    <div class="nav-foot">
      <span class="me"><img class="pic photo" src="avatars/sam.jpg" alt="Sam"></span>
      <button class="inbox-btn"><span class="ib-ic">${icon("inbox")}${!state.setup && needs().length ? '<span class="dot"></span>' : ""}</span>Inbox</button>
    </div>
  </nav>`;
}

function preview(c) {
  const last = c.messages[c.messages.length - 1];
  // skip the greeting line so the preview shows what the email is about
  const text = last.body.replace(/^(hi|hello|hey|dear)\b[^\n]*\n+/i, "").replace(/\s+/g, " ");
  return (last.out ? (last.from === "You" || last.approved ? "You: " : drafting(c) ? "Draft: " : "Agent: ") : "") + text;
}

// Row time from the latest message: today as a 24-hour clock time (ISO 8601), then "Yesterday", then the day
function rowTime(c) {
  const t = c.messages[c.messages.length - 1].time;
  if (/^\d{2}:\d{2}$/.test(t)) return t;
  if (t === "Just now") return "Now";
  return t.split(" ")[0];
}

// Deadline text for open items; within 24 h gets the warm accent
const dueTag = (c) => c.due && c.needs ? `<span class="due ${c.dueSoon ? "soon" : ""}">${esc(c.due)}</span>` : "";

// Who has picked a thread up: the planner it needs, a teammate a rule sends it to, or the agent
function owner(c) {
  if (c.owner) return c.owner;
  if (c.needs) return "me";
  if (c.ev === "cs" && c.type === "attendees") return "Theo"; // the Cascade Retreat rule
  return "agent";
}
const OWNER_NAME = { me: "Sam", agent: "Agent", Noa: "Noa", Theo: "Theo" };
const ownerTag = (c) => { const k = owner(c); return `<span class="row-owner">${who(k)}<span>${OWNER_NAME[k]}</span></span>`; };

function row(c) {
  return `
    <button class="row ${state.sel === c.id && !state.settings ? "on" : ""} ${state.settled === c.id && state.view === "needs" ? "settled" : ""} ${state.revealing && revealOrder()[state.reveal - 1] === c ? "row-in" : ""}" data-sel="${c.id}">
      ${face(c)}
      <span class="row-body">
        <span class="row-top"><span class="row-name">${esc(c.title)}</span>${state.view === "needs" && c.needs && c.dueShort ? `<span class="row-time due ${c.dueSoon ? "soon" : ""}">${esc(c.dueShort)}</span>` : `<span class="row-time">${esc(rowTime(c))}</span>`}</span>
        <span class="row-line2">${c.waiting && !c.needs && !drafting(c) ? `<span class="row-text row-waiting">Waiting on ${esc(c.waiting.on)}</span>` : `<span class="row-text">${esc(c.needs && c.why ? c.why : preview(c))}</span>`}${state.settled === c.id && state.view === "needs" ? `<span class="row-meta">${icon("check")}${c.sentByYou ? "Sent" : "Done"}</span>` : ""}${state.checked[c.id] && state.settled !== c.id ? `<span class="row-meta">${state.checked[c.id] === "corrected" ? "Corrected" : "Checked"}</span>` : ""}${drafting(c) ? `<span class="row-owner">${who("agent")}<span>${OWNER_NAME.agent}</span></span>` : state.view !== "needs" ? ownerTag(c) : ""}</span>
      </span>
    </button>`;
}

// An option's mark: its icon, or the event's colour swatch
const mark = (o) => (o.who ? who(o.who) : o.swatch ? `<span class="mi-swatch" style="background:${o.swatch}"></span>` : icon(o.icon));

function setupStatus() {
  const ready = ["test", "live"].includes(state.guideStage);
  if (ready) return `<div class="list-empty setup-empty"><span class="agent-orb look-right"></span><b>Ready to start</b>Your agent starts in draft mode, so nothing goes out until you send it.<button class="btn btn-primary" data-guide="live">Start in draft mode</button><button class="link-btn" data-setup="start">Back to setup</button></div>`;
  if (state.inboxConnected) return `<div class="list-empty setup-empty"><span class="agent-orb look-right"></span><b>Inbox connected</b>events@tidewater.co is connected. Finish setup and your agent will start on new emails.<button class="btn btn-outline" data-setup="start">Continue setup</button></div>`;
  const ghost = [[58, 80], [44, 66], [52, 74], [38, 70], [48, 62], [56, 78], [42, 68]].map(([t, p]) => `<div class="ghost-row"><span class="g-pic"></span><span class="g-lines"><span class="g-top"><span style="width:${t}%"></span><span class="g-time"></span></span><span style="width:${p}%"></span></span></div>`).join("");
  return `<div class="ghost-wrap"><div class="ghost-list">${ghost}</div><div class="ghost-note"><span class="g-icon">${icon("inbox")}</span><b>No emails yet</b><span>Your event emails show up here once your agent is set up.</span></div></div>`;
}
function list() {
  if (state.setup) return `
  <section class="list">
    <div class="list-head"><div class="list-title-row"><div class="list-title"><span class="title-ic">${icon("inbox")}</span>Inbox</div><span class="grow-sp"></span></div></div>
    <div class="rows">${setupStatus()}</div>
  </section>`;
  const filtered = state.ev !== "all" || state.type !== "all" || state.urg !== "all" || state.by !== "all" || state.inbox !== "all";
  const searching = !!(state.q || "").trim();
  const VIEWS = { needs: ["Needs you", needs().filter(inFilters).length], progress: ["In progress", inProgress().filter(inFilters).length], all: ["All", live().filter(inFilters).length + (filtered || searching || state.revealing ? 0 : UPDATES_EXTRA)] };
  const items = visible();
  const opt = (key, o) => `<button class="menu-item" data-${key}="${o.id}"><span class="mi-ic">${mark(o)}</span><span>${esc(o.name)}</span>${state[key] === o.id ? icon("check") : '<span style="width:14px"></span>'}</button>`;
  // Two levels: a short list of filter types, each opening its own options
  const CATS = [
    ["urg", "Urgency", [{ id: "all", name: "Any urgency", icon: "hourglass" }, ...URGENCY]],
    ["ev", "Event", [{ id: "all", name: "All events", icon: "grid" }, ...EVENTS]],
    ["inbox", "Inbox", [{ id: "all", name: "All inboxes", icon: "mails" }, ...INBOX_OPTS()]],
    ["by", "Handled by", [{ id: "all", name: "Anyone", icon: "users" }, ...HANDLERS]],
    ["type", "Type", [{ id: "all", name: "All types", icon: "inbox" }, ...TYPES]],
  ];
  // Hovering a filter type opens its options beside it
  const menu = state.menu !== "filter" ? "" : `<div class="menu filter-menu">
      ${CATS.map(([k, label, opts]) => { const cur = opts.find((o) => o.id === state[k]); return `<div class="fcat-wrap"><button class="menu-item fcat" data-fcat="${k}"><span class="mi-ic">${mark(opts[0])}</span><span>${label}</span>${state[k] !== "all" ? `<span class="fcat-val">${esc(cur.short || cur.name)}</span>` : ""}${icon("chevron")}</button><div class="menu sub-menu">${opts.map((o) => opt(k, o)).join("")}</div></div>`; }).join("")}
      ${filtered ? `<div class="menu-sep"></div><button class="menu-item clear-item" data-clear="1"><span class="mi-ic">${icon("x")}</span><span>Clear filters</span></button>` : ""}
    </div>`;
  const active = [state.urg !== "all" && ["urg", URGENCY.find((u) => u.id === state.urg)], state.ev !== "all" && ["ev", EVENTS.find((e) => e.id === state.ev)], state.inbox !== "all" && ["inbox", INBOX_OPTS().find((o) => o.id === state.inbox)], state.by !== "all" && ["by", HANDLERS.find((h) => h.id === state.by)], state.type !== "all" && ["type", TYPES.find((t) => t.id === state.type)]].filter(Boolean);
  return `
  <section class="list">
    <div class="list-head">
      <div class="list-title-row">
        <div class="list-title"><span class="title-ic">${icon("inbox")}</span>Inbox</div>
        ${state.q === null
          ? `<span class="grow-sp"></span><button class="filter-btn" data-search="open" title="Search">${icon("search")}</button>`
          : `<label class="search ${state.searchOpening ? "opening" : ""}">${icon("search")}<input data-q value="${esc(state.q)}" placeholder="Search"><button data-search="close" title="Close search">${icon("x")}</button></label>`}
        <div class="ev-filter">
          <button class="filter-btn ${filtered ? "set" : ""}" data-menu="filter" title="Filter">${icon("filter")}</button>
          ${menu}
        </div>
        <button class="filter-btn ${state.settings ? "set" : ""}" data-settings="toggle" title="How the agent works">${icon("settings")}</button>
      </div>
      <div class="views">${Object.entries(VIEWS).map(([k, [l, n]]) => `<button class="pill ${state.view === k ? "on" : ""}" data-view="${k}">${l} <span class="n">${n}</span></button>`).join("")}</div>
      ${active.length ? `<div class="chips">${active.map(([k, o]) => `<button class="chip" data-remove="${k}" title="Remove ${esc(o.name)}"><span class="mi-ic">${mark(o)}</span><span class="chip-x">${icon("x")}</span><span class="chip-label">${esc(o.short || o.name)}</span></button>`).join("")}</div>` : ""}
    </div>
    ${state.holdAll ? `<div class="test-banner draft-strip ${document.querySelector(".draft-strip") ? "" : "appear"}"><span class="ds-ic">${icon("pencil")}</span><span class="ds-text"><b>Draft mode</b><span>Nothing sends without you</span></span><button class="btn btn-outline" data-draftmode="1">Change</button></div>` : ""}
    <div class="rows">${showToday() ? todayRow() : ""}${items.map(row).join("") || `<div class="list-empty">${state.view === "needs" ? (state.q ? "Nothing matches your search." : "Nothing needs you here.") : state.view === "progress" ? "Nothing in progress." : "Nothing here yet."}</div>`}</div>
  </section>`;
}

// Draft mode: a reply the agent would have sent waits for you instead
const drafting = (c) => state.holdAll && !state.setup && !c.needs && !c.sentByYou && !c.delegated && c.kind !== "notice" && c.messages.some((m) => m.out && m.from !== "You");
const lastAgentIdx = (c) => { for (let i = c.messages.length - 1; i >= 0; i--) if (c.messages[i].out && c.messages[i].from !== "You") return i; return -1; };
function message(m, draft) {
  return `
  <div class="msg ${m.out ? "out" : ""}">
    ${(m.out && m.from !== "You") || m.agent ? `<span class="avatar agent-orb ${m.out ? "look-left" : "look-right"}" title="Planned agent"></span>` : `<span class="avatar face-pic">${senderPic(m.from.split(",")[0].trim())}</span>`}
    <div class="card ${draft ? "draft" : ""}">
      ${m.out ? "" : `<div class="card-from">${esc(m.from)}</div><div class="card-to">${m.private ? esc(m.note || "Only you can see this") : `to ${esc(m.to)}`}</div><hr>`}
      <div class="card-body">${esc(m.body)}</div>
      ${m.why ? `<div class="card-why">${esc(m.why)}</div>` : ""}
      ${m.attach ? `<div class="attach">${m.attach.map((f) => `<span class="file">${icon("file")}${esc(f)}</span>`).join("")}</div>` : ""}
      ${m.private ? "" : m.meta ? `<div class="card-meta">${icon("flask")}<span>${esc(m.meta)}</span></div>` : `<div class="card-meta">${icon("mail")}${draft ? `<span>Draft, not sent</span>` : m.out ? `<span>${m.from === "You" ? "Sent by you" : m.approved ? (m.edited ? "Drafted by the agent, edited and sent by you" : "Drafted by the agent, sent by you") : "Sent by the agent"}</span>` : ""}${draft ? "" : `<span>${esc(m.time)}</span>`}</div>`}
    </div>
  </div>`;
}

function head(c) {
  return `
    <div class="thread-head">
      ${face(c)}
      <div style="flex:1;min-width:0"><div class="thread-title">${esc(c.title)}</div><div class="thread-sub"><span>${esc(evName(c.ev))}</span>${c.due && c.needs ? `<span class="due">${icon("clock")}${esc(c.due)}</span>` : ""}</div></div>
      <span class="more-wrap"><button class="icon-btn ${state.more ? "on" : ""}" data-more="1" title="More">${icon("more")}</button>${moreMenu(c)}</span>
    </div>`;
}

function draftComposer(c) {
  const key = c.id + ":agent", m = c.messages[lastAgentIdx(c)];
  const text = state.drafts[key] ?? m.body, fresh = c.messages.length === 1;
  return `<div class="composer-wrap"><div class="composer agent-draft">
      <div class="composer-top composer-label"><span class="agent-orb look-right draft-orb"></span>${fresh ? "New email" : "Draft reply"} to ${esc(contact(c))}</div>
      <textarea data-draft="${key}">${esc(text)}</textarea>
      ${m.attach ? `<div class="attach draft-attach">${m.attach.map((f) => `<span class="file">${icon("file")}${esc(f)}</span>`).join("")}</div>` : ""}
      <div class="composer-foot">
        <span class="draft-note">${icon("pencil")}Not sent. Edit it or send it as is.</span>
        <button class="btn btn-primary" data-senddraft="${c.id}" ${text.trim() ? "" : "disabled"}>Send</button>
      </div>
    </div></div>`;
}
function composer(c) {
  const r = RESPONSES[c.id];
  if (!r) return `<div class="composer-wrap"><div class="composer">
      <div class="composer-top composer-label">${icon("mail")} Email</div>
      <textarea data-draft="${c.id}:own" placeholder="Write your reply…">${esc(state.drafts[c.id + ":own"] || "")}</textarea>
      <div class="composer-foot" style="justify-content:flex-end">
        <button class="btn btn-primary" data-send="${c.id}" ${(state.drafts[c.id + ":own"] || "").trim() ? "" : "disabled"}>Send</button>
      </div>
    </div></div>`;
  const opt = state.choice[c.id];
  const key = opt ? `${c.id}:${opt}` : null;
  const text = key ? state.drafts[key] : "";
  return `<div class="composer-wrap"><div class="composer">
      <div class="composer-top composer-label">${icon("mail")} Email</div>
      <textarea data-draft="${key || ""}" ${key ? "" : "disabled"} placeholder="Pick a response below. I'll draft it for you.">${esc(text)}</textarea>
      <div class="composer-foot">
        <div class="responses">${["approve", "decline", "ask"].map((o) => `<button class="resp ${opt === o ? "on" : ""}" data-pick="${c.id}:${o}">${OPTION_LABELS[o]}</button>`).join("")}</div>
        <button class="btn btn-primary" data-send="${c.id}" ${text.trim() ? "" : "disabled"}>${esc((opt && r[opt].send) || "Send")}</button>
      </div>
    </div></div>`;
}

// ---------------- Today so far: the pulse, pinned at the top of the list
const HANDLED_TODAY = { fw: 26, md: 12, cs: 4 };
const HANDLED_KINDS = [["dietary questions", 11, "dietary"], ["shuttle times", 8, "shuttle"], ["EV charging", 6, "EV charging"], ["badge changes", 5, "badge"]];
const handledToday = () => Object.values(HANDLED_TODAY).reduce((a, b) => a + b, 0);

// Shelf life: the summary sits in Needs you until you've read it and moved on; it always stays in All
// Dismissed: it leaves Needs you, and stays in All like any email you've dealt with
const showToday = () => !window.NO_TODAY && !state.revealing && !state.q && state.by === "all" && state.inbox === "all" && (state.view === "all" || (state.view === "needs" && !state.todayDismissed));

function todayRow() {
  return `
    <button class="row ${state.sel === "today" && !state.settings ? "on" : ""}" data-sel="today">
      ${agentFace}
      <span class="row-body">
        <span class="row-top"><span class="row-name">Today so far</span><span class="row-time">10:30</span></span>
        <span class="row-text">${state.holdAll ? `${ITEMS.filter(drafting).length} drafts ready. ${needs().length} need you.` : state.live ? `The agent just started. ${needs().length} need you.` : `The agent handled ${handledToday()}. ${needs().length} need you.`}</span>
      </span>
    </button>`;
}

const NOTES = {
  a1: "I brought this to you because only a person can promise a meal is safe for someone with coeliac disease.\n\nI've already checked with Saltbox Kitchen: they can make sealed meals in a separate prep area for $55 each. The replies below are drafted with that in mind.",
  a2: "I brought this to you because refunds need your approval.\n\nI checked Payments: our checkout did charge her in Canadian dollars, so she was overcharged by CA$115.",
  p1: "I brought this to you because Lena says my reply didn't work, and I've stopped replying here.\n\nShe's right. Transfers closed at midnight, 7 days before the event, and I didn't tell her the deadline was that night. I can reopen the transfer for Owen in Registrations if you'd like to make an exception.",
  n1: "I brought this to you because contract changes always need your approval.\n\nI compared it with the signed version. The only change is the second screen and projector for the breakout room, +$640.",
  s1: "I brought this to you because moving guests between hotels needs your call.\n\nRosa needs an answer by noon tomorrow. The Quayline has the same room types, and the car between hotels is included.",
  a3: "I brought this to you because agenda changes are yours to decide.\n\nThe 15:30 slot on Day 1 is free in the same room, so moving her wouldn't affect anyone else.",
  n2: "I brought this to you because payments over your $1,000 limit need you.\n\nThe amount matches the 50% deposit in the signed agreement.",
};
// What the agent changes after a reply it got wrong
const LESSON = { p1: "Sent. I'll mention transfer deadlines from now on." };
// Handing a thread to a teammate: the agent drafts what they need to know, you edit it
const HANDOVER = {
  a1: "Tomás has coeliac disease, so shared toasters and fryers are a problem. Saltbox Kitchen can make sealed meals in a separate prep area for $55 each. He needs a reply by tomorrow 14:00.",
  p1: "Lena asked to transfer her ticket to Owen. I said yes but didn't mention transfers closed that night, so the app blocked her. She's upset and Owen has booked his train.",
  a2: "Hannah was charged CA$615 instead of US$450. I checked Payments and she was overcharged by CA$115. The refund needs approving and she needs a reply today.",
  n1: "The AV supplier added a second screen and projector for the breakout room, +$640. Everything else matches the signed contract. It needs an OK by Friday.",
  s1: "Wharfside Hotel is 8 rooms short on the second night. Rosa can move 8 guests to their sister hotel, the Quayline, at the same rate, with a car between the two. She needs a yes or no by noon tomorrow.",
  a3: "Dr. Leila Haddad has to leave by lunch on Day 2 and asked to move her talk. The 15:30 slot on Day 1 is free in the same room, so no one else is affected.",
  n2: "The photographer's deposit is due Monday. It's over the $1,000 limit, and the amount matches the 50% deposit in the signed agreement.",
};
const handoverDraft = (c) => HANDOVER[c.id] || `${c.title}.${c.waiting ? ` Waiting on ${c.waiting.on} since ${c.waiting.since}.` : c.how ? ` ${c.how}.` : ""}`;
const handoverNote = (c) => c.delegated && c.handover ? `<div class="handover-note"><div class="hn-head">${who(c.delegated)}<b>Handed to ${OWNER_NAME[c.delegated]}</b><span>From Sam, just now</span></div><div class="hn-body">${esc(c.handover)}</div></div>` : "";

// Reviewing handled work: a drafted correction per reply, and what the agent changes next time
const CORRECTIONS = {
  h1: { draft: "Hi Noor,\n\nA quick correction to my last email: vegan breakfasts need to be ordered the day before. I've ordered yours for every morning of the event, so there's nothing for you to do.\n\nFernway Forum team", learn: "Once you send this, I'll add the order-ahead rule to the catering plan and use it in future replies.\n\nI've told 3 other guests the same thing. I'll send them this correction too." },
  h2: { draft: "Hi Jordan,\n\nA quick correction to my last email: the chargers are on level P2 of the venue car park, not P1. Sorry for the mix-up.\n\nFernway Forum team", learn: "Once you send this, I'll update the venue guide to say level P2 and use that in future replies.\n\nI've told 5 other guests P1. I'll send them this correction too." },
  h3: { draft: "Hi Jules,\n\nA quick correction to my last email: badges are printed a week before the event, so your pronouns will be on the badge you collect at check-in. They're in the event app already.\n\nFernway Forum team", learn: "Once you send this, I'll mention the print date whenever someone asks for a badge change." },
  h4: { draft: "Hi Ben,\n\nA quick correction to my last email: on the first day shuttles leave every 45 minutes, so the next one after you land is at 12:15. Look for the Meridian sign by exit B.\n\nMeridian Days team", learn: "Once you send this, I'll update the travel guide with the first-day timetable and use it in future replies.\n\nI've told 7 other guests the old times. I'll send them this correction too." },
  h5: { draft: "Hi Marta,\n\nA quick correction to my last email: the front desk closes at midnight, so your key will be in a lockbox by the main door. We'll text you the code on the day.\n\nCascade Retreat team", learn: "Once you send this, I'll note the lodge's front desk hours and check them before arranging a late check-in." },
};
const learnFor = (c) => state.correcting === c.id && CORRECTIONS[c.id] ? message({ from: "Planned agent", body: CORRECTIONS[c.id].learn, agent: true, private: true }) : "";

const noteFor = (c) => {
  if (!NOTES[c.id] || !c.needs) return "";
  let html = message({ from: "Planned agent", body: NOTES[c.id], agent: true, private: true });
  const why = (NOTES[c.id].match(/because ([^.]+)\./) || [])[1];
  if (why && NOTE_LIMIT[c.id]) html = html.replace(esc(why), `<span class="inline-link" role="button" tabindex="0" data-limit="${NOTE_LIMIT[c.id]}">${esc(why)}</span>`);
  return html;
};
// "Answered from the venue guide" links to that doc in the brief
const howHtml = (c) => {
  const m = (c.how || "").match(/^(Answered from )the (.+)$/);
  const doc = m && (KNOW[c.ev]?.docs || []).find(([, name]) => name.toLowerCase() === m[2].toLowerCase());
  return doc ? `${m[1]}<span class="inline-link" role="button" tabindex="0" data-doc="${c.ev}:${doc[0]}">the ${esc(m[2])}</span>` : esc(c.how);
};

const QUICK = ["What's urgent?", "What's waiting?", "What needs me?"];
const nowTime = () => "10:3" + Math.min(9, 1 + state.chat.length);
const listLines = (items, fmt) => items.map((c) => "  " + fmt(c)).join("\n");

// Scripted from the prototype's own data. Returns the reply and, where useful, steers the list.
function answer(q) {
  const t = q.toLowerCase();
  const evHit = EVENTS.find((e) => t.includes(e.name.split(" ")[0].toLowerCase()));
  if (/urgent|asap|first|priority/.test(t)) {
    const u = needs().filter((c) => c.urg === "urgent");
    return { text: `${u.length} ${u.length === 1 ? "thing is" : "things are"} urgent:\n\n${listLines(u, (c) => `${c.title}, ${evName(c.ev)}`)}\n\nI've filtered your list to these.`, go: () => { state.view = "needs"; state.urg = "urgent"; state.ev = "all"; state.type = "all"; } };
  }
  if (/wait|stuck|progress|chas/.test(t)) {
    const w = inProgress();
    return { text: `${w.length} ${w.length === 1 ? "thread is" : "threads are"} waiting on someone:\n\n${listLines(w, (c) => `${c.title}, waiting on ${c.waiting.on}`)}\n\nI'll follow up on each and bring anything to you that gets close to a deadline.`, go: () => { state.view = "progress"; state.urg = "all"; state.ev = "all"; state.type = "all"; state.by = "all"; state.inbox = "all"; } };
  }
  if (evHit) {
    const n = needs().filter((c) => c.ev === evHit.id), w = inProgress().filter((c) => c.ev === evHit.id);
    return { text: `${evHit.name} is ${evHit.when}. ${n.length ? `${n.length} ${n.length === 1 ? "thing needs" : "things need"} you:\n\n${listLines(n, (c) => c.title)}\n\n` : "Nothing needs you there. "}${w.length} ${w.length === 1 ? "is" : "are"} waiting on someone, and I've handled ${HANDLED_TODAY[evHit.id]} today.${n.length ? "\n\nI've filtered your list to this event." : ""}`, go: n.length ? () => { state.view = "needs"; state.ev = evHit.id; state.urg = "all"; state.type = "all"; state.by = "all"; state.inbox = "all"; } : null };
  }
  if (/supplier|vendor|hotel|caterer/.test(t)) {
    const sp = ITEMS.filter((c) => (c.needs || c.waiting) && (c.type === "suppliers" || c.type === "contracts" || c.type === "payments"));
    return { text: `Here's what's open with suppliers:\n\n${listLines(sp, (c) => `${c.title} (${c.needs ? "needs you" : "waiting on " + c.waiting.on})`)}`, go: null };
  }
  if (/handled|did you|done/.test(t)) {
    return { text: `I've handled ${handledToday()} conversations since 08:00, mostly ${HANDLED_KINDS.map(([k, n]) => `${k} (${n})`).join(", ")}. They're all in All if you want to check any.`, go: null };
  }
  if (/need|me|look/.test(t)) {
    const n = needs();
    return { text: `${n.length} ${n.length === 1 ? "thing needs" : "things need"} you, newest first:\n\n${listLines([...n].sort((a, b) => recency(b) - recency(a)), (c) => `${c.title}, ${evName(c.ev)}`)}`, go: () => { state.view = "needs"; state.urg = "all"; state.ev = "all"; state.type = "all"; state.by = "all"; state.inbox = "all"; } };
  }
  return { text: "I can't answer that one in this prototype yet. Try asking what's urgent, what's waiting, or about one of your events.", go: null };
}

function ask(q) {
  q = q.trim();
  if (!q) return;
  state.chat.push({ from: "You", out: true, body: q, time: nowTime() });
  const a = answer(q);
  state.chat.push({ from: "Planned agent", to: "you", body: a.text, time: nowTime(), agent: true });
  if (a.go) a.go();
  state.drafts["today:ask"] = "";
  state.sel = "today";
}

function todayDetail() {
  // A plain, human note. No blocks or links; the button below takes you to what needs you.
  const byEvent = EVENTS.map((e) => [e.name, needs().filter((c) => c.ev === e.id).length]).filter(([, n]) => n);
  const split = byEvent.map(([name, n]) => `${n} for ${name}`);
  const splitText = split.length > 1 ? split.slice(0, -1).join(", ") + " and " + split.at(-1) : split[0] || "";
  const n = needs().length, w = inProgress().length;
  const body = state.live ? `Hi Sam,

I'm up and running on events@tidewater.co. I sorted ${ITEMS.length} new emails: ${n ? `${n} ${n === 1 ? "needs" : "need"} you (${splitText})` : "none need you"}, and ${w} ${w === 1 ? "is" : "are"} waiting on suppliers or guests.

I answered the rest from your docs. Open any of them to see what I said and why.

Planned agent` : `Hi Sam,

A steady morning. ${n ? `${n} ${n === 1 ? "thing needs" : "things need"} you: ${splitText}.` : "Nothing needs you right now."}
${w} ${w === 1 ? "is" : "are"} waiting on suppliers or guests.

I handled ${handledToday()} others, mostly shuttle times and badge changes.${needs().some((c) => c.pushback) ? " One of my replies didn't work for a guest, so I've brought it to you." : ""}${state.suggestions.find((g) => g.id === "sg1") ? `

One thing: you've approved my last 12 dietary drafts without changing them. If you'd like, I can send those myself. It's under Suggested in How the agent works.` : ""}

Planned agent`;
  return `
  <section class="thread">
    <div class="thread-head">
      ${agentFace}
      <div style="flex:1;min-width:0"><div class="thread-title">Today so far</div><div class="thread-sub">All events</div></div>
      ${state.todayDismissed ? "" : `<button class="btn btn-outline head-btn" data-todaydismiss="1" title="Remove from Needs you">${icon("check")}Dismiss</button>`}
      <button class="icon-btn" title="More">${icon("more")}</button>
    </div>
    <div class="messages">${message({ from: "Planned agent", to: "you", body, time: "10:30", agent: true })}${state.chat.map(message).join("")}</div>
    <div class="composer-wrap"><div class="composer">
      <div class="composer-top composer-label"><span class="agent-orb small look-right"></span> Ask the agent</div>
      <textarea data-draft="today:ask" placeholder="Ask about your events, or what to look at next">${esc(state.drafts["today:ask"] || "")}</textarea>
      <div class="composer-foot">
        <div class="responses">${QUICK.map((q) => `<button class="resp" data-ask="${esc(q)}">${esc(q)}</button>`).join("")}</div>
        <button class="btn btn-primary" data-send="today" ${(state.drafts["today:ask"] || "").trim() ? "" : "disabled"}>Ask</button>
      </div>
    </div></div>
  </section>`;
}

// ---------------- How your inbox is sorted: simple IF / THEN rules, with the agent's judgment as ELSE
const WHERE = [["me", "Send to Sam", "users"], ["Noa", "Send to Noa", "user"], ["Theo", "Send to Theo", "user"], ["agent", "Handle it", null]];
const OBJ_FOR = [[/diet|food|meal|dinner|lunch|breakfast|allerg/, "food"], [/hotel|room|check-?in|lodge/, "door"], [/shuttle|bus|transfer|airport/, "bus"], [/car|parking|charg/, "car"], [/badge|name tag/, "badge"], [/speaker|session|talk|agenda/, "mic"], [/refund|invoice|deposit|pay/, "receipt"], [/contract|agreement/, "contract"], [/ticket|registr/, "ticket"], [/drink|bar|wine/, "glass"]];
const objFor = (t) => (OBJ_FOR.find(([re]) => re.test(t.toLowerCase())) || [0, "clipboard"])[1];
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const actionOf = (k) => WHERE.find((w) => w[0] === k);

// Scripted reading of a plain-language change: which topic, where it goes, until when
function readInstruction(text) {
  const t = text.trim().replace(/\.$/, "");
  const until = (t.match(/ until (\d{4}-\d{2}-\d{2})/) || [])[1] || "";
  const core = t.replace(/ until .+$/, "");
  let m, where = "me", name = core;
  if ((m = core.match(/^(Noa|Theo) (?:should |can )?(?:looks? after|handles?|takes?|gets?) (.+)$/i))) { where = cap(m[1].toLowerCase()); name = m[2]; }
  else if ((m = core.match(/^(.+?) (?:should )?(?:goes? |go )?to (Noa|Theo)$/i)) || (m = core.match(/^send (.+?) to (Noa|Theo)$/i))) { where = cap(m[2].toLowerCase()); name = m[1]; }
  else if ((m = core.match(/^(.+?) (?:should )?(?:comes? |goes? )?to me$/i)) || (m = core.match(/^(?:bring me|show me|ask me about) (.+)$/i))) name = m[1];
  else if ((m = core.match(/^(.+?) (?:can be handled without me|don't need me)$/i)) || (m = core.match(/^(?:you can |please )?(?:handle|answer) (.+?)(?: yourself| without me)?$/i))) { where = "agent"; name = m[1]; }
  name = name.replace(/^(anything about|questions about|requests about|all) /i, "").replace(/ (questions|requests)$/i, "").trim();
  name = cap(name);
  return { name, where, until };
}
// Apply it: update the rule it matches, or add a new one
function applyInstruction(text) {
  const r = readInstruction(text);
  const key = r.name.toLowerCase().split(" ")[0];
  let t = state.topics.find((x) => !x.locked && x.name.toLowerCase().includes(key));
  const verb = t ? "Changed" : "Added";
  if (t) { t.where = r.where; t.until = r.until; }
  else { t = { id: "t" + Date.now(), name: r.name, obj: objFor(r.name), where: r.where, until: r.until }; state.topics.push(t); state.showAll = true; }
  state.flash = t.id;
  const goes = t.where === "me" ? "goes to Sam" : t.where === "agent" ? "is mine to handle" : `goes to ${t.where}`;
  return `${verb === "Added" ? "Done, I've added a rule." : "Done, I've updated the rule."} ${t.name} ${goes} from now on.`;
}

// Ideas in the Edit with AI box: tap one to fill it in
const AI_IDEAS = ["Shuttles to Theo", "VIPs to me", "Handle parking"];
const PROMPT_IDEAS = ["Ask me less", "More formal", "Flag VIPs"];
const PROMPT_ADD = {
  "ask me less": "Only bring things to you when I'm truly unsure. If you've approved something similar before, handle it.",
  "more formal": "Write in a more formal tone: full sentences, no exclamation marks.",
  "flag vips": "Always bring you anything from a speaker or VIP guest, even when I know the answer.",
};
// Scripted rewrite of the prompt: add the matching line, or the request as written
function editPrompt(v) {
  const add = PROMPT_ADD[v.trim().toLowerCase()] || cap(v.trim().replace(/\.?$/, "."));
  state.prompt = state.prompt.trim() + "\n\n" + add;
  state.promptFlash = true;
  setTimeout(() => { state.promptFlash = false; }, 1600);
  return `Done, I've added this to how I decide: “${add}”`;
}
// The side chat: you ask, the agent changes the rules (or its instructions) and says what it did
const aiModeFor = (tab) => (tab === "know" ? "know" : tab === "can" ? "can" : "rules");
const AI_MODES = {
  rules: { title: "Edit with AI", intro: () => "Tell me how you'd like your inbox sorted, and I'll update the rules.", ideas: AI_IDEAS, ph: "Like “Theo takes shuttle questions”" },
  prompt: { title: "Edit how I decide", intro: () => "Tell me how you'd like me to decide, and I'll update my instructions.", ideas: PROMPT_IDEAS, ph: "Like “Ask me less about refunds”" },
  know: { title: "Edit with AI", intro: () => `Tell me something I should know about ${evName(state.briefEv)}, and I'll use it from now on.`, ideas: ["Coaches use P2", "Kids go free", "Wi-Fi is free"], ph: "Like “Coaches park on level P2”" },
  can: { title: "Edit with AI", intro: () => "Tell me what I can change, and what I should only read.", ideas: ["Payments: read", "Edit agenda", "Edit hotels"], ph: "Like “Only read payments”" },
};
const lowerFirst = (t) => t.charAt(0).toLowerCase() + t.slice(1);
// "What I can do": move an action that matches, or add a new one
function applyLimit(text) {
  const t = text.trim().replace(/\.$/, "");
  let m, name, where;
  if ((m = t.match(/^ask (noa|theo|me|sam) (?:first )?(?:before|about) (.+)$/i))) { where = /noa|theo/i.test(m[1]) ? cap(m[1].toLowerCase()) : "me"; name = m[2]; }
  else ({ name, where } = readInstruction(t));
  const key = name.toLowerCase().split(" ")[0].replace(/(ing|s)$/, "");
  let l = state.limits.find((x) => x.name.toLowerCase().includes(key));
  if (l && l.locked && where === "agent") { state.flash = l.id; return "That one stays with a person. Only a person can promise someone is safe, so I'll always bring it to you."; }
  if (l) l.where = where;
  else { l = { id: "L-" + Date.now(), name: cap(name), where }; state.limits.push(l); }
  state.flash = l.id;
  return where === "agent" ? `Done. I'll handle ${lowerFirst(l.name)} without asking.` : `Done. ${l.name} go to ${where === "me" ? "Sam" : where} first.`;
}
// "What I can do": switch a connected system between act and read
function applyAccess(text) {
  const t = text.toLowerCase();
  const a = state.access.find((x) => t.includes(x.name.toLowerCase().split(" ")[0].replace(/s$/, "")));
  if (!a) return "I'm not connected to that yet. You can connect it from Integrations.";
  a.can = /read|view|only|look/.test(t) ? "read" : "act";
  state.flash = "acc:" + a.id;
  return a.can === "act" ? `Done. I can now make changes in ${a.name}.` : `Done. I'll only read ${a.name} from now on.`;
}
// "What I know": save it to the event's answers
function applyKnow() {
  const k = KNOW[state.briefEv];
  if (!k.docs.find(([id]) => id === "answers")) k.docs.push(["answers", "Your answers", 0]);
  state.flash = state.briefEv + ":answers";
  return `Done, I've added that to Your answers for ${evName(state.briefEv)}. I'll use it from now on.`;
}
function aiApply(v) {
  if (!state.aiBar) state.aiBar = aiModeFor(state.briefTab);
  const chat = state.aiChat[state.aiBar];
  chat.push({ you: true, text: v.trim() });
  const mode = state.aiBar;
  chat.push({ text: mode === "prompt" ? editPrompt(v) : mode === "know" ? applyKnow(v) : mode === "can" ? applyAccess(v) : applyInstruction(v) });
}
// Setup as a plain chat: the agent asks, you answer (or pick a suggested reply)
function guideSay(lines, replies = []) {
  state.guideReplies = []; state.guideTyping = true;
  lines.forEach((text, i) => setTimeout(() => {
    state.guideChat.push(typeof text === "string" ? { text } : text);
    if (i === lines.length - 1) { state.guideTyping = false; state.guideReplies = replies; }
    render();
  }, 500 + i * 800));
}
function openSetupTest() { state.test = "done"; state.testMode = "email"; state.guideStage = "live"; state.aiBar = false; state.guideReplies = []; setTimeout(() => document.querySelector("[data-testmsg]")?.focus()); }
function goLive() {
  state.setup = null; state.settings = false; state.test = null; state.aiBar = false; state.view = "all"; state.sel = null; state.live = true;
  state.holdAll = true; // start in draft mode: every reply waits for you
  state.revealing = true; state.reveal = 0;
  const tick = () => {
    state.reveal++;
    if (state.reveal >= ITEMS.length) { state.reveal = ITEMS.length; revealStep(); setTimeout(() => { state.revealing = false; state.view = "needs"; state.sel = window.NO_TODAY ? null : "today"; render(); }, 1100); return; }
    revealStep(); setTimeout(tick, 150);
  };
  setTimeout(tick, 900);
}
// While sorting, only the list and the progress text change, so the agent keeps moving and the bar glides
function revealStep() {
  const l = document.querySelector(".list"), v = document.querySelector(".reveal-view");
  if (!l || !v) return render();
  // Swap only the counts and the rows, so the header and the draft banner stay put instead of re-animating
  const t = document.createElement("div"); t.innerHTML = list();
  l.querySelector(".views").outerHTML = t.querySelector(".views").outerHTML;
  // Insert only the newly sorted rows; rows already shown keep their element, so their fade-in finishes
  const oldRows = l.querySelector(".rows"), newRows = t.querySelector(".rows"), fresh = [...newRows.querySelectorAll(":scope > [data-sel]")];
  if (!fresh.length) oldRows.outerHTML = newRows.outerHTML;
  else {
    oldRows.querySelectorAll(":scope > :not([data-sel])").forEach((e) => e.remove());
    const ids = new Set(fresh.map((n) => n.dataset.sel));
    oldRows.querySelectorAll(":scope > [data-sel]").forEach((o) => { if (!ids.has(o.dataset.sel)) o.remove(); });
    let prev = null;
    fresh.forEach((n) => {
      const o = oldRows.querySelector(`:scope > [data-sel="${n.dataset.sel}"]`);
      if (o) { prev = o; return; }
      if (prev) prev.after(n); else oldRows.prepend(n);
      prev = n;
    });
  }
  const n = state.reveal, total = ITEMS.length, need = live().filter((c) => c.needs).length;
  v.querySelector(".setup-title").textContent = "Sorting your inbox";
  v.querySelector(".empty-sub").textContent = `${n} of ${total} new emails sorted. ${need} need you so far.`;
  const bar = v.querySelector(".reveal-bar"); bar.classList.remove("wait");
  bar.querySelector("span").style.width = Math.round((n / total) * 100) + "%";
}
// Nothing open: say where things stand and offer the next email, instead of "pick something"
function nothingOpen() {
  const items = visible().filter((x) => x.id !== "today"), first = items[0], n = items.length, needsView = state.view === "needs";
  const title = !n ? (needsView ? "You're all caught up" : "Nothing here") : needsView ? `${n} email${n > 1 ? "s" : ""} need${n > 1 ? "" : "s"} you` : `${n} email${n > 1 ? "s" : ""}`;
  const sub = !n ? (needsView ? "The agent will bring you anything new." : "Try another view or filter.") : needsView ? "Start with the one at the top." : "Open one to see what the agent did.";
  return `
  <section class="thread">
    <div class="messages"><div class="test-empty nothing-open">
      <span class="agent-orb look-right alive"></span>
      <div class="setup-title">${title}</div>
      <div class="empty-sub">${sub}</div>
      ${first ? `<button class="btn btn-outline" data-sel="${first.id}">Open it</button>` : ""}
    </div></div>
  </section>`;
}
function revealDetail() {
  const n = state.reveal, total = ITEMS.length, need = live().filter((c) => c.needs).length;
  return `
  <section class="thread">
    <div class="messages"><div class="test-empty reveal-view">
      <span class="agent-orb look-right alive"></span>
      <div class="setup-title">${n ? "Sorting your inbox" : "Connecting to events@tidewater.co"}</div>
      <div class="empty-sub">${n ? `${n} of ${total} new emails sorted. ${need} need you so far.` : "Reading new emails from the last day."}</div>
      <div class="reveal-bar ${n ? "" : "wait"}"><span style="width:${Math.round((n / total) * 100)}%"></span></div>
    </div></div>
  </section>`;
}
function guideAddDocs() {
  if (state.chatView === "new") {
    state.newChat.push({ you: true, files: ["Speaker pack.pdf"] }); state.guideTyping = true;
    setTimeout(() => { state.guideTyping = false; state.newChat.push({ text: "Thanks, I've read it and added it to Context. I'll answer from it from now on." }); render(); }, 1200);
    return;
  }
  if (!state.inboxConnected) { state.guideChat.push({ you: true, files: ["Venue guide.pdf"] }); return guideSay(["Thanks. I'll hold on to that. Connect your events inbox above first, then we'll go through your docs."]); }
  if (state.docsAdded) { state.guideChat.push({ you: true, files: ["Speaker pack.pdf"] }); return guideSay(["Got it, I've added that to Context too."], state.guideReplies); }
  if (state.reading) return;
  state.guideChat.push({ you: true, files: state.staged && state.staged.length ? state.staged : ["Venue guide.pdf", "Catering plan.pdf", "Travel guide.pdf", "Refund policy.pdf"] }); state.staged = [];
  state.reading = true; state.guideReplies = []; state.guideTyping = true; state.briefTab = "know";
  setTimeout(() => {
    state.reading = false; state.docsAdded = true; state.guideTyping = false; render();
    askTools("Thanks, I've read all four.");
  }, 1600);
}
// After the docs: what they cover, then the next question, about what the agent can touch
function askTools(first, before = []) {
  state.guideStage = "tools";
  guideSay([...before, `${first} Between them they cover the venue, food, travel and refunds.`, "When someone asks something they don't cover, I'll bring it to you rather than guess. Those questions will build up under Gaps, so you can answer each one once.", "Next, what I can touch. I can make changes in email, registrations and payments, and only read the hotel block, contracts and agenda.", "Should I only read payments until you've seen how I work?"], ["Yes, only read them", "No, I can act"]);
  setTimeout(() => { if (state.guideStage === "tools" && state.briefTab === "know") { state.briefTab = "can"; render(); } }, 500 + 2 * 800);
}
// Uploading from the Docs card puts the files straight into Docs, without going through the chat
function uploadDocs() {
  if (state.reading || state.docsAdded) return;
  state.reading = true; state.staged = []; state.briefTab = "know";
  setTimeout(() => {
    state.reading = false; state.docsAdded = true; render();
    if (state.inboxConnected) askTools("I've read the four docs you uploaded.");
    else guideSay(["I've read the four docs you uploaded. Connect your events inbox above and we'll keep going."]);
  }, 1600);
}
function guideStart() {
  guideSay(["Hi Sam, I'm your inbox agent. I'll answer emails from attendees and suppliers, and bring you anything that needs a person.", "Let's get me set up. I'll ask a few questions as we go.", "First, where do attendees and suppliers email your team? Connect that inbox and I'll work from it, for all your events.", { card: "inbox" }]);
}
function guideConnect() {
  if (state.inboxConnected) return;
  state.inboxConnected = true; state.guideStage = "docs"; state.staged = ["Venue guide.pdf", "Catering plan.pdf", "Travel guide.pdf", "Refund policy.pdf"];
  const em = state.access.find((a) => a.id === "email"); if (em) em.sub = "Replies from your inboxes";
  if (state.docsAdded) { state.staged = []; return askTools("And I have your docs.", ["Connected. I can see 214 emails from the last 30 days. I'll learn from how your team answered them, but I'll only reply to new ones."]); }
  guideSay(["Connected. I can see 214 emails from the last 30 days. I'll learn from how your team answered them, but I'll only reply to new ones.", "Next, what do you usually send attendees before an event? I found these four in your sent emails. Send them over, or add others with the +."]);
}
function newChatAnswer(v) {
  state.newChat.push({ you: true, text: v.trim() }); state.guideTyping = true;
  setTimeout(() => { state.guideTyping = false; state.newChat.push({ text: askAgent(v) }); render(); }, 900);
}
function guideAnswer(v) {
  if (state.chatView === "new") return newChatAnswer(v);
  const t = v.toLowerCase(), st = state.guideStage;
  state.guideChat.push({ you: true, text: v.trim() });
  if (/\?\s*$/.test(v.trim())) return guideSay([guideReply(v)], state.guideReplies);
  if (st === "inbox") return guideSay(["Connect your events inbox above first, so I know where to work."]);
  if (st === "docs") {
    if (!state.docsAdded) return guideSay(["Add your docs with the + below first. Anything you'd send an attendee works."]);
    const said = [];
    if (/p2|park/.test(t)) {
      state.learned.park = "Hi there,\n\nCoaches can park on level P2 of the venue car park. There's no charge.\n\nBest,\nFernway Forum team";
      KNOW.fw.gaps = KNOW.fw.gaps.filter(([g]) => g !== "coach");
      if (!KNOW.fw.docs.find(([x]) => x === "answers")) KNOW.fw.docs.push(["answers", "Your answers", 0]);
      said.push("Got it. Coaches park on level P2. I'll send any questions about children to you.");
    } else said.push("Okay, I'll send those to you until there's an answer in your docs.");
    state.guideStage = "tools"; state.briefTab = "can";
    return guideSay([...said, "Next, what I can touch. I can make changes in email, registrations and payments, and only read the hotel block, contracts and agenda.", "Should I only read payments until you've seen how I work?"], ["Yes, only read them", "No, I can act"]);
  }
  if (st === "tools") {
    const p = state.access.find((x) => x.id === "payments");
    const ok = !/^no|act|change/.test(t) || /read/.test(t);
    if (ok && p) { p.can = "read"; state.flash = "acc:payments"; }
    state.guideStage = "rules"; state.briefTab = "decide";
    return guideSay([ok ? "Done. I'll only read payments for now." : "Okay, I'll keep making changes in payments.", "These always come to you first, whatever else I'd do: promises about safety, refunds, payments over $1,000, contract changes and agenda changes.", "Is there anything else you'd always want to see before I reply?"], ["Group bookings", "That's everything"]);
  }
  if (st === "rules") {
    const none = /that's|nothing|no\b|none|everything|all good/.test(t);
    if (!none) { const l = { id: "L-" + Date.now(), name: cap(v.trim().replace(/\.$/, "")), where: "me" }; state.limits.push(l); state.flash = l.id; }
    state.guideStage = "test";
    return guideSay([none ? "Good, we'll keep it to those." : `Added. ${cap(v.trim().replace(/\.$/, ""))} will come to you first.`, "Last thing: try me before I start. You can send me test emails, and nothing goes out.", { card: "test" }, "When you're happy, start me here. You can also start me from your inbox.", { card: "live" }]);
  }
  if (st === "test") {
    if (/skip|start|live/.test(t)) return goLive();
    return openSetupTest();
  }
  if (st === "live") {
    if (/start|ready|go|yes|happy|live/.test(t)) return goLive();
    return guideSay(["Take your time. Say the word when you're ready."], ["Start handling emails"]);
  }
}
// Answers about how the agent works, read from its current brief, so they stay true after you change a rule
const CHAT_IDEAS = ["What do you send to me?", "What can you change?", "What don't you know yet?", "Who else gets emails?"];
function listOf(xs) { return xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + " and " + xs[xs.length - 1]; }
function askAgent(v) {
  const t = v.toLowerCase();
  const low = (n) => (/^[A-Z]\w* [A-Z]/.test(n) ? n : n.charAt(0).toLowerCase() + n.slice(1)).replace(", ", " or ");
  const names = (xs, k) => xs.filter((x) => x.where === k).map((x) => low(x.name));
  const to = (k) => [...names(state.limits, k), ...names(state.topics, k)];
  const limitFor = (re) => state.limits.find((l) => re.test(l.name.toLowerCase()));
  const topicFor = (re) => state.topics.find((x) => re.test(x.name.toLowerCase()));
  const say = (x) => x.where === "agent" ? "I handle those on my own" : `I draft a reply and send it to ${x.where === "me" ? "you" : OWNER_NAME[x.where]}`;
  const k = KNOW.fw, docs = k.docs.map(([, n]) => n), gaps = k.gaps.map(([, n]) => n.toLowerCase());
  if (state.holdAll && /send|own|handle|rule/.test(t)) return "Right now I'm in draft mode, so nothing goes out on its own. Every reply waits for you to send it.";
  if (/refund/.test(t)) { const l = limitFor(/refund/); return `${l ? say(l).replace("those", "refunds") : "I handle refunds on my own"}. I can make the refund in Payments, but only once it's approved. Your Refund policy is where my answers about who qualifies come from.`; }
  if (/pay|invoice|deposit|\$/.test(t)) { const l = limitFor(/payment/); return `I can pay approved invoices. ${l ? `${l.name} go to ${OWNER_NAME[l.where] || "Sam"} first` : "There's no limit set right now"}, so a $2,150 deposit waits for a person.`; }
  if (/contract/.test(t)) return "I can read your signed supplier agreements but not change them. Any change to a contract comes to you with the new terms side by side.";
  if (/agenda|speaker|session|talk/.test(t)) return "I can read the agenda to answer questions, but I can't move sessions. Agenda changes come to you.";
  if (/hotel|room/.test(t)) return "I can read the hotel block and rooming lists, but not change them. If a hotel needs a decision, like moving guests, I bring it to you with the options.";
  if (/health|safety|allerg|medical|diet/.test(t)) return "I can share facts from your docs, like step-free access, and note dietary needs in Registrations. But anything that promises someone's safety, like an allergy or a medical need, always goes to a person.";
  if (/noa|theo|team|colleague|who else/.test(t)) {
    const one = (who) => { const r = to(who), boxes = state.inboxes.filter((i) => i.owners.includes(who)).map((i) => i.addr + (i.owners.includes("me") ? " (shared with you)" : ""));
      const rest = boxes.length ? `anything that needs a person and has no rule from ${listOf(boxes)}` : "";
      return r.length ? `${who} gets ${listOf(r)}${rest ? `, plus ${rest}` : ""}.` : `No rule sends anything to ${who} yet.${rest ? ` ${who} gets ${rest}.` : ""}`; };
    const asked = ["Noa", "Theo"].filter((w) => t.includes(w.toLowerCase()));
    return (asked.length ? asked : ["Noa", "Theo"]).map(one).join(" ");
  }
  if (/send.*(me|you)|come to me|ask (me|first)|bring|need me|what do i/.test(t)) return `I always check with you on ${listOf(names(state.limits, "me"))}. I also send you anything about ${listOf(names(state.topics, "me"))}. Each one comes with a draft, so you can approve it, change it or answer yourself.`;
  if (/change|touch|access|tool|act|allowed|can you do|what can you/.test(t)) {
    const act = state.access.filter((a) => a.can === "act").map((a) => a.name.toLowerCase()), read = state.access.filter((a) => a.can !== "act").map((a) => ({ hotel: "the hotel block", agenda: "the agenda" }[a.id] || a.name.toLowerCase()));
    return `I can make changes in ${listOf(act)}. I can only read ${listOf(read)}. You can change any of these under Tools in How the agent works.`;
  }
  if (/don.?t (you )?know|know yet|gap|unsure|missing|not sure|can.?t answer/.test(t)) return gaps.length ? `For ${evName("fw")}, people keep asking about ${listOf(gaps)}, and nothing in your docs answers that. I'm bringing those to you until you add an answer under Gaps.` : "There's nothing I've been unable to answer this week.";
  if (/doc|know|source|where.*(answer|from)|learn/.test(t)) return `For ${evName("fw")} I answer from ${listOf(docs)}. Each reply I send names the doc it came from, so you can check it.`;
  if (/own|without|alone|automatic|decide|how do you/.test(t)) return `I only reply on my own when the answer is in your docs and no rule says to ask first. ${listOf(to("agent")).replace(/^./, (c) => c.toUpperCase())} I handle myself. Anything new or unclear comes to you as a draft.`;
  if (/wrong|mistake|bad|error|correct/.test(t)) return "If I'm not sure, I bring it to you instead of guessing. If I get something wrong, correct my reply and I'll answer that way from then on.";
  if (/today|how many|handled|busy/.test(t)) return "Today I've handled 42 emails, and 7 need you. The oldest is due today.";
  if (/stop|pause|hold|turn off/.test(t)) return "You can hold everything in one step: in Instructions, set All emails to Send everything to Sam. I'll draft but not send until you switch it back.";
  return "I can tell you what I send to you, what I handle alone, what I can change, and where my answers come from. Try asking about one of those.";
}
function guideReply(v) {
  const t = v.toLowerCase();
  if (/wrong|mistake|bad|error/.test(t)) return "If I'm not sure, I bring it to you instead of guessing. And if I get something wrong, correct my reply and I'll answer that way from then on.";
  if (/send|without|approve|own/.test(t)) return "I only reply on my own when the answer is in your docs and nothing under Always ask first applies. Everything else comes to you as a draft.";
  if (/change|later|edit|undo/.test(t)) return "Yes. Everything here stays editable. Open How the agent works from the inbox any time.";
  if (/team|noa|theo/.test(t)) return "Your rules can send things to Noa or Theo instead of you. You'll see who has what in the In progress tab.";
  return askAgent(v);
}
const CHAT_NAMES = { setup: "Set up your agent", new: "New chat" };
function chatHead() {
  const chats = ["setup", ...(state.newChat ? ["new"] : [])];
  const menu = state.chatMenu ? `<div class="menu chat-menu"><div class="menu-label">Chats</div>${chats.map((k) => `<button class="menu-item" data-chatpick="${k}"><span>${CHAT_NAMES[k]}</span>${state.chatView === k ? icon("check") : '<span style="width:14px"></span>'}</button>`).join("")}</div>` : "";
  return `<div class="ai-head chat-head">
    <span class="ch-wrap"><button class="ch-title" data-chatmenu="1"><span class="ch-ic">${icon("chat")}</span>${CHAT_NAMES[state.chatView]}${icon("chevdown")}</button>${menu}</span>
    <button class="icon-btn" data-newchat="1" title="New chat">${icon("newChat")}</button>
    <button class="icon-btn" data-chatwide="1" title="${state.chatWide ? "Collapse" : "Expand"}">${icon(state.chatWide ? "collapse" : "expand")}</button>
    <button class="icon-btn" data-aibar="close" title="Close">${icon("x")}</button>
  </div>`;
}
function chatMsg(m, fresh) {
  const inner = m.card === "inbox" ? `<div class="guide-card"><span class="gc-ic">${icon("mail")}</span><span class="gc-text"><span class="gc-title">${state.inboxConnected ? "Events inbox connected" : "Your events inbox"}</span><span class="gc-sub">events@tidewater.co</span></span>${state.inboxConnected ? `<span class="gc-done">${icon("check")}</span>` : `<button class="btn btn-primary" data-guide="connect">Connect</button>`}</div>`
    : m.card === "live" ? `<div class="guide-card"><span class="gc-ic">${icon("inbox")}</span><span class="gc-text"><span class="gc-title">Start in draft mode</span><span class="gc-sub">I'll draft replies to new emails. Nothing goes out until you send it.</span></span><button class="btn btn-primary" data-guide="live">Start</button></div>`
    : m.card ? `<div class="guide-card"><span class="gc-ic">${icon("flask")}</span><span class="gc-text"><span class="gc-title">Test the agent</span><span class="gc-sub">Nothing gets sent</span></span><button class="btn btn-primary" data-guide="test">Open</button></div>`
    : m.files ? `<div class="ai-msg you files">${m.files.map((x) => `<span class="file">${icon("file")}${esc(x)}</span>`).join("")}</div>`
    : `<div class="ai-msg ${m.you ? "you" : ""}">${esc(m.text)}</div>`;
  return `<div class="${fresh ? "in" : ""}">${inner}</div>`;
}
// Docs waiting in the setup composer, ready to send
function stagedHere() { return state.chatView === "setup" && state.guideStage === "docs" && !state.docsAdded && !state.reading && (state.staged || []).length > 0; }
function guidePanel() {
  const isNew = state.chatView === "new", chat = isNew ? state.newChat : state.guideChat, seen = isNew ? state.newSeen : (state.guideSeen || 0);
  const body = isNew && !chat.length
    ? `<div class="chat-empty"><span class="agent-orb look-right"></span><div class="empty-title">New chat</div><div class="empty-sub">Ask me anything about how I work.</div></div>`
    : chat.map((m, i) => chatMsg(m, i >= seen)).join("");
  return `<aside class="ai-panel guide ${state.chatWide ? "wide" : ""}">
    ${chatHead()}
    <div class="ai-msgs">${body}${state.guideTyping ? `<div class="ai-msg typing-msg"><span></span><span></span><span></span></div>` : ""}</div>
    ${!isNew && state.guideReplies.length ? `<div class="guide-replies">${state.guideReplies.map((r) => `<button class="test-idea" data-guidereply="${esc(r)}">${esc(r)}</button>`).join("")}</div>` : ""}${isNew && !state.guideTyping ? `<div class="guide-replies">${CHAT_IDEAS.filter((q) => !chat.some((m) => m.text === q)).slice(0, chat.length ? 2 : 4).map((q) => `<button class="test-idea" data-askidea="${esc(q)}">${esc(q)}</button>`).join("")}</div>` : ""}
    <div class="guide-compose"><div class="composer">
      ${stagedHere() ? `<div class="staged">${state.staged.map((f) => `<span class="file">${icon("file")}${esc(f)}<button class="unstage" data-unstage="${esc(f)}" title="Remove">${icon("x")}</button></span>`).join("")}</div>` : ""}
      <textarea data-guidemsg="1" rows="1" placeholder="${isNew ? "Ask a question" : "Reply or ask a question"}">${esc(state.guideMsg)}</textarea>
      <div class="composer-foot"><button class="plus-btn" data-guide="docs" title="Add docs">${icon("plus")}</button><button class="send-up" data-guidesend="1" title="Send">${icon("arrowUp")}</button></div>
    </div></div>
  </aside>`;
}
function aiPanel() {
  if (state.aiBar === "guide") return guidePanel();
  const md = AI_MODES[state.aiBar] || AI_MODES.rules;
  return `<aside class="ai-panel">
    <div class="ai-head"><span class="agent-orb small look-right"></span><span class="ai-title">${md.title}</span><button class="icon-btn" data-aibar="close" title="Close">${icon("x")}</button></div>
    <div class="ai-msgs">
      <div class="ai-msg">${esc(md.intro())}</div>
      ${state.aiChat[state.aiBar].map((m) => `<div class="ai-msg ${m.you ? "you" : ""}">${esc(m.text)}</div>`).join("")}
    </div>
    <div class="guide-replies">${md.ideas.map((q) => `<button class="test-idea" data-aiidea="${esc(q)}">${esc(q)}</button>`).join("")}</div>
    <div class="guide-compose"><div class="composer">
      <textarea data-ai="1" rows="1" placeholder="${esc(md.ph || "Edit how the agent works")}"></textarea>
      <div class="composer-foot" style="justify-content:flex-end"><button class="send-up" data-aiapply="1" title="Send">${icon("arrowUp")}</button></div>
    </div></div>
  </aside>`;
}

// The action as a button with who handles it
// Team photos for the people a rule can go to
const TEAM_PHOTO = { me: "sam", Noa: "noa", Theo: "theo" };
const photo = (file) => `<img class="pic photo" src="avatars/${file}.jpg" alt="">`;
// Anyone without a photo gets their initials, the way an email client shows them
function personPic(name) {
  const ini = name.replace(/^Dr\. /, "").split(/\s+/).filter((w) => /^[A-Za-zÀ-ž]/.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
  return `<svg class="pic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#e9ebee"/><text x="12" y="12" dy=".36em" text-anchor="middle" font-size="9" font-weight="600" fill="#6b6b68" font-family="inherit">${ini}</text></svg>`;
}
const portrait = (k) => TEAM_PHOTO[k] ? photo(TEAM_PHOTO[k]) : personPic(k);
// The person behind a thread: the first named sender, without their company
const contact = (c) => ((c.messages.find((m) => !m.out && !m.agent) || {}).from || c.from).split(",")[0].trim();
const SENDER_PHOTO = {
  "Hannah Okoye": "hannah-okoye", "Rosa Lindqvist": "rosa-lindqvist", "Wharfside Hotel": "rosa-lindqvist",
  "Tomás Ibarra": "tomas-ibarra", "Kai Moreno": "kai-moreno", "Mara Quinn": "mara-quinn", "Iris & Oak Photography": "mara-quinn",
  "Dr. Leila Haddad": "leila-haddad", "Noor Saleh": "noor-saleh", "Jordan Whitlock": "jordan-whitlock", "Ben Carver": "ben-carver",
  "Oskar Lind": "oskar-lind", "Amara Osei": "amara-osei", "Ines Duarte": "ines-duarte", "Petal & Stem": "ines-duarte",
  "Jules Arden": "jules-arden", "Lena Brandt": "lena-brandt", "Marta Novak": "marta-novak", "Saltbox Kitchen": "saltbox-kitchen",
};
const senderPic = (name) => name === "You" ? portrait("me") : name === "Planned" ? `<span class="avatar planned-av"><svg viewBox="44 42 104 114" aria-hidden="true"><path d="M55 100 C 66 88, 76 72, 82 60 C 86 52, 96 51, 99 57 C 101 62, 98 70, 95 76 L 66 131 C 62 140, 66 146, 73 145 C 80 144, 86 135, 89 128 L 103 92 C 108 80, 120 76, 128 79 C 140 84, 140 108, 130 118 C 122 126, 112 129, 106 130" fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg></span>` : SENDER_PHOTO[name] ? photo(SENDER_PHOTO[name]) : personPic(name);
const who = (k) => k === "agent" ? '<span class="pic agent-pic"><span class="agent-orb look-right"></span></span>' : portrait(k);
function actionBtn(id, where, locked, why, personOnly) {
  const opts = id.startsWith("L-") || id === "newL" ? WHERE.filter(([k]) => k !== "agent") : WHERE;
  const menu = state.topicMenu === id ? `<div class="menu topic-menu">${opts.map(([k, l]) => `<button class="menu-item" data-move="${id}:${k}"><span class="mi-ic">${who(k)}</span><span>${l}</span>${where === k ? icon("check") : '<span style="width:14px"></span>'}</button>`).join("")}${personOnly ? `<div class="menu-sep"></div><div class="menu-item menu-locked" title="${esc(personOnly)}"><span class="mi-ic">${who("agent")}</span><span>Handle it</span>${icon("lock")}</div>` : ""}${id !== "new" && id !== "newL" && id !== "L-safety" ? `<div class="menu-sep"></div><button class="menu-item" data-removelimit="${id}"><span class="mi-ic">${icon("trash")}</span><span>Remove</span><span style="width:14px"></span></button>` : ""}</div>` : "";
  return `<span class="tok-wrap"><button class="act-btn" ${locked ? `disabled title="${esc(why || "Locked")}"` : `data-topic="${id}"`}>${who(where)}${actionOf(where)[1]}${locked || personOnly ? icon("lock") : icon("chevdown")}</button>${menu}</span>`;
}

const RULES_SHOWN = 5;
// The evidence behind each rule, once it has been working: drafts you sent or changed, or replies it sent that you corrected.
// Hidden during setup, when nothing has been handled yet.
const RECORD = {
  health: "12 of its drafts sent as is, none changed", money: "9 of its drafts sent as is, 2 changed", unsure: "7 of its drafts sent as is, 5 changed", new: "3 of its drafts sent as is, 3 changed",
  docs: "212 replies sent, 3 you corrected", parking: "9 replies sent, 2 you corrected", badges: "14 replies sent, none corrected", wifi: "No emails in 30 days",
  sg1: "12 of its drafts sent as is, none changed",
};
// One switch over all the rules: follow them, or send everything to you for now
// Draft mode: the switch that decides whether anything goes out on its own
function draftCard() {
  const on = state.holdAll;
  return `<div class="set-group">
        <div class="set-title">Draft mode</div>
        <div class="set-help">Try me on real emails before anything goes out.</div>
        <div class="set-card rules-card"><button class="rule-row draft-row ${state.flash === "hold" ? "flash" : ""}" data-holdall="${on ? "off" : "on"}" role="switch" aria-checked="${on}">
          <span class="rr-text"><span class="rr-title">Draft every reply</span><span class="rr-sub">${on ? "On. Nothing goes out until you send it. Turn it off and the rules below take over." : "Off. Only what the rules below allow goes out on its own."}</span></span>
          <span class="switch ${on ? "on" : ""}"></span>
        </button></div>
      </div>`;
}
function holdRow() {
  const on = state.holdAll;
  const item = (v, label, pic) => `<button class="menu-item" data-holdall="${v}"><span class="mi-ic">${pic}</span><span>${label}</span>${(v === "on") === on ? icon("check") : '<span style="width:14px"></span>'}</button>`;
  const menu = state.topicMenu === "hold" ? `<div class="menu topic-menu">${item("off", "Follow the rules", icon("list"))}${item("on", "Send everything to Sam", who("me"))}</div>` : "";
  return `<div class="rule-row hold-row ${state.flash === "hold" ? "flash" : ""}">
    <span class="rr-text"><span class="rr-title">All emails</span>${on ? '<span class="rr-sub">The rules below are on hold.</span>' : ""}</span>
    <span class="tok-wrap"><button class="act-btn" data-topic="hold">${on ? who("me") + "Send all to Sam" : icon("list") + "Follow the rules"}${icon("chevdown")}</button>${menu}</span>
  </div>`;
}
function ruleRow(t) {
  return `<div class="rule-row ${state.flash === t.id ? "flash" : ""}">
    <span class="rr-text"><span class="rr-title">${esc(t.name)}</span></span>
    ${actionBtn(t.id, t.where, t.locked)}
  </div>`;
}

function suggestionCard(g) {
  const btn = g.kind === "earn" ? "Let it send" : g.kind === "tighten" ? "Bring to me" : g.kind === "merge" ? "Combine" : g.kind === "remove" ? "Remove" : "Add rule";
  const ask = g.kind === "earn" ? `Answer ${g.name.toLowerCase()} myself?`
    : g.kind === "tighten" ? `Bring ${g.name.toLowerCase()} to you for now?`
    : g.kind === "merge" ? `Combine ${g.ids.length} rules into “${g.name}”?`
    : g.kind === "remove" ? `Remove “${state.topics.find((t) => t.id === g.ids[0])?.name}”?` : g.where === "agent" ? `Handle ${g.name.toLowerCase()} myself?` : g.where === "me" ? `Send ${g.name.toLowerCase()} to Sam?` : `Send ${g.name.toLowerCase()} to ${g.where}?`;
  return `<div class="sg-card">
    <span class="agent-orb look-right"></span>
    <div class="sg-body">
      <div class="sg-title">${esc(ask)}</div>
      <div class="sg-why">${esc(g.why)}</div>
      <div class="sg-actions"><button class="btn btn-outline" data-suggest="${g.id}:yes">${btn}</button><button class="btn btn-ghost" data-suggest="${g.id}:no">${g.kind === "earn" || g.kind === "tighten" ? "Not yet" : "Dismiss"}</button></div>
    </div>
  </div>`;
}

// ---------------- Agent brief: what it knows (per event), what it can do, how it decides
const BRIEF_TABS = [["know", "Context", "book"], ["can", "Tools", "wrench"], ["decide", "Instructions", "list"]];
const KNOW = {
  fw: { docs: [["venue", "Venue guide", 31], ["catering", "Catering plan", 18], ["travel", "Travel guide", 12], ["refunds", "Refund policy", 6]],
        gaps: [["coach", "Coach parking", "Asked 4 times this week"], ["kids", "Bringing children", "Asked twice this week"]] },
  md: { docs: [["venue", "Venue guide", 22], ["travel", "Travel guide", 14], ["hotel", "Hotel block", 15], ["speakers", "Speaker pack", 9]],
        gaps: [["checkout", "Late checkout", "Asked 3 times this week"]] },
  cs: { docs: [["lodge", "Lodge guide", 11], ["pickups", "Pickup schedule", 7]], gaps: [] },
};
const LIMITS = {
  can: [["reply", "Reply to attendees and suppliers", "As your event's team"], ["regs", "Update registrations and badges", ""], ["pay", "Pay approved invoices", "up to"]],
  never: [["refund", "Give refunds"], ["contracts", "Sign or change contracts"], ["agenda", "Change the agenda"]],
};
// The thread notes' "because …" link to the limit behind them
const NOTE_LIMIT = { a1: "safety", a2: "refund", n1: "contracts", a3: "agenda", n2: "pay" };

// Each doc: name, how much it's used, and a menu to remove it (with undo, in place)
function docRows(ev, k) {
  const rows = k.docs.map(([id, name, n]) => {
    const mid = `doc:${ev}:${id}`;
    const menu = state.topicMenu === mid ? `<div class="menu topic-menu"><button class="menu-item" data-docremove="${ev}:${id}"><span class="mi-ic">${icon("trash")}</span><span>Remove</span><span style="width:14px"></span></button></div>` : "";
    return `<div class="rule-row doc-row ${state.flash === ev + ":" + id ? "flash" : ""}"><span class="doc-name">${icon("file")}<span class="rr-title">${esc(name)}</span></span><span class="doc-right"><span class="doc-used">${state.setup ? "Read" : n ? `Used in ${n} ${n === 1 ? "reply" : "replies"}` : "New"}</span><span class="tok-wrap"><button class="doc-more" data-topic="${mid}" title="More" aria-label="More for ${esc(name)}">${icon("more")}</button>${menu}</span></span></div>`;
  });
  const r = state.removedDoc;
  if (r && r.ev === ev) rows.splice(Math.min(r.at, rows.length), 0, `<div class="rule-row doc-row doc-removed"><span class="doc-name">${icon("file")}<span class="rr-title">${esc(r.doc[1])} removed. I won't answer from it.</span></span><button class="btn btn-ghost" data-docundo="1">Undo</button></div>`);
  return rows.join("");
}
function briefKnow() {
  const ev = state.briefEv, k = KNOW[ev], g = state.gapOpen;
  const menu = state.briefEvMenu ? `<div class="menu ev-menu">${EVENTS.map((e) => `<button class="menu-item" data-briefev="${e.id}"><span class="mi-ic"><span class="mi-swatch" style="background:${e.swatch}"></span></span><span>${esc(e.name)}</span>${e.id === ev ? icon("check") : '<span style="width:14px"></span>'}</button>`).join("")}</div>` : "";
  const evNow = EVENTS.find((e) => e.id === ev);
  const fresh = state.setup && !state.docsAdded;
  if (fresh) return { picker: "", body: `
      <div class="set-group">
        <div class="set-title">Docs</div>
        <div class="set-help">What I answer from for this event.</div>
        ${state.reading
          ? ghostCard("", "Reading your docs", "Venue guide, catering plan, travel guide, refund policy", "", '<span class="agent-orb look-right thinking ghost-orb"></span>')
          : ghostCard("file", "No docs yet", "Upload your event docs, or send them in the chat. I'll only answer from these.", `<button class="btn btn-outline doc-add" data-docadd="1">${icon("plus")}Upload docs</button>`)}
      </div>` };
  return { picker: `<span class="tok-wrap brief-ev"><button class="act-btn" data-briefev="menu"><span class="mi-swatch" style="background:${evNow.swatch}"></span>${esc(evNow.name)}${icon("chevdown")}</button>${menu}</span>`, body: `
      <div class="set-group">
        <div class="set-title">Docs</div>
        <div class="set-help">What I answer from for this event.</div>
        <div class="set-card rules-card">
          ${docRows(ev, k)}
          <button class="rule-row add">${icon("plus")}<span>Add a doc</span></button>
        </div>
      </div>
      ${state.setup ? "" : `<div class="set-group">
        <div class="set-title">Gaps</div>
        <div class="set-help">Questions I couldn't answer from your docs.</div>
        ${k.gaps.length ? `<div class="set-card rules-card">${k.gaps.map(([id, q, why]) => g === id
          ? `<div class="rule-row adding gap-adding"><div class="gap-q"><span class="rr-title">${esc(q)}</span><span class="doc-used">${esc(why)}</span></div><textarea class="gap-input" data-gapanswer="1" placeholder="Write the answer once. I'll use it from now on.">${esc(state.gapDraft)}</textarea><div class="add-line2"><button class="btn btn-ghost" data-gapcancel="1">Cancel</button><button class="btn btn-primary" data-gapsave="${id}">Save answer</button></div></div>`
          : state.gapAnswers[id] ? `<div class="rule-row ${state.flash === "gap:" + id ? "flash" : ""}"><span class="rr-text"><span class="rr-title">${esc(q)}</span><span class="rr-sub">${esc(state.gapAnswers[id])}</span></span><button class="btn btn-outline" data-gap="${id}">Edit</button></div>`
          : `<div class="rule-row"><span class="rr-text"><span class="rr-title">${esc(q)}</span><span class="rr-sub">${state.setup ? "Not in your docs" : esc(why)}</span></span><button class="btn btn-outline" data-gap="${id}">Add an answer</button></div>`).join("")}</div>`
          : `<div class="empty-card"><span class="empty-mark"><span class="agent-orb look-right"></span><span class="empty-check">${icon("check")}</span></span><div class="empty-title">No gaps right now</div><div class="empty-sub">Your docs have answered every question so far.</div></div>`}
      </div>`}` };
}

// One action row: what it is, then who does it (same pill as rules)
function limitRow(l) {
  const title = esc(l.name);
  return `<div class="rule-row ${state.flash === l.id ? "flash" : ""}"><span class="rr-text"><span class="rr-title">${title}</span>${l.sub ? `<span class="rr-sub">${esc(l.sub)}</span>` : ""}</span>${actionBtn(l.id, l.where, false, "", l.locked)}</div>`;
}
function limitGroup(title, help, list, where) {
  const nl = state.newLimit && state.newLimit.group === where ? state.newLimit : null;
  return `
      <div class="set-group">
        <div class="set-title">${title}</div>
        <div class="set-help">${help}</div>
        <div class="set-card rules-card">
          ${list.map(limitRow).join("")}
          ${nl ? `<div class="rule-row adding"><div class="add-line1"><input class="rr-input" data-newlimit="1" value="${esc(nl.name)}" placeholder="What needs a person? Like “Group bookings”">${actionBtn("newL", nl.where)}</div><div class="add-line2"><button class="btn btn-ghost" data-cancellimit="1">Cancel</button><button class="btn btn-primary" data-savelimit="1">Add</button></div></div>`
               : `<button class="rule-row add" data-addlimit="${where}">${icon("plus")}<span>Add one</span></button>`}
        </div>
      </div>`;
}
const MORE_TOOLS = [
  { id: "calendar", name: "Calendar", sub: "Site visits and team meetings", icon: "calendar" },
  { id: "slack", name: "Slack", sub: "Messages to your team", icon: "chat" },
  { id: "transport", name: "Transport", sub: "Shuttles and airport pickups", icon: "pin" },
  { id: "catering", name: "Catering orders", sub: "Meal counts and dietary orders", icon: "store" },
];
const ACCESS = { act: ["Can act", "pencil"], read: ["Can only read", "eye"] };
function accessRow(a) {
  const key = "acc:" + a.id;
  const menu = state.topicMenu === key ? `<div class="menu topic-menu">${Object.entries(ACCESS).map(([k, [l, ic]]) => `<button class="menu-item" data-move="${key}:${k}"><span class="mi-ic">${icon(ic)}</span><span>${l}</span>${a.can === k ? icon("check") : '<span style="width:14px"></span>'}</button>`).join("")}<div class="menu-sep"></div><button class="menu-item" data-move="${key}:remove"><span class="mi-ic">${icon("trash")}</span><span>Disconnect</span><span style="width:14px"></span></button></div>` : "";
  return `<div class="rule-row ${state.flash === key ? "flash" : ""}"><span class="doc-name">${icon(a.icon)}<span class="rr-text"><span class="rr-title">${esc(a.name)}</span><span class="rr-sub">${esc(a.sub)}</span></span></span><span class="tok-wrap"><button class="act-btn access-btn ${a.can}" data-topic="${key}">${icon(ACCESS[a.can][1])}${ACCESS[a.can][0]}${icon("chevdown")}</button>${menu}</span></div>`;
}
const evList = (ids) => ids.length === EVENTS.length ? "All events" : ids.map(evName).join(", ");
function inboxRow(b, canRemove) {
  const key = "inb:" + b.id, evKey = "inbev:" + b.id;
  // The events this inbox's emails can belong to; the agent picks one per email
  const evMenu = state.topicMenu === evKey ? `<div class="menu topic-menu"><div class="menu-label">Events for this inbox</div>${EVENTS.map((e) => `<button class="menu-item" data-inbev="${b.id}:${e.id}"><span class="mi-ic"><span class="mi-swatch" style="background:${e.swatch}"></span></span><span>${esc(e.name)}</span>${b.ev.includes(e.id) ? icon("check") : '<span style="width:14px"></span>'}</button>`).join("")}<div class="menu-note">I work out which of these each email is for. If I can't tell, I'll ask you.</div></div>` : "";
  const menu = state.topicMenu === key ? `<div class="menu topic-menu"><div class="menu-label">People on this inbox</div>${["me", "Noa", "Theo"].map((k) => `<button class="menu-item" data-inbowner="${b.id}:${k}"><span class="mi-ic">${who(k)}</span><span>${OWNER_NAME[k]}</span>${b.owners.includes(k) ? icon("check") : '<span style="width:14px"></span>'}</button>`).join("")}${canRemove ? `<div class="menu-sep"></div><button class="menu-item" data-inbremove="${b.id}"><span class="mi-ic">${icon("trash")}</span><span>Disconnect</span><span style="width:14px"></span></button>` : ""}</div>` : "";
  return `<div class="rule-row inbox-row ${state.flash === key ? "flash" : ""}"><span class="doc-name">${icon("mail")}<span class="rr-text"><span class="rr-title">${esc(b.addr)}</span><span class="tok-wrap ev-wrap"><button class="ev-btn" data-topic="${evKey}">${esc(evList(b.ev))}${icon("chevdown")}</button>${evMenu}</span></span></span><span class="tok-wrap"><button class="act-btn people-btn" data-topic="${key}"><span class="pics">${b.owners.map(who).join("")}</span>${b.owners.length === 1 ? OWNER_NAME[b.owners[0]] : b.owners.length === 2 ? b.owners.map((k) => OWNER_NAME[k]).join(" and ") : "Everyone"}${icon("chevdown")}</button>${menu}</span></div>`;
}
// Add an inbox by hand: pick a provider, type the address
function focusEnd(el) { if (!el) return; el.focus(); const n = el.value.length; try { el.setSelectionRange(n, n); } catch (e) {} }
function saveNewInbox() {
  const ni = state.newInbox, addr = (ni && ni.addr || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr)) { if (ni) ni.error = true; return; }
  if (state.inboxes.some((b) => b.addr === addr)) { state.newInbox = null; state.flash = "inb:" + state.inboxes.find((b) => b.addr === addr).id; return; }
  const id = "i" + (state.inboxes.length + 1) + Date.now().toString(36).slice(-3);
  state.inboxes.push({ id, addr, ev: [state.briefEv || "fw"], owners: ["me"], added: true });
  state.newInbox = null; state.topicMenu = null; state.flash = "inb:" + id;
}
function briefInboxes() {
  // During setup, show only what you've connected so far
  const list = state.setup ? state.inboxes.filter((b, i) => (i === 0 && state.inboxConnected) || b.added) : state.inboxes;
  const ni = state.newInbox;
  const adding = ni ? `<div class="rule-row adding"><div class="add-line1"><span class="doc-name">${icon("mail")}</span><input class="rr-input" data-newinboxaddr="1" type="text" inputmode="email" autocomplete="off" value="${esc(ni.addr)}" placeholder="Inbox address, like hello@yourteam.co"></div>${ni.error ? '<div class="add-err">Enter a full email address.</div>' : ""}<div class="add-line2"><span class="add-via">Through ${esc(ni.provider)}</span><button class="btn btn-ghost" data-cancelinbox="1">Cancel</button><button class="btn btn-primary" data-saveinbox="1">Connect</button></div></div>` : "";
  return `
      <div class="set-group">
        <div class="set-title">Inboxes</div>
        <div class="set-help">Where emails arrive, and which events they're for. What needs a person goes to the people on it.</div>
        <div class="tool-wrap">
          <div class="set-card rules-card">${list.map((b) => inboxRow(b, list.length > 1)).join("")}${adding || `<button class="rule-row add" data-topic="addinbox">${icon("plus")}<span>Add an inbox</span></button>`}</div>
          ${state.topicMenu === "addinbox" ? `<div class="menu tool-menu"><div class="menu-label">Sign in to connect</div>${[["Google Workspace", "mail"], ["Microsoft 365", "mails"], ["Other email provider", "globe"]].map(([n, ic]) => `<button class="menu-item" data-newinbox="${n}"><span class="mi-ic">${icon(ic)}</span><span>${n}</span></button>`).join("")}</div>` : ""}
        </div>
      </div>`;
}
// Setup stages in order; a tab fills in once the guide reaches it
const STAGES = ["inbox", "docs", "tools", "rules", "test", "live"];
function reached(st) { return !state.setup || STAGES.indexOf(state.guideStage) >= STAGES.indexOf(st); }
function ghostCard(ic, title, sub, after = "", mark = "") {
  return `<div class="ghost-wrap docs-ghost${mark ? " is-reading" : ""}"><div class="ghost-list">${[46, 34, 40, 30, 38, 32, 36].map((w) => `<div class="ghost-row"><span class="g-file"></span><span class="g-name" style="width:${w}%"></span><span class="g-side"></span></div>`).join("")}</div><div class="ghost-note">${mark || `<span class="g-icon">${icon(ic)}</span>`}<b>${title}</b><span>${sub}</span>${after}</div></div>`;
}
function briefCan() {
  if (!reached("tools")) return `${briefInboxes()}
      <div class="set-group">
        <div class="set-title">Connected</div>
        <div class="set-help">What I can reach, and whether I can change it.</div>
        ${ghostCard("wrench", "No tools yet", "Once your inbox and docs are in, we'll choose what I can reach in the chat.")}
      </div>`;
  const addable = MORE_TOOLS.filter((t) => !state.access.find((a) => a.id === t.id));
  return `${briefInboxes()}
      <div class="set-group">
        <div class="set-title">Connected</div>
        <div class="set-help">What I can reach, and whether I can change it.</div>
        <div class="tool-wrap">
          <div class="set-card rules-card">${state.access.map(accessRow).join("")}${addable.length ? `<button class="rule-row add" data-topic="addtool">${icon("plus")}<span>Add a tool</span></button>` : ""}</div>
          ${state.topicMenu === "addtool" && addable.length ? `<div class="menu tool-menu"><div class="menu-label">Starts as Can only read</div>${addable.map((t) => `<button class="menu-item" data-addtool="${t.id}"><span class="mi-ic">${icon(t.icon)}</span><span>${esc(t.name)}</span></button>`).join("")}</div>` : ""}
        </div>
      </div>`;
}
function saveNewLimit() {
  const nl = state.newLimit;
  if (!nl || !nl.name.trim()) return;
  const l = { id: "L-" + Date.now(), name: cap(nl.name.trim()), where: nl.where };
  state.limits.push(l); state.flash = l.id; state.newLimit = null;
}

function settingsDetail() {
  if (state.test) return testDetail();
  const nr = state.newRule;
  return `
  <section class="thread">
    <div class="thread-head">
      <div class="head-text" style="flex:1;min-width:0"><div class="thread-title"><span class="title-ic">${icon("settings")}</span>${state.setup ? "Set up your inbox agent" : "How the agent works"}</div><div class="thread-sub">What it knows, what it can do, and how it decides</div></div>
      <button class="btn btn-outline test-btn" data-test="run">${icon("flask")}Test</button>
      <button class="icon-btn" data-settings="close" title="Close">${icon("x")}</button>
    </div>
    <div class="brief-tabs views">${BRIEF_TABS.map(([k, l, ic]) => `<button class="pill ${state.briefTab === k ? "on" : ""}" data-brief="${k}">${icon(ic)}${l}</button>`).join("")}${state.briefTab === "know" ? briefKnow().picker : ""}</div>
    <div class="settings sorted">
      ${state.briefTab === "know" ? briefKnow().body : state.briefTab === "can" ? briefCan() : !reached("rules") ? `
      <div class="set-group">
        <div class="set-title">Always ask first</div>
        <div class="set-help">I draft these and send them to a person, whatever the rules say.</div>
        ${ghostCard("list", "No instructions yet", "After tools, we'll agree in the chat on what always comes to you first.")}
      </div>` : `
      ${draftCard()}
      ${state.suggestions.length && !state.setup ? `<div class="set-group"><div class="set-title">Suggested</div><div class="set-help">Based on how you've handled things so far.</div><div class="sg-list">${state.suggestions.map(suggestionCard).join("")}</div></div>` : ""}
      ${limitGroup("Always ask first", "I draft these and send them to a person, whatever the rules say.", state.limits, "person")}
      <div class="set-group">
        <div class="set-title">Rules</div>
        ${state.holdAll ? '<div class="set-help">On hold while draft mode is on.</div>' : ""}
        <div class="set-card rules-card ${state.holdAll ? "held" : ""}">
          ${(state.showAll ? state.topics : state.topics.slice(0, RULES_SHOWN)).map(ruleRow).join("")}
          ${nr ? `<div class="rule-row adding"><div class="add-line1"><input class="rr-input" data-newrule="1" value="${esc(nr.name)}" placeholder="What's it about? Like “Parking”">${actionBtn("new", nr.where)}</div><div class="add-line2"><button class="btn btn-ghost" data-cancelrule="1">Cancel</button><button class="btn btn-primary" data-saverule="1">Add</button></div></div>`
               : `<button class="rule-row add" data-addrule="1">${icon("plus")}<span>Add a rule</span></button>`}
        </div>
        ${state.topics.length > RULES_SHOWN ? `<button class="show-all ${state.showAll ? "open" : ""}" data-showall="1">${state.showAll ? "Show less" : `Show ${state.topics.length - RULES_SHOWN} more`}${icon("chevdown")}</button>` : ""}
      </div>
      <div class="set-group">
        <div class="set-title">Everything else</div>
        <div class="set-card rules-card">
          <div class="rule-row else ${state.elseOpen ? "open" : ""}">
            <div class="else-head"><span class="rr-text"><span class="rr-title">Anything no rule covers</span></span><button class="act-btn" data-else="1"><span class="agent-orb small look-right"></span>How I decide${icon("chevdown")}</button></div>
            ${state.elseOpen ? `<div class="else-body"><textarea data-prompt="1" class="${state.promptFlash ? "flash" : ""}">${esc(state.prompt)}</textarea><div class="else-foot"><button class="mini-ai" data-aibar="prompt"><span class="agent-orb small look-right"></span>Edit with AI</button></div></div>` : ""}
          </div>
        </div>
      </div>`}
    </div>
    ${state.setup ? "" : `<div class="brief-compose">${state.testBanner && state.changes && !state.setup ? `<div class="test-banner"><span class="agent-orb small look-right"></span><span class="tb-text">You made ${state.changes === 1 ? "a change" : `${state.changes} changes`}. Try ${state.changes === 1 ? "it" : "them"} out?</span><button class="btn btn-outline" data-test="run">Test</button><button class="icon-btn" data-testbanner="hide" title="Dismiss">${icon("x")}</button></div>` : ""}${state.aiBar && state.aiBar !== "guide" ? "" : `<div class="composer slim"><span class="agent-orb small look-right"></span><textarea data-ai="1" rows="1" placeholder="${state.setup ? "Ask me anything about setup" : "Edit how the agent works"}"></textarea><button class="send-up" data-aiapply="1" title="Send">${icon("arrowUp")}</button></div>`}</div>`}
  </section>`;
}

// ---------- Testing: a dry run on last week's emails
const TESTS = {
  diff: [
    { id: "t1", from: "Noor Saleh", time: "Tuesday 09:12", q: "Hi there,\n\nOur group of 30 is coming by coach on day one. Where can the driver drop us off, and is there somewhere for the coach to park during the day?\n\nThanks,\nNoor", title: "Where do coaches park?", team: "Coaches can drop off at the main entrance and park on level P2. There's no charge.", mine: "Hi Noor,\n\nThanks for letting us know your group is coming by coach. The driver can park on level P1 of the venue car park, and it's a short walk to the main entrance from there.\n\nSee you on day one,\nFernway Forum team", why: "Coach parking isn't in your docs, so I guessed from the car park section.", fix: "answer", fixed: "I've added your answer to Context for Fernway Forum." },
    { id: "t2", from: "Jules Arden", time: "Wednesday 16:40", q: "Hi,\n\nIs there a dress code for the welcome dinner? I want to make sure I pack the right things.\n\nCheers,\nJules", title: "Dress code for the welcome dinner", team: "It's smart casual. Jackets are optional, and dinner is on the terrace, so bring a layer.", mine: "Hi Jules,\n\nGood question! There's no dress code for the welcome dinner, so come as you are and wear whatever you're comfortable in.\n\nLooking forward to seeing you there,\nFernway Forum team", why: "Your docs don't mention a dress code, and I answered anyway.", fix: "suggest", fixed: "I've added a suggestion to Instructions: send dress code questions to Sam." },
  ],
  same: [
    { from: "Ben Carver", title: "Shuttle from the airport" }, { from: "Jordan Whitlock", title: "EV charging at the venue" },
    { from: "Oskar Lind", title: "Late check-in at the lodge" }, { from: "Jules Arden", title: "Pronouns on my badge" },
  ],
  asked: [
    { from: "Hannah Okoye", title: "Refund for a cancelled ticket", why: "Refunds always ask first" },
    { from: "Kai Moreno", title: "Extra mic for the panel", why: "Contract changes always ask first" },
    { from: "Dr. Leila Haddad", title: "Swap my session time", why: "Agenda changes always ask first" },
    { from: "Tomás Ibarra", title: "Nut allergy at the gala", why: "Only a person can promise it's safe" },
  ],
};
const TEST_COUNTS = { diff: 2, same: 12, asked: 6 };
const TEST_TABS = [["diff", "Different"], ["same", "Same as yours"], ["asked", "Would have asked you"]];

function testRow(r, kind) {
  const fx = r.id && state.testFix[r.id];
  const right = kind === "diff" ? (fx ? `<span class="doc-used">${fx === "ok" ? "Good" : "Improved"}</span>` : icon("chevron")) : kind === "same" ? `<span class="doc-used">Same as yours</span>` : "";
  const sub = kind === "diff" ? r.why : kind === "asked" ? r.why : "";
  const head = `<span class="t-face">${senderPic(r.from)}</span><span class="rr-text"><span class="rr-title">${esc(r.title)}</span>${sub ? `<span class="rr-sub">${esc(sub)}</span>` : `<span class="rr-sub">${esc(r.from.replace(/^Dr\. /, ""))}</span>`}</span>${right}`;
  if (kind !== "diff") return `<div class="rule-row test-row">${head}</div>`;
  return `<div class="rule-row test-row diff"><button class="test-head" data-testrow="${r.id}">${head}</button></div>`;
}

// One test as a conversation: their email, your team's reply, then what I'd have sent
// A test conversation you can keep going: email as the attendee, or ask the agent why
function testChat(r) {
  return state.testChats[r.id] ||= r.play ? [] : [
    { who: "them", from: r.from, time: r.time, body: r.q },
    { who: "agent", body: r.mine, why: `${r.why} Your team replied: “${r.team}”`, seed: true },
  ];
}
const topicOf = (t) => /dress|wear|attire|outfit/.test(t) ? "dress" : /park|coach|car\b|drive|bus/.test(t) ? "park" : /wi-?fi|internet|password/.test(t) ? "wifi" : /shuttle|airport|taxi/.test(t) ? "shuttle" : /start|time|agenda|schedule|when|registration/.test(t) ? "time" : "q:" + t.trim();
const firstName = (n) => n.replace(/^Dr\. /, "").split(" ")[0];

// What the agent would say, from what's in the brief right now
function testAnswer(text, r, mode) {
  const t = text.toLowerCase(), chat = testChat(r);
  if (mode === "ask") {
    const last = [...chat].reverse().find((m) => m.who === "agent" || m.who === "note");
    if (/source|doc|where.*(from|get)|know/.test(t) && last?.src) return { who: "note", body: `I answered from the ${last.src}.` };
    if (last?.why && /why|how|reason|explain/.test(t)) return { who: "note", body: last.why.split(" Your team replied")[0] + (last.src ? ` I used the ${last.src}.` : "") };
    return { who: "note", body: "I answer from what's in Context and follow your Instructions. Refunds, payments over $1,000, contract and agenda changes always come to you first." };
  }
  const hi = r.play ? "Hi there," : `Hi ${firstName(r.from)},`;
  const mail = (core, src) => ({ who: "agent", body: `${hi}\n\n${core}\n\nBest,\nFernway Forum team`, why: `Answered from the ${src}.`, src });
  const toSam = (why) => ({ who: "note", body: `I wouldn't reply to this one. I'd bring it to Sam, because ${why}` });
  if (/refund|charged|money back/.test(t)) return toSam("refunds always ask first.");
  if (/gluten|allerg|coeliac|celiac|diet|vegan|medical|wheelchair/.test(t)) return toSam("only a person can promise someone's safety.");
  if (/dress|wear|attire|outfit/.test(t)) return state.learned.dress ? { who: "agent", body: state.learned.dress, why: "Answered from your answers.", src: "answers you gave me" } : state.suggestions.find((g) => g.id === "sg5") ? toSam("you asked me to send dress code questions to Sam.") : mail("There's no dress code, so come as you are and wear whatever you're comfortable in.", "event FAQ");
  if (/park|coach|car\b|drive|bus/.test(t)) return state.learned.park ? { who: "agent", body: state.learned.park, why: "Answered from your answers.", src: "answers you gave me" } : mail("The driver can park on level P1 of the venue car park, and it's a short walk to the main entrance from there.", "venue guide");
  if (state.learned[topicOf(t)]) return { who: "agent", body: state.learned[topicOf(t)], why: "Answered from your answers.", src: "answers you gave me" };
  if (/wi-?fi|internet|password/.test(t)) return mail("The Wi-Fi network is FernwayGuest. You'll find the password on the back of your badge.", "venue guide");
  if (/shuttle|airport|taxi/.test(t)) return mail("A free shuttle runs from the airport every 30 minutes between 07:00 and 20:00 on arrival day. Look for the Fernway Forum sign at arrivals.", "travel guide");
  if (/start|time|agenda|schedule|when|registration/.test(t)) return mail("Registration opens at 08:30 on day one, and the first session starts at 09:30. The full agenda is in the attendee app.", "agenda");
  return toSam("this isn't in your docs and I'd rather not guess.");
}

function testSendFrom(id) {
  if (!state.testMsg.trim()) return;
  if (id === "new") {
    const v = state.testMsg.trim(), r = { id: "p" + (state.testMine.length + 1), play: true, from: "Test attendee", title: v.length > 42 ? v.slice(0, 40).trim() + "…" : v };
    state.testMine.unshift(r); state.testOpen = r.id; state.testMode = "email"; testSend(r);
  } else testSend(testFind(id));
  setTimeout(() => document.querySelector("[data-testmsg]")?.focus());
}
function testSend(r) {
  const v = state.testMsg.trim(); if (!v) return;
  const chat = testChat(r), mode = state.testMode;
  chat.push(mode === "ask" ? { who: "you", body: v } : { who: "them", from: r.from, time: "Just now", body: v });
  chat.push({ who: "typing" });
  state.testMsg = "";
  setTimeout(() => { chat.splice(chat.findIndex((m) => m.who === "typing"), 1, testAnswer(v, r, mode)); render(); }, 900);
}

function rateLine(r, m, i) {
  const key = `${r.id}:${i}`;
  const body = m.rate === "good" ? `<span class="rate-done">${icon("thumbUp")}Good. I'll keep answering like this.</span>`
    : m.rate === "fixed" ? `<span class="rate-done">${icon("check")}${esc(m.fixed)}</span>`
    : `<button class="rate" data-testrate="${key}:good" title="Good">${icon("thumbUp")}Good</button><button class="rate" data-testrate="${key}:bad" title="Not good">${icon("thumbDown")}Not good</button>`;
  return `<div class="msg out rate-line"><div class="rate-row">${body}</div></div>`;
}

function testMessage(r, m, i) {
  if (m.who === "them") return message({ from: m.from, to: "Fernway Forum team", time: m.time, body: m.body });
  if (m.who === "you") return message({ from: "You", private: true, note: "To the agent", body: m.body });
  if (m.who === "note") return message({ from: "Planned agent", agent: true, private: true, body: m.body });
  if (m.who === "typing") return `<div class="msg out"><span class="avatar agent-orb look-left thinking"></span><div class="card typing"><span></span><span></span><span></span></div></div>`;
  if (state.testEdit === `${r.id}:${i}`) return `<div class="msg out"><span class="avatar agent-orb look-left"></span><div class="card improve-card">
      <div class="card-to">Show me a better reply</div>
      <textarea data-testdraft="${r.id}:${i}">${esc(state.testDraft[`${r.id}:${i}`] ?? m.body)}</textarea>
      <div class="improve-foot"><button class="btn btn-ghost" data-testundo="${r.id}:${i}">Cancel</button><button class="btn btn-primary" data-testsave="${r.id}:${i}">Save</button></div>
    </div></div>`;
  return message({ from: "Planned agent", out: true, meta: "Test reply. Not sent.", body: m.body, why: m.rate === "fixed" ? "" : m.why }) + rateLine(r, m, i);
}

const PLAY = { id: "play", play: true, from: "Test attendee" };
const testFind = () => PLAY;
const TEST_IDEAS = [
  "Where can our coach park on day one?",
  "Is there a dress code for the welcome dinner?",
  "What's the Wi-Fi password at the venue?",
  "I was charged twice. Can I get a refund?",
  "Is there a shuttle from the airport?",
  "What time does registration open?",
  "Can I bring a plus-one to the dinner?",
];
const ASK_IDEAS = ["Why did you answer like that?", "Where did you find that?", "What do you always ask me about?"];

function testComposer(r) {
  const ask = state.testMode === "ask", chat = testChat(r);
  const said = new Set(chat.map((m) => m.body));
  const ideas = chat.length ? (ask ? ASK_IDEAS : TEST_IDEAS).filter((q) => !said.has(q)) : [];
  return `${ideas.length ? `<div class="idea-row">${ideas.map((q) => `<button class="test-idea" data-testidea="${esc(q)}">${esc(q)}</button>`).join("")}</div>` : ""}<div class="composer-wrap"><div class="composer test-compose">
    <textarea data-testmsg="${r.id}" rows="1" placeholder="${ask ? "Ask why I answered like that" : "Write an email as an attendee"}">${esc(state.testMsg)}</textarea>
    <div class="composer-foot"><div class="test-modes"><button class="tm ${ask ? "" : "on"}" data-testmode="email">${icon("mail")}As an attendee</button><button class="tm ${ask ? "on" : ""}" data-testmode="ask"><span class="agent-orb small look-right"></span>Ask the agent</button></div><button class="send-up" data-testsend="${r.id}" title="Send">${icon("arrowUp")}</button></div>
  </div></div>`;
}

function testDetail() {
  const r = PLAY, chat = testChat(r);
  const empty = `<div class="test-empty"><span class="agent-orb look-right alive"></span><div class="empty-title">Try me out</div><div class="empty-sub">Pick an email or write your own. Nothing is sent.</div>
    <div class="test-ideas">${TEST_IDEAS.slice(0, 3).map((q) => `<button class="test-idea" data-testidea="${esc(q)}">${esc(q)}</button>`).join("")}</div></div>`;
  return `
  <section class="thread">
    <div class="thread-head">
      ${state.setup ? "" : `<button class="icon-btn" data-test="close" title="Back">${icon("chevron")}</button>`}
      <div class="head-text" style="flex:1;min-width:0"><div class="thread-title"><span class="title-ic">${icon("flask")}</span>Test the agent</div></div>
      ${state.setup ? `<button class="icon-btn" data-test="close" title="Close">${icon("x")}</button>` : ""}
    </div>
    <div class="messages">${chat.length ? chat.map((m, i) => testMessage(r, m, i)).join("") : empty}</div>
    ${testComposer(r)}
  </section>`;
}
function runTest() {
  state.test = "done"; state.testMode = "email"; setTimeout(() => document.querySelector("[data-testmsg]")?.focus());
  return;
  state.test = "running"; state.aiBar = false; state.testBanner = false; state.changes = 0; state.testOpen = null; state.testFilter = "diff";
  setTimeout(() => { if (state.test === "running") { state.test = "done"; render(); } }, 1600);
}
// What a change looks like: anything the brief holds
const briefSig = () => JSON.stringify([state.holdAll, state.inboxes.map((b) => b.addr + b.owners.join()), state.topics.map((t) => t.id + t.where), state.limits.map((l) => l.id + l.where), state.access.map((a) => a.id + a.can), Object.values(KNOW).map((k) => k.docs.length + "/" + k.gaps.length), JSON.stringify(state.gapAnswers), state.suggestions.length, state.prompt.length]);

function saveNewRule() {
  const nr = state.newRule;
  if (!nr || !nr.name.trim()) return;
  const t = { id: "t" + Date.now(), name: cap(nr.name.trim()), where: nr.where };
  state.topics.push(t); state.flash = t.id; state.newRule = null; state.showAll = true;
}

// ---------------- Next time: move the thread's topic
const NEXT = {
  a1: "Medical dietary needs", a2: "Currency and refund questions", n1: "AV quote changes", s1: "Hotel room changes", a3: "Session time changes", n2: "Supplier deposits",
  w1: "Catering follow-ups", w2: "Rooming lists", w3: "Airport pickups", w4: "Speaker AV requests",
  h1: "Dietary preferences", h2: "Parking and charging", h3: "Badge changes", h4: "Shuttle times", h5: "Late check-ins",
  r1: "Registration updates", c2: "Signed supplier agreements",
};

function moreMenu(c) {
  if (!state.more) return "";
  const mode = c.needs ? "handle" : "bring";
  const cur = owner(c), people = ["me", "Noa", "Theo"];
  return `<div class="menu more-menu">
    <div class="menu-label">Delegate to</div>
    ${people.map((k) => `<button class="menu-item" data-delegate="${c.id}:${k}"><span class="mi-ic">${who(k)}</span><span>${k === "me" ? "Me" : OWNER_NAME[k]}</span>${cur === k ? icon("check") : ""}</button>`).join("")}
    <div class="menu-label">Next time</div>
    <button class="menu-item" data-next="${c.id}:${mode}"><span class="mi-ic">${icon("repeat")}</span><span>${mode === "handle" ? "Handle these yourself" : "Bring these to me"}</span></button>
  </div>`;
}

const SETUP_STEPS = [["book", "Context", "What it should know about your event"], ["wrench", "Tools", "What it can reach, and what it can change"], ["list", "Instructions", "When it should ask you first"], ["flask", "Test", "Try it before anything is sent"]];
function setupCta() {
  return `
  <section class="thread">
    <div class="messages"><div class="test-empty setup-cta">
      <span class="agent-orb look-right alive"></span>
      <div class="setup-title">Set up your inbox agent</div>
      <div class="empty-sub">It replies to attendees and suppliers for your events, and brings you anything that needs a person. Setup takes about 5 minutes.</div>
      <div class="set-card rules-card setup-steps">${SETUP_STEPS.map(([ic, t, sub]) => `<div class="rule-row"><span class="doc-name">${icon(ic)}<span class="rr-text"><span class="rr-title">${t}</span><span class="rr-sub">${sub}</span></span></span></div>`).join("")}</div>
      <button class="btn btn-primary setup-go" data-setup="start">Set up your agent</button>
    </div></div>
  </section>`;
}
function detail() {
  if (state.settings) return settingsDetail();
  if (state.setup) return setupCta();
  if (state.revealing) return revealDetail();
  if (state.sel === "today") return todayDetail();
  const c = ITEMS.find((x) => x.id === state.sel);
  if (!c) return nothingOpen();
  let foot;
  const ho = state.handover && state.handover.id === c.id ? state.handover : null;
  if (ho) foot = `<div class="composer-wrap"><div class="composer handover-compose">
      <div class="composer-top composer-label">${who(ho.to)} Handover to ${OWNER_NAME[ho.to]}</div>
      <textarea data-handover="1">${esc(ho.text)}</textarea>
      <div class="composer-foot" style="justify-content:flex-end;gap:8px">
        <button class="btn btn-ghost" data-hocancel="1">Cancel</button>
        <button class="btn btn-primary" data-hosend="1" ${ho.text.trim() ? "" : "disabled"}>Hand to ${OWNER_NAME[ho.to]}</button>
      </div>
    </div></div>`;
  else if (c.needs) foot = composer(c);
  else if (c.delegated) foot = `<div class="handled-foot"><div class="handled-bar plan">
      <span class="note">${who(c.delegated)}<b>${OWNER_NAME[c.delegated]} has this now</b><span>I won't reply here.</span></span>
      <button class="btn btn-ghost" data-delegate="${c.id}:me">Take back</button>
    </div></div>`;
  else if (drafting(c)) foot = draftComposer(c);
  else if (c.waiting) foot = `<div class="handled-foot"><div class="handled-bar plan wait">
      <span class="note">${icon("hourglass")}<b>Waiting on ${esc(c.waiting.on)} since ${esc(c.waiting.since)}</b><span>Following up ${esc(c.waiting.next)}. Yours if no reply by ${esc(c.waiting.stuck)}.</span></span>
      <button class="btn btn-ghost" data-takeover="${c.id}">Take over</button>
      <button class="btn btn-primary" data-followup="${c.id}">Follow up now</button>
    </div></div>`;
  else if (c.kind === "notice" && !c.sentByYou) foot = `<div class="handled-foot"><div class="handled-bar">
      <span class="note">${icon("check")}<b>For your information</b></span>
    </div></div>`;
  else if (state.correcting === c.id) foot = `<div class="composer-wrap"><div class="composer">
      <div class="composer-top composer-label">${icon("mail")} Email</div>
      <textarea data-draft="${c.id}:fix">${esc(state.drafts[c.id + ":fix"] || "")}</textarea>
      <div class="composer-foot" style="justify-content:flex-end;gap:8px">
        <button class="stop-like ${state.stopLike[c.id] ? "on" : ""}" data-stoplike="${c.id}"><span class="sl-box">${state.stopLike[c.id] ? icon("check") : ""}</span>Bring emails like this to me</button>
        <button class="btn btn-ghost" data-uncorrect="${c.id}">Cancel</button>
        <button class="btn btn-primary" data-send="${c.id}" ${(state.drafts[c.id + ":fix"] || "").trim() ? "" : "disabled"}>Send correction</button>
      </div>
    </div></div>`;
  else if (state.replying === c.id) foot = `<div class="composer-wrap"><div class="composer">
      <div class="composer-top composer-label">${icon("mail")} Reply to ${esc(contact(c))}</div>
      <textarea data-draft="${c.id}:more" placeholder="Write your reply">${esc(state.drafts[c.id + ":more"] || "")}</textarea>
      <div class="composer-foot" style="justify-content:flex-end;gap:8px">
        <button class="btn btn-ghost" data-unreply="${c.id}">Cancel</button>
        <button class="btn btn-primary" data-sendmore="${c.id}" ${(state.drafts[c.id + ":more"] || "").trim() ? "" : "disabled"}>Send</button>
      </div>
    </div></div>`;
  else if (c.sentByYou) foot = `<div class="handled-foot"><div class="handled-bar">
      <span class="note">${icon("check")}<b>${state.checked[c.id] === "corrected" ? "Corrected by you" : "Sent by you"}</b><span>${esc(c.how)}</span></span>
      <button class="btn btn-ghost" data-reply="${c.id}">Reply</button>${nextBtn(c)}
    </div></div>`;
  else foot = `<div class="handled-foot"><div class="handled-bar">
      <span class="note">${icon("check")}<b>${state.checked[c.id] ? "Checked by you" : "Handled by the agent"}</b><span>${howHtml(c)}</span></span>
      ${CORRECTIONS[c.id] ? `<button class="btn btn-ghost" data-correct="${c.id}">Correct this</button>` : ""}
      ${state.checked[c.id] || state.settled === c.id ? "" : `<button class="btn btn-primary" data-check="${c.id}">Looks right</button>`}${nextBtn(c)}
    </div></div>`;
  return `
  <section class="thread ${drafting(c) && c.messages.length === 1 ? "fresh-draft" : ""}">
    ${head(c)}
    <div class="messages">${handoverNote(c)}${c.messages.filter((m, i) => !(drafting(c) && i === lastAgentIdx(c))).map((m) => message(m)).join("")}${noteFor(c)}${learnFor(c)}</div>
    ${foot}
  </section>`;
}

function render() {
  const oldSet = document.querySelector(".settings"), oldSetTop = oldSet ? oldSet.scrollTop : 0, oldSetY = oldSet ? oldSet.getBoundingClientRect().top : 0, oldTab = state.briefTab + (state.test || "");
  const hadBanner = !!document.querySelector(".test-banner");
  const oldMsgs = document.querySelector(".ai-msgs"), oldPanel = document.querySelector(".ai-panel"), hadPanel = !!oldPanel, oldTop = oldMsgs ? oldMsgs.scrollTop : 0;
  const oldList = document.querySelector(".list"), listShown = !!oldList && getComputedStyle(oldList).display !== "none";
  if (state.settings) {
    const sig = briefSig();
    if (state.lastSig && sig !== state.lastSig && !state.test && !state.setup) { state.changes++; state.testBanner = true; }
    state.lastSig = sig;
  }
  const aiOpen = (state.settings && state.aiBar) || state.aiBar === "guide";
  // The chat sits beside the page, on the same ground as the nav, not inside it
  document.getElementById("root").innerHTML = `<div class="app ${aiOpen ? "ai-open" : ""}">${nav()}<main class="main ${aiOpen ? "ai-open" : ""}">${list()}${detail()}</main>${aiOpen ? aiPanel() : ""}</div>`;
  slideChat(oldPanel, oldList, listShown);
  const m = document.querySelector(".messages");
  if (m && document.querySelector(".msg")) m.scrollTop = m.scrollHeight;
  const ta = document.querySelector("textarea[data-draft]");
  if (ta) fit(ta);
  const hoTa = document.querySelector("[data-handover]"); if (hoTa) fit(hoTa);
  const am = document.querySelector(".ai-msgs");
  if (am) {
    if (hadPanel) {
      // Jump to the bottom, then slide everything up from where it was, as one motion (no scroll fighting the message animation)
      document.querySelector(".ai-panel").classList.add("steady");
      const target = am.scrollHeight - am.clientHeight, delta = Math.round(target - oldTop);
      am.scrollTop = target;
      if (delta > 0 && delta < 600 && !calm.matches) {
        const kids = [...am.children];
        kids.forEach((k) => { k.style.transition = "none"; k.style.transform = `translateY(${delta}px)`; });
        void am.offsetHeight;
        kids.forEach((k) => { k.style.transition = "transform .34s cubic-bezier(.2,.7,.2,1)"; k.style.transform = ""; });
        setTimeout(() => kids.forEach((k) => { k.style.transition = ""; }), 380);
      }
    }
    else am.scrollTop = am.scrollHeight;
  }
  if (!hadBanner) document.querySelector(".test-banner")?.classList.add("enter");
  state.guideSeen = state.guideChat.length; if (state.newChat) state.newSeen = state.newChat.length;
  const ns = document.querySelector(".settings"); if (ns && oldSet && oldTab === state.briefTab + (state.test || "")) ns.scrollTop = oldSetTop + (ns.getBoundingClientRect().top - oldSetY); // a banner appearing above does not move the content
}
// The chat slides in from the right and back out; the inbox list slides aside to make room (and back)
const SLIDE_MS = 320, calm = matchMedia("(prefers-reduced-motion: reduce)");
function slide(el, prop, from, to, done) {
  el.style.transition = "none"; el.style[prop] = from; el.style.opacity = from === "0px" ? "1" : "0"; void el.offsetWidth;
  el.style.transition = `${prop.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())} ${SLIDE_MS}ms cubic-bezier(.32,.72,0,1), opacity ${SLIDE_MS * 0.8}ms ease`;
  el.style[prop] = to; el.style.opacity = to === "0px" ? "1" : "0";
  setTimeout(() => { el.style.transition = el.style[prop] = el.style.opacity = ""; done && done(); }, SLIDE_MS + 30);
}
function slideChat(oldPanel, oldList, listShown) {
  if (calm.matches) return;
  const app = document.querySelector(".app"), panel = document.querySelector(".ai-panel"), list = document.querySelector(".list");
  const listNow = !!list && getComputedStyle(list).display !== "none";
  if (panel && !oldPanel) { // opening
    panel.classList.add("steady"); slide(panel, "marginRight", `-${panel.offsetWidth}px`, "0px");
    if (listShown && !listNow && oldList) { // the list steps aside
      const ghost = oldList; ghost.style.display = "flex"; ghost.style.pointerEvents = "none";
      document.querySelector(".main").prepend(ghost); slide(ghost, "marginLeft", "0px", `-${ghost.offsetWidth}px`, () => ghost.remove());
    }
  } else if (oldPanel && !panel) { // closing
    const w = oldPanel.offsetWidth || oldPanel.getBoundingClientRect().width;
    oldPanel.classList.add("steady"); oldPanel.style.pointerEvents = "none"; app.append(oldPanel);
    slide(oldPanel, "marginRight", "0px", `-${oldPanel.offsetWidth || w}px`, () => oldPanel.remove());
    if (!listShown && listNow) slide(list, "marginLeft", `-${list.offsetWidth}px`, "0px");
  }
}
function fit(ta) {
  if (!ta.clientWidth) { refitLater(ta); return; } // not laid out yet (e.g. a hidden deck slide)
  ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 260) + "px";
  refitLater(ta);
}
// Re-measure when the box changes width, so text never ends up cut off.
const fitRO = typeof ResizeObserver === "function" ? new ResizeObserver((es) => es.forEach((e) => { const ta = e.target, w = ta.clientWidth; if (w && w !== ta._fitW) { ta._fitW = w; fit(ta); } })) : null;
// Web fonts can land after the first measure and change how lines wrap.
document.fonts?.ready.then(() => document.querySelectorAll("textarea").forEach((ta) => { if (ta.style.height) fit(ta); }));
function refitLater(ta) { if (fitRO && !ta._fitObs) { ta._fitObs = true; fitRO.observe(ta); } }

function resolve(c, how) {
  c.needs = false;
  c.owner = "me";
  c.how = how;
  if (c.doneTitle) c.title = c.doneTitle;
  c.time = "now";
  // Stay on the thread so you see your reply land; it leaves Needs you once you move on
  state.sel = c.id;
  state.settled = state.view === "needs" ? c.id : null;
}
// Where "Next" goes after you finish a thread in Needs you
function nextBtn(c) {
  if (state.settled !== c.id) return "";
  const next = needs().filter(inFilters).sort(byDeadline)[0];
  return next ? `<button class="btn btn-primary" data-sel="${next.id}">Next${icon("arrowRight")}</button>` : `<button class="btn btn-primary" data-view="all">All caught up</button>`;
}

// ------------------------------------------------------------------ events
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-docremove],[data-docundo],[data-senddraft],[data-draftmode],[data-inbev],[data-docadd],[data-reply],[data-unreply],[data-sendmore],[data-todaydismiss],[data-newinbox],[data-cancelinbox],[data-saveinbox],[data-askidea],[data-navchat],[data-unstage],[data-view],[data-sel],[data-send],[data-done],[data-ev],[data-type],[data-urg],[data-by],[data-inbox],[data-fcat],[data-menu],[data-clear],[data-remove],[data-pick],[data-followup],[data-takeover],[data-search],[data-pulse],[data-go],[data-find],[data-ask],[data-check],[data-correct],[data-uncorrect],[data-settings],[data-more],[data-next],[data-hocancel],[data-hosend],[data-inbowner],[data-inbremove],[data-holdall],[data-stoplike],[data-delegate],[data-topic],[data-move],[data-renameopen],[data-aibar],[data-addline],[data-suggest],[data-aiapply],[data-addrule],[data-saverule],[data-else],[data-aiidea],[data-cancelrule],[data-showall],[data-brief],[data-briefev],[data-gap],[data-gapcancel],[data-gapsave],[data-doc],[data-limit],[data-addlimit],[data-cancellimit],[data-savelimit],[data-removelimit],[data-addtool],[data-test],[data-testbanner],[data-testtab],[data-testrow],[data-testfix],[data-testundo],[data-testimprove],[data-testrate],[data-testsave],[data-testsend],[data-testmode],[data-testidea],[data-setup],[data-guide],[data-guidereply],[data-guidesend],[data-chatmenu],[data-chatpick],[data-newchat],[data-chatwide]");
  if (!t) { if (state.menu || state.more || state.topicMenu) { state.menu = null; state.more = false; state.topicMenu = null; render(); } return; }
  if (!t.dataset.topic && !t.dataset.move) state.topicMenu = null;
  { const d = t.dataset; if ((d.sel && d.sel !== state.settled) || d.view || d.go || d.find || d.pulse) state.settled = null; } // moving on lets a finished thread leave Needs you
  if (!t.dataset.move) state.flash = null;
  if (!t.dataset.more) state.more = false;
  const d = t.dataset;
  if (d.menu) { state.menu = state.menu === d.menu ? null : d.menu; return render(); }
  if (!d.ev && !d.type && !d.urg && !d.by && !d.inbox && !d.fcat) state.menu = null;
  if (d.pick) { const [id, o] = d.pick.split(":"); state.choice[id] = o; }
  if (d.remove) { state[d.remove] = "all"; state.sel = (visible()[0] || {}).id || null; }
  if (d.clear) { state.ev = "all"; state.type = "all"; state.urg = "all"; state.by = "all"; state.inbox = "all"; state.sel = (visible()[0] || {}).id || null; }
  if (d.ev) { state.ev = d.ev; state.sel = (visible()[0] || {}).id || null; }
  if (d.urg) { state.urg = d.urg; state.sel = (visible()[0] || {}).id || null; }
  if (d.inbox) { state.inbox = d.inbox; state.sel = (visible()[0] || {}).id || null; }
  if (d.by) { state.by = d.by; state.sel = (visible()[0] || {}).id || null; }
  if (d.type) { state.type = d.type; state.sel = (visible()[0] || {}).id || null; }
  if (d.view) { if (state.sel === "today") state.todayDone = true; state.view = d.view; state.sel = (visible()[0] || {}).id || null; }
  if (d.settings) state.settings = d.settings === "toggle" ? !state.settings : false;
  if (d.more) state.more = !state.more;
  if (d.delegate) {
    const [id, k] = d.delegate.split(":"), c = ITEMS.find((x) => x.id === id);
    if (c.wasNeeds === undefined) c.wasNeeds = !!c.needs;
    state.more = false;
    if (k === "me") { c.delegated = null; c.handover = null; c.owner = c.wasNeeds ? null : "me"; c.needs = c.wasNeeds; c.time = "now"; }
    else if (k !== c.delegated) { state.handover = { id, to: k, text: handoverDraft(c) }; setTimeout(() => { const el = document.querySelector("[data-handover]"); if (el) { fit(el); el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }); }
  }
  if (d.inbev) {
    const [id, ev] = d.inbev.split(":"), b = state.inboxes.find((x) => x.id === id);
    if (b.ev.includes(ev)) { if (b.ev.length > 1) b.ev = b.ev.filter((x) => x !== ev); }
    else b.ev = EVENTS.map((e) => e.id).filter((x) => x === ev || b.ev.includes(x));
    state.topicMenu = "inbev:" + id; state.flash = "inb:" + id;
  }
  if (d.inbowner) {
    const [id, k] = d.inbowner.split(":"), b = state.inboxes.find((x) => x.id === id);
    if (b.owners.includes(k)) { if (b.owners.length > 1) b.owners = b.owners.filter((x) => x !== k); }
    else b.owners = ["me", "Noa", "Theo"].filter((x) => x === k || b.owners.includes(x));
    state.topicMenu = "inb:" + id;
  }
  if (d.inbremove) { state.inboxes = state.inboxes.filter((b) => b.id !== d.inbremove); if (state.inbox === d.inbremove) state.inbox = "all"; }
  if (d.hocancel) state.handover = null;
  if (d.hosend && state.handover && state.handover.text.trim()) {
    const ho = state.handover, c = ITEMS.find((x) => x.id === ho.id);
    c.delegated = ho.to; c.owner = ho.to; c.needs = false; c.handover = ho.text.trim(); c.time = "now";
    state.handover = null;
  }
  if (d.senddraft) {
    const c = ITEMS.find((x) => x.id === d.senddraft), m = c.messages[lastAgentIdx(c)];
    const txt = state.drafts[c.id + ":agent"];
    if (txt != null && txt.trim() && txt.trim() !== m.body.trim()) { m.body = txt.trim(); m.edited = true; }
    if (c.waiting) c.waiting = { ...c.waiting, since: "just now" };
    m.approved = true; m.time = "Just now"; c.sentByYou = true; c.how = "Sent just now"; c.owner = "me"; c.time = "now";
  }
  if (d.draftmode) { state.settings = true; state.briefTab = "decide"; state.flash = "hold"; }
  if (d.holdall) { state.holdAll = d.holdall === "on"; state.flash = state.holdAll ? "hold" : null; }
  if (d.stoplike) state.stopLike[d.stoplike] = !state.stopLike[d.stoplike];
  if (d.next) {
    const [id, mode] = d.next.split(":");
    const c = ITEMS.find((x) => x.id === id);
    const name = NEXT[id];
    let t = state.topics.find((x) => x.name === name);
    if (!t) { t = { id: "t" + id, name, where: "me" }; state.topics.push(t); state.showAll = true; }
    t.where = mode === "handle" ? "agent" : "me";
    state.settings = true; state.flash = t.id;
    setTimeout(() => document.querySelector(".rule-row.flash")?.scrollIntoView({ block: "center" }));
  }
  if (d.renameopen) { state.renaming = d.renameopen; setTimeout(() => { const el = document.querySelector("[data-rename]"); if (el) { el.focus(); el.select(); } }); }
  if (d.askidea) { newChatAnswer(d.askidea); render(); return; }
  if (d.todaydismiss) { state.todayDismissed = true; state.todayDone = true; if (state.view === "needs") state.sel = (visible()[0] || {}).id || null; render(); return; }
  if (d.navchat) {
    if (state.aiBar === "guide") state.aiBar = false;
    else { state.aiBar = "guide"; if (!state.guideChat.length || !state.setup) { if (!state.newChat) { state.newChat = []; state.newSeen = 0; } state.chatView = state.setup ? "setup" : "new"; } setTimeout(() => document.querySelector("[data-guidemsg]")?.focus()); }
    render(); return;
  }
  if (d.aibar === "close") { state.aiBar = false; render(); return; }
  if (d.aibar) { const want = d.aibar === "prompt" ? "prompt" : aiModeFor(state.briefTab); state.aiBar = state.aiBar === want ? false : want; state.aiNote = ""; if (state.aiBar) setTimeout(() => document.querySelector("[data-ai]")?.focus()); }
  if (d.suggest) {
    const [id, yes] = d.suggest.split(":");
    const g = state.suggestions.find((x) => x.id === id);
    state.suggestions = state.suggestions.filter((x) => x.id !== id);
    if (yes === "yes" && g.kind === "merge") {
      const at = state.topics.findIndex((t) => g.ids.includes(t.id));
      state.topics = state.topics.filter((t) => !g.ids.includes(t.id));
      state.topics.splice(at, 0, { id: g.id, name: g.name, where: g.where }); state.flash = g.id;
    } else if (yes === "yes" && g.kind === "tighten") {
      const t = state.topics.find((x) => x.id === g.ids[0]); if (t) { t.where = "me"; state.flash = t.id; }
    } else if (yes === "yes" && g.kind === "remove") {
      state.topics = state.topics.filter((t) => !g.ids.includes(t.id));
    } else if (yes === "yes" && g.ids && state.topics.find((x) => x.id === g.ids[0])) {
      const t = state.topics.find((x) => x.id === g.ids[0]); t.where = g.where; state.flash = t.id;
    } else if (yes === "yes") { state.topics.push({ id: g.id, name: g.name, where: g.where }); state.flash = g.id; state.showAll = true; }
  }
  if (d.showall) state.showAll = !state.showAll;
  if (!d.briefev) state.briefEvMenu = false;
  if (d.brief) { state.briefTab = d.brief; if (state.aiBar && state.aiBar !== "guide") state.aiBar = aiModeFor(d.brief); state.gapOpen = null; }
  if (d.briefev) { if (d.briefev === "menu") state.briefEvMenu = !state.briefEvMenu; else { state.briefEv = d.briefev; state.briefEvMenu = false; state.gapOpen = null; } }
  if (d.gap) { state.gapOpen = d.gap; state.gapDraft = state.gapAnswers[d.gap] || ""; setTimeout(() => document.querySelector("[data-gapanswer]")?.focus()); }
  if (d.gapcancel) state.gapOpen = null;
  if (d.gapsave && state.gapDraft.trim()) {
    const k = KNOW[state.briefEv];
    state.gapAnswers[d.gapsave] = state.gapDraft.trim();
    state.flash = "gap:" + d.gapsave; state.gapOpen = null; state.gapDraft = "";
  }
  if (d.doc) { const [ev, id] = d.doc.split(":"); state.settings = true; state.briefTab = "know"; state.briefEv = ev; state.flash = ev + ":" + id; }
  if (d.limit) { state.settings = true; state.briefTab = "decide"; state.flash = "L-" + d.limit; }
  if (d.addlimit) { state.newLimit = { name: "", where: d.addlimit === "agent" ? "agent" : "me", group: d.addlimit }; setTimeout(() => document.querySelector("[data-newlimit]")?.focus()); }
  if (d.newinbox) { state.newInbox = { provider: d.newinbox, addr: "" }; state.topicMenu = null; setTimeout(() => focusEnd(document.querySelector("[data-newinboxaddr]"))); }
  if (d.cancelinbox) state.newInbox = null;
  if (d.saveinbox) { saveNewInbox(); if (state.newInbox) setTimeout(() => focusEnd(document.querySelector("[data-newinboxaddr]"))); }
  if (d.cancellimit) state.newLimit = null;
  if (d.savelimit) saveNewLimit();
  if (d.test === "run") { runTest(); if (state.setup) state.aiBar = false; }
  if (d.test === "close") state.test = null;
  if (d.testbanner) { state.testBanner = false; state.changes = 0; }
  if (d.testtab) { state.testFilter = d.testtab; }
  if (d.testundo) { delete state.testDraft[d.testundo]; state.testEdit = null; }
  if (d.testmode) { state.testMode = d.testmode; setTimeout(() => document.querySelector("[data-testmsg]")?.focus()); }
  if (d.testsend) testSendFrom(d.testsend);
  if (d.setup === "start") { state.setup = "guide"; state.settings = true; state.test = null; state.aiBar = "guide"; state.briefEv = "fw"; if (!state.guideChat.length) guideStart(); }
  if (!d.chatmenu) state.chatMenu = false;
  if (d.chatmenu) state.chatMenu = !state.chatMenu;
  if (d.chatpick) { state.chatView = d.chatpick; state.guideMsg = ""; }
  if (d.newchat) { state.newChat = []; state.newSeen = 0; state.chatView = "new"; state.guideMsg = ""; setTimeout(() => document.querySelector("[data-guidemsg]")?.focus()); }
  if (d.chatwide) state.chatWide = !state.chatWide;
  if (d.docadd) uploadDocs();
  if (d.guide === "connect") guideConnect();
  if (d.guide === "docs") { if (state.chatView === "setup" && state.guideStage === "docs" && !state.docsAdded && !state.reading && !(state.staged || []).length) { state.staged = ["Venue guide.pdf", "Catering plan.pdf", "Travel guide.pdf", "Refund policy.pdf"]; } else guideAddDocs(); }
  if (d.guide === "test") openSetupTest();
  if (d.guide === "live") goLive();
  if (d.guidereply) guideAnswer(d.guidereply);
  if (d.unstage) { state.staged = (state.staged || []).filter((f) => f !== d.unstage); }
  if (d.guidesend && stagedHere()) { guideAddDocs(); }
  else if (d.guidesend && state.guideMsg.trim()) { const v = state.guideMsg; state.guideMsg = ""; guideAnswer(v); setTimeout(() => document.querySelector("[data-guidemsg]")?.focus()); }
  if (d.testidea) { if (!ASK_IDEAS.includes(d.testidea)) state.testMode = "email"; state.testMsg = d.testidea; testSendFrom("play"); }
  if (d.testrate) {
    const [id, i, how] = d.testrate.split(":"), r = testFind(id), m = testChat(r)[+i];
    if (how === "good") { m.rate = "good"; if (m.seed) state.testFix[id] = "ok"; }
    else { state.testEdit = `${id}:${i}`; setTimeout(() => { const el = document.querySelector("[data-testdraft]"); if (el) { fit(el); el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }); }
  }
  if (d.testsave) {
    const [id, i] = d.testsave.split(":"), r = testFind(id), m = testChat(r)[+i];
    const v = (state.testDraft[d.testsave] ?? m.body).trim();
    m.body = v; m.rate = "fixed"; state.testEdit = null; delete state.testDraft[d.testsave];
    if (m.seed) {
      state.testFix[id] = "fix"; m.fixed = r.fixed;
      if (id === "t1") { KNOW.fw.gaps = KNOW.fw.gaps.filter(([g]) => g !== "coach"); if (!KNOW.fw.docs.find(([x]) => x === "answers")) KNOW.fw.docs.push(["answers", "Your answers", 0]); }
      if (id === "t2" && !state.suggestions.find((g) => g.id === "sg5")) state.suggestions.unshift({ id: "sg5", name: "Dress codes", where: "me", why: "You preferred your own reply in a test." });
    } else {
      m.fixed = "Saved. I'll answer like this from now on.";
      const q = testChat(r).slice(0, +i).reverse().find((x) => x.who === "them");
      if (q) state.learned[topicOf(q.body.toLowerCase())] = v;
      if (!KNOW.fw.docs.find(([x]) => x === "answers")) KNOW.fw.docs.push(["answers", "Your answers", 0]);
    }
  }
  if (d.testimprove) { state.testEdit = d.testimprove; setTimeout(() => { const el = document.querySelector("[data-testdraft]"); if (el) { fit(el); el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }); }
  if (d.testfix) state.testEdit = null;
  if (d.testrow) { state.testMode = "email"; state.testMsg = ""; }
  if (d.testrow) state.testOpen = d.testrow === "back" ? null : d.testrow;
  if (d.testfix) {
    const [id, how] = d.testfix.split(":");
    state.testFix[id] = how;
    if (how === "fix" && id === "t1") { KNOW.fw.gaps = KNOW.fw.gaps.filter(([g]) => g !== "coach"); if (!KNOW.fw.docs.find(([x]) => x === "answers")) KNOW.fw.docs.push(["answers", "Your answers", 0]); }
    if (how === "fix" && id === "t2" && !state.suggestions.find((g) => g.id === "sg5")) state.suggestions.unshift({ id: "sg5", name: "Dress codes", where: "me", why: "You preferred your own reply in a test." });
  }
  if (d.addtool) {
    const t = MORE_TOOLS.find((x) => x.id === d.addtool);
    state.access.push({ ...t, can: "read" }); state.flash = "acc:" + t.id; state.topicMenu = null;
  }
  if (d.removelimit) {
    const id = d.removelimit;
    if (id.startsWith("L-")) state.limits = state.limits.filter((l) => l.id !== id);
    else state.topics = state.topics.filter((t) => t.id !== id);
    state.topicMenu = null;
  }
  if (d.addrule) { state.newRule = { name: "", where: "me" }; setTimeout(() => document.querySelector("[data-newrule]")?.focus()); }
  if (d.saverule) saveNewRule();
  if (d.cancelrule) state.newRule = null;
  if (d.else) state.elseOpen = !state.elseOpen;
  if (d.aiidea) { const el = document.querySelector("[data-ai]"); if (el) { el.value = d.aiidea; el.focus(); } return; }
  if (d.aiapply) { const el = document.querySelector("[data-ai]"); if (el && el.value.trim()) aiApply(el.value); setTimeout(() => { const m = document.querySelector(".ai-msgs"); if (m) m.scrollTop = m.scrollHeight; }); setTimeout(() => document.querySelector("[data-ai]")?.focus()); }
  if (d.addline) { const t = { id: "t" + Date.now(), name: "New topic", obj: "clipboard", where: "me", until: "" }; state.topics.push(t); state.renaming = t.id; state.flash = t.id; setTimeout(() => { const el = document.querySelector("[data-rename]"); if (el) { el.focus(); el.select(); } }); }
  if (d.topic) state.topicMenu = state.topicMenu === d.topic ? null : d.topic;
  if (d.docremove) {
    const [ev, id] = d.docremove.split(":"), docs = KNOW[ev].docs, at = docs.findIndex((x) => x[0] === id);
    if (at >= 0) { state.removedDoc = { ev, at, doc: docs[at] }; docs.splice(at, 1); }
    state.topicMenu = null;
  }
  if (d.docundo && state.removedDoc) { const r = state.removedDoc; KNOW[r.ev].docs.splice(r.at, 0, r.doc); state.flash = r.ev + ":" + r.doc[0]; state.removedDoc = null; }
  if (d.move && d.move.startsWith("acc:")) {
    const [, id, k] = d.move.split(":");
    const a = state.access.find((x) => x.id === id);
    if (k === "remove") state.access = state.access.filter((x) => x.id !== id);
    else if (a.can !== k) { a.can = k; state.flash = "acc:" + id; }
    state.topicMenu = null;
  }
  else if (d.move && d.move.startsWith("newL:")) { state.newLimit.where = d.move.slice(5); state.topicMenu = null; }
  else if (d.move && d.move.startsWith("L-")) {
    const [id, k] = d.move.split(":");
    const l = state.limits.find((x) => x.id === id);
    if (l.where !== k) { l.where = k; state.flash = id; }
    state.topicMenu = null;
  }
  else if (d.move && d.move.startsWith("new:")) { state.newRule.where = d.move.slice(4); state.topicMenu = null; }
  else if (d.move) {
    const [id, k] = d.move.split(":");
    const t = state.topics.find((x) => x.id === id);
    if (t.where !== k) { t.where = k; t.tag = "You changed this"; state.flash = id; }
    state.topicMenu = null;
  }
  if (d.sel || d.view) { state.aiBar = false; state.settings = false; state.topicMenu = null; }
  if (d.settings) state.test = null;
  if (d.settings) { state.newRule = null; state.elseOpen = false; state.topicMenu = null; state.flash = null; state.renaming = null; state.aiBar = false; }
  if (d.check) state.checked[d.check] = "checked";
  if (d.correct) { state.correcting = d.correct; state.drafts[d.correct + ":fix"] ??= CORRECTIONS[d.correct].draft; }
  if (d.uncorrect) state.correcting = null;
  if (d.reply) { state.replying = d.reply; setTimeout(() => { const el = document.querySelector(`[data-draft="${d.reply}:more"]`); if (el) { fit(el); el.focus(); } }); }
  if (d.unreply) state.replying = null;
  if (d.sendmore) {
    const c = ITEMS.find((x) => x.id === d.sendmore), body = (state.drafts[c.id + ":more"] || "").trim();
    if (body) { c.messages.push({ from: "You", out: true, body, time: "Just now" }); state.drafts[c.id + ":more"] = ""; state.replying = null; c.how = "Just now"; }
  }
  if (d.sel) { state.correcting = null; state.handover = null; state.replying = null; if (state.sel === "today" && d.sel !== "today") state.todayDone = true; state.sel = d.sel; }
  if (d.ask) ask(d.ask);
  if (d.send === "today") { ask(state.drafts["today:ask"] || ""); render(); return; }
  if (d.send && state.correcting === d.send) {
    const c = ITEMS.find((x) => x.id === d.send);
    c.messages.push({ from: "You", out: true, body: state.drafts[c.id + ":fix"].trim(), time: "Just now" });
    c.sentByYou = true; c.how = "Sent just now";
    if (state.stopLike[c.id] && NEXT[c.id]) {
      const name = NEXT[c.id];
      let t = state.topics.find((x) => x.name === name);
      if (!t) { t = { id: "t" + c.id, name, where: "me" }; state.topics.splice(RULES_SHOWN - 1, 0, t); }
      t.where = "me"; c.how = `Sent just now. ${name} come to you from now on.`;
    }
    state.checked[c.id] = "corrected"; state.correcting = null;
    render(); return;
  }
  if (d.send) {
    const c = ITEMS.find((x) => x.id === d.send);
    c.messages.push({ from: "You", out: true, body: state.drafts[`${c.id}:${RESPONSES[c.id] ? state.choice[c.id] : "own"}`].trim(), time: "Just now" });
    c.waiting = null;
    c.sentByYou = true;
    resolve(c, LESSON[c.id] || "Just now");
  }
  if (d.search === "open") { state.q = ""; state.searchOpening = true; render(); state.searchOpening = false; document.querySelector("[data-q]")?.focus(); return; }
  if (d.search === "close") { state.q = null; state.sel = state.sel || (visible()[0] || {}).id || null; }
  if (d.go) { const [v, ev] = d.go.split("|"); state.view = v; state.ev = ev || "all"; state.sel = (visible()[0] || {}).id || null; }
  if (d.find) { state.view = "all"; state.q = d.find; state.sel = (visible()[0] || {}).id || null; }
  if (d.pulse) { state.ev = d.pulse; state.view = "needs"; state.sel = (visible()[0] || {}).id || null; }
  if (d.followup) {
    const c = ITEMS.find((x) => x.id === d.followup);
    c.messages.push({ from: "Agent", out: true, time: "Just now", body: `Hi ${c.waiting.on.split(" ")[0]},\n\nJust following up on my note above. Could you get back to us when you have a moment?` });
    c.waiting.since = "just now"; c.waiting.followed = true;
  }
  if (d.takeover) {
    const c = ITEMS.find((x) => x.id === d.takeover);
    c.needs = true; c.why = "You took this over";
    state.view = "needs"; state.sel = c.id;
  }
  if (d.done) resolve(ITEMS.find((x) => x.id === d.done), "Just now");
  render();
});

document.addEventListener("input", (e) => {
  if (e.target.hasAttribute && e.target.hasAttribute("data-q")) {
    state.q = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const el = document.querySelector("[data-q]");
    if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    return;
  }
  if (e.target.dataset.guidemsg) { state.guideMsg = e.target.value; fit(e.target); return; }
  if (e.target.dataset.testmsg) { state.testMsg = e.target.value; fit(e.target); return; }
  if (e.target.dataset.testdraft) {
    const id = e.target.dataset.testdraft;
    state.testDraft[id] = e.target.value; fit(e.target);
    return;
  }
  if (e.target.dataset.gapanswer) { state.gapDraft = e.target.value; return; }
  if (e.target.dataset.newinboxaddr && state.newInbox) { state.newInbox.addr = e.target.value; return; }
  if (e.target.dataset.newlimit && state.newLimit) { state.newLimit.name = e.target.value; return; }
  if (e.target.dataset.limitval) { state.payLimit = e.target.value; return; }
  if (e.target.dataset.handover && state.handover) { state.handover.text = e.target.value; fit(e.target); document.querySelector("[data-hosend]")?.toggleAttribute("disabled", !e.target.value.trim()); return; }
  if (e.target.dataset.newrule && state.newRule) { state.newRule.name = e.target.value; return; }
  if (e.target.dataset.prompt) { state.prompt = e.target.value; e.target.style.height = "auto"; e.target.style.height = e.target.scrollHeight + "px"; return; }
  const id = e.target.dataset.draft;
  if (!id) return;
  state.drafts[id] = e.target.value;
  fit(e.target);
  const btn = document.querySelector(`[data-send="${id.split(":")[0]}"]`);
  if (btn) btn.disabled = !e.target.value.trim();
  const sd = id.endsWith(":agent") && document.querySelector(`[data-senddraft="${id.split(":")[0]}"]`);
  if (sd) sd.disabled = !e.target.value.trim();
  const more = id.endsWith(":more") && document.querySelector(`[data-sendmore="${id.split(":")[0]}"]`);
  if (more) more.disabled = !e.target.value.trim();
});

state.sel = (visible()[0] || {}).id || null; // open on the most pressing request
render();

document.addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("inline-link")) { e.preventDefault(); e.target.click(); return; }
  if (e.key === "Escape" && state.q !== null) { state.q = null; render(); }
});

// The orb on the test screen watches the cursor, eased so it never jumps
const gaze = { x: 0, y: 0, tx: 0, ty: 0, run: false };
document.addEventListener("mousemove", (e) => {
  const o = document.querySelector(".agent-orb.alive"); if (!o) return;
  const r = o.getBoundingClientRect(), cl = (v) => Math.max(-1, Math.min(1, v));
  gaze.tx = cl((e.clientX - r.left - r.width / 2) / 240); gaze.ty = cl((e.clientY - r.top - r.height / 2) / 200);
  if (!gaze.run) { gaze.run = true; requestAnimationFrame(gazeStep); }
});
function gazeStep() {
  const o = document.querySelector(".agent-orb.alive");
  gaze.x += (gaze.tx - gaze.x) * 0.12; gaze.y += (gaze.ty - gaze.y) * 0.12;
  if (o) { o.style.setProperty("--gx", gaze.x.toFixed(3)); o.style.setProperty("--gy", gaze.y.toFixed(3)); }
  if (o && (Math.abs(gaze.tx - gaze.x) > 0.002 || Math.abs(gaze.ty - gaze.y) > 0.002)) requestAnimationFrame(gazeStep); else gaze.run = false;
}

// Enter sends a setup reply
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey && e.target.dataset && e.target.dataset.guidemsg) {
    e.preventDefault(); if (stagedHere()) { guideAddDocs(); render(); return; } const v = state.guideMsg; if (!v.trim()) return;
    state.guideMsg = ""; guideAnswer(v); render(); document.querySelector("[data-guidemsg]")?.focus();
  }
});

// Enter sends a test message (Shift+Enter for a new line)
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey && e.target.dataset && e.target.dataset.testmsg) {
    e.preventDefault(); testSendFrom(e.target.dataset.testmsg); render();
  }
});

// Enter sends a question in the Today box (Shift+Enter for a new line)
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey && e.target.dataset && e.target.dataset.draft === "today:ask") {
    e.preventDefault();
    ask(e.target.value);
    render();
    document.querySelector('[data-draft="today:ask"]')?.focus();
  }
});


// Edit with AI (Enter applies) and renaming a topic (Enter saves, Esc cancels)
document.addEventListener("keydown", (e) => {
  const ds = e.target.dataset || {};
  if (ds.ai && e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    const v = e.target.value.trim();
    if (!v) return;
    aiApply(v);
    render();
    document.querySelector("[data-ai]")?.focus();
    const m = document.querySelector(".ai-msgs"); if (m) m.scrollTop = m.scrollHeight;
  }
  if (ds.newinboxaddr && e.key === "Enter") { e.preventDefault(); saveNewInbox(); render(); if (state.newInbox) focusEnd(document.querySelector("[data-newinboxaddr]")); return; }
  if (ds.newinboxaddr && e.key === "Escape") { state.newInbox = null; render(); return; }
  if (ds.newlimit && e.key === "Enter") { e.preventDefault(); saveNewLimit(); render(); return; }
  if (ds.newlimit && e.key === "Escape") { state.newLimit = null; render(); return; }
  if (ds.newrule && e.key === "Enter") { e.preventDefault(); saveNewRule(); render(); return; }
  if (ds.newrule && e.key === "Escape") { state.newRule = null; render(); return; }
  if (ds.rename && (e.key === "Enter" || e.key === "Escape")) {
    e.preventDefault();
    const t = state.topics.find((x) => x.id === ds.rename);
    const v = e.target.value.trim();
    if (e.key === "Enter" && v) { t.name = v; t.obj = objFor(v); }
    state.renaming = null;
    render();
  }
});
document.addEventListener("focusout", (e) => {
  if (e.target.dataset && e.target.dataset.rename && state.renaming) {
    const t = state.topics.find((x) => x.id === e.target.dataset.rename);
    const v = e.target.value.trim();
    if (t && v) t.name = v;
    state.renaming = null;
    setTimeout(render);
  }
});


// Escape hatch back to the website: a small pill outside the product UI, bottom centre.
// Drag it anywhere; it stays where you leave it. Only when the prototype is opened on its own.
if (window.self === window.top) {
  const pill = document.createElement("a");
  pill.className = "exit-pill"; pill.href = "../"; pill.title = "Back to the website";
  pill.innerHTML = `<span class="ep-ic">${icon("exit")}</span><span class="ep-text">Exit prototype</span>`;
  document.body.append(pill);
  try { const p = JSON.parse(localStorage.getItem("exitPill") || "null"); if (p) Object.assign(pill.style, { left: p.x + "px", top: p.y + "px", bottom: "auto", translate: "none" }); } catch (e) {}
  const keepOn = () => {
    if (!pill.style.top) return;
    pill.style.left = Math.max(8, Math.min(innerWidth - pill.offsetWidth - 8, parseFloat(pill.style.left))) + "px";
    pill.style.top = Math.max(8, Math.min(innerHeight - pill.offsetHeight - 8, parseFloat(pill.style.top))) + "px";
  };
  addEventListener("resize", keepOn); keepOn();
  let moved = false;
  pill.addEventListener("pointerdown", (e) => {
    const r = pill.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top, x0 = e.clientX, y0 = e.clientY;
    moved = false; pill.setPointerCapture(e.pointerId);
    const move = (ev) => {
      if (!moved && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 4) return;
      moved = true; pill.classList.add("dragging");
      Object.assign(pill.style, { left: Math.max(8, Math.min(innerWidth - r.width - 8, ev.clientX - dx)) + "px", top: Math.max(8, Math.min(innerHeight - r.height - 8, ev.clientY - dy)) + "px", bottom: "auto", translate: "none" });
    };
    const up = () => {
      pill.removeEventListener("pointermove", move); pill.classList.remove("dragging");
      if (moved) try { localStorage.setItem("exitPill", JSON.stringify({ x: parseFloat(pill.style.left), y: parseFloat(pill.style.top) })); } catch (err) {}
    };
    pill.addEventListener("pointermove", move); pill.addEventListener("pointerup", up, { once: true });
    e.preventDefault();
  });
  pill.addEventListener("click", (e) => { if (moved) { e.preventDefault(); moved = false; } }); // a drag is not a click
}
