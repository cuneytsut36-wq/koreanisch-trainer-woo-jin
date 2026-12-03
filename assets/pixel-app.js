(function () {
  'use strict';

  // The coach also understands the sample lines displayed in each exercise.
  const sceneReplies = new Map([
    ['Amerikano hana juseyo.', ['Ne, yeogi isseoyo.', 'Gern, hier ist dein Americano.']],
    ['Mul juseyo.', ['Ne, mul yeogi isseoyo.', 'Gern, hier ist dein Wasser.']],
    ['Seoul-e gayo.', ['Joheun yeohaeng doeseyo!', 'Gute Reise nach Seoul!']],
    ['Jihacheol yeok-i eodiyeyo?', ['Jeogi isseoyo.', 'Die U-Bahn-Station ist dort drüben.']],
    ['Yeogi-eseo meoreoyo?', ['Anio, gakkawoyo.', 'Nein, es ist ganz in der Nähe.']],
    ['Oneul jeongmal joasseoyo.', ['Geuraeyo? Mwol haesseoyo?', 'Ach ja? Was hast du heute gemacht?']],
    ['Jogeum pigonhaeyo.', ['Jom swieoyo.', 'Ruh dich ein bisschen aus.']],
    ['Gachi keopi masilkkayo?', ['Joayo! Eodi galkkayo?', 'Gerne! Wohin sollen wir gehen?']],
    ['Jeoneun haksaeng-ieyo.', ['Mueoseul gongbuhaeyo?', 'Was lernst oder studierst du?']],
    ['Hangug-eoreul gongbuhaeyo.', ['Wae Hangug-eoreul gongbuhaeyo?', 'Warum lernst du Koreanisch?']],
    ['Gachi ilhaego sipeoyo.', ['Joayo. Gachi ilhaeyo!', 'Gerne. Lass uns zusammenarbeiten!']]
  ].map(([sample, reply]) => [normalizeSample(sample), reply]));

  function normalizeSample(text) {
    return text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
  }

  const originalReply = wjV2Respond;
  wjV2Respond = function (message) {
    const reply = typeof message === 'string' && sceneReplies.get(normalizeSample(message));
    return reply && !wjBrain.pending
      ? wjV2Reply(reply[0], reply[1], 'scene')
      : originalReply(message);
  };

  function showVideoControls() {
    if (window.LWPrivacy.allowed('youtube')) return;
    document.querySelectorAll('.v26-video-player').forEach(player => {
      if (player.querySelector('.v26-video-placeholder')) return;

      const placeholder = document.createElement('div');
      placeholder.className = 'v26-video-placeholder';

      const title = document.createElement('strong');
      title.textContent = player.querySelector('iframe')?.title || 'Lernvideo';
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = 'YouTube-Videos aktivieren';
      button.addEventListener('click', () => window.LWPrivacy.ask('youtube'));
      placeholder.append(title, button);
      player.append(placeholder);

      const status = player.closest('.v26-video-card')?.querySelector('.v26-autoplay');
      if (status) status.textContent = 'YouTube lädt erst nach deiner Freigabe.';
    });
  }

  function arrangeChat() {
    const chat = document.querySelector('.v22-woojin .v22-wj-chat');
    const composer = document.querySelector('.v22-woojin .wj-compose');
    if (chat && composer && chat.nextElementSibling !== composer) {
      chat.after(composer);
    }
  }

  const originalRender = render;
  render = function () {
    const result = originalRender.apply(this, arguments);
    showVideoControls();
    arrangeChat();
    return result;
  };
  showVideoControls();
  arrangeChat();
})();
