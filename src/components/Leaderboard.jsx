import React from 'react';
import { Award, Zap, TrendingDown, RefreshCw, Cpu, Trophy, UserCheck } from 'lucide-react';

export default function Leaderboard({ setNotification }) {
  const [copiedCode, setCopiedCode] = React.useState(null);

  const mockShoppers = [
    { rank: 1, address: '0x8f...e2a9', points: 4890, dipAverage: '12.4%', items: 34 },
    { rank: 2, address: '0xc1...b912', points: 4120, dipAverage: '11.8%', items: 29 },
    { rank: 3, address: '0x9a...48a1', points: 3850, dipAverage: '9.2%', items: 25 },
    { rank: 4, address: '0xd4...f102', points: 3200, dipAverage: '10.5%', items: 22 },
    { rank: 5, address: '0x3e...a210', points: 2980, dipAverage: '8.7%', items: 19 },
  ];

  const challenges = [
    { id: 'CH-DIP', name: 'DIP_HUNTER', desc: 'Secure any product when its volatility price index falls below -10%.', reward: '10% DISCOUNT MANIFEST', code: 'DIPDIVER10', status: 'CLAIMABLE' },
    { id: 'CH-IMPLANT', name: 'NEURAL_LINK', desc: 'Purchase at least two modules from the hardware catalog in one load.', reward: '15% GAS REBATE CODE', code: 'NEURAL15', status: 'LOCKED' },
    { id: 'CH-VOLUME', name: 'HIGH_VOLATILITY_WHALE', desc: 'Complete a transaction buffer payload exceeding $450 in total value.', reward: '20% APPAREL ENCRYPTION', code: 'WHALE20', status: 'LOCKED' },
  ];

  const copyToClipboard = (code) => {
    setCopiedCode(code);
    navigator.clipboard.writeText(code);
    setNotification({
      show: true,
      message: `MANIFEST CODE COPIED: [${code}] added to clipboard buffer.`,
      type: 'success'
    });
    setTimeout(() => setCopiedCode(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans">
      
      {/* Page Header */}
      <div className="mb-10 text-left">
        <span className="font-mono text-xs text-[#42C9CE] uppercase tracking-widest font-semibold block mb-1">COMPETITIVE COMMERCE</span>
        <h2 className="font-display text-2xl md:text-3xl font-black text-[#EFE7F0] uppercase tracking-wide">
          TRADER_ARENA_LEADERBOARD
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* User Shooter Dashboard Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="border border-[#42C9CE]/30 bg-[#171316]/95 rounded-2xl p-6 relative overflow-hidden shadow-xl">
            <div className="absolute top-0 left-0 w-8 h-[1px] bg-[#42C9CE]"></div>
            <div className="absolute top-0 left-0 w-[1px] h-8 bg-[#42C9CE]"></div>
            <div className="absolute top-0 right-0 w-8 h-[1px] bg-[#42C9CE]"></div>
            <div className="absolute top-0 right-0 w-[1px] h-8 bg-[#42C9CE]"></div>
            
            {/* Header */}
            <div className="flex justify-between items-center border-b border-[#9F8EB6]/15 pb-4">
              <div>
                <span className="font-mono text-[9px] text-[#9F8EB6] uppercase">Shopper Profile ID</span>
                <h3 className="font-display text-xs font-bold text-[#EFE7F0]">USER_NODE_09X</h3>
              </div>
              <div className="bg-[#42C9CE]/15 text-[#42C9CE] border border-[#42C9CE]/30 px-2 py-0.5 rounded font-mono text-[8px]">
                RANK #149
              </div>
            </div>

            {/* Micro Stats */}
            <div className="py-6 grid grid-cols-2 gap-4 border-b border-[#9F8EB6]/10">
              <div>
                <span className="block font-mono text-[8.5px] text-[#9F8EB6] uppercase">Arena Points</span>
                <span className="block font-display text-xl font-extrabold text-[#EFE7F0] tracking-wide">1,420</span>
              </div>
              <div>
                <span className="block font-mono text-[8.5px] text-[#9F8EB6] uppercase">Average Dip Caught</span>
                <span className="block font-display text-xl font-extrabold text-[#A14053] text-glow-pink tracking-wide">9.4%</span>
              </div>
            </div>

            {/* Badges earned */}
            <div className="pt-4 space-y-2.5">
              <span className="block font-mono text-[8.5px] text-[#9F8EB6] uppercase">Active Multipliers</span>
              <div className="flex flex-wrap gap-2 font-mono text-[9px]">
                <span className="flex items-center space-x-1 border border-[#42C9CE]/35 bg-[#42C9CE]/5 text-[#42C9CE] px-2 py-1 rounded">
                  <Zap className="w-3 h-3 fill-[#42C9CE]" />
                  <span>x1.2 VOLATILITY_BUFF</span>
                </span>
                <span className="flex items-center space-x-1 border border-[#9F8EB6]/30 bg-[#302235]/40 text-[#CFB2D2] px-2 py-1 rounded">
                  <UserCheck className="w-3 h-3" />
                  <span>EARLY_ADOPTER</span>
                </span>
              </div>
            </div>
          </div>

          {/* Shopper Challenges list */}
          <div className="border border-[#9F8EB6]/15 bg-[#171316]/80 rounded-2xl p-6 space-y-4">
            <h3 className="font-display text-xs font-bold text-[#EFE7F0] tracking-wider uppercase border-b border-[#9F8EB6]/10 pb-2">
              SHOPPING_CHALLENGES
            </h3>

            <div className="space-y-4">
              {challenges.map((c) => (
                <div 
                  key={c.id} 
                  className={`p-3 rounded-lg border flex flex-col justify-between space-y-2.5 relative overflow-hidden ${
                    c.status === 'CLAIMABLE' 
                      ? 'border-[#42C9CE]/40 bg-[#42C9CE]/5' 
                      : 'border-[#9F8EB6]/10 bg-[#090708]/30 opacity-70'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-mono text-[8px] text-[#9F8EB6]">CHALLENGE // {c.id}</span>
                      <h4 className="font-display text-[11px] font-extrabold text-[#EFE7F0] tracking-wide mt-0.5">
                        {c.name}
                      </h4>
                    </div>
                    <span className={`font-mono text-[8px] border px-1.5 py-0.5 rounded ${
                      c.status === 'CLAIMABLE' 
                        ? 'border-[#42C9CE]/40 text-[#42C9CE] bg-[#42C9CE]/10' 
                        : 'border-[#9F8EB6]/20 text-[#9F8EB6]'
                    }`}>
                      {c.status}
                    </span>
                  </div>

                  <p className="font-sans text-[10px] text-[#CFB2D2] leading-snug">
                    {c.desc}
                  </p>

                  <div className="flex items-center justify-between border-t border-[#9F8EB6]/10 pt-2 text-[9px] font-mono">
                    <div>
                      <span className="block text-[#9F8EB6] text-[7.5px] uppercase">Reward Payload</span>
                      <span className="text-[#42C9CE] font-bold">{c.reward}</span>
                    </div>
                    {c.status === 'CLAIMABLE' ? (
                      <button
                        onClick={() => copyToClipboard(c.code)}
                        className="bg-[#42C9CE] text-[#090708] hover:bg-[#42C9CE]/85 font-mono text-[8px] font-bold px-2 py-1 rounded transition-colors cursor-pointer"
                      >
                        {copiedCode === c.code ? 'COPIED' : 'CLAIM_CODE'}
                      </button>
                    ) : (
                      <span className="text-[#9F8EB6] flex items-center">
                        <Cpu className="w-3 h-3 mr-0.5 animate-pulse" /> LOCKED
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Global Standings Table */}
        <div className="lg:col-span-8 border border-[#9F8EB6]/15 bg-[#171316]/95 rounded-2xl overflow-hidden shadow-xl">
          <div className="p-6 border-b border-[#9F8EB6]/15 flex items-center justify-between bg-[#171316]/90">
            <div className="flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-[#42C9CE] drop-shadow-[0_0_8px_rgba(66,201,206,0.3)]" />
              <span className="font-display text-sm font-bold tracking-widest text-[#EFE7F0]">GLOBAL_STANDINGS</span>
            </div>
            <span className="font-mono text-[8.5px] text-[#9F8EB6] flex items-center">
              <RefreshCw className="w-3 h-3 mr-1 animate-spin" /> LIVE UPDATING
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-[10.5px]">
              <thead>
                <tr className="border-b border-[#9F8EB6]/10 text-[#9F8EB6] bg-[#090708]/30 text-[9px] uppercase tracking-wider">
                  <th className="py-4.5 px-6">Rank</th>
                  <th className="py-4.5 px-6">Shopper Node Address</th>
                  <th className="py-4.5 px-6 text-center">Payloads secured</th>
                  <th className="py-4.5 px-6 text-center">Avg Dip Caught</th>
                  <th className="py-4.5 px-6 text-right">Arena Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#9F8EB6]/5">
                {mockShoppers.map((shopper) => (
                  <tr 
                    key={shopper.rank} 
                    className="hover:bg-[#302235]/15 transition-colors"
                  >
                    <td className="py-4.5 px-6">
                      <span className={`inline-flex items-center justify-center w-5 h-5 rounded font-bold ${
                        shopper.rank === 1 ? 'bg-[#42C9CE]/20 text-[#42C9CE]' :
                        shopper.rank === 2 ? 'bg-[#9F8EB6]/20 text-[#9F8EB6]' :
                        shopper.rank === 3 ? 'bg-[#A14053]/20 text-[#A14053]' :
                        'bg-transparent text-[#CFB2D2]'
                      }`}>
                        #{shopper.rank}
                      </span>
                    </td>
                    <td className="py-4.5 px-6 text-[#EFE7F0] font-bold">
                      {shopper.address}
                    </td>
                    <td className="py-4.5 px-6 text-center text-[#CFB2D2]">
                      {shopper.items}
                    </td>
                    <td className="py-4.5 px-6 text-center text-[#A14053] font-bold">
                      <span className="inline-flex items-center text-glow-pink">
                        <TrendingDown className="w-3 h-3 mr-0.5" /> {shopper.dipAverage}
                      </span>
                    </td>
                    <td className="py-4.5 px-6 text-right text-[#42C9CE] font-bold text-glow-cyan">
                      {shopper.points} PTS
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
