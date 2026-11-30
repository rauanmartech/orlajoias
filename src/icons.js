const paths = {
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.7 4.7"/>',
  bag: '<path d="M5 8h14l1 13H4L5 8Z"/><path d="M8.5 9V6a3.5 3.5 0 0 1 7 0v3"/>',
  chevron: '<path d="m7 10 5 5 5-5"/>',
  sort: '<path d="M3 7h18M3 17h18"/><circle fill="var(--paper,#fff)" cx="8" cy="7" r="2"/><circle fill="var(--paper,#fff)" cx="16" cy="17" r="2"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  ring: '<circle cx="12" cy="14" r="7"/><path d="m8 6 2-3h4l2 3-4 4-4-4ZM9 6h6"/>',
  earrings: '<path d="M7 3c-1 3-4 6-4 9a4 4 0 0 0 8 0c0-3-3-6-4-9ZM17 8c-1 3-4 6-4 9a4 4 0 0 0 8 0c0-3-3-6-4-9Z"/>',
  necklace: '<path d="M3 3c0 6 3.5 12 9 13 5.5-1 9-7 9-13"/><path d="m12 15 2.5 3.5L12 22l-2.5-3.5z"/>',
  bracelet: '<ellipse cx="12" cy="13" rx="9" ry="7"/><path d="M3.5 11c3 6 14 7 17 0M9 6V4h5v2"/>',
  cuff: '<path d="M10 18c-4 0-8-3-8-7s4.5-7 10-7 10 3 10 7-3.8 6.5-8 7v-4c3-.7 5-2 6-4M3 10c1.5 2 4 3.5 7 4v4"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  home: '<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3z"/>',
  chat: '<path d="M20.5 11a8.5 8.5 0 0 1-12.8 7.4L3 20l1.5-4.4A8.5 8.5 0 1 1 20.5 11Z"/><path d="M8 8c1 4 3 6 7 7"/>',
  trash: '<path d="M3.5 6.5h17M9 6V3h6v3M6 7l1 14h10l1-14M10 10v7M14 10v7"/>'
};
export function icon(key) {
  return `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${paths[key]}</svg>`;
}
