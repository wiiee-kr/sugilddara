/* 2안의 첫 질문. 여행 저장과 상세 화면은 1안의 흐름을 공유한다. */
(() => {
  const countries = [
    ['jp', '일본', '🇯🇵'], ['tw', '대만', '🇹🇼'],
    ['vn', '베트남', '🇻🇳'], ['la', '라오스', '🇱🇦']
  ];

  window.mountManagerV2 = function mountManagerV2(root) {
    const screen = root.querySelector('#manager-v2-screen');
    const actions = root.querySelector('#manager-v2-actions');
    const back = root.querySelector('.manager-v2__back');
    let selected = '';

    screen.innerHTML = '<div class="manager-v2__content">' +
      '<p class="manager-v2__eyebrow">여행 알아보기</p>' +
      '<h1 class="manager-v2__title">어느 나라로 떠나세요?</h1>' +
      '<p class="manager-v2__hint">나라에 맞는 준비를 알려 드릴게요.</p>' +
      '<div class="manager-v2__progress"><progress max="3" value="1" aria-label="여행 만들기 3단계 중 1단계"></progress><span>1 / 3</span></div>' +
      '<div class="manager-v2__scene" aria-hidden="true"><svg viewBox="0 0 180 130"><use href="assets/manager-v2-scenes.svg?guide-v2-steps#country"></use></svg></div>' +
      '<fieldset class="manager-v2__choices manager-v2__choices--country"><legend>여행할 나라</legend>' +
      countries.map(([id, name, flag]) => '<label class="manager-v2__choice"><input type="radio" name="country" value="' + id + '"><span><span class="manager-v2__choice-icon" aria-hidden="true">' + flag + '</span>' + name + '</span></label>').join('') +
      '<a class="manager-v2__choice manager-v2__other" href="#guide/new/countries"><span><span class="manager-v2__choice-icon" aria-hidden="true">🌐</span>다른 나라</span></a>' +
      '</fieldset></div>';
    actions.innerHTML = '<button class="manager-v2__primary" type="button" disabled>다음 질문 보기</button>';
    back.hidden = root.dataset.additional !== 'true';
    back.onclick = () => { location.hash = '#guide'; };
    screen.querySelectorAll('input[name="country"]').forEach(input => input.addEventListener('change', () => {
      selected = input.value;
      actions.querySelector('button').disabled = false;
    }));
    actions.querySelector('button').addEventListener('click', () => {
      if (selected) location.hash = '#guide/new/' + selected + '?from=default';
    });
  };
})();
