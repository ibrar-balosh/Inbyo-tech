/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Bolt, Shield, BarChart3, Settings, Play, RefreshCw, Terminal, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { MOCK_SERVER_LOGS, ADVANTAGE_BG } from '../data';

export default function SystemMonitor() {
  // Real-time server telemetry simulation state parameters
  const [latencyValue, setLatencyValue] = useState<number>(12);
  const [efficiencyValue, setEfficiencyValue] = useState<number>(98.4);
  const [securityScore, setSecurityScore] = useState<string>('A+');
  const [activeDeploys, setActiveDeploys] = useState<number>(4812);
  const [integrityStatus, setIntegrityStatus] = useState<'optimal' | 'warning' | 'alert'>('optimal');
  const [terminalLogs, setTerminalLogs] = useState<string[]>(MOCK_SERVER_LOGS);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [uptimePercentage, setUptimePercentage] = useState<number>(99.98);

  const terminalContainerRef = useRef<HTMLDivElement>(null);

  // Auto scroll terminal logs within its dedicated container
  useEffect(() => {
    if (terminalContainerRef.current) {
      terminalContainerRef.current.scrollTop = terminalContainerRef.current.scrollHeight;
    }
  }, [terminalLogs]);

  // Handle slide latency values with realistic automated state shifts
  const handleLatencyChange = (val: number) => {
    setLatencyValue(val);
    
    // Simulate interactive degradation based on load parameters
    if (val <= 20) {
      setEfficiencyValue(Number((99.5 - val * 0.08).toFixed(1)));
      setIntegrityStatus('optimal');
      setSecurityScore('A+');
    } else if (val <= 70) {
      setEfficiencyValue(Number((97.5 - val * 0.12).toFixed(1)));
      setIntegrityStatus('warning');
      setSecurityScore('A');
    } else {
      setEfficiencyValue(Number((92.1 - val * 0.18).toFixed(1)));
      setIntegrityStatus('alert');
      setSecurityScore('B-');
    }
  };

  // Run a synthetic complete system audit
  const runDiagnosticsScan = () => {
    if (isScanning) return;
    setIsScanning(true);
    
    const newLogEntry1 = `[WARN] [${new Date().toLocaleTimeString()}] Diagnostic probe initialized...`;
    setTerminalLogs(prev => [...prev, newLogEntry1]);

    setTimeout(() => {
      const newLogEntry2 = `[INFO] [${new Date().toLocaleTimeString()}] auditing Docker layers and SSL certificates...`;
      setTerminalLogs(prev => [...prev, newLogEntry2]);
    }, 800);

    setTimeout(() => {
      const isClean = latencyValue < 60;
      const signature = Math.random().toString(16).substring(2, 10).toUpperCase();
      
      const newLogEntry3 = isClean 
        ? `[OK] [${new Date().toLocaleTimeString()}] Memory segments isolated. TLS 1.3 verified. Code integrity signature matches SHA-256 [0x${signature}]`
        : `[WARNING] [${new Date().toLocaleTimeString()}] Port threshold exceeded normal latency capacity! Queue congestion [0x${signature}] detected.`;

      setTerminalLogs(prev => [...prev, newLogEntry3]);
      setIsScanning(false);

      if (isClean) {
        setUptimePercentage(Number((99.98 + Math.random() * 0.01).toFixed(3)));
      } else {
        setUptimePercentage(Number((99.85 - Math.random() * 0.1).toFixed(3)));
      }
    }, 1800);
  };

  // Generate a random automated trigger log every 10 seconds to make it look truly "alive"
  useEffect(() => {
    const interval = setInterval(() => {
      const randomActivities = [
        `HEURISTIC: Active memory footprint optimized in 1.4ms.`,
        `COMPILER: Production bundle hot-swap validated for live clusters.`,
        `FIREWALL: Mitigated packet flood stream on port 3000. Origin blocked.`,
        `SLA: Multi-node healthcheck verified in Tokyo, London, and Virginia.`,
        `SCHEDULER: Initiating automated task allocation loop... 100% idle.`
      ];
      const randomIdx = Math.floor(Math.random() * randomActivities.length);
      const stamp = new Date().toLocaleTimeString();
      setTerminalLogs(prev => [...prev, `[TELEMETRY] [${stamp}] ${randomActivities[randomIdx]}`]);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="advantage" className="py-24 lg:py-36 bg-white relative overflow-hidden">
      
      {/* Advantage subtle ambient layout image background */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none select-none">
        <img 
          alt="Digital flow structural background" 
          className="w-full h-full object-cover" 
          src={ADVANTAGE_BG}
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center relative z-10">
        
        {/* Left Side Content - Advatage Lists */}
        <div className="lg:col-span-6 space-y-12">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] block mb-2 font-mono">
              The Blueprint Distinction
            </span>
            <h2 className="font-sans text-4xl lg:text-5xl font-black text-gray-900 uppercase tracking-tight leading-none">
              THE INBYO TECH <br/>
              <span className="text-primary">ADVANTAGE</span>
            </h2>
            <div className="h-1.5 w-24 bg-primary mt-4 rounded-full"></div>
            <p className="font-sans text-base lg:text-lg text-gray-500 font-medium mt-6 leading-relaxed">
              We don't just deliver projects; we architect competitive advantages. Our approach is rooted in mathematical certainty and high-end engineering standards.
            </p>
          </div>

          <div className="space-y-8">
            
            {/* List Item 1 */}
            <div className="flex gap-6 group">
              <div className="flex-shrink-0 w-14 h-14 rounded bg-blue-50 border border-blue-100 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <Bolt className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h4 className="font-sans text-lg font-bold text-gray-900 uppercase tracking-tight">
                  Velocity with Stability
                </h4>
                <p className="font-sans text-sm text-gray-500 leading-relaxed font-medium">
                  Iterate daily without compromising reliability. Our CI/CD pipelines are hardened for mission-critical deployments.
                </p>
              </div>
            </div>

            {/* List Item 2 */}
            <div className="flex gap-6 group">
              <div className="flex-shrink-0 w-14 h-14 rounded bg-blue-50 border border-blue-100 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <Shield className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h4 className="font-sans text-lg font-bold text-gray-900 uppercase tracking-tight">
                  Security-First Culture
                </h4>
                <p className="font-sans text-sm text-gray-500 leading-relaxed font-medium">
                  Encryption at rest and in transit. Every line of code is audited for vulnerabilities before hitting production.
                </p>
              </div>
            </div>

            {/* List Item 3 */}
            <div className="flex gap-6 group">
              <div className="flex-shrink-0 w-14 h-14 rounded bg-blue-50 border border-blue-100 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h4 className="font-sans text-lg font-bold text-gray-900 uppercase tracking-tight">
                  Measurable ROI
                </h4>
                <p className="font-sans text-sm text-gray-500 leading-relaxed font-medium">
                  We quantify every optimization. From latency reduction to user retention, we track the impact of every deployment.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side Content - Ultimate System Monitor Interactive Widget */}
        <div id="system-monitor" className="lg:col-span-6">
          <div className="bg-white border border-gray-100 rounded-lg p-6 lg:p-8 relative shadow-2xl space-y-6">
            
            {/* Health Monitor Header block */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-5">
              <div>
                <span className="text-xs font-bold text-primary uppercase tracking-wider font-mono">// Live Diagnostics</span>
                <h4 className="font-sans text-xl font-black text-gray-950 uppercase tracking-tight mt-1">
                  System Health Monitor
                </h4>
              </div>

              {/* Status Signal Badge */}
              <div className="flex items-center">
                {integrityStatus === 'optimal' && (
                  <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 font-sans text-xs font-bold px-3 py-1 rounded">
                    <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                    OPTIMAL STATUS
                  </span>
                )}
                {integrityStatus === 'warning' && (
                  <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 font-sans text-xs font-bold px-3 py-1 rounded">
                    <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
                    MILD OVERHEAD
                  </span>
                )}
                {integrityStatus === 'alert' && (
                  <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 font-sans text-xs font-bold px-3 py-1 rounded">
                    <span className="h-2 w-2 rounded-full bg-red-500 animate-ping"></span>
                    HIGH STRESS LIMIT
                  </span>
                )}
              </div>
            </div>

            {/* Simulated interactive sliders for live adjustment of load values */}
            <div className="bg-gray-50 border border-gray-100/60 p-4 rounded-lg space-y-4">
              <div className="flex justify-between items-center text-xs text-gray-500 font-mono">
                <span className="font-bold uppercase text-gray-600 flex items-center gap-1.5">
                  <Settings className="h-3.5 w-3.5" /> Adjust Latency Simulation
                </span>
                <span>{latencyValue}ms</span>
              </div>
              
              <input 
                type="range" 
                min="4" 
                max="120" 
                value={latencyValue}
                onChange={(e) => handleLatencyChange(Number(e.target.value))}
                className="w-full accent-primary cursor-pointer h-1.5 bg-gray-200 rounded-lg appearance-none"
              />

              <div className="text-[10px] text-gray-400 font-medium">
                Drag the latency slider to witness dynamic recalculations of processing efficiency codes in real time.
              </div>
            </div>

            {/* Metrics List rendering matching screenshot layout with custom indicators */}
            <div className="space-y-5">
              
              {/* Processing Efficiency Block */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-bold text-gray-900">
                  <span className="uppercase">Processing Efficiency</span>
                  <span className="font-mono">{efficiencyValue}%</span>
                </div>
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-300" 
                    style={{ width: `${efficiencyValue}%` }}
                  ></div>
                </div>
              </div>

              {/* Global Latency Block */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-bold text-gray-900">
                  <span className="uppercase">Global Latency</span>
                  <span className="font-mono">{latencyValue}ms</span>
                </div>
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-300" 
                    style={{ width: `${Math.min(latencyValue, 100)}%` }}
                  ></div>
                </div>
              </div>

              {/* Security Audit Rating Status */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-bold text-gray-900">
                  <span className="uppercase">Security Score</span>
                  <span className="font-mono text-primary font-black">{securityScore}</span>
                </div>
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-300" 
                    style={{ width: securityScore === 'A+' ? '100%' : securityScore === 'A' ? '88%' : '74%' }}
                  ></div>
                </div>
              </div>

            </div>

            {/* Interactive Diagnostic Event Console with Log Output */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5" /> Output Telemetry Feed
                </span>

                <button 
                  type="button"
                  onClick={runDiagnosticsScan}
                  disabled={isScanning}
                  className="text-[10px] font-sans font-bold text-primary hover:text-primary-dark uppercase flex items-center gap-1 cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`h-3 w-3 ${isScanning ? 'animate-spin' : ''}`} />
                  {isScanning ? 'Auditing...' : 'Probe Live Sweep'}
                </button>
              </div>

              {/* Console log window */}
              <div 
                ref={terminalContainerRef}
                className="h-28 overflow-y-auto bg-gray-950 rounded p-3 text-[10px] font-mono text-blue-400/90 space-y-1.5 scroll-smooth border border-gray-900"
              >
                {terminalLogs.map((log, index) => (
                  <div key={index} className="leading-normal break-all">
                    <span className="text-green-500 mr-1.5">&gt;</span>
                    {log}
                  </div>
                ))}
              </div>
            </div>

            {/* Metric Footer Counters matches SLA and Active deploys from screenshot */}
            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-100">
              
              <div className="p-4 bg-gray-50 border border-gray-100 rounded flex flex-col justify-between">
                <span className="text-[10px] font-sans font-bold text-gray-400 uppercase tracking-wider block">
                  Active Deploys
                </span>
                <span className="text-3xl font-black text-gray-950 font-sans tracking-tight mt-1.5">
                  {(activeDeploys + (latencyValue > 60 ? 5 : 0)).toLocaleString()}
                </span>
              </div>

              <div className="p-4 bg-gray-50 border border-gray-100 rounded flex flex-col justify-between">
                <span className="text-[10px] font-sans font-bold text-gray-400 uppercase tracking-wider block">
                  Uptime SLA
                </span>
                <span className="text-3xl font-black text-gray-950 font-sans tracking-tight mt-1.5">
                  {uptimePercentage}%
                </span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
