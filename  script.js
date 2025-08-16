// small helpers & config
const WA_NUMBER = '2348162116459';

// set years on all pages
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#year,#year2,#year3,#year4,#year5').forEach(el => {
    if (el) el.textContent = new Date().getFullYear();
  });

  // nav toggles (multiple pages have different ids)
  [['navToggle','nav'], ['navToggle2','nav2'], ['navToggle3','nav3'], ['navToggle4','nav4'], ['navToggle5','nav5']].forEach(pair=>{
    const t = document.getElementById(pair[0]), n = document.getElementById(pair[1]);
    if (t && n) {
      t.addEventListener('click', ()=> n.classList.toggle('show'));
    }
  });

  // reveal on scroll
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
  }, {threshold:0.12});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // order buttons
  document.querySelectorAll('.order').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const item = btn.dataset.item || 'Gastronom item';
      const price = btn.closest('.menu-card')?.dataset?.price || '';
      const msg = `Hi Gastronom! I'd like to order: ${item}${price ? ' - ₦'+price : ''}. Pickup or delivery?`;
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    });
  });

  // offers: apply referral
  const applyRef = document.getElementById('applyRef');
  if (applyRef) {
    applyRef.addEventListener('click', ()=>{
      const input = document.getElementById('refInput');
      const msg = document.getElementById('refMsg');
      const val = (input.value || '').trim().toUpperCase();
      if (!val) { msg.textContent = 'Enter a code to apply.'; return; }
      // example working codes
      const codes = { 'MAYI10': '10% OFF', 'GASTRO500': '₦500 CREDIT', 'GASTRO20': '20% OFF' };
      if (codes[val]) msg.textContent = `Code applied: ${codes[val]}`;
      else msg.textContent = 'Code not recognized. Try GASTRO500 or MAYI10.';
    });
  }

  // share invite
  const shareBtn = document.getElementById('shareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async ()=>{
      const txt = document.getElementById('shareText').value;
      if (navigator.share) {
        try { await navigator.share({ text: txt }); } catch (e) {}
      } else {
        navigator.clipboard.writeText(txt);
        shareBtn.textContent = 'Copied';
        setTimeout(()=> shareBtn.textContent = 'Share Invite', 1200);
      }
    });
  }

  // RSVP -> open WA with details
  const rsvpForm = document.getElementById('rsvpForm');
  if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = document.getElementById('rsvpName').value.trim();
      const phone = document.getElementById('rsvpPhone').value.trim();
      const meal = document.getElementById('rsvpMeal').value;
      if (!name || !phone) {
        document.getElementById('rsvpMsg').textContent = 'Please fill name & phone.';
        return;
      }
      const text = `RSVP: ${name} / ${phone} / Prefers: ${meal || 'Any'}`;
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
    });
  }
});










