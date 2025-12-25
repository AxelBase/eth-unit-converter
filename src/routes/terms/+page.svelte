<script lang="ts">
    import { base } from '$app/paths';
</script>

<svelte:head>
    <title>Terms and Conditions | Advanced ETH Gas Tool</title>
    <meta name="description" content="Terms of use for the Advanced ETH Unit & Gas Fee Calculator: a free tool provided as-is for Ethereum gas estimation." />
    <meta property="og:title" content="Terms and Conditions | Advanced ETH Gas Tool" />
    <meta property="og:description" content="Terms of use for the Advanced ETH Unit & Gas Fee Calculator: a free tool provided as-is for Ethereum gas estimation." />
    <meta property="og:url" content="{base}/terms" />
    <meta property="og:type" content="article" />
    <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
    <div class="breadcrumbs">
        <a href="{base}/">Home</a>
        <span>/</span>
        <p>Terms and Conditions</p>
    </div>

    <article class="prose">
        <h1>Terms and Conditions</h1>

        <p class="post-meta">Effective Date: December 25, 2025</p>

        <h2>1. Acceptance of Terms</h2>
        <p>By accessing or using the <strong>Advanced ETH Unit & Gas Fee Calculator</strong> ("the Tool"), you agree to these Terms and Conditions. This free, open-source web utility provides Ethereum unit conversion, gas fee estimation, and EIP-1559 simulation. If you disagree with any part, please refrain from using the Tool.</p>

        <h2>2. Description of Service</h2>
        <p>The Tool is a client-side application running entirely in your browser. It fetches public network data (gas prices, ETH/USD rates) and performs local calculations to assist with transaction planning. We provide it <strong>as-is</strong> for informational purposes only.</p>

        <h2>3. No Warranties</h2>
        <p>We offer the Tool without warranties of any kind, express or implied. This includes:</p>
        <ul>
            <li><strong>Accuracy</strong>: Live data comes from third-party APIs; estimates may vary from actual on-chain costs.</li>
            <li><strong>Availability</strong>: No guarantee of uninterrupted access—network issues or API changes may affect functionality.</li>
            <li><strong>Fitness</strong>: Not suitable for financial advice or critical decisions.</li>
        </ul>
        <p>Use at your own risk. We are not liable for losses from reliance on the Tool.</p>

        <h2>4. User Responsibilities</h2>
        <p>You agree to:</p>
        <ul>
            <li>Use the Tool lawfully and ethically.</li>
            <li>Not attempt to reverse-engineer, overload, or misuse the service.</li>
            <li>Verify all estimates independently before broadcasting transactions.</li>
        </ul>

        <h2>5. Third-Party Data</h2>
        <p>The Tool relies on public APIs for real-time information. We do not control these sources and are not responsible for their accuracy, availability, or terms.</p>

        <h2>6. Limitation of Liability</h2>
        <p>To the fullest extent permitted by law, we shall not be liable for any direct, indirect, incidental, or consequential damages arising from Tool use, including transaction errors or financial losses.</p>

        <h2>7. Intellectual Property</h2>
        <p>The Tool is open-source and available under a permissive license via its public repository. You may fork or modify it responsibly, attributing original work where required.</p>

        <h2>8. Modifications</h2>
        <p>We may update these Terms periodically. Continued use after changes implies acceptance.</p>

        <h2>9. Governing Law</h2>
        <p>These Terms are governed by general internet usage principles, with no specific jurisdiction implied.</p>

        <h2>10. Contact</h2>
        <p>For feedback or concerns, open an issue on the project's GitHub repository.</p>

        <p class="italic-note">The Tool exists to support the Ethereum community—<strong>use responsibly and verify independently</strong>.</p>
    </article>
</div>

<style>
    /* Same as Privacy Policy */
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