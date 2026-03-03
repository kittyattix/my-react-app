import React from 'react';

import amznLogo from './assets/stock-ticker-variants/stock=amzn.svg';
import brkbLogo from './assets/stock-ticker-variants/stock=brk.b.svg';
import msftLogo from './assets/stock-ticker-variants/stock=msft.svg';
import radarIcon from './assets/MUI-icons/RadarRounded.svg';
import helpOutlineIcon from './assets/MUI-icons/HelpOutlineRounded.svg';
import trendingUpIcon from './assets/MUI-icons/TrendingUpRounded.svg';

export default function App() {
  return (
    <div className="bg-ta-background min-h-screen w-full flex flex-col items-center py-10 px-4 sm:px-6 lg:px-12 text-black/90 font-['Inter']">
      <div className="w-full max-w-[1280px] flex flex-col gap-8">

        <div className="bg-paper rounded-lg shadow-[1px_1px_15px_0px_rgba(28,28,30,0.04)] border border-black/5 flex flex-col overflow-hidden">
          
          <div className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <img src={amznLogo} alt="AMZN Logo" className="w-6 h-6 rounded-full object-cover" />
              <div className="flex items-baseline gap-2">
                <h2 className="text-black/90 text-base font-semibold tracking-tight">AMZN</h2>
                <span className="text-black/60 text-xs">Amazon.com, Inc.</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-black/90 text-base font-semibold tracking-tight">$208.56</span>
              <span className="bg-success-accent text-success-dark text-xs font-normal px-2 py-1 rounded-full tracking-tight">+1.60%</span>
            </div>
          </div>

          <div className="px-5 pb-5 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-ta-background rounded-lg p-4 flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs font-normal text-black/60 uppercase tracking-wide">
                <span>AI Volatility</span>
                <img src={helpOutlineIcon} alt="" className="w-3.5 h-3.5 opacity-40" />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-black/90 text-base">High</span>
                  <img src={trendingUpIcon} alt="" className="w-4 h-4" />
                </div>
                <div className="text-black/60 text-sm mt-0.5 flex items-baseline gap-0.5">90 <span className="text-black/40 text-xs">/100</span></div>
              </div>
            </div>
            
            <div className="bg-ta-background rounded-lg p-4 flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs font-normal text-black/60 uppercase tracking-wide">
                <span>AI Score</span>
                <img src={helpOutlineIcon} alt="" className="w-3.5 h-3.5 opacity-40" />
              </div>
              <div className="text-error-main text-base font-normal mt-1">6.5</div>
            </div>
            
            <div className="bg-ta-background rounded-lg p-4 flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs font-normal text-black/60 uppercase tracking-wide">
                <span>News Directional Bias</span>
                <img src={helpOutlineIcon} alt="" className="w-3.5 h-3.5 opacity-40" />
              </div>
              <div>
                <div className="text-error-main text-base font-normal mb-1">Put</div>
                <p className="text-black/60 text-sm leading-5 tracking-tight">Moody’s outlook cut and a sharp capex-driven sentiment hit, combined with moderately elevated implied volatility, favor downside or hedging via puts in the near term.</p>
              </div>
            </div>
          </div>

          <div className="bg-ta-background px-5 py-3 border-t border-black/5 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-xs font-normal text-black/60 tracking-wide">Featured 12× in</span>
              <div className="text-black/90 text-xs font-normal px-2 py-1 rounded-full flex items-center gap-1" style={{ background: "linear-gradient(87deg, var(--custom-blue-400, rgba(29, 173, 255, 0.08)) 2%, var(--deepOrange-400, rgba(255, 112, 67, 0.08)) 117.19%)" }}>
                <img src={radarIcon} alt="" className="w-3.5 h-3.5" /> Fast Mover Calls &rarr;
              </div>
            </div>
            <a href="#" className="text-primary-blue-main text-xs font-medium hover:underline">See more</a>
          </div>
          
          <div className="grid grid-cols-12 gap-4 px-5 py-2 border-b border-black/10 text-xs font-normal tracking-wide text-black/40">
            <div className="col-span-4">Contract</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">%/Returns</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">Vol/OI</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">Power</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">IV Rank</div>
          </div>
          
          <div className="flex flex-col">
            <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-black/5 items-center bg-paper hover:bg-ta-background transition-colors">
              <div className="col-span-4 flex items-center gap-2">
                <span className="bg-primary-blue-accentLight/30 text-primary-blue-main text-xs font-normal px-2 py-0.5 rounded-full">AMZN</span>
                <span className="text-sm font-normal text-black/60 tracking-tight">$155 Call Mar 15 '26</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">94%</div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">4.8</div>
              <div className="col-span-2 flex items-center justify-end gap-1.5">
                <div className="flex gap-[2px]">
                  <div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div>
                </div>
                <span className="text-sm text-black/90 w-8 text-right font-normal">98%</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">88%</div>
            </div>
            
            <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-black/5 items-center bg-paper hover:bg-ta-background transition-colors">
              <div className="col-span-4 flex items-center gap-2">
                <span className="bg-primary-blue-accentLight/30 text-primary-blue-main text-xs font-normal px-2 py-0.5 rounded-full">AMZN</span>
                <span className="text-sm font-normal text-black/60 tracking-tight">$152 Call Feb 24 '26</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">72%</div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">4.1</div>
              <div className="col-span-2 flex items-center justify-end gap-1.5">
                <div className="flex gap-[2px]">
                  <div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-black/10"></div>
                </div>
                <span className="text-sm text-black/90 w-8 text-right font-normal">85%</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">76%</div>
            </div>
            
            <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-black/5 items-center bg-paper hover:bg-ta-background transition-colors">
              <div className="col-span-4 flex items-center gap-2">
                <span className="bg-primary-blue-accentLight/30 text-primary-blue-main text-xs font-normal px-2 py-0.5 rounded-full">AMZN</span>
                <span className="text-sm font-normal text-black/60 tracking-tight">$148 Put Jan 17 '26</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">58%</div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">3.2</div>
              <div className="col-span-2 flex items-center justify-end gap-1.5">
                <div className="flex gap-[2px]">
                  <div className="w-2 h-2 bg-warning-light"></div><div className="w-2 h-2 bg-warning-light"></div><div className="w-2 h-2 bg-warning-light"></div><div className="w-2 h-2 bg-black/10"></div><div className="w-2 h-2 bg-black/10"></div>
                </div>
                <span className="text-sm text-black/90 w-8 text-right font-normal">67%</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">69%</div>
            </div>
          </div>

          {/* Volatility Opportunities (High IV Rank) */}
          <div className="bg-ta-background px-5 py-3 border-t border-black/5 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-xs font-normal text-black/60 tracking-wide">Featured 2× in</span>
              <div className="bg-black/5 text-black/90 text-xs font-normal px-2 py-1 rounded-full flex items-center gap-1">
                <img src={radarIcon} alt="" className="w-3.5 h-3.5 opacity-60" /> Volatility Opportunities (High IV Rank) &rarr;
              </div>
            </div>
            <a href="#" className="text-primary-blue-main text-xs font-medium hover:underline">See more</a>
          </div>
          <div className="grid grid-cols-12 gap-4 px-5 py-2 border-b border-black/10 text-xs font-normal tracking-wide text-black/40">
            <div className="col-span-4">Contract</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">%/Returns</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">Vol/OI</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">Power</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">IV Rank</div>
          </div>
          <div className="flex flex-col">
            <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-black/5 items-center bg-paper hover:bg-ta-background transition-colors">
              <div className="col-span-4 flex items-center gap-2">
                <span className="bg-primary-blue-accentLight/30 text-primary-blue-main text-xs font-normal px-2 py-0.5 rounded-full">AMZN</span>
                <span className="text-sm font-normal text-black/60 tracking-tight">$160 Call Apr 21 '26</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">81%</div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">5.4</div>
              <div className="col-span-2 flex items-center justify-end gap-1.5">
                <div className="flex gap-[2px]">
                  <div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-black/10"></div>
                </div>
                <span className="text-sm text-black/90 w-8 text-right font-normal">85%</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">84%</div>
            </div>
            <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-black/5 items-center bg-paper hover:bg-ta-background transition-colors">
              <div className="col-span-4 flex items-center gap-2">
                <span className="bg-primary-blue-accentLight/30 text-primary-blue-main text-xs font-normal px-2 py-0.5 rounded-full">AMZN</span>
                <span className="text-sm font-normal text-black/60 tracking-tight">$145 Put Dec 20 '25</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">63%</div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">3.6</div>
              <div className="col-span-2 flex items-center justify-end gap-1.5">
                <div className="flex gap-[2px]">
                  <div className="w-2 h-2 bg-warning-light"></div><div className="w-2 h-2 bg-warning-light"></div><div className="w-2 h-2 bg-warning-light"></div><div className="w-2 h-2 bg-black/10"></div><div className="w-2 h-2 bg-black/10"></div>
                </div>
                <span className="text-sm text-black/90 w-8 text-right font-normal">67%</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">71%</div>
            </div>
          </div>

          {/* Most Actively Traded */}
          <div className="bg-ta-background px-5 py-3 border-t border-black/5 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-xs font-normal text-black/60 tracking-wide">Featured 7× in</span>
              <div className="bg-black/5 text-black/90 text-xs font-normal px-2 py-1 rounded-full flex items-center gap-1">
                <img src={radarIcon} alt="" className="w-3.5 h-3.5 opacity-60" /> Most Actively Traded &rarr;
              </div>
            </div>
            <a href="#" className="text-primary-blue-main text-xs font-medium hover:underline">See more</a>
          </div>
          <div className="grid grid-cols-12 gap-4 px-5 py-2 border-b border-black/10 text-xs font-normal tracking-wide text-black/40">
            <div className="col-span-4">Contract</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">%/Returns</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">Vol/OI</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">Power</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">IV Rank</div>
          </div>
          <div className="flex flex-col">
            <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-black/5 items-center bg-paper hover:bg-ta-background transition-colors">
              <div className="col-span-4 flex items-center gap-2">
                <span className="bg-primary-blue-accentLight/30 text-primary-blue-main text-xs font-normal px-2 py-0.5 rounded-full">AMZN</span>
                <span className="text-sm font-normal text-black/60 tracking-tight">$150 Call Feb 24 '26</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">108%</div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">6.0</div>
              <div className="col-span-2 flex items-center justify-end gap-1.5">
                <div className="flex gap-[2px]">
                  <div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div>
                </div>
                <span className="text-sm text-black/90 w-8 text-right font-normal">98%</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">91%</div>
            </div>
            <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-black/5 items-center bg-paper hover:bg-ta-background transition-colors">
              <div className="col-span-4 flex items-center gap-2">
                <span className="bg-primary-blue-accentLight/30 text-primary-blue-main text-xs font-normal px-2 py-0.5 rounded-full">AMZN</span>
                <span className="text-sm font-normal text-black/60 tracking-tight">$158 Call Mar 28 '26</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">76%</div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">4.7</div>
              <div className="col-span-2 flex items-center justify-end gap-1.5">
                <div className="flex gap-[2px]">
                  <div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-black/10"></div>
                </div>
                <span className="text-sm text-black/90 w-8 text-right font-normal">85%</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">79%</div>
            </div>
            <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-black/5 items-center bg-paper hover:bg-ta-background transition-colors">
              <div className="col-span-4 flex items-center gap-2">
                <span className="bg-primary-blue-accentLight/30 text-primary-blue-main text-xs font-normal px-2 py-0.5 rounded-full">AMZN</span>
                <span className="text-sm font-normal text-black/60 tracking-tight">$142 Put Nov 21 '25</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">51%</div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">2.8</div>
              <div className="col-span-2 flex items-center justify-end gap-1.5">
                <div className="flex gap-[2px]">
                  <div className="w-2 h-2 bg-warning-light"></div><div className="w-2 h-2 bg-warning-light"></div><div className="w-2 h-2 bg-warning-light"></div><div className="w-2 h-2 bg-black/10"></div><div className="w-2 h-2 bg-black/10"></div>
                </div>
                <span className="text-sm text-black/90 w-8 text-right font-normal">67%</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">62%</div>
            </div>
          </div>

          {/* 0-DTE Edge */}
          <div className="bg-ta-background px-5 py-3 border-t border-black/5 flex justify-start items-center">
            <div className="flex items-center gap-2">
              <span className="text-xs font-normal text-black/60 tracking-wide">Featured 1× in</span>
              <div className="bg-black/5 text-black/90 text-xs font-normal px-2 py-1 rounded-full flex items-center gap-1">
                <img src={radarIcon} alt="" className="w-3.5 h-3.5 opacity-60" /> 0-DTE Edge &rarr;
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-4 px-5 py-2 border-b border-black/10 text-xs font-normal tracking-wide text-black/40">
            <div className="col-span-4">Contract</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">%/Returns</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">Vol/OI</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">Power</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">IV Rank</div>
          </div>
          <div className="flex flex-col">
            <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-black/5 items-center bg-paper hover:bg-ta-background transition-colors">
              <div className="col-span-4 flex items-center gap-2">
                <span className="bg-primary-blue-accentLight/30 text-primary-blue-main text-xs font-normal px-2 py-0.5 rounded-full">AMZN</span>
                <span className="text-sm font-normal text-black/60 tracking-tight">$150 Call Feb 24 '26</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">89%</div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">5.21</div>
              <div className="col-span-2 flex items-center justify-end gap-1.5">
                <div className="flex gap-[2px]">
                  <div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div>
                </div>
                <span className="text-sm text-black/90 w-8 text-right font-normal">98%</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">82%</div>
            </div>
          </div>
        </div>

        {/* BRK.B CARD */}
        <div className="bg-paper rounded-lg shadow-[1px_1px_15px_0px_rgba(28,28,30,0.04)] border border-black/5 flex flex-col overflow-hidden">
          <div className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <img src={brkbLogo} alt="BRK.B Logo" className="w-6 h-6 rounded-full object-cover" />
              <div className="flex items-baseline gap-2">
                <h2 className="text-black/90 text-base font-semibold tracking-tight">BRK.B</h2>
                <span className="text-black/60 text-xs">Berkshire Hathaway Inc.</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-black/90 text-base font-semibold tracking-tight">$502.67</span>
              <span className="text-success-main text-base font-normal">+8.68</span>
              <span className="bg-success-accent text-success-dark text-xs font-normal px-2 py-1 rounded-full tracking-tight">+6.76%</span>
            </div>
          </div>

          <div className="px-5 pb-5 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-ta-background rounded-lg p-4 flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs font-normal text-black/60 uppercase tracking-wide">
                <span>AI Volatility</span>
                <img src={helpOutlineIcon} alt="" className="w-3.5 h-3.5 opacity-40" />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-black/90 text-base">High</span>
                  <img src={trendingUpIcon} alt="" className="w-4 h-4" />
                </div>
                <div className="text-black/60 text-sm mt-0.5 flex items-baseline gap-0.5">90 <span className="text-black/40 text-xs">/100</span></div>
              </div>
            </div>
            
            <div className="bg-ta-background rounded-lg p-4 flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs font-normal text-black/60 uppercase tracking-wide">
                <span>AI Score</span>
                <img src={helpOutlineIcon} alt="" className="w-3.5 h-3.5 opacity-40" />
              </div>
              <div className="text-error-main text-base font-normal mt-1">6.5</div>
            </div>
            
            <div className="bg-ta-background rounded-lg p-4 flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs font-normal text-black/60 uppercase tracking-wide">
                <span>News Directional Bias</span>
                <img src={helpOutlineIcon} alt="" className="w-3.5 h-3.5 opacity-40" />
              </div>
              <div>
                <div className="text-error-main text-base font-normal mb-1">Put</div>
                <p className="text-black/60 text-sm leading-5 tracking-tight">Moody’s outlook cut and a sharp capex-driven sentiment hit, combined with moderately elevated implied volatility, favor downside or hedging via puts in the near term.</p>
              </div>
            </div>
          </div>

          <div className="bg-ta-background px-5 py-3 border-t border-black/5 flex justify-start items-center">
            <div className="flex items-center gap-2">
              <span className="text-xs font-normal text-black/60 tracking-wide">Featured 1× in</span>
              <div className="bg-black/5 text-black/90 text-xs font-normal px-2 py-1 rounded-full flex items-center gap-1">
                 <img src={radarIcon} alt="" className="w-3.5 h-3.5 opacity-60" /> 0-DTE Edge &rarr;
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-4 px-5 py-2 border-b border-black/10 text-xs font-normal tracking-wide text-black/40">
            <div className="col-span-4">Contract</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">Power</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">%/Returns</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">Vol/OI</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">IV Rank</div>
          </div>
          <div className="flex flex-col">
            <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-black/5 items-center bg-paper hover:bg-ta-background transition-colors">
              <div className="col-span-4 flex items-center gap-2">
                <span className="bg-primary-blue-accentLight/30 text-primary-blue-main text-xs font-normal px-2 py-0.5 rounded-full">BRK.B</span>
                <span className="text-sm font-normal text-black/60 tracking-tight">$505 Call Mar 14 '26</span>
              </div>
              <div className="col-span-2 flex items-center justify-end gap-1.5">
                <div className="flex gap-[2px]">
                  <div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div>
                </div>
                <span className="text-sm text-black/90 w-8 text-right font-normal">98%</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">77%</div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">4.3</div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">85%</div>
            </div>
          </div>

          {/* BRK.B – Volatility Opportunities (High IV Rank) */}
          <div className="bg-ta-background px-5 py-3 border-t border-black/5 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-xs font-normal text-black/60 tracking-wide">Featured 2× in</span>
              <div className="bg-black/5 text-black/90 text-xs font-normal px-2 py-1 rounded-full flex items-center gap-1">
                <img src={radarIcon} alt="" className="w-3.5 h-3.5 opacity-60" /> Volatility Opportunities (High IV Rank) &rarr;
              </div>
            </div>
            <a href="#" className="text-primary-blue-main text-xs font-medium hover:underline">See more</a>
          </div>
          <div className="grid grid-cols-12 gap-4 px-5 py-2 border-b border-black/10 text-xs font-normal tracking-wide text-black/40">
            <div className="col-span-4">Contract</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">Power</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">%/Returns</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">Vol/OI</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">IV Rank</div>
          </div>
          <div className="flex flex-col">
            <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-black/5 items-center bg-paper hover:bg-ta-background transition-colors">
              <div className="col-span-4 flex items-center gap-2">
                <span className="bg-primary-blue-accentLight/30 text-primary-blue-main text-xs font-normal px-2 py-0.5 rounded-full">BRK.B</span>
                <span className="text-sm font-normal text-black/60 tracking-tight">$510 Call Apr 18 '26</span>
              </div>
              <div className="col-span-2 flex items-center justify-end gap-1.5">
                <div className="flex gap-[2px]">
                  <div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-black/10"></div>
                </div>
                <span className="text-sm text-black/90 w-8 text-right font-normal">85%</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">69%</div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">3.9</div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">78%</div>
            </div>
            <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-black/5 items-center bg-paper hover:bg-ta-background transition-colors">
              <div className="col-span-4 flex items-center gap-2">
                <span className="bg-primary-blue-accentLight/30 text-primary-blue-main text-xs font-normal px-2 py-0.5 rounded-full">BRK.B</span>
                <span className="text-sm font-normal text-black/60 tracking-tight">$498 Put Jan 16 '26</span>
              </div>
              <div className="col-span-2 flex items-center justify-end gap-1.5">
                <div className="flex gap-[2px]">
                  <div className="w-2 h-2 bg-warning-light"></div><div className="w-2 h-2 bg-warning-light"></div><div className="w-2 h-2 bg-warning-light"></div><div className="w-2 h-2 bg-black/10"></div><div className="w-2 h-2 bg-black/10"></div>
                </div>
                <span className="text-sm text-black/90 w-8 text-right font-normal">67%</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">54%</div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">2.6</div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">64%</div>
            </div>
          </div>
        </div>

        {/* MSFT CARD */}
        <div className="bg-paper rounded-lg shadow-[1px_1px_15px_0px_rgba(28,28,30,0.04)] border border-black/5 flex flex-col overflow-hidden">
          <div className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <img src={msftLogo} alt="MSFT Logo" className="w-6 h-6 rounded-full object-cover" />
              <div className="flex items-baseline gap-2">
                <h2 className="text-black/90 text-base font-semibold tracking-tight">MSFT</h2>
                <span className="text-black/60 text-xs">Microsoft Corporation</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-black/90 text-base font-semibold tracking-tight">$401.72</span>
              <span className="text-success-main text-base font-normal">+1.08</span>
              <span className="bg-success-accent text-success-dark text-xs font-normal px-2 py-1 rounded-full tracking-tight">+0.27%</span>
            </div>
          </div>

          <div className="px-5 pb-5 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-ta-background rounded-lg p-4 flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs font-normal text-black/60 uppercase tracking-wide">
                <span>AI Volatility</span>
                <img src={helpOutlineIcon} alt="" className="w-3.5 h-3.5 opacity-40" />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-black/90 text-base">High</span>
                  <img src={trendingUpIcon} alt="" className="w-4 h-4" />
                </div>
                <div className="text-black/60 text-sm mt-0.5 flex items-baseline gap-0.5">90 <span className="text-black/40 text-xs">/100</span></div>
              </div>
            </div>
            
            <div className="bg-ta-background rounded-lg p-4 flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs font-normal text-black/60 uppercase tracking-wide">
                <span>AI Score</span>
                <img src={helpOutlineIcon} alt="" className="w-3.5 h-3.5 opacity-40" />
              </div>
              <div className="text-error-main text-base font-normal mt-1">6.5</div>
            </div>
            
            <div className="bg-ta-background rounded-lg p-4 flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs font-normal text-black/60 uppercase tracking-wide">
                <span>News Directional Bias</span>
                <img src={helpOutlineIcon} alt="" className="w-3.5 h-3.5 opacity-40" />
              </div>
              <div>
                <div className="text-success-main text-base font-normal mb-1">Call</div>
                <p className="text-black/60 text-sm leading-5 tracking-tight">Moody’s outlook cut and a sharp capex-driven sentiment hit, combined with moderately elevated implied volatility, favor downside or hedging via puts in the near term.</p>
              </div>
            </div>
          </div>

          {/* MSFT – Most Actively Traded */}
          <div className="bg-ta-background px-5 py-3 border-t border-black/5 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-xs font-normal text-black/60 tracking-wide">Featured 5× in</span>
              <div className="bg-black/5 text-black/90 text-xs font-normal px-2 py-1 rounded-full flex items-center gap-1">
                <img src={radarIcon} alt="" className="w-3.5 h-3.5 opacity-60" /> Most Actively Traded &rarr;
              </div>
            </div>
            <a href="#" className="text-primary-blue-main text-xs font-medium hover:underline">See more</a>
          </div>
          <div className="grid grid-cols-12 gap-4 px-5 py-2 border-b border-black/10 text-xs font-normal tracking-wide text-black/40">
            <div className="col-span-4">Contract</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">%/Returns</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">Vol/OI</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">Power</div>
            <div className="col-span-2 text-right underline decoration-dashed underline-offset-4">IV Rank</div>
          </div>
          <div className="flex flex-col">
            <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-black/5 items-center bg-paper hover:bg-ta-background transition-colors">
              <div className="col-span-4 flex items-center gap-2">
                <span className="bg-primary-blue-accentLight/30 text-primary-blue-main text-xs font-normal px-2 py-0.5 rounded-full">MSFT</span>
                <span className="text-sm font-normal text-black/60 tracking-tight">$405 Call Mar 21 '26</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">92%</div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">5.1</div>
              <div className="col-span-2 flex items-center justify-end gap-1.5">
                <div className="flex gap-[2px]">
                  <div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div><div className="w-2 h-2 bg-success-dark"></div>
                </div>
                <span className="text-sm text-black/90 w-8 text-right font-normal">98%</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">86%</div>
            </div>
            <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-black/5 items-center bg-paper hover:bg-ta-background transition-colors">
              <div className="col-span-4 flex items-center gap-2">
                <span className="bg-primary-blue-accentLight/30 text-primary-blue-main text-xs font-normal px-2 py-0.5 rounded-full">MSFT</span>
                <span className="text-sm font-normal text-black/60 tracking-tight">$398 Put Feb 20 '26</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">68%</div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">3.4</div>
              <div className="col-span-2 flex items-center justify-end gap-1.5">
                <div className="flex gap-[2px]">
                  <div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-success-main"></div><div className="w-2 h-2 bg-black/10"></div>
                </div>
                <span className="text-sm text-black/90 w-8 text-right font-normal">85%</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">73%</div>
            </div>
            <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-black/5 items-center bg-paper hover:bg-ta-background transition-colors">
              <div className="col-span-4 flex items-center gap-2">
                <span className="bg-primary-blue-accentLight/30 text-primary-blue-main text-xs font-normal px-2 py-0.5 rounded-full">MSFT</span>
                <span className="text-sm font-normal text-black/60 tracking-tight">$412 Call Apr 17 '26</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">44%</div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">2.9</div>
              <div className="col-span-2 flex items-center justify-end gap-1.5">
                <div className="flex gap-[2px]">
                  <div className="w-2 h-2 bg-warning-light"></div><div className="w-2 h-2 bg-warning-light"></div><div className="w-2 h-2 bg-warning-light"></div><div className="w-2 h-2 bg-black/10"></div><div className="w-2 h-2 bg-black/10"></div>
                </div>
                <span className="text-sm text-black/90 w-8 text-right font-normal">67%</span>
              </div>
              <div className="col-span-2 text-right text-sm text-black/90 font-normal">58%</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}