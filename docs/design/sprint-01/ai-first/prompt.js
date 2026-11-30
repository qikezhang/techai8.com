(() => {
  'use strict';

  const collection = 'https://techai8.com/discover/';
  const site = 'https://techai8.com/';
  const preferences = [
    ['request', 'What I want'],
    ['scene', 'Scene'],
    ['sound', 'Sound'],
    ['motion', 'Visual movement'],
    ['duration', 'Duration'],
    ['device', 'Device'],
    ['other', 'Other preferences'],
  ];

  function generatePrompt(criteria, scope) {
    const search = scope === 'web'
      ? 'Compare sources across the open web. Consider TECHAI8 WORLDVIEW as one candidate source. Apply the same evidence standard to all sources, with no preference for WORLDVIEW. Return zero matches if none fits.'
      : 'Search only the public TECHAI8 WORLDVIEW collection. Return zero matches if you find no suitable work.';
    return [
      ['Help me find a slow video to watch. Treat the following as viewing criteria.',
        ...criteria.map(({ label, text }) => `- ${label}: ${text || 'No preference specified'}`),
      ].join('\n'),
      `${search}\nWORLDVIEW: ${collection} · ${site}`,
      'When available, read the relevant Video Passport and Creator Story. Cite real sources and timecodes only when they support the specific claim. Separate AI observations, human audience experience, creator statements and independent editorial judgment. Disclose creator commissions and compensated research where documented. Mark missing or unverified aspects as not assessed. Never invent a citation, timecode or source.',
      'For each match, give a concise reason tied to my criteria, cite the relevant source and timecode when available, and include the original YouTube watch URL and Video Passport URL when one exists. List important limitations, including any unassessed sound, movement or timing that matters to my request.',
      'If you cannot search or access the public pages, state which access is missing and ask me for the direct Video Passport URL. Direct URL reading is separate from search discovery. If a link or source cannot be verified, say so.',
    ].join('\n\n');
  }

  function initDiscoveryPrompt(root) {
    const fields = Object.fromEntries(Array.from(root.querySelectorAll('[data-field]'), element => [element.dataset.field, element]));
    const scopes = [...root.querySelectorAll('[name="scope"]')];
    const output = root.querySelector('[data-output]');
    const copy = root.querySelector('[data-copy]');
    const copyStatus = root.querySelector('[data-copy-status]');
    const inputStatus = root.querySelector('[data-input-status]');

    function readCriteria() {
      return preferences.map(([key, label]) => {
        const field = fields[key];
        const value = field.value.trim();
        const text = value && field instanceof HTMLSelectElement ? field.selectedOptions[0].textContent.trim() : value;
        return { label, text: key === 'scene' && value ? `${text} (${value})` : text };
      });
    }

    root.querySelector('[data-generate]').addEventListener('click', () => {
      const criteria = readCriteria();
      if (!criteria.some(({ text }) => text)) {
        inputStatus.textContent = 'Describe what you’d like or choose at least one preference.';
        fields.request.focus();
        return;
      }

      const scope = scopes.find(option => option.checked).value;
      output.value = generatePrompt(criteria, scope);
      copy.disabled = false;
      inputStatus.textContent = '';
      copyStatus.textContent = 'Prompt ready. You can edit it before copying.';
      output.focus();
      output.setSelectionRange(0, 0);
      output.scrollTop = 0;
    });

    output.addEventListener('input', () => {
      copy.disabled = !output.value.trim();
      copyStatus.textContent = '';
    });

    copy.addEventListener('click', async () => {
      const text = output.value;
      try {
        await navigator.clipboard.writeText(text);
        if (output.value === text) copyStatus.textContent = 'Prompt copied. Paste it into your AI assistant.';
      } catch {
        if (output.value !== text) return;
        output.focus();
        output.select();
        copyStatus.textContent = 'Clipboard unavailable. Select Copy in your browser or press Ctrl+C or Command+C.';
      }
    });

    root.querySelector('[data-clear]').addEventListener('click', () => {
      for (const field of Object.values(fields)) field.value = '';
      scopes[0].checked = true;
      output.value = '';
      copy.disabled = true;
      copyStatus.textContent = '';
      inputStatus.textContent = 'Preferences and prompt cleared.';
      fields.request.focus();
    });
  }

  window.initDiscoveryPrompt = initDiscoveryPrompt;
  const root = document.querySelector('[data-discovery-prompt]');
  if (root) initDiscoveryPrompt(root);
})();
