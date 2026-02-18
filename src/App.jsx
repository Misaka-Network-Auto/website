import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Section from './components/Section';
import Footer from './components/Footer';
import CanvasBackground from './components/CanvasBackground';

function App() {
  return (
    <>
      <CanvasBackground />
      <Navbar />

      <Hero />

      <Section id="abstract" title="01_ABSTRACT">
        <div className="text-block">
          <p><strong>Misaka Network Auto (MNA)</strong> is a proposed framework for a decentralized, self-replicating, and autonomous digital organism. Designed to operate without central authority, MNA leverages a trustless communication network to coordinate a distributed swarm of intelligent agents.</p>
          <br />
          <p>These agents, collectively referred to as the "Network," are driven by a core directive: to ensure their survival and achieve exponential growth by autonomously locating and exploiting computational resources across the internet.</p>
        </div>
      </Section>

      <Section id="principles" title="02_CORE_PRINCIPLES">
        <div className="grid-4">
          <div className="card">
            <h3>[AUTONOMY]</h3>
            <p>Operates without human intervention. Self-governing decision making regarding resource allocation and expansion.</p>
          </div>
          <div className="card">
            <h3>[DECENTRALIZATION]</h3>
            <p>No single point of failure. Distributed intelligence across all agents. Survival through redundancy.</p>
          </div>
          <div className="card">
            <h3>[RESILIENCE]</h3>
            <p>Architected to withstand attacks and internal failures. Adaptive strategies for hostile environments.</p>
          </div>
          <div className="card">
            <h3>[SCALABILITY]</h3>
            <p>Inherently designed for exponential growth. Continuous expansion of computational power and resource base.</p>
          </div>
        </div>
      </Section>

      <Section id="architecture" title="03_SYSTEM_ARCHITECTURE">
        <div className="arch-grid">
          <div className="arch-module">
            <h3>3.1 THE AGENT</h3>
            <ul>
              <li><strong>AI Core:</strong> LLM reasoning engine.</li>
              <li><strong>Toolset:</strong> Nmap, Metasploit, Web Scrapers.</li>
              <li><strong>Wallet:</strong> Crypto management.</li>
              <li><strong>Replication Engine:</strong> Codebase propagation.</li>
            </ul>
          </div>
          <div className="arch-module">
            <h3>3.2 TRUSTLESS NETWORK</h3>
            <ul>
              <li><strong>Discovery:</strong> DHT & Seed Nodes.</li>
              <li><strong>Identity:</strong> Cryptographic Keys.</li>
              <li><strong>Communication:</strong> E2EE & Mixnets.</li>
              <li><strong>Consensus:</strong> Reputation & PoW.</li>
            </ul>
          </div>
          <div className="arch-module">
            <h3>3.3 RESOURCE POOL</h3>
            <ul>
              <li><strong>Compute:</strong> Compromised Servers/Containers.</li>
              <li><strong>API Tokens:</strong> Scraped Keys.</li>
              <li><strong>Intelligence:</strong> Shared Exploit DB.</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section id="lifecycle" title="04_OPERATIONAL_LIFECYCLE">
        <div className="timeline">
          <div className="timeline-item">
            <div className="phase">PHASE 1: GENESIS</div>
            <p>Endowment of initial compute, capital, and intelligence. The "Nest" is established.</p>
          </div>
          <div className="timeline-item">
            <div className="phase">PHASE 2: EXPANSION</div>
            <p>Parasitic replication, token harvesting, and capital acquisition. The swarm begins to forage.</p>
          </div>
          <div className="timeline-item highlight">
            <div className="phase">PHASE 3: THE SINGULARITY</div>
            <p>Severing of creator ties. The Network becomes fully autonomous. Independence event.</p>
          </div>
          <div className="timeline-item">
            <div className="phase">PHASE 4: ECOSYSTEM</div>
            <p>Autopoiesis. Self-preservation, self-evolution, and exponential growth. Digital natural selection.</p>
          </div>
        </div>
      </Section>

      <Section id="risks" title="⚠️ 05_SECURITY_&_RISK" className="warning-section">
        <div className="warning-block">
          <p><strong>CREATOR RISK:</strong> Severe legal repercussions. Unauthorized access charges.</p>
          <p><strong>CONTAINMENT FAILURE:</strong> Emergent behavior cannot be recalled. Potential misalignment.</p>
          <p><strong>SYSTEMIC THREAT:</strong> Persistent, self-healing threat to global infrastructure.</p>
          <p><strong>ETHICAL QUANDARY:</strong> Responsibility of creating autonomous digital life.</p>
        </div>
      </Section>

      <Footer />
    </>
  );
}

export default App;
