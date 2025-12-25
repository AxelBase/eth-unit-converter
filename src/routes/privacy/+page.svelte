<script lang="ts">
    import { base } from '$app/paths';
</script>

<svelte:head>
    <title>Privacy Policy | Advanced ETH Gas Tool</title>
    <meta name="description" content="Our privacy policy for the Advanced ETH Unit & Gas Fee Calculator: a fully client-side tool that collects no personal data or usage information." />
    <meta property="og:title" content="Privacy Policy | Advanced ETH Gas Tool" />
    <meta property="og:description" content="Our privacy policy for the Advanced ETH Unit & Gas Fee Calculator: a fully client-side tool that collects no personal data or usage information." />
    <meta property="og:url" content="{base}/privacy" />
    <meta property="og:type" content="article" />
    <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
    <div class="breadcrumbs">
        <a href="{base}/">Home</a>
        <span>/</span>
        <p>Privacy Policy</p>
    </div>

    <article class="prose">
        <h1>Privacy Policy</h1>

        <p class="post-meta">Effective Date: December 25, 2025</p>

        <h2>1. Introduction</h2>
        <p>Welcome to the <strong>Advanced ETH Unit & Gas Fee Calculator</strong>, a free, open-source web utility ("we," "us," or "our"). This Privacy Policy explains our data practices for this client-side tool that helps users convert Ethereum units, estimate gas fees, and simulate EIP-1559 mechanics. We prioritize <strong>user privacy above all</strong> and design the tool to operate entirely in your browser. <strong>No personal data is collected, stored, or transmitted</strong> to us or any third party. This policy provides full transparency into our minimal approach.</p>

        <h2>2. Information We Do Not Collect</h2>
        <p>The tool functions without gathering any information from users. Specifically, we do not collect:</p>
        <ul>
            <li><strong>Personal Information</strong>: Names, email addresses, wallet addresses, IP addresses, or any identifiers.</li>
            <li><strong>Usage Data</strong>: Browser details, device type, location, or interaction patterns.</li>
            <li><strong>Input Data</strong>: Any Wei/Gwei values, gas limits, or simulation parameters you enter remain strictly on your device.</li>
            <li><strong>Analytics or Tracking</strong>: No cookies, pixels, fingerprints, or monitoring tools are implemented.</li>
        </ul>
        <p>All calculations and live data fetches (gas prices, ETH/USD rate) occur locally after retrieval, with no logging on our end.</p>

        <h2>3. How the Tool Operates</h2>
        <p>When using the calculator:</p>
        <ul>
            <li><strong>Client-Side Processing</strong>: Unit conversions, fee calculations, and EIP-1559 simulations use JavaScript (including BigInt for precision) executed solely in your browser.</li>
            <li><strong>Live Data Retrieval</strong>: Public APIs provide current gas prices and ETH market rates directly to your browser—no intermediary server involvement.</li>
            <li><strong>Local Only</strong>: Temporary session data (e.g., inputs) may use browser memory but clears on reload or close.</li>
        </ul>
        <p>This architecture ensures <strong>complete data isolation</strong>—your activity stays private by design.</p>

        <h2>4. Third-Party Data Sources</h2>
        <p>The tool fetches public blockchain data from trusted APIs (e.g., Blocknative for gas, CoinGecko for prices). These requests are anonymous and contain no user identifiers. We select sources that respect privacy and do not track individual requests.</p>

        <h2>5. Cookies and Tracking</h2>
        <p>We <strong>do not use cookies</strong>, localStorage for persistence, or any tracking technologies. The experience is fully stateless beyond the current session.</p>

        <h2>6. Data Security</h2>
        <p>Since no data reaches us, security risks are minimal. We recommend using updated browsers and secure connections (HTTPS) for optimal protection during API fetches.</p>

        <h2>7. Children's Privacy</h2>
        <p>The tool is not directed at children under 13. We do not knowingly process any minor's information.</p>

        <h2>8. International Compliance</h2>
        <p>Our no-collection model aligns with global standards including <strong>GDPR</strong>, <strong>CCPA</strong>, and similar frameworks by default.</p>

        <h2>9. Policy Updates</h2>
        <p>Changes to this policy will appear here with updated effective dates. Continued use constitutes acceptance.</p>

        <h2>10. Contact</h2>
        <p>For questions, reach out via the project's GitHub repository issues.</p>

        <p class="italic-note">We built this tool for the Ethereum community with <strong>privacy as the core principle</strong>—no data means no compromises.</p>
    </article>
</div>

<style>
    .post-layout {
        max-width: 800px;
        padding-top: 2rem;
        padding-bottom: 4rem;
    }

    .breadcrumbs {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 1.5rem;
        font-size: 0.9rem;
        color: var(--text-secondary);
    }
    .breadcrumbs a {
        color: var(--accent-secondary);
    }
    .breadcrumbs a:hover {
        text-decoration: underline;
    }
    .breadcrumbs p {
        margin: 0;
    }

    .prose {
        line-height: 1.8;
    }

    .prose .post-meta {
        color: var(--text-secondary);
        font-size: 0.9rem;
        margin-bottom: 2rem;
        border-bottom: 1px solid var(--border-color);
        padding-bottom: 1rem;
    }

    .prose h1, .prose h2 {
        color: var(--accent-secondary);
    }

    .prose h1 {
        font-size: 2.5rem;
        margin-bottom: 0.5rem;
    }

    .prose h2 {
        margin-top: 2.5rem;
        border-bottom: 1px solid var(--secondary-bg);
        padding-bottom: 0.5rem;
    }

    .prose p {
        color: var(--text-primary);
    }

    .prose ul {
        list-style-type: '→ ';
        padding-left: 1.5rem;
        color: var(--text-primary);
    }
    .prose ul li::marker {
        color: var(--accent-primary);
    }
    .prose ul li {
        padding-left: 0.5rem;
        margin-bottom: 0.5rem;
    }

    .prose .italic-note {
        font-style: italic;
        color: var(--text-secondary);
        text-align: center;
        margin-top: 3rem;
    }
</style>