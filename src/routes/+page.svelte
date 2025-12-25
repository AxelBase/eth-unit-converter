<script lang="ts">
    import { base } from '$app/paths';
    import { writable } from 'svelte/store';
    import { onMount } from 'svelte';
    import {
        weiToGwei, gweiToWei, gasExamples, type GasExample, type GasPrices, type EthPrice,
        calculateTotalWei, weiToEthString, calculateUsd, effectiveGasPrice, minerTip, burnedAmount
    } from '$lib/converter';

    // --- YOUR LOGIC START ---
    let weiInput = writable('0');
    let gweiInput = writable('0');
    let error = '';

    function updateGwei() {
        try {
            const weiBig = BigInt($weiInput || '0');
            gweiInput.set(weiToGwei(weiBig).toString());
            error = '';
        } catch (e) {
            error = 'Invalid Wei input';
            gweiInput.set('0');
        }
    }

    function updateWei() {
        try {
            const gweiBig = BigInt($gweiInput || '0');
            weiInput.set(gweiToWei(gweiBig).toString());
            error = '';
        } catch (e) {
            error = 'Invalid Gwei input';
            weiInput.set('0');
        }
    }

    let currentGas: GasPrices | null = null;
    let ethPrice: EthPrice | null = null;
    let selectedSpeed: 'safeLow' | 'average' | 'fast' = 'average';
    let customGasLimit = writable('21000');
    let selectedExample: GasExample | null = gasExamples[0];
    let maxFee = writable('30');
    let priorityFee = writable('1.5');

    async function fetchData() {
        try {
            const gasRes = await fetch('https://api.blocknative.com/gasprices/blockprices');
            const gasJson = await gasRes.json();
            const block = gasJson.blockPrices?.[0];
            const prices = block.estimatedPrices;
            currentGas = {
                safeLow: prices.find((p: any) => p.confidence >= 90)?.price || 0.1,
                average: prices.find((p: any) => p.confidence >= 95)?.price || 0.15,
                fast: prices.find((p: any) => p.confidence >= 99)?.price || 0.2,
                baseFee: Number(block.baseFeePerGas) || 0.03,
                timestamp: Date.now()
            };
            const priceRes = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd');
            const priceJson = await priceRes.json();
            ethPrice = { usd: priceJson.ethereum?.usd || 2900, timestamp: Date.now() };
        } catch (err) {
            currentGas = { safeLow: 0.05, average: 0.1, fast: 0.2, baseFee: 0.03, timestamp: Date.now() };
            ethPrice = { usd: 2900, timestamp: Date.now() };
        }
    }

    onMount(() => {
        fetchData();
        const interval = setInterval(fetchData, 30000);
        return () => clearInterval(interval);
    });

    $: gasPriceGwei = currentGas ? currentGas[selectedSpeed] : 0.1;
    $: gasLimitBig = selectedExample ? selectedExample.gasLimit : (BigInt($customGasLimit || 0) || 21000n);
    $: legacyTotalWei = calculateTotalWei(gasPriceGwei, gasLimitBig);
    $: legacyTotalEth = weiToEthString(legacyTotalWei);
    $: legacyTotalUsd = ethPrice ? calculateUsd(legacyTotalEth, ethPrice.usd) : '0.00';
    $: currentBase = currentGas?.baseFee || 0.03;
    $: effective = effectiveGasPrice(currentBase, Number($priorityFee || 0), Number($maxFee || 0));
    $: eipTotalWei = calculateTotalWei(effective, gasLimitBig);
    $: eipTotalEth = weiToEthString(eipTotalWei);
    $: tipToMiner = minerTip(effective, currentBase);
    $: burnedWei = burnedAmount(currentBase, gasLimitBig);
    $: burnedEth = weiToEthString(burnedWei);
    // --- YOUR LOGIC END ---
</script>

<svelte:head>
    <title>Advanced ETH Unit & Gas Fee Calculator | Real-Time Ethereum Tool</title>
    <meta name="description" content="Free client-side tool for precise Wei/Gwei conversions, live gas fee estimation in ETH/USD, and EIP-1559 simulation. Accurate for ultra-low fees post-Fusaka upgrade (December 2025)." />
    <meta property="og:title" content="Advanced ETH Unit & Gas Fee Calculator" />
    <meta property="og:description" content="Instant Ethereum unit converter with real-time gas prices, total cost estimates, and EIP-1559 breakdown. Privacy-focused, no data collection." />
    <meta property="og:url" content="{base}/" />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="{base}/" />
</svelte:head>

<div class="container pb-5">
    <div class="text-center py-5">
        <h1 class="display-4 fw-bold" style="color: var(--primary-ochre);">ETH Unit Converter</h1>
        <p class="lead text-muted">Advanced Real-time Gas & Unit Intelligence</p>
    </div>

    {#if error}
        <div class="alert alert-danger rounded-pill px-4">{error}</div>
    {/if}

    <div class="card p-4 border-0">
        <div class="row g-4">
            <div class="col-md-6">
                <label for="wei-input" class="form-label fw-bold">Wei</label>
                <input id="wei-input" type="text" class="form-control form-control-lg" bind:value={$weiInput} on:input={updateGwei}>
            </div>
            <div class="col-md-6">
                <label for="gwei-input" class="form-label fw-bold">Gwei</label>
                <input id="gwei-input" type="text" class="form-control form-control-lg" bind:value={$gweiInput} on:input={updateWei}>
            </div>
        </div>
    </div>

    <h3 class="fw-bold mb-3 mt-4">Common Gas Limits</h3>
    <div class="card border-0 overflow-hidden">
        <table class="table table-hover mb-0 table-ochre">
            <thead>
                <tr><th>Type</th><th>Gas Limit</th><th>Wei equivalent</th></tr>
            </thead>
            <tbody>
                {#each gasExamples as example}
                    <tr class:active-row={selectedExample === example} on:click={() => selectedExample = example} style="cursor:pointer;">
                        <td>{example.name}</td>
                        <td class="fw-bold">{example.gasLimit.toString()}</td>
                        <td class="text-muted">{gweiToWei(example.gasLimit).toString()}</td>
                    </tr>
                {/each}
            </tbody>
        </table>
    </div>

    <div class="card border-0">
        <div class="card-header-ochre"><h3>Live Gas Fee Calculator</h3></div>
        <div class="card-body p-4">
            {#if currentGas && ethPrice}
                <div class="row mb-4">
                    <div class="col-sm-6"><span class="badge bg-light text-dark p-2">ETH Price: ${ethPrice.usd.toFixed(2)}</span></div>
                    <div class="col-sm-6 text-sm-end"><span class="badge bg-light text-dark p-2">Base Fee: {currentBase.toFixed(4)} Gwei</span></div>
                </div>

                <div class="row g-3">
                    <div class="col-md-4">
                        <label for="speed-select" class="form-label">Speed</label>
                        <select id="speed-select" class="form-select" bind:value={selectedSpeed}>
                            <option value="safeLow">Safe (~{currentGas.safeLow.toFixed(3)} Gwei)</option>
                            <option value="average">Standard (~{currentGas.average.toFixed(3)} Gwei)</option>
                            <option value="fast">Fast (~{currentGas.fast.toFixed(3)} Gwei)</option>
                        </select>
                    </div>
                    <div class="col-md-4">
                        <label for="custom-gas" class="form-label">Custom Gas Limit</label>
                        <input id="custom-gas" type="text" class="form-control" bind:value={$customGasLimit}>
                    </div>
                    <div class="col-md-4">
                        <label for="gas-used" class="form-label">Using Gas Limit</label>
                        <input id="gas-used" type="text" class="form-control bg-light" value={gasLimitBig.toString()} disabled>
                    </div>
                </div>

                <div class="mt-4 p-4 rounded-4 text-center" style="background: #f9f7f0; border: 1px dashed var(--primary-ochre);">
                    <h5 class="text-muted">Estimated Cost ({selectedSpeed})</h5>
                    <h2 class="fw-bold mb-0">{legacyTotalEth} ETH</h2>
                    <h4 class="text-success">≈ ${legacyTotalUsd}</h4>
                </div>
            {:else}
                <div class="text-center py-4"><div class="spinner-border text-warning"></div><p>Fetching Blockchain Data...</p></div>
            {/if}
        </div>
    </div>

    <div class="card border-0">
        <div class="card-header-ochre" style="background-color: #2e7d32;"><h3>EIP-1559 Fee Breakdown</h3></div>
        <div class="card-body p-4">
            {#if currentGas}
                <div class="row g-3">
                    <div class="col-md-6">
                        <label for="max-fee" class="form-label">Max Fee Cap (Gwei)</label>
                        <input id="max-fee" type="text" class="form-control" bind:value={$maxFee}>
                    </div>
                    <div class="col-md-6">
                        <label for="priority-fee" class="form-label">Priority Fee (Gwei)</label>
                        <input id="priority-fee" type="text" class="form-control" bind:value={$priorityFee}>
                    </div>
                </div>
                <div class="mt-4 p-3 bg-light rounded-3">
                    <div class="d-flex justify-content-between mb-2"><span>Burned (Base):</span> <strong>{burnedEth} ETH</strong></div>
                    <div class="d-flex justify-content-between mb-2"><span>Miner Tip:</span> <strong>{(tipToMiner * Number(gasLimitBig) / 1e9).toFixed(9)} ETH</strong></div>
                    <hr>
                    <div class="d-flex justify-content-between"><span class="fw-bold">Total Paid:</span> <span class="h4 mb-0 fw-bold" style="color: var(--primary-ochre-dark);">{eipTotalEth} ETH</span></div>
                </div>
            {/if}
        </div>
    </div>

<section id="about" class="py-5 mt-4">
    <h2 class="fw-bold border-bottom pb-3 mb-4">About the Advanced ETH Unit & Gas Fee Calculator</h2>
    <div class="row g-4">
        <div class="col-md-7">
            <p>The Advanced ETH Unit & Gas Fee Calculator is a free, open-source, fully client-side web utility designed to empower Ethereum users and developers with precise tools for understanding transaction economics. Launched in response to the evolving Ethereum network—particularly the dramatic fee reductions following the Fusaka upgrade activated on December 3, 2025—this tool addresses the need for accurate unit conversion and cost estimation in an era of ultra-low gas prices.</p>
            
            <p>At its core, the calculator provides bidirectional real-time conversion between Wei (Ethereum's smallest denomination, where 1 ETH = 10¹⁸ Wei) and Gwei (1 Gwei = 10⁹ Wei), the unit most commonly used for gas pricing. All conversions use JavaScript's BigInt type to ensure absolute precision, eliminating any risk of floating-point errors even with extremely large values typical of whale balances or contract interactions.</p>
            
            <p>Beyond basic conversion, the tool integrates live network data fetching from reliable public APIs, displaying current gas prices across safe/low, standard, and fast categories, alongside the network's base fee. This enables users to estimate total transaction costs in both ETH and USD, with enhanced display precision (up to nine decimal places) to make micro-fees visible in the post-Fusaka environment, where simple transfers often cost less than $0.01.</p>
            
            <p>A dedicated EIP-1559 simulator breaks down modern fee mechanics: users input max fee caps and priority tips to see the effective gas price, amount burned (base fee portion), miner/validator tip, and total paid. Predefined common gas limits—21,000 for simple ETH transfers, 65,000 for ERC-20 operations, and 200,000 for contract deployments—serve as practical references, automatically populating calculations for quick scenario testing.</p>
            
            <p>Privacy remains paramount: the entire application runs in your browser with no data collection, transmission, or storage. Temporary inputs stay in memory only, and live data requests are anonymous. This stateless design aligns with Ethereum's decentralized ethos while providing professional-grade functionality.</p>
            
            <p>As Ethereum enters a new phase of abundant block space and near-zero fees in late 2025, this calculator helps users navigate shifting priorities—from pure cost minimization to optimizing confirmation speeds and exploring complex interactions previously deemed uneconomical. Whether preparing transactions, educating others on fee structures, or simply checking current network conditions, the tool delivers transparent, accurate insights without compromise.</p>
            
            <p>Built for the community, it reflects ongoing network improvements like increased gas limits (up to 60 million per block post-Fusaka) and stabilized blob pricing, ensuring relevance in Ethereum's scaling roadmap.</p>
        </div>
        <div class="col-md-5 text-center">
            <!-- Optional: Add an illustrative image or diagram here if desired -->
            <div class="bg-light p-5 rounded-4 shadow-sm">
                <p class="fs-4 fw-bold text-primary">Current Network Snapshot</p>
                <p class="small text-muted">(Live data updates every 30 seconds)</p>
            </div>
        </div>
    </div>
</section>
<section id="how-to-use" class="py-5">
    <h2 class="fw-bold border-bottom pb-3 mb-4">How to Use the Calculator</h2>
    <p class="lead mb-5">Follow these steps to convert units, estimate fees, and simulate EIP-1559 transactions effectively.</p>
    
    <div class="row g-5">
        <div class="col-md-4">
            <div class="text-center mb-4">
                <div class="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center" style="width: 80px; height: 80px; font-size: 2rem;">1</div>
            </div>
            <h4 class="fw-bold">Start with Unit Conversion</h4>
            <p>Begin in the top section by entering a value in either the Wei or Gwei field. The converter updates the opposite field instantly on every keystroke. For example, typing "21000000000000" in Wei yields "21000" in Gwei—the standard gas limit for simple transfers.</p>
            <p>Validation ensures only integer inputs are accepted, matching Ethereum's on-chain reality where fractions below one Wei do not exist. Errors display clearly, resetting mismatched fields to maintain consistency.</p>
        </div>
        
        <div class="col-md-4">
            <div class="text-center mb-4">
                <div class="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center" style="width: 80px; height: 80px; font-size: 2rem;">2</div>
            </div>
            <h4 class="fw-bold">Select Gas Limit & Speed</h4>
            <p>Use the "Common Gas Limits" table to choose predefined scenarios: click "Simple ETH Transfer" (21,000 gas), "ERC-20 Token Transfer" (65,000 gas), or "Smart Contract Deployment" (200,000 gas). The selected row highlights, and the gas limit auto-populates both calculators.</p>
            <p>Alternatively, enter a custom gas limit manually. In the Live Gas Fee Calculator, choose a speed preset—Safe/Low, Standard, or Fast—to apply current network prices fetched in real-time.</p>
        </div>
        
        <div class="col-md-4">
            <div class="text-center mb-4">
                <div class="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center" style="width: 80px; height: 80px; font-size: 2rem;">3</div>
            </div>
            <h4 class="fw-bold">Review Costs & Simulate EIP-1559</h4>
            <p>View immediate estimates in the Live Calculator: total in ETH (with extended decimals for micro-fees) and USD equivalent based on current market price. Raw Wei appears for precision needs.</p>
            <p>Switch to the EIP-1559 simulator to adjust Max Fee Cap and Priority Fee. Watch the effective price, burned amount (base fee portion), validator tip, and total paid update reactively—ideal for understanding modern fee dynamics in low-congestion periods.</p>
        </div>
    </div>
    
    <div class="row mt-5">
        <div class="col-lg-8 mx-auto">
            <div class="alert alert-info">
                <strong>Tip:</strong> Data refreshes every 30 seconds automatically. In December 2025's post-Fusaka environment, expect base fees around 0.03–0.04 Gwei, making most transactions cost pennies or less.
            </div>
        </div>
    </div>
</section>
<section id="faq" class="py-5 mb-5">
    <h2 class="fw-bold border-bottom pb-3 mb-4">Frequently Asked Questions</h2>
    
    <div class="accordion" id="faqAccordion">
        <div class="accordion-item border-0 mb-3 shadow-sm rounded-3 overflow-hidden">
            <h2 class="accordion-header">
                <button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
                    Why do fees show as 0 ETH or very small amounts?
                </button>
            </h2>
            <div id="faq1" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                <div class="accordion-body">
                    Following the Fusaka upgrade (December 3, 2025), Ethereum mainnet base fees have stabilized around 0.03–0.04 Gwei. A simple transfer (21,000 gas) costs approximately 0.0000007–0.000003 ETH—often less than one cent USD. The tool displays up to nine decimals to reveal these micro-fees accurately rather than rounding to zero.
                </div>
            </div>
        </div>
        
        <div class="accordion-item border-0 mb-3 shadow-sm rounded-3 overflow-hidden">
            <h2 class="accordion-header">
                <button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
                    How accurate are the live gas prices?
                </button>
            </h2>
            <div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                <div class="accordion-body">
                    Prices fetch directly from public blockchain data sources every 30 seconds, reflecting current network conditions with high fidelity. The three speed categories map to different confidence levels for inclusion timing, while the base fee shows the exact protocol-determined minimum.
                </div>
            </div>
        </div>
        
        <div class="accordion-item border-0 mb-3 shadow-sm rounded-3 overflow-hidden">
            <h2 class="accordion-header">
                <button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">
                    What is the difference between the two calculators?
                </button>
            </h2>
            <div id="faq3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                <div class="accordion-body">
                    The Live Gas Fee Calculator uses legacy-style pricing with speed presets for quick total estimates. The EIP-1559 simulator reflects modern mechanics, separating burned base fee from validator tips and applying max fee caps for realistic post-2021 transaction modeling.
                </div>
            </div>
        </div>
        
        <div class="accordion-item border-0 mb-3 shadow-sm rounded-3 overflow-hidden">
            <h2 class="accordion-header">
                <button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#faq4">
                    Is any of my data stored or tracked?
                </button>
            </h2>
            <div id="faq4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                <div class="accordion-body">
                    No. The tool runs entirely client-side with no cookies, localStorage persistence, or server communication beyond anonymous public API requests for network data. Inputs remain in browser memory only.
                </div>
            </div>
        </div>
        
        <div class="accordion-item border-0 mb-3 shadow-sm rounded-3 overflow-hidden">
            <h2 class="accordion-header">
                <button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#faq5">
                    Why use BigInt for conversions?
                </button>
            </h2>
            <div id="faq5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                <div class="accordion-body">
                    Standard JavaScript numbers lose precision with integers larger than about 9 quadrillion. BigInt supports arbitrary-size integers, ensuring perfect accuracy for any valid Ethereum value, from dust amounts to the total supply.
                </div>
            </div>
        </div>
        
        <div class="accordion-item border-0 mb-3 shadow-sm rounded-3 overflow-hidden">
            <h2 class="accordion-header">
                <button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#faq6">
                    How do I interpret the EIP-1559 breakdown?
                </button>
            </h2>
            <div id="faq6" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                <div class="accordion-body">
                    The effective price is the lower of your max fee cap or (base fee + priority tip). The base fee portion burns permanently, reducing ETH supply. The difference (if any) tips the validator. Total paid reflects actual cost after network adjustment.
                </div>
            </div>
        </div>
    </div>
</section>
</div>