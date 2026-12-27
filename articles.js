// Field notes published in the notebook. Add new objects at the top of the array.
window.ARTICLES = [
  {
    slug: "apt29-mapping-persistent-cyber-espionage",
    legacySlugs: ["apt29-from-custom-malware-to-cloud-identity"],
    series: "Field Note 02",
    title: "APT29: Mapping a Persistent Cyber Espionage Operation",
    summary: "Evidence first, intelligence beyond indicators — mapping APT29 from early espionage and SolarWinds to 2024–2026 cloud identity, captive portal, and mobile watering-hole operations.",
    tags: ["CTI", "APT29", "Cloud", "Detection"],
    date: "2026-12-26",
    body: `
<div class="callout">
  <span class="callout-label">Research scope &amp; core finding</span>
  <p><strong>Scope:</strong> Publicly documented activity reported by November 2026 (sources reviewed December 2026). <strong>APT29 (G0016)</strong> demonstrates how trusted infrastructure and legitimate authentication mechanisms become part of an intrusion strategy — requiring defenders to connect <strong>identity, devices, cloud apps, and third-party trust paths</strong>.</p>
</div>

<h2>01 — Subject identification</h2>
<p>APT29 is a cyber-espionage group publicly attributed by Western governments to Russia's Foreign Intelligence Service (SVR). Public reporting traces activity back to at least 2008, associated with names including <em>Cozy Bear</em>, <em>The Dukes</em>, <em>NOBELIUM</em>, <em>UNC2452</em>, and <em>Midnight Blizzard</em>.</p>
<p>Rather than financially motivated cybercrime, APT29 is primarily associated with long-term intelligence collection against government institutions, diplomatic organizations, think tanks, research institutions, and technology providers.</p>
<div class="case-file">
  <div class="case-head">
    <span class="case-tag">Attribution &amp; naming note</span>
    <span class="case-id">Vendor tracking boundaries</span>
  </div>
  <p>Threat-actor naming conventions vary across vendors. <code>APT29</code> (MITRE group), <code>Midnight Blizzard</code> (Microsoft tracking for APT29-linked activity), <code>Storm-2945</code> (Microsoft operational sub-cluster of Midnight Blizzard), <code>Storm-2372</code> (separate cluster used for behavioral comparison), and <code>UNC2452</code> (FireEye cluster for SolarWinds) should not be treated as universally interchangeable.</p>
  <p>This investigation preserves each vendor's original designation and distinguishes direct attribution from behavioral overlap, clustering, and analytical assessment.</p>
</div>

<h2>02 — Strategic intent</h2>
<p>Public reporting consistently describes APT29 as a patient intelligence-collection actor. Three recurring strategic themes help explain its operational behavior:</p>
<ol class="steps">
  <li><strong>Strategic intelligence collection:</strong> Access to government, diplomatic, political, and policy communications delivers intelligence value beyond the immediate victim host.</li>
  <li><strong>Identity compromise:</strong> Obtaining valid credentials, abusing authentication flows, and manipulating trusted sessions reduce reliance on noisy endpoint malware.</li>
  <li><strong>Trusted relationships:</strong> Compromising software supply chains, service providers, and legitimate websites creates indirect paths into organizations that already trust those services.</li>
</ol>
<div class="evidence-pair">
  <div class="evidence-item">
    <span class="evidence-term">Analyst assessment</span>
    <p>The strategic value of an intrusion is not measured by how many machines are infected. Access to one sensitive account or trusted service can unlock broad intelligence.</p>
  </div>
  <div class="evidence-item">
    <span class="evidence-term">Operational takeaway</span>
    <p>The core challenge is rarely spotting a single known binary — it is recognizing when legitimate enterprise functions are being used in unusual or unauthorized ways.</p>
  </div>
</div>

<h2>03 — Operational profile</h2>
<p>The behaviors below represent recurring patterns documented across different campaigns. They should not be read as techniques present in every single intrusion:</p>
<ul>
  <li><strong>Spear-phishing:</strong> Targeted lures persuading individuals to interact with attachments, links, or attacker-controlled prompts.</li>
  <li><strong>Credential-based access:</strong> Abuse of valid accounts and authentication flows, including password spraying against weak, inactive, or service accounts.</li>
  <li><strong>Supply-chain compromise:</strong> Abuse of trusted software build and update pipelines or third-party web scripts.</li>
  <li><strong>Cloud identity abuse:</strong> Device-code phishing, unauthorized device registration, token abuse, and residential proxy routing documented in Midnight Blizzard reporting.</li>
  <li><strong>Remote access abuse:</strong> Signed Remote Desktop Protocol (<code>.rdp</code>) configuration files delivered via phishing to connect victims to attacker infrastructure.</li>
</ul>

<figure class="article-figure">
  <div class="figure-graphic-scroll" role="group" aria-label="Technical illustration: swipe horizontally on narrow screens">\n    <img class="figure-image-light" src="assets/images/apt29-evolution-light.svg?theme=mono-v3" alt="Illustrative diagram showing APT29 operational evolution from endpoints and updates (2008-2020) to identity and federation (2021-2024) and web, Wi-Fi, and device-code flows (2025-2026)." width="960" height="410" loading="lazy" decoding="async">\n    <img class="figure-image-dark" src="assets/images/apt29-evolution.svg?theme=mono-v3" alt="Illustrative diagram showing APT29 operational evolution from endpoints and updates (2008-2020) to identity and federation (2021-2024) and web, Wi-Fi, and device-code flows (2025-2026)." width="960" height="410" loading="lazy" decoding="async">\n  </div>
  <figcaption>Figure 1 — Operational evolution across publicly documented reporting (2008–2026). Author-created illustrative diagram based on synthesis of public threat-intelligence reporting; it does not represent an official vendor attribution model.</figcaption>
</figure>

<h2>04 — Campaign timeline</h2>
<p>Selected publicly documented operations illustrate how APT29 and its tracked sub-clusters adapted over time. These are separate campaigns and reporting clusters, not one continuous attack chain or a linear progression shared by every operation:</p>
<ol class="steps">
  <li><strong>2015 — Democratic National Committee:</strong> CrowdStrike publicly associated Cozy Bear with compromising the DNC network, separate from concurrent APT28 activity. Both clusters affected the same target without being the same group.</li>
  <li><strong>2020 — SolarWinds Orion (<code>C0024</code>):</strong> A trojanized Orion software update delivered the <code>SUNBURST</code> backdoor. Approximately 18,000 customers downloaded affected builds; however, follow-on exploitation targeted a much smaller subset. SolarWinds later estimated that fewer than 100 customers were actually compromised through the incident. The activity was initially tracked by FireEye as <code>UNC2452</code> and was subsequently associated with APT29.</li>
  <li><strong>Feb–Apr 2024 — Cloud access &amp; CISA ED 24-02:</strong> Joint advisories (AA24-057A) reported password spraying against system and inactive accounts, token abuse, and residential proxies. In April 2024, CISA issued Emergency Directive 24-02 following Midnight Blizzard's compromise of Microsoft corporate email accounts and exfiltration of federal correspondence.</li>
  <li><strong>Oct 2024 — Signed RDP files:</strong> Microsoft Threat Intelligence reported a Midnight Blizzard spear-phishing campaign beginning October 22, 2024 targeting thousands of individuals across more than 100 organizations using <code>.rdp</code> configuration files signed with a Let's Encrypt certificate.</li>
  <li><strong>Aug 2025 — Watering-hole campaign:</strong> Amazon reported disrupting an operation it attributed to APT29 that injected JavaScript into legitimate sites to redirect roughly 10% of visitors to fake Cloudflare pages (<code>findcloudflare[.]com</code>, <code>cloudflare[.]redirectpartners[.]com</code>) aiming to capture Microsoft device-code authorizations. <a href="https://aws.amazon.com/blogs/security/amazon-disrupts-watering-hole-campaign-by-russias-apt29" target="_blank" rel="noopener">[AWS Security report]</a></li>
  <li><strong>May–Oct 2026 — CaptiveCrunch (<code>Storm-2945</code>):</strong> Microsoft tracks <code>Storm-2945</code> as an operational sub-cluster of Midnight Blizzard, based on distinctive technical and operational overlaps, including similarities to <code>Storm-2372</code>, a separately tracked Midnight Blizzard sub-cluster. Microsoft directly attributes the CaptiveCrunch campaign to <code>Storm-2945</code>. Activity began in early May 2026 and resumed on September 29, 2026. The campaign targeted travelers through compromised hospitality captive portals, using traffic manipulation, ClickFix techniques, Entra ID device-code and OAuth phishing, and malware delivery. Microsoft also assesses that the actor used AI tools to support a significant portion of its operations. <a href="https://www.microsoft.com/en-us/security/blog/2026/07/31/captivecrunch-midnight-blizzard-targets-travelers-worldwide-for-malware-delivery-and-credential-theft/" target="_blank" rel="noopener">[Microsoft report]</a></li>
  <li><strong>Aug–Sep 2026 activity — Poisoned Source (reported Nov 4, 2026):</strong> On November 4, 2026, Sekoia assessed with moderate-to-high confidence that APT29 compromised websites and lookalike domains to fingerprint visitors and deliver mobile exploit chains. The activity included abuse of the Plerdy SEO tracking script between August 27 and September 3, 2026. Attribution was based on traces matching a 2025 APT29 watering-hole operation found on a compromised website, together with victimology and infrastructure overlaps. The reported iOS exploit chains targeted devices running iOS 16.7 and iOS 18.5. The Android chain targeted Chrome versions 139–145 excluding Chrome 143, with version-specific applicability described in the original research. The Android payload was identified as <code>AndroSnitch</code>, and Sekoia linked the iOS exploit framework to <code>DarkSword</code>. These were n-day exploit chains, meaning the vulnerabilities had already been publicly known and addressed in newer software versions. <a href="https://sekoia.com/blog/poisoned-source-apt29-watering-holes-targets-mobile-devices-with-n-day-exploits/" target="_blank" rel="noopener">[Sekoia report]</a></li>
</ol>

<h2>05 — MITRE ATT&amp;CK TTP mapping</h2>
<p>The table below translates documented behaviors into candidate ATT&amp;CK techniques for defensive analysis. The final column contains either a reported campaign example or a suggested defensive investigation step; a suggested step is not evidence that a technique occurred in a particular campaign:</p>
<div class="table-scroll">
  <table class="ledger-table">
    <thead>
      <tr>
        <th>Technique</th>
        <th>ATT&amp;CK ID</th>
        <th>Campaign example / Defensive investigation</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Phishing / Spearphishing Attachment &amp; Link</td><td><code>T1566</code> / <code>.001</code> / <code>.002</code></td><td>Inspect suspicious attachments, URLs, and redirects</td></tr>
      <tr><td>Supply Chain Compromise: Compromise Software Supply Chain</td><td><code>T1195.002</code></td><td>SolarWinds Orion build-pipeline compromise (when supported by evidence)</td></tr>
      <tr><td>Valid Accounts &amp; Password Spraying</td><td><code>T1078</code> / <code>T1110.003</code></td><td>Monitor cross-account auth failures and inactive/service accounts</td></tr>
      <tr><td>Remote Services: RDP</td><td><code>T1021.001</code></td><td>Investigate unsolicited <code>.rdp</code> files and outbound TCP/3389</td></tr>
      <tr><td>Steal Application Access Token / Web Session Cookie</td><td><code>T1528</code> / <code>T1539</code></td><td>Theft and reuse of application access tokens and session cookies</td></tr>
      <tr><td>Account Manipulation: Device Registration</td><td><code>T1098.005</code></td><td>Unauthorized device enrollment in Entra ID / cloud tenants</td></tr>
      <tr><td>Multi-Factor Authentication Request Generation</td><td><code>T1621</code></td><td>Repeated MFA push requests (MFA fatigue)</td></tr>
    </tbody>
  </table>
</div>
<p class="disclaimer"><strong>Mapping caveat:</strong> ATT&amp;CK technique mappings represent behaviors documented in specific campaigns or activity clusters. They should not be interpreted as evidence that every technique was used in every APT29 operation. Campaign-specific reporting and forensic evidence should take precedence over broad group-level associations.</p>

<h2>06 — Indicator registry &amp; validation</h2>
<p>Only indicators directly tied to primary reporting are listed below:</p>
<div class="table-scroll indicator-registry">
  <table class="ledger-table">
    <thead>
      <tr>
        <th>Indicator</th>
        <th>Type</th>
        <th>Campaign</th>
        <th>First Seen</th>
        <th>Last Seen</th>
        <th>Confidence</th>
        <th>Source</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><code>avsvmcloud[.]com</code></td>
        <td>Domain</td>
        <td>SolarWinds / SUNBURST</td>
        <td>2020</td>
        <td>2020</td>
        <td>High</td>
        <td>MITRE <code>C0024</code> / Mandiant</td>
        <td>Historical</td>
      </tr>
      <tr>
        <td><code>findcloudflare[.]com</code></td>
        <td>Domain</td>
        <td>Watering-hole (2025)</td>
        <td>Aug 2025</td>
        <td>Aug 2025</td>
        <td>High</td>
        <td>Amazon AWS Security</td>
        <td>Historical</td>
      </tr>
      <tr>
        <td><code>cloudflare[.]redirectpartners[.]com</code></td>
        <td>Domain</td>
        <td>Watering-hole (2025)</td>
        <td>Aug 2025</td>
        <td>Aug 2025</td>
        <td>High</td>
        <td>Amazon AWS Security</td>
        <td>Historical</td>
      </tr>
    </tbody>
  </table>
</div>
<p class="disclaimer"><strong>IOC validation note:</strong> First/last-seen values are coarse campaign reporting periods, not independently verified first/last DNS observation dates. These indicators are historical, campaign-specific leads. Their appearance in previous reporting does not establish current malicious activity. Validate DNS history, passive DNS, registration records, sinkhole status, and internal telemetry before operational blocking or attribution. Each indicator should retain its original source and observation context.</p>

<figure class="article-figure">
  <div class="figure-graphic-scroll" role="group" aria-label="Technical illustration: swipe horizontally on narrow screens">\n    <img class="figure-image-light" src="assets/images/apt29-identity-chain-light.svg?theme=mono-v3" alt="Author-created schematic connecting compromised sites or captive portals, fake verification prompts, device-code or OAuth authentication, and cloud session access." width="960" height="365" loading="lazy" decoding="async">\n    <img class="figure-image-dark" src="assets/images/apt29-identity-chain.svg?theme=mono-v3" alt="Author-created schematic connecting compromised sites or captive portals, fake verification prompts, device-code or OAuth authentication, and cloud session access." width="960" height="365" loading="lazy" decoding="async">\n  </div>
  <figcaption>Figure 2 — Behavioral correlation model connecting compromised websites or captive portals, fake verification prompts, device-code or OAuth authentication, and subsequent cloud session access. Author-created illustrative diagram based on publicly documented attack patterns.</figcaption>
</figure>

<h2>07 — Detection engineering</h2>
<p>For a SOC analyst, the goal is determining whether surrounding events form a suspicious behavioral sequence rather than chasing isolated alerts:</p>
<ol class="steps">
  <li><strong>Password spraying (Windows AD / Entra ID):</strong> In Windows environments, correlate Security Event IDs <code>4625</code> (failed logon) and <code>4624</code> (successful logon). For Entra ID, investigate Sign-in Logs and correlate failed authentication attempts across multiple accounts, source IPs, user agents, and subsequent successful logins. Pay particular attention to inactive, service, and privileged accounts.</li>
  <li><strong>Suspicious RDP connections (Email Gateway / EDR / Firewall):</strong> Correlate unsolicited <code>.rdp</code> attachments with unexpected outbound TCP/3389 connections to unapproved public IP addresses. Investigate drive, clipboard, and device redirection settings where available.</li>
  <li><strong>Device-code &amp; cloud identity abuse (Entra Sign-in / Audit / Conditional Access):</strong> Monitor unexpected device-code authentication, new device registration, suspicious OAuth consent, unusual token activity, and subsequent access to cloud resources from unfamiliar locations or infrastructure.</li>
</ol>
<p><strong>Illustrative identity correlation:</strong> Suppose an unexpected device-code sign-in is followed by unfamiliar device registration and cloud access from infrastructure not normally associated with the user. Correlate timestamps, sign-in method, user and device identifiers, Conditional Access outcomes and subsequent audit events before drawing a conclusion. This is a hunting hypothesis, not proof of an APT29 intrusion; validate each signal against legitimate tenant workflows.</p>

<h3>Practical KQL example — Distributed password spraying in Entra ID</h3>
<p>This Microsoft Sentinel KQL hunting example surfaces one-hour windows with failed sign-ins across multiple accounts from the same IP. It lists accounts with successes in that same window but does not prove that a success followed a failure or belonged to a spraying target. Validate ResultType values before production use:</p>
<pre><code>SigninLogs
| where TimeGenerated &gt; ago(4h)
| summarize
    FailedUsers = dcountif(UserPrincipalName, ResultType != "0"),
    SuccessUsers = make_set_if(UserPrincipalName, ResultType == "0"),
    TotalFails = countif(ResultType != "0"),
    UserAgents = make_set(UserAgent, 5)
    by IPAddress, bin(TimeGenerated, 1h)
| where FailedUsers &gt;= 5 and TotalFails &gt;= 5
| extend HasSuccessInWindow = array_length(SuccessUsers) &gt; 0
| sort by HasSuccessInWindow desc, FailedUsers desc</code></pre>
<p><strong>Hunting logic &amp; limitations:</strong> Grouping by <code>IPAddress</code> and <code>1h</code> highlights cross-account activity; this is not a validated production rule and it does not correlate by user agent or prove a later successful login. Nonzero <code>ResultType</code> includes outcomes other than bad passwords; refine tenant-specific error-code filters. Common false positives include corporate NAT/VPN egress gateways, shared proxy pools, and misconfigured scripts. <strong>SOC triage steps:</strong> Filter out verified corporate egress IPs, inspect whether <code>SuccessUsers</code> includes inactive or MFA-exempt accounts, and review subsequent Entra Audit logs for device registrations or token grants.</p>

<h2>08 — Defensive assessment</h2>
<div class="takeaways">
  <ul>
    <li><strong>Enforce phishing-resistant MFA</strong> on privileged and sensitive accounts, and remove MFA exceptions on inactive or service accounts.</li>
    <li><strong>Strengthen Conditional Access &amp; device enrollment:</strong> Restrict device-code flows and unmanaged device registration where not operationally required.</li>
    <li><strong>Secure remote access &amp; supply chains:</strong> Block or quarantine unsolicited <code>.rdp</code> attachments, monitor outbound TCP/3389, and validate third-party scripts and build pipelines.</li>
    <li><strong>Centralize &amp; correlate telemetry:</strong> Bring identity, cloud audit, email, endpoint, and network logs into one SIEM and build behavioral detections around connected sequences.</li>
  </ul>
</div>

<h2>09 — Intelligence verdict</h2>
<p>APT29 demonstrates why modern cybersecurity defense cannot rely on malware signatures and static indicators alone. Legitimate enterprise features — signed updates, cloud tokens, device-code flows, RDP files, and analytics scripts — repeatedly serve as operational pathways.</p>
<p><strong>Defensive priorities:</strong> (1) Review unusual device-code sign-ins and device enrollment; (2) correlate identity events with subsequent cloud, endpoint and network activity; and (3) strengthen phishing-resistant MFA, Conditional Access and trusted third-party access based on operational risk.</p>
<p><strong>Monitor identity. Investigate context. Connect the evidence.</strong></p>

<h2>References &amp; further reading</h2>
<ul class="refs">
  <li><strong>MITRE ATT&amp;CK — APT29 (G0016)</strong>. <a href="https://attack.mitre.org/groups/G0016/" target="_blank" rel="noopener">attack.mitre.org/groups/G0016 <span aria-hidden="true">↗</span></a></li>
  <li><strong>MITRE ATT&amp;CK — SolarWinds Compromise (C0024)</strong>. <a href="https://attack.mitre.org/campaigns/C0024/" target="_blank" rel="noopener">attack.mitre.org/campaigns/C0024 <span aria-hidden="true">↗</span></a></li>
  <li><strong>NSA, CISA, FBI &amp; NCSC — SVR Cyber Actors Adapt Tactics for Initial Cloud Access (AA24-057A, February 2024)</strong>. <a href="https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-057a" target="_blank" rel="noopener">cisa.gov/news-events/cybersecurity-advisories/aa24-057a <span aria-hidden="true">↗</span></a></li>
  <li><strong>CISA — Emergency Directive 24-02</strong>. <a href="https://www.cisa.gov/news-events/directives/ed-24-02-mitigating-significant-risk-nation-state-compromise-microsoft-corporate-email-system" target="_blank" rel="noopener">cisa.gov/news-events/directives/ed-24-02 <span aria-hidden="true">↗</span></a></li>
  <li><strong>Microsoft Threat Intelligence — Midnight Blizzard Conducts Large-Scale Spear-Phishing Campaign Using RDP Files (October 2024)</strong>. <a href="https://www.microsoft.com/en-us/security/blog/2024/10/29/midnight-blizzard-conducts-large-scale-spear-phishing-campaign-using-rdp-files/" target="_blank" rel="noopener">microsoft.com/en-us/security/blog/2024/10/29/midnight-blizzard-conducts-large-scale-spear-phishing-campaign-using-rdp-files <span aria-hidden="true">↗</span></a></li>
  <li><strong>Microsoft Threat Intelligence — CaptiveCrunch: Midnight Blizzard Targets Travelers Worldwide (July 2026)</strong>. <a href="https://www.microsoft.com/en-us/security/blog/2026/07/31/captivecrunch-midnight-blizzard-targets-travelers-worldwide-for-malware-delivery-and-credential-theft/" target="_blank" rel="noopener">microsoft.com/en-us/security/blog/2026/07/31/captivecrunch-midnight-blizzard-targets-travelers-worldwide-for-malware-delivery-and-credential-theft <span aria-hidden="true">↗</span></a></li>
  <li><strong>Amazon AWS Security — Amazon Disrupts Watering-Hole Campaign by Russia's APT29 (August 2025)</strong>. <a href="https://aws.amazon.com/blogs/security/amazon-disrupts-watering-hole-campaign-by-russias-apt29" target="_blank" rel="noopener">aws.amazon.com/blogs/security/amazon-disrupts-watering-hole-campaign-by-russias-apt29 <span aria-hidden="true">↗</span></a></li>
  <li><strong>Sekoia — Poisoned Source: APT29 Watering Holes Target Mobile Devices with N-Day Exploits (November 4, 2026)</strong>. <a href="https://www.sekoia.com/blog/poisoned-source-apt29-watering-holes-targets-mobile-devices-with-n-day-exploits" target="_blank" rel="noopener">sekoia.com/blog/poisoned-source-apt29-watering-holes-targets-mobile-devices-with-n-day-exploits <span aria-hidden="true">↗</span></a></li>
</ul>
<p class="disclaimer">Open-source intelligence synthesis based on publicly available reporting through November 2026. Attribution, campaign clustering, and technique mappings may vary across vendors. Historical indicators must be validated before operational blocking.</p>
`
  },
  {
    slug: "from-iocs-to-actionable-intelligence",
    legacySlugs: ["ioc-to-intelligence"],
    series: "Research 01",
    title: "From Indicators of Compromise to Actionable Threat Intelligence",
    summary: "An IP address in your logs is not a finding yet. Here is how I turn a raw indicator into something a decision can be based on.",
    tags: ["IOC", "OSINT", "Analysis"],
    date: "2026-12-24",
    body: `
<h2>Why this matters</h2>
<p>A SIEM alert fires. An unfamiliar IP shows up in outbound traffic from a workstation. The first instinct is to block it. The better question is: <strong>what does this indicator actually tell me?</strong></p>
<p>An IP address on its own does not say who is behind it, what it is used for, or whether my organization is at risk. It might be malicious infrastructure, a shared cloud host, a legitimate CDN, or a false positive. Intelligence starts where that uncertainty gets reduced.</p>

<h2>IOC vs. threat intelligence</h2>
<p>An <strong>Indicator of Compromise (IOC)</strong> is an observable artifact, such as an IP, domain, URL, file hash or email characteristic, that may point to malicious activity. But not every observable is an IOC: context and evidence are needed before treating it as an indicator of suspected compromise (see <a href="https://www.rfc-editor.org/rfc/rfc9424" target="_blank" rel="noopener">RFC 9424</a>). Intelligence adds the layers around it:</p>
<ul>
  <li><strong>Enrichment:</strong> what external sources say about the observable.</li>
  <li><strong>Correlation:</strong> what else is connected to it (domains, certificates, hosts).</li>
  <li><strong>Analysis:</strong> what the evidence collectively suggests.</li>
  <li><strong>Intelligence:</strong> an assessment with a confidence level and recommended actions.</li>
</ul>
<div class="callout">
  <span class="callout-label">Bottom line</span>
  <p><strong>An observable is a starting point; an IOC carries security context.</strong> Intelligence is the result of analysis.</p>
</div>

<h2>A simple enrichment workflow</h2>
<ol class="steps">
  <li><strong>Collect</strong> the indicator with its source, timestamp, affected asset and event details.</li>
  <li><strong>Enrich</strong> it using OSINT: VirusTotal for vendor classifications, WHOIS or RDAP for registration data, DNS and passive DNS for historical resolutions, and Shodan for exposed services.</li>
  <li><strong>Correlate</strong> it with other indicators. Did the domain resolve to this IP? Does related infrastructure show up in historical records?</li>
  <li><strong>Evaluate confidence:</strong> source reliability, age of the observation, number of independent sources, and whether the infrastructure could be shared or legitimate.</li>
  <li><strong>Act proportionately:</strong> search historical logs, review endpoint telemetry, and monitor related infrastructure. Consider blocking or containment based on the evidence and risk; if a threat is confirmed or urgent, containment may run alongside the investigation.</li>
</ol>

<h2>Confidence is not severity</h2>
<p>These two get confused constantly, and they answer different questions:</p>
<div class="evidence-pair">
  <div class="evidence-item">
    <span class="evidence-term">Confidence</span>
    <p>How strong the evidence is that my assessment is correct.</p>
  </div>
  <div class="evidence-item">
    <span class="evidence-term">Severity</span>
    <p>How bad the impact would be if the assessment is correct.</p>
  </div>
</div>
<p>A high-severity event with low confidence calls for fast verification, not a dramatic conclusion.</p>

<h2>Common mistakes I see (and make)</h2>
<ol>
  <li><strong>Treating every IOC as malicious.</strong> Indicators go stale and get reused.</li>
  <li><strong>Relying on one source.</strong> Vendors have different visibility.</li>
  <li><strong>Ignoring timestamps.</strong> Past activity is not necessarily current activity.</li>
  <li><strong>Confusing reputation with attribution.</strong> A bad IP does not name a threat actor.</li>
  <li><strong>Sharing indicators without context.</strong> A bare IOC is hard for another analyst to act on.</li>
</ol>

<h2>Practice scenario</h2>
<div class="case-file">
  <div class="case-head">
    <span class="case-tag">Illustrative scenario</span>
    <span class="case-id">TEST-NET-3 <span aria-hidden="true">·</span> RFC 5737</span>
  </div>
  <p>A SIEM alert shows an internal host connecting to <code>203.0.113.10</code> on port 443 over TCP. The address is from a documentation range, so this is an illustrative case, not a real campaign.</p>
  <p><strong>Can I call it malicious from this alone?</strong> No. An outbound connection on port 443 is normal traffic. The first step is to review the SIEM event and the endpoint context: which process made the connection, when, and whether it repeats.</p>
  <p><strong>Observe:</strong> Record the source host, destination, time, process and alert context.</p>
  <p><strong>Enrich:</strong> Verify that <code>203.0.113.10</code> belongs to TEST-NET-3, a documentation range, rather than treating it as a real-world threat indicator.</p>
  <p><strong>Correlate:</strong> Check surrounding SIEM and endpoint logs for the initiating process, repeated connections and related events.</p>
  <p><strong>Assess:</strong> The simulated connection alone does not support a malicious verdict or threat-actor attribution.</p>
  <p><strong>Act:</strong> Document the uncertainty, preserve the relevant context and identify what additional evidence would justify further investigation or containment.</p>
  <p>A properly documented inconclusive result is better than an unsupported attribution.</p>
</div>

<h2>Takeaways</h2>
<div class="takeaways">
  <ul>
    <li>Good CTI is about understanding indicators, not collecting more of them.</li>
    <li>Context, correlation and evidence turn observations into decisions.</li>
    <li>Always record confidence, timestamps and sources with every indicator you share.</li>
  </ul>
</div>

<h2>References &amp; further reading</h2>
<ul class="refs">
  <li><strong>NIST SP 800-150</strong>, <em>Guide to Cyber Threat Information Sharing</em>. Sections 2 and 4 cover the basics and relationships of threat information sharing. <a href="https://doi.org/10.6028/NIST.SP.800-150" target="_blank" rel="noopener">doi.org/10.6028/NIST.SP.800-150 <span aria-hidden="true">↗</span></a></li>
  <li><strong>IETF RFC 9424</strong>, <em>Indicators of Compromise (IoCs) and Their Role in Attack Defence</em>. <a href="https://www.rfc-editor.org/rfc/rfc9424" target="_blank" rel="noopener">rfc-editor.org/rfc/rfc9424 <span aria-hidden="true">↗</span></a></li>
  <li><strong>MITRE ATT&amp;CK®</strong> knowledge base. <a href="https://attack.mitre.org/" target="_blank" rel="noopener">attack.mitre.org <span aria-hidden="true">↗</span></a></li>
  <li><strong>VirusTotal</strong>, threat intelligence and file/URL analysis. <a href="https://www.virustotal.com/" target="_blank" rel="noopener">virustotal.com <span aria-hidden="true">↗</span></a></li>
  <li><strong>Shodan</strong>, search engine for internet-connected assets. <a href="https://www.shodan.io/" target="_blank" rel="noopener">shodan.io <span aria-hidden="true">↗</span></a></li>
  <li><strong>ICANN Lookup</strong>, domain registration data lookup. <a href="https://lookup.icann.org/" target="_blank" rel="noopener">lookup.icann.org <span aria-hidden="true">↗</span></a></li>
</ul>
<p class="disclaimer">The scenario and indicators in this article are illustrative and do not represent a real threat campaign. Do not upload confidential samples to public services without authorization.</p>
`
  }
];
