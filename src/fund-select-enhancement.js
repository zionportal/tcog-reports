const auxiliaryFunds = ['Sunday School', 'WMB', 'ABM', 'CPMA', 'BTI', 'VLB'];

function buildFundSelect(label = 'Sunday School') {
  const select = document.createElement('select');
  select.className = 'select-button';
  select.setAttribute('aria-label', 'Select auxiliary fund');

  auxiliaryFunds.forEach((fund) => {
    const option = document.createElement('option');
    option.value = fund;
    option.textContent = fund;
    option.selected = fund === label;
    select.append(option);
  });

  return select;
}

function enhanceFundSelectors() {
  const dashboardFundButton = document.querySelector('.heading-actions .select-button');

  if (dashboardFundButton && dashboardFundButton.tagName === 'BUTTON') {
    dashboardFundButton.replaceWith(buildFundSelect('Sunday School'));
  }

  document.querySelectorAll('.transaction-form label, .quick-card label').forEach((label) => {
    if (!label.textContent.includes('Fund')) return;

    const select = label.querySelector('select');
    if (!select || select.dataset.enhancedFunds === 'true') return;

    select.innerHTML = '';
    auxiliaryFunds.forEach((fund) => {
      const option = document.createElement('option');
      option.value = fund;
      option.textContent = fund;
      select.append(option);
    });
    select.value = 'Sunday School';
    select.dataset.enhancedFunds = 'true';
  });
}

const observer = new MutationObserver(enhanceFundSelectors);
observer.observe(document.body, { childList: true, subtree: true });

enhanceFundSelectors();
