/* FreeToolsHub — Shared Navigation, Search Modal, Category Filter & UI Helpers */
(function () {
  'use strict';

  function initHeaderNavigation() {
    // Categories Dropdown
    const dropdownBtn = document.getElementById('categories-dropdown-btn');
    const dropdownMenu = document.getElementById('categories-dropdown-menu');
    if (dropdownBtn && dropdownMenu) {
      const closeDropdown = function () {
        dropdownMenu.classList.remove('open');
        dropdownBtn.setAttribute('aria-expanded', 'false');
      };

      dropdownBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const isOpen = dropdownMenu.classList.toggle('open');
        dropdownBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });

      document.addEventListener('click', function (e) {
        if (!dropdownMenu.contains(e.target) && e.target !== dropdownBtn) {
          closeDropdown();
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeDropdown();
      });
    }

    // Mobile Drawer
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    if (menuBtn && mobileDrawer) {
      menuBtn.addEventListener('click', function () {
        const isOpen = mobileDrawer.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        mobileDrawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
        document.body.style.overflow = isOpen ? 'hidden' : '';
      });

      mobileDrawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          mobileDrawer.classList.remove('open');
          menuBtn.setAttribute('aria-expanded', 'false');
          mobileDrawer.setAttribute('aria-hidden', 'true');
          document.body.style.overflow = '';
        });
      });
    }
  }

  function initSearchModal() {
    const triggerBtn = document.getElementById('header-search-btn');
    const backdrop = document.getElementById('search-modal-backdrop');
    const closeBtn = document.getElementById('search-modal-close');
    const input = document.getElementById('modal-search-input');
    const results = document.getElementById('modal-search-results');
    const clearBtn = document.getElementById('modal-search-clear');

    if (!backdrop || !input || !results) return;

    function openModal() {
      backdrop.classList.add('open');
      backdrop.setAttribute('aria-hidden', 'false');
      input.focus();
      input.select();
    }

    function closeModal() {
      backdrop.classList.remove('open');
      backdrop.setAttribute('aria-hidden', 'true');
      if (triggerBtn) triggerBtn.focus();
    }

    if (triggerBtn) {
      triggerBtn.addEventListener('click', openModal);
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openModal();
      } else if (e.key === 'Escape' && backdrop.classList.contains('open')) {
        closeModal();
      }
    });

    if (window.FTHSearch) {
      window.FTHSearch.bindSearchWidget({
        input: input,
        resultsBox: results,
        clearBtn: clearBtn,
        alwaysShow: true,
      });
    }
  }

  function initHeroSearch() {
    const heroInput = document.getElementById('hero-search-input');
    const heroResults = document.getElementById('hero-search-results');
    const heroClear = document.getElementById('hero-search-clear');
    const heroForm = document.getElementById('hero-search-form');
    if (heroInput && heroResults && window.FTHSearch) {
      window.FTHSearch.bindSearchWidget({
        input: heroInput,
        resultsBox: heroResults,
        clearBtn: heroClear,
        form: heroForm,
        alwaysShow: false,
      });
    }
  }

  function initCategoryFilterTabs() {
    const tabs = Array.from(document.querySelectorAll('[data-filter-category]'));
    const cards = Array.from(document.querySelectorAll('[data-tool-category]'));
    const countLabel = document.getElementById('visible-tools-count');
    if (tabs.length === 0 || cards.length === 0) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const selected = tab.getAttribute('data-filter-category');
        tabs.forEach(function (t) {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        let shown = 0;
        cards.forEach(function (card) {
          const match = selected === 'all' || card.getAttribute('data-tool-category') === selected;
          card.hidden = !match;
          if (match) shown++;
        });
        if (countLabel) {
          countLabel.textContent = 'Showing ' + shown + ' ' + (shown === 1 ? 'tool' : 'tools');
        }
      });
    });
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    const statusBox = document.getElementById('contact-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = (form.querySelector('#contact-name').value || '').trim();
      const email = (form.querySelector('#contact-email').value || '').trim();
      const topic = (form.querySelector('#contact-topic').value || '').trim();
      const message = (form.querySelector('#contact-message').value || '').trim();

      if (!name || !email || !message) {
        showAlert(statusBox, 'error', 'Please fill in your name, email address, and message before submitting.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showAlert(statusBox, 'error', 'Please enter a valid email address.');
        return;
      }
      if (message.length < 10) {
        showAlert(statusBox, 'error', 'Please enter at least 10 characters in your message so we can help.');
        return;
      }

      const subject = encodeURIComponent('[FreeToolsHub] ' + (topic || 'General Inquiry') + ' — ' + name);
      const body = encodeURIComponent('From: ' + name + ' (' + email + ')\nTopic: ' + topic + '\n\n' + message);
      const mailtoLink = 'mailto:contact@freetoolshub.example?subject=' + subject + '&body=' + body;

      showAlert(
        statusBox,
        'info',
        'Because FreeToolsHub runs as a static privacy-first site with no backend database, your message was validated locally and not stored on a server. You can send it with your email app using the prepared draft link below.'
      );
      const draftWrap = document.getElementById('contact-draft-link');
      if (draftWrap) {
        draftWrap.hidden = false;
        draftWrap.setAttribute('href', mailtoLink);
      }
    });
  }

  function showAlert(el, type, message) {
    if (!el) return;
    const prefixes = {
      error: 'Error: ',
      success: 'Done: ',
      warning: 'Note: ',
      info: 'Info: ',
    };
    el.className = 'alert alert-' + (type || 'info');
    el.textContent = (prefixes[type] || '') + message;
    el.hidden = false;
  }

  function hideAlert(el) {
    if (!el) return;
    el.hidden = true;
    el.textContent = '';
  }

  function copyTextToClipboard(text, feedbackButton, originalLabel) {
    if (!text) return Promise.resolve(false);
    const done = function () {
      if (feedbackButton) {
        const prev = originalLabel || feedbackButton.textContent;
        feedbackButton.textContent = 'Copied';
        setTimeout(function () {
          feedbackButton.textContent = prev;
        }, 1600);
      }
      return true;
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(done).catch(function () {
        return fallbackCopy(text, done);
      });
    }
    return Promise.resolve(fallbackCopy(text, done));
  }

  function fallbackCopy(text, onDone) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_err) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok ? onDone() : false;
  }

  function triggerDownload(blobOrUrl, filename) {
    const isBlob = blobOrUrl instanceof Blob;
    const url = isBlob ? URL.createObjectURL(blobOrUrl) : blobOrUrl;
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    if (isBlob) {
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 4000);
    }
    if (window.FTHSeo) {
      window.FTHSeo.trackEvent('file_downloaded', { filename: filename });
    }
  }

  window.FTHApp = {
    showAlert: showAlert,
    hideAlert: hideAlert,
    copyTextToClipboard: copyTextToClipboard,
    triggerDownload: triggerDownload,
  };

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderNavigation();
    initSearchModal();
    initHeroSearch();
    initCategoryFilterTabs();
    initContactForm();

    const currentTool = document.body && document.body.getAttribute('data-tool-slug');
    if (currentTool && window.FTHSearch) {
      window.FTHSearch.recordRecentTool(currentTool);
      if (window.FTHSeo) {
        window.FTHSeo.trackEvent('tool_opened', { tool: currentTool });
      }
    }
    if (window.FTHSearch) {
      window.FTHSearch.renderRecentlyUsed();
    }
  });
})();
