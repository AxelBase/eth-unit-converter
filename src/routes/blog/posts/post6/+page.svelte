<script lang="ts">
    import { base } from '$app/paths';
</script>

<svelte:head>
    <title>EIP-1559 Fee Structure Explained | ETH Gas Tool Blog</title>
    <meta name="description" content="Detailed breakdown of modern Ethereum fee mechanics: base fee burning, priority tips, max fee caps, and effective gas pricing." />
    <meta property="og:title" content="EIP-1559 Fee Structure Explained | ETH Gas Tool Blog" />
    <meta property="og:description" content="Detailed breakdown of modern Ethereum fee mechanics: base fee burning, priority tips, max fee caps, and effective gas pricing." />
    <meta property="og:url" content="{base}/blog/posts/post6" />
    <meta property="og:type" content="article" />
    <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
    <div class="breadcrumbs">
        <a href="{base}/blog">Blog</a>
        <span>/</span>
        <p>EIP-1559 Fee Structure Explained</p>
    </div>

    <article class="prose">
        <h1>EIP-1559 Fee Structure Explained</h1>
       
        <p class="post-meta">Published: December 25, 2025</p>
       
        <p>EIP-1559 introduced a new transaction pricing mechanism that separates fees into a network-determined base fee and an optional priority tip. The Advanced ETH Unit and Gas Fee Calculator includes a dedicated simulator to explore these modern dynamics.</p>
       
        <p>The base fee adjusts automatically per block based on network demand. Every transaction must cover at least this amount, which gets burned rather than paid to validators. This burning reduces ETH supply over time.</p>
       
        <p>Users set two parameters: a maximum fee cap they are willing to pay overall, and a priority fee tip to incentivize faster inclusion. The actual amount paid becomes the minimum of the max cap versus the sum of current base fee plus priority tip.</p>
       
        <h2>Effective Price Calculation</h2>
       
        <p>The effective gas price equals the lower of the user's max fee or the network base fee plus their chosen tip. This protects users from overpaying when congestion drops unexpectedly after submission.</p>
       
        <p>Any difference between effective price and base fee goes to the block producer as a tip. The tool clearly separates burned amount from miner compensation for full transparency.</p>
       
        <h3>Key Components Displayed</h3>
       
        <ul>
            <li>Current network base fee pulled from live data.</li>
            <li>User-configurable max fee cap and priority tip inputs.</li>
            <li>Resulting effective gas price, burned ETH, tip amount, and total cost.</li>
        </ul>
       
        <h3>Real-World Behavior</h3>
       
        <p>In current low-congestion periods, base fees remain minimal, making priority tips the primary driver of confirmation speed while keeping overall costs extremely low.</p>
       
        <h2>FAQ</h2>
       
        <details>
            <summary>What happens to the base fee?</summary>
            <p>It is permanently removed from circulation through burning, contributing to ETH's deflationary properties.</p>
        </details>
        <details>
            <summary>Why set a max fee cap higher than expected?</summary>
            <p>It ensures inclusion during sudden congestion spikes while still benefiting from lower actual payment when possible.</p>
        </details>
        <details>
            <summary>Do all wallets use EIP-1559?</summary>
            <p>Most modern wallets support it natively, with legacy transactions still accepted but less predictable in cost.</p>
        </details>
       
        <p class="italic-note">Understanding EIP-1559 mechanics helps users optimize both cost and confirmation time in today's Ethereum ecosystem.</p>
    </article>
</div>

<style>
    /* Identical to previous posts */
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
   
    .prose h1, .prose h2, .prose h3 {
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
   
    .prose details {
        background: var(--secondary-bg);
        border: 1px solid var(--border-color);
        border-radius: 6px;
        padding: 1rem;
        margin-bottom: 1rem;
        transition: background-color 0.2s ease;
    }
   
    .prose details[open] {
        background-color: var(--card-bg);
    }
   
    .prose summary {
        cursor: pointer;
        font-weight: 600;
        color: var(--accent-secondary);
        list-style: none;
    }
   
    .prose summary::-webkit-details-marker {
        display: none;
    }
   
    .prose summary::before {
        content: '+';
        margin-right: 0.75rem;
        color: var(--accent-primary);
        font-weight: bold;
        display: inline-block;
        transition: transform 0.2s ease;
    }
   
    .prose details[open] summary::before {
        transform: rotate(45deg);
    }
   
    .prose details p {
        margin-top: 1rem;
        padding-left: 1.5rem;
        border-left: 2px solid var(--accent-primary);
        color: var(--text-secondary);
    }
   
    .prose .italic-note {
        font-style: italic;
        color: var(--text-secondary);
        text-align: center;
        margin-top: 3rem;
    }
</style>