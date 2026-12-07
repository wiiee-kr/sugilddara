// Country guides supply their own photos, descriptions, and booking destinations.
function guideCardText(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function guideActionForDevice(action, device = navigator) {
  if (!action?.stores) return action;
  const agent = device.userAgent || '';
  const platform = device.userAgentData?.platform || device.platform || '';
  const android = /Android/i.test(platform + ' ' + agent);
  const ios = /iPad|iPhone|iPod|iOS/i.test(platform + ' ' + agent) ||
    (/Mac/i.test(platform) && device.maxTouchPoints > 1);
  if (android && action.stores.android) return {...action, url: action.stores.android};
  if (ios && action.stores.ios) return {...action, url: action.stores.ios};
  const url = /Mac/i.test(platform + ' ' + agent) && action.stores.ios ? action.stores.ios : action.url;
  return {...action, url, label: action.desktopLabel || action.label};
}

function guideMediaCard(item, action, galleryId) {
  const photo = item.photos?.[0];
  const photoButton = photo ? `<button class="place-photo" type="button" data-guide-gallery="${galleryId}" aria-haspopup="dialog" aria-label="${guideCardText(photo.title)} 사진 크게 보기">
    <img src="${guideCardText(photo.src)}" alt="${guideCardText(photo.title)}" loading="lazy" decoding="async">
    ${photo.caption ? '<span class="place-photo-caption">'+guideCardText(photo.caption)+'</span>' : ''}
    <span class="zoom-photo" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24"><path d="M14 4h6v6m-6 0 6-6M10 20H4v-6m0 6 6-6"/></svg></span>
  </button>` : '';
  return `<article class="place-card">${photoButton}
    <div class="place-copy"><h3>${guideCardText(item.name)}</h3>${item.note ? '<p>'+guideCardText(item.note)+'</p>' : ''}${action}</div>
  </article>`;
}
