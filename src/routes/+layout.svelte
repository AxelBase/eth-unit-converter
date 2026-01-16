<script lang="ts">
  import { base } from '$app/paths';
  import { fly } from 'svelte/transition';
  import '../app.css';

  const currentYear = new Date().getFullYear();
  const bmacUsername = 'axelbase';           // ← change if different
  const bitcoinAddress = 'bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9';

  let isDropdownOpen = false;

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }
</script>

<header class="custom-navbar shadow-sm">
  <nav class="container d-flex justify-content-between align-items-center py-2">
    <div class="d-flex align-items-center gap-3">
      <a href="{base}/" class="d-flex align-items-center text-decoration-none">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" class="brand-logo" />
        <span class="brand-name ms-2">AxelBase</span>
      </a>

      <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
        <button
          class="bmac-button d-flex align-items-center gap-2 px-4 py-2 rounded-pill shadow-sm"
          on:click={toggleDropdown}
          aria-label="Support options"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 8H4V5h16v3m-4-5H8V2h8v1M2 21v-2h20v2H2m16-11H6v6c0 1.38.5 2.63 1.31 3.58L12 19h.36l4.69-2.58c.81-.95 1.31-2.2 1.31-3.58v-6z" />
          </svg>
          <span class="fw-semibold">Support AxelBase</span>
        </button>

        {#if isDropdownOpen}
          <div class="bmac-dropdown mt-2" transition:fly={{ y: -10, duration: 250 }}>
            <a
              href="https://buymeacoffee.com/{bmacUsername}/3"
              target="_blank"
              rel="noopener"
              on:click={closeDropdown}
            >
              <span class="amount">$3</span> One Coffee
            </a>

            <a
              href="https://buymeacoffee.com/{bmacUsername}/5"
              target="_blank"
              rel="noopener"
              on:click={closeDropdown}
            >
              <span class="amount">$5</span> Two Coffees
            </a>

            <a
              href="https://buymeacoffee.com/{bmacUsername}/10"
              target="_blank"
              rel="noopener"
              on:click={closeDropdown}
            >
              <span class="amount">$10</span> Three Coffees
            </a>

            <a
              href="https://buymeacoffee.com/{bmacUsername}"
              target="_blank"
              rel="noopener"
              on:click={closeDropdown}
              class="custom-amount"
            >
              Custom Amount (BuyMeACoffee)
            </a>

            <a
              href="bitcoin:{bitcoinAddress}?label=AxelBase&message=Thanks%20for%20the%20support!"
              target="_blank"
              rel="noopener"
              on:click={closeDropdown}
              class="custom-amount bitcoin-option"
            >
              Donate via Bitcoin
            </a>
          </div>
        {/if}
      </div>
    </div>

    <ul class="nav-links-right d-none d-md-flex">
      <li><a href="{base}/">Home</a></li>
      <li><a href="{base}/#about">About</a></li>
      <li><a href="{base}/#how-to-use">How to use</a></li>
      <li><a href="{base}/#faq">FAQ</a></li>
      <li><a href="{base}/blog" class="blog-pill">Blog</a></li>
    </ul>
  </nav>
</header>

<main>
  <slot />
</main>

<footer class="fixed-footer">
  <div class="container d-flex justify-content-between align-items-center h-100">
    <p class="mb-0">© {currentYear} AxelBase ETH Unit Converter</p>
    <div class="footer-links">
      <a href="{base}/privacy">Privacy</a>
      <span class="mx-2">|</span>
      <a href="{base}/terms">Terms</a>
    </div>
  </div>
</footer>

<style>
  /* ── Keeping most of File 2 nav styles ── */
  .custom-navbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background: rgba(255, 255, 255, 0.92);
    backdrop-filter: blur(10px);
    z-index: 2000;
    border-bottom: 2px solid #AEA04B22;
  }

  .brand-logo {
    width: 38px;
    height: 38px;
    border-radius: 10px;
  }

  .brand-name {
    font-weight: 700;
    color: #333;
    font-size: 1.25rem;
  }

  .nav-links-right {
    list-style: none;
    display: flex;
    gap: 2rem;
    margin: 0;
    padding: 0;
    align-items: center;
  }

  .nav-links-right a {
    text-decoration: none;
    color: #666;
    font-weight: 500;
    transition: var(--transition);
  }

  .nav-links-right a:hover {
    color: var(--primary-ochre);
  }

  .blog-pill {
    background: var(--primary-ochre);
    color: white !important;
    padding: 5px 16px;
    border-radius: 20px;
    font-size: 0.95rem;
  }

  /* ── Enhanced button & dropdown from File 1 adapted to ochre theme ── */
  .bmac-button {
    background: var(--primary-ochre);
    color: white;
    border: none;
    font-size: 0.95rem;
    font-weight: 600;
    transition: all 0.3s ease;
    box-shadow: 0 2px 8px rgba(174, 160, 75, 0.25);
  }

  .bmac-button:hover {
    background: var(--primary-ochre-dark);
    transform: translateY(-1px);
    box-shadow: 0 6px 16px rgba(174, 160, 75, 0.35);
  }

  .bmac-dropdown {
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    width: 260px;
    background: white;
    border-radius: 16px;
    box-shadow: 0 12px 40px rgba(174, 160, 75, 0.22);
    overflow: hidden;
    border: 1px solid rgba(174, 160, 75, 0.15);
    z-index: 1000;
    padding: 6px 0;
  }

  .bmac-dropdown a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 22px;
    color: #333;
    text-decoration: none;
    font-size: 0.98rem;
    transition: all 0.2s ease;
  }

  .bmac-dropdown a:hover {
    background: rgba(174, 160, 75, 0.12);
    color: var(--primary-ochre-dark);
    padding-left: 30px;
  }

  .bmac-dropdown .amount {
    font-weight: 800;
    color: var(--primary-ochre);
    font-size: 1.15rem;
  }

  .bmac-dropdown .custom-amount {
    font-weight: 700;
    color: var(--primary-ochre-dark);
    border-top: 1px solid #eee;
    margin-top: 4px;
    padding-top: 14px;
    justify-content: center !important;
    font-size: 1rem;
  }

  .bitcoin-option {
    color: #f7931a !important;
    font-weight: 700;
  }

  .bitcoin-option:hover {
    background: rgba(247, 147, 26, 0.12) !important;
    color: #e07c00 !important;
  }

  /* Footer (unchanged) */
  .fixed-footer {
    position: relative;
    bottom: 0;
    width: 100%;
    height: 60px;
    background: #333;
    color: white;
    z-index: 2000;
  }

  .footer-links a {
    color: var(--primary-ochre-light);
    text-decoration: none;
  }
</style>