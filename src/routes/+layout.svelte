<script lang="ts">
    import { base } from '$app/paths';
    import { fly } from 'svelte/transition';
    import '../app.css';

    const paypalUsername = 'AxelLab427'; 
    const donationAmounts = [1, 3, 5, 10];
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
                <button class="bmac-button" on:click={toggleDropdown}>
                    <svg class="coffee-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12.35,22.2L12,22A10,10,0,0,1,2,12V10A2,2,0,0,1,4,8H7.2A5.13,5.13,0,0,1,12,3A5.13,5.13,0,0,1,16.8,8H20A2,2,0,0,1,22,10V12A10,10,0,0,1,12.35,22.2M4,10V12A8,8,0,0,0,12,20A8,8,0,0,0,20,12V10H16.8A5.11,5.11,0,0,1,12.5,5.12A5.15,5.15,0,0,1,7.2,10H4Z" />
                    </svg>
                    <span>Donate</span>
                </button>

                {#if isDropdownOpen}
                    <div class="bmac-dropdown" transition:fly={{ y: -10, duration: 250 }}>
                        <div class="d-flex flex-column gap-1">
                            {#each donationAmounts as amount}
                                <a href="https://paypal.me/{paypalUsername}/{amount}" 
                                   target="_blank" rel="noopener noreferrer" 
                                   on:click={closeDropdown} class="dropdown-item-link">
                                    ${amount}
                                </a>
                            {/each}
                        </div>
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
        <p class="mb-0">&copy; {new Date().getFullYear()} AxelBase ETH Unit Converter</p>
        <div class="footer-links">
            <a href="{base}/privacy">Privacy</a>
            <span class="mx-2">|</span>
            <a href="{base}/terms">Terms</a>
        </div>
    </div>
</footer>

<style>
    .custom-navbar {
        position: fixed; top: 0; left: 0; right: 0;
        background: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(10px); z-index: 2000;
        border-bottom: 2px solid #AEA04B22;
    }
    .brand-logo { width: 35px; height: 35px; border-radius: 8px; }
    .brand-name { font-weight: 700; color: #333; font-size: 1.2rem; }
    .nav-links-right { list-style: none; display: flex; gap: 2rem; margin: 0; padding: 0; align-items: center; }
    .nav-links-right a { text-decoration: none; color: #666; font-weight: 500; transition: var(--transition); }
    .nav-links-right a:hover { color: var(--primary-ochre); }
    .blog-pill { background: var(--primary-ochre); color: white !important; padding: 4px 15px; border-radius: 20px; }
    .bmac-button {
        display: flex; align-items: center; gap: 8px;
        background: #fdf6d8; border: 2px solid var(--primary-ochre);
        padding: 5px 15px; border-radius: 50px;
        color: var(--primary-ochre-dark); font-weight: 600; transition: var(--transition);
    }
    .bmac-button:hover { transform: scale(1.05) rotate(2deg); background: var(--primary-ochre); color: white; }
    .coffee-icon { width: 18px; }
    .bmac-dropdown {
        position: absolute; top: 110%; left: 0; background: white;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1); border-radius: 15px;
        padding: 10px; min-width: 150px; z-index: 100; border: 1px solid #eee;
    }
    .dropdown-item-link { display: block; padding: 8px 15px; text-decoration: none; color: #333; border-radius: 10px; }
    .dropdown-item-link:hover { background: var(--primary-ochre); color: white; }
    .fixed-footer { position: relative; bottom: 0; width: 100%; height: 60px; background: #333; color: white; z-index: 2000; }
    .footer-links a { color: var(--primary-ochre-light); text-decoration: none; }
</style>