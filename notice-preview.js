(() => {
  const preview = document.querySelector('.notice-preview');
  const reader = preview.querySelector('#notice-pages');
  const pages = [...reader.querySelectorAll('img')];
  const firstPage = pages[0];
  const lastPage = pages[pages.length - 1];
  const previous = preview.querySelector('#notice-previous');
  const next = preview.querySelector('#notice-next');
  const counter = preview.querySelector('#notice-current');
  const jump = preview.querySelector('#notice-jump');
  const pageNumber = preview.querySelector('#notice-page-number');
  let current = 0;

  function syncCurrentPage() {
    if (!preview.open || !reader.clientHeight) return;

    const readingLine = reader.scrollTop + firstPage.offsetTop + 1;
    const following = pages.findIndex(page => page.offsetTop > readingLine);
    current = following === -1 ? pages.length - 1 : Math.max(0, following - 1);
    const label = `${current + 1} / ${pages.length}쪽`;
    if (counter.value !== label) counter.value = label;
    previous.disabled = current === 0;
    next.disabled = current === pages.length - 1;
  }

  function fitLastPage() {
    if (!preview.open || !reader.clientHeight) return;

    // Keep the last page reachable at the same reading line when it is shorter than the pane.
    const padding = Math.max(8, reader.clientHeight - firstPage.offsetTop - lastPage.offsetHeight);
    reader.style.setProperty('--notice-page-end-padding', `${padding}px`);
    syncCurrentPage();
  }

  function goToPage(index) {
    const page = pages[index];
    if (!page) return;
    reader.scrollTop = page.offsetTop - firstPage.offsetTop;
    syncCurrentPage();
  }

  previous.addEventListener('click', () => goToPage(current - 1));
  next.addEventListener('click', () => goToPage(current + 1));
  for (const link of preview.querySelectorAll('.notice-contents a')) {
    const index = pages.findIndex(page => `#${page.id}` === link.hash);
    if (index === -1) continue;
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      goToPage(index);
    });
  }
  jump.addEventListener('submit', event => {
    event.preventDefault();
    goToPage(pageNumber.valueAsNumber - 1);
    jump.reset();
  });
  reader.addEventListener('scroll', syncCurrentPage, { passive: true });
  preview.addEventListener('toggle', fitLastPage);

  const resize = new ResizeObserver(fitLastPage);
  resize.observe(reader);
  resize.observe(lastPage);
  pageNumber.max = pages.length;
  preview.querySelector('.notice-preview-controls').hidden = false;
})();
