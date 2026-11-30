(async () => {
  const container = document.getElementById('review-component');
  try {
    const response = await fetch('./prompt-form.html');
    if (!response.ok) throw new Error('Review component unavailable');
    container.innerHTML = await response.text();
    window.initDiscoveryPrompt(container.querySelector('[data-discovery-prompt]'));
  } catch {
    container.textContent = 'Open this review through the repository’s local HTTP server and reload.';
  } finally {
    container.removeAttribute('aria-busy');
  }
})();
