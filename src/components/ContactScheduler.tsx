/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Shield, Server, FileText, CheckCircle, Calculator, Info, Send, User, ChevronRight } from 'lucide-react';
import { InteractiveRequest } from '../types';

interface ContactSchedulerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactScheduler({ isOpen, onClose }: ContactSchedulerProps) {
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState<InteractiveRequest>({
    challengeDomain: 'Custom Application Dev',
    infrastructureScale: 'Standard Enterprise (1k - 10k TPS)',
    cloudProvider: 'gcp',
    needsCompliance: false,
    budgetRange: 'Enterprise Tier',
  });

  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [customMsg, setCustomMsg] = useState('');
  const [isSent, setIsSent] = useState(false);

  // Simple static instant architecture recommendation helper logic
  const getArchitectureSuggestion = () => {
    switch (formData.challengeDomain) {
      case 'Cloud Infrastructure':
        return {
          title: 'Infrastructure as Code (IaC) Terraform Mesh',
          backplane: 'GCP Cloud Run + GKE cluster routing configuration',
          slaGuarantee: '99.99%',
          timeline: '4 - 6 Weeks Deployment Duration'
        };
      case 'AI & NLP Workflow Automation':
        return {
          title: 'Retrieval Augmented Generation (RAG) Secure Cluster',
          backplane: 'Vectored Index Database + Secure ephemeral AI routing endpoint',
          slaGuarantee: '99.9%',
          timeline: '6 - 8 Weeks Deployment Duration'
        };
      default:
        return {
          title: 'Durable Cryptographic Double-Entry Transaction Hub',
          backplane: 'Go Native microservice fabric over Redis replication caching rings',
          slaGuarantee: '99.999% peak capacity support',
          timeline: '8 - 12 Weeks Deployment Duration'
        };
    }
  };

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userEmail) return;
    
    setIsSent(true);
    setTimeout(() => {
      // Simulate real-time dispatch, reset state
      setIsSent(false);
      setStep(1);
      onClose();
      // Clean triggers
      setUserName('');
      setUserEmail('');
      setCustomMsg('');
    }, 3000);
  };

  const recommendation = getArchitectureSuggestion();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh] border border-gray-100">
        
        {/* Modal Header */}
        <div className="bg-primary px-8 py-6 text-white flex items-center justify-between shrink-0">
          <div>
            <span className="text-[10px] uppercase font-mono font-bold text-blue-200 tracking-wider">
              Diagnostic Intake // Architectural Advisor
            </span>
            <h3 className="font-sans text-xl font-extrabold uppercase tracking-tight mt-1">
              Request Technical Discovery Session
            </h3>
          </div>
          <button 
            type="button" 
            onClick={onClose}
            className="text-white/80 hover:text-white px-2 py-1 rounded hover:bg-white/10 text-sm font-bold"
          >
            Cancel
          </button>
        </div>

        {/* Step Guide Bar */}
        <div className="bg-gray-50 border-b border-gray-100 px-8 py-3.5 flex items-center gap-4 shrink-0 text-xs font-bold text-gray-500 font-mono">
          <span className={step === 1 ? 'text-primary' : ''}>1. Infrastructure Specs</span>
          <span className="text-gray-300">/</span>
          <span className={step === 2 ? 'text-primary' : ''}>2. Blueprint Recommendation</span>
          <span className="text-gray-300">/</span>
          <span className={step === 3 ? 'text-primary' : ''}>3. Secure Dispatch</span>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-8">
          
          {step === 1 && (
            <div className="space-y-6">
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-tight">
                Section 1: Detail your workload challenges
              </h4>

              {/* Challenge domain Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono block">
                  Core Engineering Mandate
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {['Cloud Infrastructure', 'Custom Application Dev', 'AI & NLP Workflow Automation'].map((domain) => (
                    <button
                      key={domain}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, challengeDomain: domain }))}
                      className={`p-4 rounded border text-left text-xs font-bold uppercase tracking-tight transition-all cursor-pointer ${
                        formData.challengeDomain === domain 
                          ? 'border-primary bg-blue-50/40 text-primary' 
                          : 'border-gray-200 hover:border-gray-300 text-gray-600 bg-white'
                      }`}
                    >
                      {domain}
                    </button>
                  ))}
                </div>
              </div>

              {/* Workload Scale selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono block">
                  Expected Peak Transaction Pressure
                </label>
                <select
                  value={formData.infrastructureScale}
                  onChange={(e) => setFormData(prev => ({ ...prev, infrastructureScale: e.target.value }))}
                  className="w-full bg-white border border-gray-200 rounded px-3 py-2.5 text-sm font-medium text-gray-800 outline-none focus:border-primary"
                >
                  <option>Standard Enterprise (1k - 10k TPS)</option>
                  <option>High Concurrency FinTech (10k - 100k TPS)</option>
                  <option>Extreme Global Core Scale (1M+ TPS)</option>
                </select>
              </div>

              {/* Cloud Provider deployment choice */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono block">
                  Target Cloud Topology
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {(['gcp', 'aws', 'azure', 'hybrid'] as const).map((prov) => (
                    <button
                      key={prov}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, cloudProvider: prov }))}
                      className={`py-2 rounded border text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                        formData.cloudProvider === prov 
                          ? 'border-primary bg-primary text-white' 
                          : 'border-gray-200 hover:border-gray-300 text-gray-600 bg-white'
                      }`}
                    >
                      {prov}
                    </button>
                  ))}
                </div>
              </div>

              {/* Security requirements toggle */}
              <div className="flex items-center gap-3 bg-gray-50 p-4 rounded border border-gray-100/80">
                <input 
                  type="checkbox" 
                  id="needsCompliance"
                  checked={formData.needsCompliance}
                  onChange={(e) => setFormData(prev => ({ ...prev, needsCompliance: e.target.checked }))}
                  className="rounded border-gray-300 text-primary focus:ring-primary h-4 w-4"
                />
                <label htmlFor="needsCompliance" className="text-xs font-semibold text-gray-600 cursor-pointer select-none">
                  This architecture requires military HIPAA, SOC2, or GDPR encryption compliance protocols.
                </label>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  onClick={handleNext}
                  className="bg-primary hover:bg-primary-dark text-white text-xs font-bold px-6 py-2.5 rounded tracking-tight flex items-center gap-1 cursor-pointer"
                >
                  Assess Blueprint <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              
              <div className="bg-blue-50/60 border border-blue-100 rounded-lg p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider font-mono">
                  <Calculator className="h-4.5 w-4.5" /> Calculated Implementation Recommendation
                </div>
                
                <div className="space-y-2">
                  <div className="text-xs text-gray-400 font-extrabold uppercase font-mono">Proposed Architectural Base:</div>
                  <div className="text-lg font-black text-gray-900 uppercase tracking-tight">
                    {recommendation.title}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-xs text-gray-400 font-extrabold uppercase font-mono">Infrastructure Components:</div>
                  <div className="text-sm font-medium text-gray-700">
                    {recommendation.backplane}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-blue-100 pt-4">
                  <div>
                    <div className="text-[10px] text-gray-400 font-extrabold uppercase font-mono">Guaranteed Uptime SLA:</div>
                    <div className="text-base font-black text-primary">{recommendation.slaGuarantee}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 font-extrabold uppercase font-mono">Est. Deployment Timeline:</div>
                    <div className="text-sm font-semibold text-gray-800">{recommendation.timeline}</div>
                  </div>
                </div>
              </div>

              {formData.needsCompliance && (
                <div className="bg-amber-50/50 border border-amber-100 p-4 rounded flex items-start gap-3">
                  <Shield className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-amber-800 uppercase tracking-normal block">Zero-Trust Audited Architecture Triggered</span>
                    <p className="text-[11px] text-amber-700 leading-normal font-medium">
                      Compliance requires an additional dual-reconciliation partition and eBPF network validation routines. This is automatically factored into our proposed blueprint draft.
                    </p>
                  </div>
                </div>
              )}

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={handleBack}
                  className="bg-gray-150 hover:bg-gray-200 text-gray-700 text-xs font-bold px-6 py-2.5 rounded tracking-tight cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="bg-primary hover:bg-primary-dark text-white text-xs font-bold px-6 py-2.5 rounded tracking-tight flex items-center gap-1 cursor-pointer"
                >
                  Continue to Reservation <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-tight">
                Section 3: Lock in secure session details
              </h4>

              {/* Name field */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono block">
                  Your Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 bg-white/10 text-gray-400 pointer-events-none" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Marcus Aurelius"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded pl-10 pr-4 py-2.5 text-sm font-semibold text-gray-800 outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Email field */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono block">
                  Enterprise Corporate Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 bg-white/10 text-gray-400 pointer-events-none" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. marcus@empire.com"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded pl-10 pr-4 py-2.5 text-sm font-semibold text-gray-800 outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Custom message details */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono block">
                  Specific Domain Issues / Concurrency Bounds
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your database scaling errors, multi-cloud overheads, or compliance targets..."
                  value={customMsg}
                  onChange={(e) => setCustomMsg(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded p-4 text-sm font-semibold text-gray-800 outline-none focus:border-primary"
                />
              </div>

              {isSent ? (
                <div className="bg-green-50 border border-green-100 p-4 rounded flex items-center justify-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 animate-bounce" />
                  <span className="text-xs font-bold text-green-700 uppercase tracking-widest font-mono">
                    SECURE TRANSMISSION SECURED... RESCHEDULING INBYO BACKPLANE...
                  </span>
                </div>
              ) : (
                <div className="flex justify-between pt-4">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="bg-gray-150 hover:bg-gray-200 text-gray-700 text-xs font-bold px-6 py-2.5 rounded tracking-tight cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="bg-primary hover:bg-primary-dark text-white text-xs font-bold px-8 py-2.5 rounded tracking-tight flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="h-4 w-4" /> Secure Intake Dispatch
                  </button>
                </div>
              )}
            </form>
          )}

        </div>

      </div>
    </div>
  );
}
