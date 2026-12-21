'use strict';

/**
 * ROEH 111 — Project 02
 * Shared site behavior: navigation, motion, price estimates, FAQ/resources,
 * and Formspree inquiry handling. No framework or build step required.
 */
(() => {
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [
    ...parent.querySelectorAll(selector)
  ];

  const money = (value) => Number(value).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  });

  const copyrightYear = $('#copyright-year');
  if (copyrightYear) {
    copyrightYear.textContent = String(new Date().getFullYear());
  }

  const serviceArea = $('#service-area-label');
  if (serviceArea && window.ROEH_CONFIG?.restoreServiceArea) {
    serviceArea.textContent = window.ROEH_CONFIG.restoreServiceArea;
  }

  // ---------------------------------------------------------------------------
  // Accessible mobile navigation
  // ---------------------------------------------------------------------------
  const menuToggle = $('.nav-toggle');
  const navigation = $('#primary-nav');

  const closeNavigation = () => {
    if (!navigation || !menuToggle) {
      return;
    }

    navigation.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('menu-open');
  };

  if (menuToggle && navigation) {
    menuToggle.addEventListener('click', () => {
      const isOpen = !navigation.classList.contains('is-open');

      navigation.classList.toggle('is-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('menu-open', isOpen);
    });

    $$('a', navigation).forEach((link) => {
      link.addEventListener('click', closeNavigation);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
        closeNavigation();
        menuToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      const open = navigation.classList.contains('is-open');
      const outsideMenu = !navigation.contains(event.target);
      const outsideToggle = !menuToggle.contains(event.target);

      if (open && outsideMenu && outsideToggle) {
        closeNavigation();
      }
    });

    window.matchMedia('(min-width:1051px)').addEventListener('change', (event) => {
      if (event.matches) {
        closeNavigation();
      }
    });
  }

  // The More menu holds the same destination links as the footer.
  // Close it when clicking elsewhere, when leaving the page, or with Escape.
  const moreMenu = $('.nav-more');
  if (moreMenu) {
    document.addEventListener('click', (event) => {
      if (!moreMenu.contains(event.target)) moreMenu.open = false;
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && moreMenu.open) {
        moreMenu.open = false;
        moreMenu.querySelector('summary')?.focus();
      }
    });
    $$('.nav-more-links a', moreMenu).forEach((link) => {
      link.addEventListener('click', () => { moreMenu.open = false; });
    });
  }

  // Motion preference is used for short interactive feedback only.
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---------------------------------------------------------------------------
  // Service showcase: manual selection, no autoplay or scroll trapping.
  // The selector links go straight to the service pages without JavaScript.
  // ---------------------------------------------------------------------------
  const showcase = $('[data-showcase]');
  if (showcase) {
    const switcher = $('.showcase-switcher', showcase);
    const links = $$('a[data-preview]', switcher);
    const panels = links.map((link) => document.getElementById(link.dataset.preview));
    if (links.length && panels.every(Boolean)) {
      const buttons = links.map((link) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = link.textContent;
        button.setAttribute('aria-controls', link.dataset.preview);
        link.replaceWith(button);
        return button;
      });
      const selectPanel = (index, moveFocus = false) => {
        buttons.forEach((button, i) => {
          button.setAttribute('aria-pressed', String(i === index));
          panels[i].hidden = i !== index;
          panels[i].classList.remove('is-entering');
        });
        if (!prefersReducedMotion.matches) {
          panels[index].classList.add('is-entering');
        }
        showcase.dataset.scene = panels[index].id.replace('preview-', '');
        if (moveFocus) buttons[index].focus();
      };

      selectPanel(0);
      buttons.forEach((button, index) => {
        button.addEventListener('click', () => selectPanel(index));
        button.addEventListener('keydown', (event) => {
          let next;
          if (event.key === 'ArrowRight') next = (index + 1) % buttons.length;
          if (event.key === 'ArrowLeft') next = (index - 1 + buttons.length) % buttons.length;
          if (event.key === 'Home') next = 0;
          if (event.key === 'End') next = buttons.length - 1;
          if (next === undefined) return;
          event.preventDefault();
          selectPanel(next, true);
        });
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Chapter navigation and reading progress. A single passive scroll listener
  // tracks the current service/section without overriding normal browser scroll.
  // ---------------------------------------------------------------------------
  const header = $('.site-header');
  const chapterGroups = $$('[data-section-nav]').map((nav) => ({
    nav,
    links: $$('a[href^="#"]', nav).map((link) => ({
      link,
      section: document.getElementById(link.hash.slice(1))
    })).filter((item) => item.section)
  }));

  let scrollFrame = 0;
  const updateReadingPosition = () => {
    scrollFrame = 0;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.max(0, Math.min(1, window.scrollY / maxScroll)) : 0;
    header?.classList.toggle('scrolled', window.scrollY > 24);
    header?.style.setProperty('--reading-progress', String(progress));

    chapterGroups.forEach(({ nav, links }) => {
      if (!links.length) return;
      const headerHeight = header?.getBoundingClientRect().height || 0;
      const chapterHeight = getComputedStyle(nav).position === 'sticky' ?
        nav.getBoundingClientRect().height : 0;
      const activationLine = headerHeight + chapterHeight + 40;
      let active = links[0];
      for (const item of links) {
        if (item.section.getBoundingClientRect().top <= activationLine) active = item;
      }
      if (progress >= .995) active = links[links.length - 1];
      links.forEach(({ link, section }) => {
        const selected = link === active.link;
        if (selected) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
        if (section.classList.contains('journey-card')) {
          section.dataset.active = String(selected);
        }
      });
    });
  };

  const queueReadingUpdate = () => {
    if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateReadingPosition);
  };
  window.addEventListener('scroll', queueReadingUpdate, { passive: true });
  window.addEventListener('resize', queueReadingUpdate);
  window.addEventListener('load', queueReadingUpdate, { once: true });
  queueReadingUpdate();

  // Animate headings/cards once as they enter the viewport. Content never
  // starts hidden, even if an observer is unavailable or motion is disabled.
  if ('IntersectionObserver' in window && !prefersReducedMotion.matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    }, { threshold: .13 });
    $$('.section-heading, .journey-card').forEach((element) => observer.observe(element));
    prefersReducedMotion.addEventListener('change', (event) => {
      if (event.matches) observer.disconnect();
    });
  }

  // ---------------------------------------------------------------------------
  // Feedback when a visitor changes a pricing calculator field
  // ---------------------------------------------------------------------------
  const highlightEstimate = (output) => {
    if (prefersReducedMotion.matches || !output) {
      return;
    }

    const panel = output.closest('.calculator-result');
    if (!panel) {
      return;
    }

    panel.classList.remove('is-updating');
    void panel.offsetWidth; // Restart the CSS animation on successive edits.
    panel.classList.add('is-updating');
  };

  $$('.calculator-result').forEach((panel) => {
    panel.addEventListener('animationend', () => {
      panel.classList.remove('is-updating');
    });
  });

  // ---------------------------------------------------------------------------
  // Price estimates (planning only; never binding customer quotations)
  // ---------------------------------------------------------------------------
  const rates = window.ROEH_CONFIG?.pricing || {launch:350,personal:500,establish:750,elevate:1500,essential:49,advanced:99,complete:199,restoreMinimum:75,restoreHourly:50,restoreVisit:75,extraPage:199,copyPage:175,materialMultiplier:1.15};
  const digitalTier = $('#digital-tier');
  document.querySelectorAll('[data-rate]').forEach(el => {
    const value = rates[el.dataset.rate];
    if (typeof value !== 'number') return;
    if (el.tagName === 'OPTION' && el.parentElement.id === 'digital-tier') el.value = String(value);
    el.textContent = (el.dataset.prefix || '') + money(value) + (el.dataset.suffix || '');
  });

  // One calculation supplies both the displayed amount and inquiry notes.
  const digitalEstimate = () => {
    const pages = Math.max(0, Math.min(20, Number($('#extra-pages')?.value) || 0));
    const copyPages = Math.max(0, Math.min(20, Number($('#copy-pages')?.value) || 0));
    const care = Boolean($('#care-add')?.checked);
    const monthly = care ? rates[$('#digital-care-plan')?.value || 'essential'] : 0;
    const total = (Number(digitalTier?.value) || 0) +
      pages * rates.extraPage + copyPages * rates.copyPage;
    return { pages, copyPages, care, monthly, total };
  };

  const restoreEstimate = () => {
    const hours = Math.max(0, Math.min(100, Number($('#restore-hours')?.value) || 0));
    const supplierCost = Math.max(0, Math.min(100000, Number($('#restore-material')?.value) || 0));
    const total = Math.max(rates.restoreMinimum, rates.restoreHourly * hours) + supplierCost * rates.materialMultiplier;
    return { hours, supplierCost, total, monthly:rates[$('#restore-care-plan')?.value] || 0 };
  };

  // ---------------------------------------------------------------------------
  // ROEH Life resource filters and print action
  // ---------------------------------------------------------------------------
  const resourceCards = $$('.resource-card');

  if (resourceCards.length) {
    const resourceCount = $('#resource-count');
    const resourceEmpty = $('#resource-empty');
    if (resourceCount) {
      resourceCount.textContent =
        `Showing ${resourceCards.length} of ${resourceCards.length} resources`;
    }

    $$('.filter-pill').forEach((button) => {
      button.addEventListener('click', () => {
        const topic = button.dataset.resourceFilter;

        $$('.filter-pill').forEach((item) => {
          const selected = item === button;
          item.classList.toggle('is-active', selected);
          item.setAttribute('aria-pressed', String(selected));
        });

        let shown = 0;
        resourceCards.forEach((card) => {
          const match = topic === 'all' || card.dataset.resourceCategory === topic;
          card.hidden = !match;
          if (match) {
            shown++;
          }
        });

        if (resourceCount) {
          resourceCount.textContent =
            `Showing ${shown} of ${resourceCards.length} resources`;
        }
        if (resourceEmpty) {
          resourceEmpty.hidden = shown !== 0;
        }
      });
    });

    $('#print-resources')?.addEventListener('click', () => window.print());
  }

  // ---------------------------------------------------------------------------
  // Carry Digital and Restore calculator notes into a prefilled inquiry.
  // ---------------------------------------------------------------------------
  const digitalEstimateLink = $('#digital-estimate-link');
  const restoreEstimateLink = $('#restore-estimate-link');
  const tierLabels = {
    [rates.launch]: 'Launch',
    [rates.personal]: 'Personal',
    [rates.establish]: 'Establish',
    [rates.elevate]: 'Elevate'
  };

  const estimateHref = (divisionName, summary, packageName = '') => {
    const params = new URLSearchParams({
      division: divisionName,
      estimate: summary
    });

    if (packageName) {
      params.set('package', packageName);
    }

    return 'contact.html?' + params.toString();
  };

  // Update the visible totals and estimate links using one calculation per
  // division. Keeping them together prevents mismatched quoted amounts.
  const breakdown = (id, rows) => {
    const node = $(id); if (!node) return;
    node.replaceChildren(...rows.map(([label,value])=>{const row=document.createElement('div');const dt=document.createElement('dt');const dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;row.append(dt,dd);return row;}));
  };
  const refreshEstimates = () => {
    if (digitalTier) {
      const pkg = tierLabels[digitalTier.value] || 'Custom project';
      const { pages, copyPages, care, monthly, total } = digitalEstimate();
      $$('[data-package]').forEach(button=>button.setAttribute('aria-pressed',String(Number(digitalTier.value)===rates[button.dataset.package])));
      breakdown('#digital-breakdown', [['Package',money(Number(digitalTier.value))],['Additional pages',money(pages*rates.extraPage)],['Copywriting',money(copyPages*rates.copyPage)],['Monthly care',money(monthly)+'/month']]);
      const totalOutput = $('#digital-total');
      if (totalOutput) totalOutput.textContent = money(total);

      if (digitalEstimateLink) {
        const notes = `${pkg} starting package; ${pages} extra standard pages; ` +
          `${copyPages} optional copywriting pages; optional monthly website care: ` +
          `${care ? money(monthly)+'/month' : 'no'}; one-time illustrative total ${money(total)} before taxes and third-party fees.`;
        digitalEstimateLink.href = estimateHref('Digital', notes, pkg);
      }
    }

    if ($('#restore-hours')) {
      const { hours, supplierCost, total, monthly } = restoreEstimate();
      breakdown('#restore-breakdown',[['Labor',money(Math.max(rates.restoreMinimum,hours*rates.restoreHourly))],['Materials including handling',money(supplierCost*rates.materialMultiplier)],['Monthly care',money(monthly)+'/month']]);
      const totalOutput = $('#restore-total');
      if (totalOutput) totalOutput.textContent = money(total);

      if (restoreEstimateLink) {
        const notes = `${hours} estimated labor hours at ${money(rates.restoreHourly)}/hr with ${money(rates.restoreMinimum)} minimum; ` +
          `${money(supplierCost)} supplier material cost plus 15%; ` +
          `illustrative job estimate ${money(total)} before tax and approved extras; optional monthly care ${money(monthly)}.`;
        restoreEstimateLink.href = estimateHref('Restore', notes);
      }
    }
  };

  const watchCalculator = (fields, output) => {
    fields.filter(Boolean).forEach((element) => {
      element.addEventListener('input', () => {
        refreshEstimates();
        highlightEstimate(output);
      });
    });
  };

  watchCalculator(
    [digitalTier, $('#extra-pages'), $('#copy-pages'), $('#care-add'), $('#digital-care-plan')],
    $('#digital-total')
  );
  watchCalculator(
    [$('#restore-hours'), $('#restore-material'), $('#restore-care-plan')],
    $('#restore-total')
  );
  refreshEstimates();
  $$('[data-package]').forEach(button=>button.addEventListener('click',()=>{if(digitalTier){digitalTier.value=String(rates[button.dataset.package]);refreshEstimates();}}));
  const estimateFields={digital:['digital-tier','extra-pages','copy-pages','care-add','digital-care-plan'],restore:['restore-hours','restore-material','restore-care-plan']};
  ['digital','restore'].forEach(kind=>{
    const fields=estimateFields[kind].map(id=>document.getElementById(id)).filter(Boolean);
    const status=document.getElementById(kind+'-estimate-status');
    if(!fields.length||!status)return;
    const key='roeh-estimate-'+kind;
    document.querySelector('[data-save-estimate="'+kind+'"]')?.addEventListener('click',()=>{try{localStorage.setItem(key,JSON.stringify(fields.map(el=>el.type==='checkbox'?el.checked:el.value)));status.textContent='Estimate saved on this device.';}catch{status.textContent='Unable to save on this device.';}});
    document.querySelector('[data-load-estimate="'+kind+'"]')?.addEventListener('click',()=>{try{const saved=JSON.parse(localStorage.getItem(key));if(!Array.isArray(saved)){status.textContent='No saved estimate.';return;}fields.forEach((el,i)=>{if(el.type==='checkbox')el.checked=Boolean(saved[i]);else if(saved[i]!=null)el.value=saved[i];});refreshEstimates();status.textContent='Saved selections restored at current rates.';}catch{status.textContent='Unable to restore estimate.';}});
    document.querySelector('[data-print-estimate="'+kind+'"]')?.addEventListener('click',()=>window.print());
  });

  // ---------------------------------------------------------------------------
  // Branch-specific contact inquiries and Formspree submissions
  // ---------------------------------------------------------------------------
  const form = $('#inquiry-form');
  if (!form) {
    return;
  }

  const division = $('#division');
  const status = $('#form-status');
  const submitButton = $('#submit-btn');
  const subjectField = $('#subject-field');
  const preparedArea = $('#prepared-area');
  const preparedText = $('#prepared-text');
  const emailLink = $('#email-request');
  const config = window.ROEH_CONFIG || {};
  const formConfigured = typeof config.formEndpoint === 'string' &&
    /^https:\/\//i.test(config.formEndpoint.trim());

  if (formConfigured) {
    submitButton.textContent = 'Send inquiry ↗';
    form.setAttribute('action', config.formEndpoint);
    form.setAttribute('method', 'POST');
  } else {
    submitButton.textContent = 'Prepare inquiry ↗';
  }

  // Restore the selected division, package, and estimate from the URL.
  const prefill = new URLSearchParams(window.location.search);
  const queryDivision = prefill.get('division');

  if (['Digital', 'Restore', 'Life'].includes(queryDivision)) {
    division.value = queryDivision;
  }

  const queryPackage = prefill.get('package');
  if (queryPackage && $('#project-type')) {
    const option = [...$('#project-type').options].find((item) => {
      return item.value === queryPackage;
    });
    if (option) {
      $('#project-type').value = queryPackage;
    }
  }

  const estimateSummary = (prefill.get('estimate') || '').slice(0, 500);
  const estimateDivision = ['Digital', 'Restore'].includes(division.value) &&
    estimateSummary ? division.value : null;
  const estimateContext = $('#estimate-context');
  const estimateField = $('#planning-estimate');

  if (estimateDivision && estimateContext && estimateField) {
    estimateField.value = estimateSummary;
  }

  const updateBranch = () => {
    $$('.branch-specific', form).forEach((section) => {
      const show = section.dataset.visibleFor === division.value;
      section.hidden = !show;
      $$('input,select,textarea', section).forEach((element) => {
        element.disabled = !show;
      });
    });

    // Keep a calculator's notes only with the division that generated them.
    // Disabled fields are not included in FormData submissions or copy fallback.
    if (estimateContext && estimateField) {
      const showEstimate = Boolean(estimateDivision) &&
        division.value === estimateDivision;
      estimateContext.hidden = !showEstimate;
      estimateField.disabled = !showEstimate;
    }

    if (subjectField) {
      subjectField.value = 'ROEH 111 — ' + (division.value || 'General') + ' inquiry';
    }

    status.textContent = '';
    status.removeAttribute('data-kind');
  };

  division.addEventListener('change', updateBranch);
  updateBranch();

  const setEmailLink = () => {
    const address = String(config.businessEmail || '').trim();
    if (!emailLink) {
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
      emailLink.hidden = true;
      emailLink.removeAttribute('href');
      return;
    }

    emailLink.href = 'mailto:' + encodeURIComponent(address) +
      '?subject=' + encodeURIComponent('ROEH 111 inquiry — ' + (division.value || 'General')) +
      '&body=' + encodeURIComponent(preparedText.value);
    emailLink.hidden = false;
  };

  const getFormText = () => {
    const data = new FormData(form);
    const labels = {
      fullName: 'Name',
      email: 'Email',
      division: 'Division',
      projectType: 'Digital project',
      propertyLocation: 'Property location',
      propertyType: 'Property type',
      lifeTopic: 'Life topic',
      planningEstimate: 'Planning estimate',
      timeline: 'Timeline',
      details: 'Message'
    };
    const lines = ['ROEH 111 — New inquiry', ''];

    Object.entries(labels).forEach(([key, label]) => {
      const value = String(data.get(key) || '').trim();
      if (value) {
        lines.push(label + ': ' + value);
      }
    });

    return lines.join('\n');
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.textContent = '';
    status.removeAttribute('data-kind');

    $$('#inquiry-form [aria-invalid=true]').forEach((element) => {
      element.removeAttribute('aria-invalid');
    });

    if (!form.checkValidity()) {
      const invalid = $$('input,select,textarea', form).find((element) => {
        return !element.disabled && !element.checkValidity();
      });

      if (invalid) {
        invalid.setAttribute('aria-invalid', 'true');
        invalid.focus();
      }

      status.dataset.kind = 'error';
      status.textContent = 'Please complete the required fields and use a valid email address.';
      return;
    }

    if ($('#website-check')?.value) {
      return;
    }

    if (formConfigured) {
      submitButton.disabled = true;
      submitButton.textContent = 'Sending…';

      try {
        const response = await fetch(config.formEndpoint, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });

        if (!response.ok) {
          throw new Error('Provider rejected the request');
        }

        form.reset();
        updateBranch();
        preparedArea.hidden = true;
        status.dataset.kind = 'success';
        status.textContent =
          'Your inquiry was accepted by Formspree. Thank you! We will review it once received.';
      } catch (error) {
        status.dataset.kind = 'error';
        status.textContent =
          'The request could not be delivered. Your information is still here; ' +
          'copy the prepared request below and try again or use a verified business email.';
        preparedText.value = getFormText();
        preparedArea.hidden = false;
        setEmailLink();
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = 'Send inquiry ↗';
      }

      return;
    }

    preparedText.value = getFormText();
    preparedArea.hidden = false;
    setEmailLink();
    status.dataset.kind = 'error';
    status.textContent =
      'This demo is not connected to an inbox. Your request has NOT been sent. ' +
      'Copy it below and use the business contact method once configured.';
    preparedArea.scrollIntoView({
      behavior: prefersReducedMotion.matches ? 'instant' : 'smooth',
      block: 'nearest'
    });
  });

  $('#copy-request')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(preparedText.value);
      status.dataset.kind = 'success';
      status.textContent = 'Prepared message copied. It has NOT been sent.';
    } catch (_) {
      preparedText.focus();
      preparedText.select();
      status.dataset.kind = 'error';
      status.textContent =
        'Automatic copy was unavailable. Select the text and copy it manually.';
    }
  });
})();
