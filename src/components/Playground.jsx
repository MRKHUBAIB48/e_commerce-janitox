import React from 'react';
import { Terminal, Lock, Cpu, Play, TerminalSquare, AlertCircle } from 'lucide-react';

export default function Playground({ triggerNotification }) {
  const [logs, setLogs] = React.useState([
    'SYSTEM READY // JANITOX AI CONTROL CONSOLE v2.09',
    'Enter command or click any operation block to initiate sync sequence...',
  ]);
  const [isRunning, setIsRunning] = React.useState(false);
  const [progress, setProgress] = React.useState(0);

  const runSimulation = (simType) => {
    if (isRunning) return;
    setIsRunning(true);
    setProgress(0);
    
    let newLogs = [];
    if (simType === 'restock') {
      newLogs = [
        `[${new Date().toLocaleTimeString()}] INITIATING AI_RESTOCK_PROTOCOL`,
        `[${new Date().toLocaleTimeString()}] Connecting to Shopify REST API... Success.`,
        `[${new Date().toLocaleTimeString()}] Auditing inventory levels on 6 core assets...`,
        `[${new Date().toLocaleTimeString()}] WARNING: JTX-TECH-HOODIE stock below replenishment minimums (24/50)`,
        `[${new Date().toLocaleTimeString()}] Simulating neural forecast for next 3 months... Peak detected at month 3.`,
        `[${new Date().toLocaleTimeString()}] Generating Purchase Order PO-9801... Done.`,
        `[${new Date().toLocaleTimeString()}] Sending validation request to supplier ledger... Mined.`,
        `[${new Date().toLocaleTimeString()}] SUCCESS: Replenishment cargo booked with DHL carrier node.`,
      ];
    } else if (simType === 'tariffs') {
      newLogs = [
        `[${new Date().toLocaleTimeString()}] INITIATING CARGO_TARIFF_AUDIT`,
        `[${new Date().toLocaleTimeString()}] Fetching active carrier indexes (DHL, FedEx, UPS)...`,
        `[${new Date().toLocaleTimeString()}] Checking global fuel surcharges... Increase detected (+4.2%)`,
        `[${new Date().toLocaleTimeString()}] Scanning alternative routes for Sector 7 deliveries...`,
        `[${new Date().toLocaleTimeString()}] Locking standard carrier quote rate: $1,489.00`,
        `[${new Date().toLocaleTimeString()}] Applying Janitox Cargo Cost Shield optimization...`,
        `[${new Date().toLocaleTimeString()}] locked optimized shipping rate: $1,124.50 (24.5% saved)`,
        `[${new Date().toLocaleTimeString()}] SUCCESS: optimization parameters saved. Node synchronized.`,
      ];
    } else {
      newLogs = [
        `[${new Date().toLocaleTimeString()}] INITIATING DATA_SYNC_CLEANUP`,
        `[${new Date().toLocaleTimeString()}] Pinging Shopify Webhooks... Alive (8ms delay)`,
        `[${new Date().toLocaleTimeString()}] Pinging Stripe API Hook... Alive (12ms delay)`,
        `[${new Date().toLocaleTimeString()}] Syncing inventory states across 6 nodes... Done.`,
        `[${new Date().toLocaleTimeString()}] Resolving stock discrepancies... No issues found.`,
        `[${new Date().toLocaleTimeString()}] SUCCESS: Distributed database synchronized.`,
      ];
    }

    setLogs([`[${new Date().toLocaleTimeString()}] INITIALIZING MODULE SIMULATION...`]);

    // Animate console output logs sequentially
    let i = 0;
    const interval = setInterval(() => {
      if (i < newLogs.length) {
        setLogs(prev => [...prev, newLogs[i]]);
        setProgress(Math.round(((i + 1) / newLogs.length) * 100));
        i++;
      } else {
        clearInterval(interval);
        setIsRunning(false);
        triggerNotification(`Simulation Success: ${simType.toUpperCase()} routine completed successfully.`, 'success');
      }
    }, 400);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 font-sans">
      
      {/* Header */}
      <div className="mb-12 text-left">
        <span className="font-mono text-xs text-primary uppercase tracking-widest font-semibold block mb-1">
          AI SYSTEM SANDBOX
        </span>
        <h2 className="font-display text-2xl md:text-3xl font-extrabold text-text-primary uppercase tracking-wide">
          Interactive Operations playground
        </h2>
        <p className="text-text-secondary text-sm mt-1">
          Test Janitox AI supply chain automation modules in a safe sandbox node. Click a module protocol block to run the simulation logs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Module triggers (4 Cols) */}
        <div className="md:col-span-4 space-y-4">
          <div className="border border-border bg-card-bg/40 rounded-2xl p-5 saas-card text-left space-y-4">
            <h3 className="font-display text-xs font-bold text-text-primary uppercase tracking-wider border-b border-border pb-2 flex items-center space-x-1">
              <TerminalSquare className="w-4 h-4 text-primary" />
              <span>TEST AUTOMATIONS</span>
            </h3>

            <div className="space-y-3">
              {/* Restock trigger */}
              <button
                disabled={isRunning}
                onClick={() => runSimulation('restock')}
                className="w-full flex items-center justify-between p-3 rounded-lg border border-border bg-background/50 hover:bg-primary/5 hover:border-primary/40 text-left font-mono text-[10px] text-text-primary transition-all disabled:opacity-50 cursor-pointer"
              >
                <div>
                  <span className="block font-bold text-primary">RUN_RESTOCK_PROTO</span>
                  <span className="block text-text-secondary text-[8.5px] mt-0.5">Automate warehouse supply POs</span>
                </div>
                <Play className="w-3.5 h-3.5 text-primary fill-primary/10" />
              </button>

              {/* Tariff audit trigger */}
              <button
                disabled={isRunning}
                onClick={() => runSimulation('tariffs')}
                className="w-full flex items-center justify-between p-3 rounded-lg border border-border bg-background/50 hover:bg-accent/5 hover:border-accent/40 text-left font-mono text-[10px] text-text-primary transition-all disabled:opacity-50 cursor-pointer"
              >
                <div>
                  <span className="block font-bold text-accent">RUN_TARIFF_AUDIT</span>
                  <span className="block text-text-secondary text-[8.5px] mt-0.5">Optimise multi-carrier fees</span>
                </div>
                <Play className="w-3.5 h-3.5 text-accent fill-accent/10" />
              </button>

              {/* Data sync trigger */}
              <button
                disabled={isRunning}
                onClick={() => runSimulation('sync')}
                className="w-full flex items-center justify-between p-3 rounded-lg border border-border bg-background/50 hover:bg-border/40 hover:border-text-primary/20 text-left font-mono text-[10px] text-text-primary transition-all disabled:opacity-50 cursor-pointer"
              >
                <div>
                  <span className="block font-bold text-text-primary">RUN_DB_SYNC</span>
                  <span className="block text-text-secondary text-[8.5px] mt-0.5">Audit Shopify/Stripe status</span>
                </div>
                <Play className="w-3.5 h-3.5 text-text-secondary fill-text-secondary/10" />
              </button>
            </div>
          </div>

          {/* Sandbox Info */}
          <div className="border border-border bg-primary/5 p-4 rounded-xl flex items-start space-x-2 text-[10.5px] text-text-secondary">
            <AlertCircle className="w-4.5 h-4.5 text-primary flex-shrink-0 mt-0.5" />
            <p className="leading-normal">
              <strong>Control Note:</strong> Sandbox operations run completely in browser mock layers. No actual cargo freight bookings or webhook posts will execute.
            </p>
          </div>
        </div>

        {/* System Terminal Log Window (8 Cols) */}
        <div className="md:col-span-8 border border-border bg-[#090708] rounded-2xl overflow-hidden shadow-2xl font-mono text-xs text-left">
          
          {/* Terminal Window Header */}
          <div className="bg-[#111827] p-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="flex space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></span>
              </div>
              <span className="text-text-secondary text-[9.5px] pl-2">CONSOLE_SHELL // SANDBOX_NODE_12</span>
            </div>
            <div className="flex items-center space-x-1 bg-primary/10 px-2 py-0.5 rounded text-[8.5px] text-primary border border-primary/20">
              <Lock className="w-2.5 h-2.5" />
              <span>SECURED</span>
            </div>
          </div>

          {/* Terminal Logs Area */}
          <div className="p-5 h-72 overflow-y-auto space-y-2 bg-[#0A0D14]/90 text-text-primary text-[10.5px]">
            {logs.map((log, idx) => (
              <div key={idx} className="leading-relaxed">
                <span className="text-primary mr-1.5">&gt;</span>
                {log.includes('SUCCESS') ? (
                  <span className="text-[#10B981] font-bold">{log}</span>
                ) : log.includes('WARNING') ? (
                  <span className="text-[#F59E0B] font-bold">{log}</span>
                ) : (
                  <span>{log}</span>
                )}
              </div>
            ))}
            {isRunning && (
              <div className="inline-block w-1.5 h-4 bg-primary animate-pulse"></div>
            )}
          </div>

          {/* Progress Loading Bar */}
          {isRunning && (
            <div className="p-4 border-t border-border bg-[#111827]/40 space-y-2">
              <div className="flex justify-between text-[9px] text-text-secondary">
                <span>SIMULATION PROGRESS</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-[#0A0E17] rounded-full overflow-hidden border border-border">
                <div 
                  className="h-full bg-gradient-to-r from-accent to-primary transition-all duration-150"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
