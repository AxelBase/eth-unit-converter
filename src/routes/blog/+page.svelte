<script lang="ts">
    import { base } from '$app/paths';

    const posts = [
        { href: '/blog/posts/post1', title: 'Understanding Wei and Gwei Units', description: 'Deep dive into Ethereum’s smallest units: why 1 Gwei = 10⁹ Wei and how precise BigInt handling ensures accuracy in conversions.' },
        { href: '/blog/posts/post2', title: 'Real-Time Bidirectional Conversion Mechanics', description: 'How the client-side converter instantly updates values in both directions while handling large numbers and input validation.' },
        { href: '/blog/posts/post3', title: 'Common Gas Limits and Their Real-World Usage', description: 'Breakdown of standard gas limits for ETH transfers, ERC-20 operations, and contract deployments, with exact Wei equivalents.' },
        { href: '/blog/posts/post4', title: 'Fetching Live Network Gas Prices', description: 'Technical overview of pulling current safe/low, average, and fast gas prices plus base fee from public APIs for accurate cost estimation.' },
        { href: '/blog/posts/post5', title: 'Calculating Total Transaction Costs in ETH & USD', description: 'Step-by-step on multiplying gas price by gas limit, converting to ETH, and applying current ETH/USD price for fiat estimates.' },
        { href: '/blog/posts/post6', title: 'EIP-1559 Fee Structure Explained', description: 'How base fee, priority fee, and max fee interact to determine effective gas price, miner tip, and burned amount.' },
        { href: '/blog/posts/post7', title: 'Navigating Ultra-Low Fees in 2025', description: 'Practical implications of post-Fusaka mainnet gas prices (~0.03–0.14 Gwei) and how the tool displays micro-fees accurately.' }
    ];
</script>

<svelte:head>
    <title>Blog | Advanced ETH Gas Tool Insights</title>
    <meta name="description" content="Technical articles on Ethereum unit conversion, live gas fee calculation, and EIP-1559 mechanics in the current low-fee environment." />
</svelte:head>

<div class="container fade-in blog-index">
    <header class="blog-header">
        <h1><i class="bi bi-journal-richtext"></i> Blog: ETH Gas Tool Insights</h1>
        <p class="subtitle">
            In-depth technical explanations of the Advanced ETH Unit & Gas Fee Calculator's features, including unit conversion, live data integration, cost estimation, and EIP-1559 simulation.
        </p>
    </header>

    <div class="posts-grid">
        {#each posts as post}
            <a href="{base}{post.href}" class="card post-card">
                <div class="card-body">
                    <h2 class="post-title">{post.title}</h2>
                    <p class="post-description">{post.description}</p>
                    <span class="read-more">Read Article &rarr;</span>
                </div>
            </a>
        {/each}
    </div>
</div>

<style>
    .blog-index {
        padding-top: 2rem;
        padding-bottom: 4rem;
    }

    .blog-header {
        text-align: center;
        margin-bottom: 3rem;
        border-bottom: 1px solid var(--border-color);
        padding-bottom: 2rem;
    }

    .blog-header h1 {
        font-size: 2.8rem;
        margin-bottom: 1rem;
    }

    .subtitle {
        font-size: 1.1rem;
        color: var(--text-secondary);
        max-width: 700px;
        margin: 0 auto;
        line-height: 1.7;
    }

    .posts-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 1.5rem;
    }

    .post-card {
        text-decoration: none;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
    }

    .post-card .card-body {
        display: flex;
        flex-direction: column;
        height: 100%;
    }

    .post-title {
        font-size: 1.25rem;
        color: var(--accent-secondary);
        margin-bottom: 0.75rem;
    }

    .post-description {
        color: var(--text-secondary);
        flex-grow: 1;
        margin-bottom: 1rem;
    }

    .read-more {
        color: var(--accent-primary);
        font-weight: 600;
        align-self: flex-start;
        transition: var(--transition-fast);
    }

    .post-card:hover .read-more {
        transform: translateX(5px);
    }
</style>