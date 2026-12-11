// ============================================================
// METRO TICKET — First visit intro (SR METRO PASS)
// ============================================================

(function() {
  'use strict';

  const LS_KEY = 'sr_ticket_seen';

  function getReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function createTicketOverlay() {
    const overlay = document.createElement('div');
    overlay.id = 'ticketOverlay';
    overlay.className = 'modal-overlay ticket-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');

    overlay.innerHTML = `
      <div class="modal-box ticket-box">
        <div class="ticket-header">
          <div class="ticket-title">SR METRO PASS</div>
          <div class="ticket-sub">Journey Ticket · SR Metro Line 1</div>
        </div>

        <div class="ticket-body">
          <div class="ticket-row"><span class="t-k">Passenger:</span><span class="t-v">Sowndarya R</span></div>
          <div class="ticket-row"><span class="t-k">Destination:</span><span class="t-v">Full Stack Developer</span></div>
          <div class="ticket-row">
            <span class="t-k">Route:</span>
            <span class="t-v">Home → About → Skills → Projects → Experience → Contact</span>
          </div>

          <div class="ticket-bar">
            <div class="ticket-bar-left">SR-1</div>
            <div class="ticket-bar-mid">BOARD TRAIN</div>
            <div class="ticket-bar-right">✅</div>
          </div>

          <div class="ticket-cta">
            <button class="btn btn-primary" id="boardTrainBtn">Board Train →</button>
            <div class="ticket-hint">Tip: Use ← → or 1–7 to navigate.</div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('metroApp').appendChild(overlay);
    return overlay;
  }

  function showTicketIfNeeded() {
    if (localStorage.getItem(LS_KEY) === '1') return;

    const overlay = createTicketOverlay();

    // Trigger appearance after DOM insertion
    requestAnimationFrame(() => overlay.classList.add('active'));

    const btn = overlay.querySelector('#boardTrainBtn');
    btn.addEventListener('click', () => {
      localStorage.setItem(LS_KEY, '1');
      overlay.classList.remove('active');
      setTimeout(() => overlay.remove(), getReducedMotion() ? 0 : 220);

      // Start from Home (instant switch to preserve existing loader logic)
      if (window.MetroNav && typeof window.MetroNav.home === 'function') {
        window.MetroNav.home();
      }
    });

    // Allow closing via Escape for accessibility (still counts as seen to prevent looping)
    overlay.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        localStorage.setItem(LS_KEY, '1');
        overlay.classList.remove('active');
        setTimeout(() => overlay.remove(), getReducedMotion() ? 0 : 220);
      }
    });

    // Focus primary CTA
    setTimeout(() => btn.focus(), 30);
  }

  window.MetroTicket = { showTicketIfNeeded };
})();

