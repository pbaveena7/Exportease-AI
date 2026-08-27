import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, Search, Sparkles, ShieldCheck, CheckCircle2,
  Bookmark, BookmarkCheck, Send, ChevronRight, Filter,
  Building2, Globe, DollarSign, Package, Star, ArrowRight,
  SlidersHorizontal, Check, X, FileText, ExternalLink,
  HelpCircle, Info, RefreshCw, Mail, MessageSquare
} from 'lucide-react';

import {
  Button, Card, CardHeader, CardFooter, Badge, Input,
  Progress, CircularProgress, Modal, Tabs, useToast
} from '../components/ui';
import PageHeader from '../components/shared/PageHeader';
import {
  BUYERS_REPOSITORY,
  getBuyerRecommendations,
  sendBuyerInquiry
} from '../services/buyerService';
import { COMPANY } from '../data/dashboardData';

export default function BuyerDiscovery() {
  const navigate = useNavigate();
  const toast = useToast();

  const [buyers, setBuyers] = useState(BUYERS_REPOSITORY);
  const [searchProduct, setSearchProduct] = useState('Premium Organic Cotton Shirts');
  const [searchHsCode, setSearchHsCode] = useState('6205.20.00');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [selectedBuyerType, setSelectedBuyerType] = useState('all');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [shortlist, setShortlist] = useState(['byr-01', 'byr-02']); // default shortlisted
  const [activeBuyerDrawer, setActiveBuyerDrawer] = useState(null);
  const [viewMode, setViewMode] = useState('all'); // 'all' | 'shortlist'
  const [sortBy, setSortBy] = useState('match'); // 'match' | 'volume' | 'country'

  // Inquiry Modal State
  const [inquiryModalBuyer, setInquiryModalBuyer] = useState(null);
  const [inquiryMessage, setInquiryMessage] = useState(
    `Dear Procurement Team,\n\nWe are Your Company, specialists in Your Core Product. We noticed your procurement requirements and would like to present our export catalog.\n\nBest regards,\nExport Team, Your Company`
  );
  const [isSendingInquiry, setIsSendingInquiry] = useState(false);
  const [dispatchedInquiries, setDispatchedInquiries] = useState(new Set());

  // Toggle Shortlist
  const toggleShortlist = (buyerId) => {
    setShortlist((prev) => {
      if (prev.includes(buyerId)) {
        toast.info('Removed from Shortlist', 'Buyer removed from your active prospect list.');
        return prev.filter((id) => id !== buyerId);
      } else {
        toast.success('Added to Shortlist', 'Buyer added to your target prospect list.');
        return [...prev, buyerId];
      }
    });
  };

  // Send Trade Inquiry Handler
  const handleSendInquiry = async () => {
    if (!inquiryModalBuyer) return;

    setIsSendingInquiry(true);
    toast.ai('Sending Trade Inquiry', `Dispatching verified introductory dossier to ${inquiryModalBuyer.name}...`);

    await sendBuyerInquiry(inquiryModalBuyer.id, inquiryMessage);
    setDispatchedInquiries((prev) => new Set([...prev, inquiryModalBuyer.id]));
    setIsSendingInquiry(false);
    setInquiryModalBuyer(null);
    toast.success('Inquiry Dispatched', `Introductory trade packet sent to ${inquiryModalBuyer.name} via verified B2B gateway.`);
  };

  // Filter and Sort Logic
  const filteredBuyers = buyers
    .filter((b) => {
      if (viewMode === 'shortlist' && !shortlist.includes(b.id)) return false;
      if (selectedCountry !== 'all' && b.shortCountry.toLowerCase() !== selectedCountry.toLowerCase()) return false;
      if (selectedBuyerType !== 'all' && !b.buyerType.toLowerCase().includes(selectedBuyerType.toLowerCase())) return false;
      if (verifiedOnly && !b.verified) return false;
      if (searchProduct && !b.name.toLowerCase().includes(searchProduct.toLowerCase()) && !b.productsImported.some((p) => p.toLowerCase().includes(searchProduct.toLowerCase()))) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'match') return b.matchScore - a.matchScore;
      if (sortBy === 'volume') return b.annualVolumeNumeric - a.annualVolumeNumeric;
      if (sortBy === 'country') return a.country.localeCompare(b.country);
      return 0;
    });

  const topMatch = buyers[0]; // Gulf Craft Trading LLC

  return (
    <div className="space-y-8 pb-16">
      {/* ── Page Header ─────────────────────────────────────────── */}
      <PageHeader
        title="Find Global Buyers"
        subtitle="Discover international buyers matched to your product."
        icon={Users}
        breadcrumb={['Home', 'Find Global Buyers']}
        badge={<Badge variant="ai" size="sm" dot pulse>AI Buyer Match Engine v3.1</Badge>}
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === 'shortlist' ? 'primary' : 'outline'}
              size="sm"
              icon={Bookmark}
              onClick={() => setViewMode(viewMode === 'shortlist' ? 'all' : 'shortlist')}
            >
              Shortlisted ({shortlist.length})
            </Button>
            <Button
              variant="ai"
              size="sm"
              icon={Sparkles}
              onClick={() => navigate('/ai-consultant')}
            >
              Ask AI Buyer Match
            </Button>
          </div>
        }
      />

      {/* ── Search & Multi-Filter Bar ────────────────────────────── */}
      <Card className="p-5 sm:p-6 bg-gradient-to-r from-[#0b1328] via-[#0d1633] to-[#0a1024] border-indigo-500/30 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#16233d] pb-3">
          <div>
            <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-indigo-400">
              Verified B2B Buyer Matching Engine
            </span>
            <h2 className="text-sm font-bold text-primary mt-0.5">
              Filter by target country, procurement volume, and verified credit rating
            </h2>
          </div>
          <span className="text-[11px] text-muted font-mono">
            Catalog: {COMPANY.product} (HS {COMPANY.hsCode})
          </span>
        </div>

        {/* Inputs row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Input
            label="Product Category"
            value={searchProduct}
            onChange={(e) => setSearchProduct(e.target.value)}
            placeholder="e.g. Organic Cotton Shirts"
            size="sm"
          />
          <Input
            label="HS Tariff Code"
            value={searchHsCode}
            onChange={(e) => setSearchHsCode(e.target.value)}
            placeholder="e.g. 6205.20.00"
            size="sm"
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-secondary">Destination Market</label>
            <select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="h-8 text-xs bg-[#080d1a] border border-[#1b2a47] rounded-lg px-2.5 text-slate-100 focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Global Markets</option>
              <option value="uae">United Arab Emirates (CEPA)</option>
              <option value="germany">Germany (EU-GSP)</option>
              <option value="singapore">Singapore</option>
              <option value="uk">United Kingdom (DCTS)</option>
              <option value="usa">United States</option>
              <option value="australia">Australia (ECTA)</option>
            </select>
          </div>
        </div>

        {/* Secondary Filter Chips */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#16233d]">
          <div className="flex items-center gap-2 flex-wrap text-xs">
            <span className="text-muted text-[11px]">Buyer Type:</span>
            {['all', 'direct', 'retail', 'wholesale'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedBuyerType(type)}
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-colors ${
                  selectedBuyerType === type
                    ? 'bg-blue-600/20 border-blue-500/40 text-blue-300 font-bold'
                    : 'bg-[#080d19] border-[#16223b] text-muted hover:text-secondary'
                }`}
              >
                {type === 'all' ? 'All Types' : type === 'direct' ? 'Direct Importers' : type === 'retail' ? 'Retail Chains' : 'Wholesalers'}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-xs text-secondary cursor-pointer select-none">
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(e) => setVerifiedOnly(e.target.checked)}
                className="rounded border-[#1e2f54] text-blue-500 focus:ring-0 bg-[#080d19]"
              />
              <span className="flex items-center gap-1">
                <ShieldCheck size={14} className="text-emerald-400" />
                Verified Importers Only
              </span>
            </label>

            <div className="flex items-center gap-1 text-xs">
              <span className="text-muted text-[11px]">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-7 text-xs bg-[#080d1a] border border-[#1b2a47] rounded-lg px-2 text-secondary focus:outline-none"
              >
                <option value="match">Match Score</option>
                <option value="volume">Import Volume</option>
                <option value="country">Country Name</option>
              </select>
            </div>
          </div>
        </div>
      </Card>

      {/* ── Top Match Score Showcase Card ────────────────────────── */}
      {topMatch && viewMode === 'all' && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-indigo-500/40 bg-gradient-to-r from-[#0c1433] via-[#0e173e] to-[#091026] p-5 sm:p-6 shadow-2xl relative overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            {/* Left: Buyer Header */}
            <div className="flex items-start gap-4">
              <div className="shrink-0 text-center">
                <CircularProgress
                  value={topMatch.matchScore}
                  size={88}
                  strokeWidth={7}
                  color="blue"
                  sublabel="Match"
                />
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block mt-1">
                  {topMatch.matchTier}
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="ai" size="xs" dot pulse>Highest Compatibility</Badge>
                  <span className="text-xs font-mono text-muted">{topMatch.verificationAgency}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-2xl">{topMatch.flag}</span>
                  <h3 className="text-base sm:text-lg font-bold text-primary tracking-tight">
                    {topMatch.name}
                  </h3>
                </div>

                <p className="text-xs text-secondary leading-relaxed max-w-xl">
                  {topMatch.aiRecommendation}
                </p>

                <div className="flex items-center gap-4 text-xs text-muted pt-1">
                  <span>Volume: <strong className="font-mono text-primary">{topMatch.annualImportVolume}</strong></span>
                  <span>Payment: <strong className="text-secondary">{topMatch.preferredPayment}</strong></span>
                  <span>MOQ: <strong className="text-secondary">{topMatch.moq}</strong></span>
                </div>
              </div>
            </div>

            {/* Right: 5-Pillar Score Breakdown */}
            <div className="p-4 rounded-xl bg-[#060a14]/70 border border-[#182645] space-y-2 min-w-[260px]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted block mb-1">
                AI Compatibility Breakdown
              </span>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted">Product Fit:</span>
                  <span className="font-mono font-bold text-emerald-400">{topMatch.scoreBreakdown.productFit}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Market Demand:</span>
                  <span className="font-mono font-bold text-blue-400">{topMatch.scoreBreakdown.marketDemand}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Import History:</span>
                  <span className="font-mono font-bold text-indigo-300">{topMatch.scoreBreakdown.importHistory}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Location & Lane:</span>
                  <span className="font-mono font-bold text-cyan-400">{topMatch.scoreBreakdown.locationLane}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Price Compatibility:</span>
                  <span className="font-mono font-bold text-amber-400">{topMatch.scoreBreakdown.priceFit}%</span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#142038] flex items-center gap-2">
                <Button
                  variant="ai"
                  size="xs"
                  fullWidth
                  onClick={() => setInquiryModalBuyer(topMatch)}
                  icon={Mail}
                >
                  Send Trade Inquiry
                </Button>
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() => setActiveBuyerDrawer(topMatch)}
                >
                  View Dossier
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* ── Buyer Cards Grid ─────────────────────────────────────── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#16233d] pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              {viewMode === 'shortlist' ? 'Shortlisted Target Buyers' : 'Matched International Importers'}
              <Badge variant="primary" size="xs">{filteredBuyers.length} Verified Records</Badge>
            </h3>
            <p className="text-xs text-muted mt-0.5">
              Ranked by AI compatibility with your Tamil Nadu organic garment manufacturing profile
            </p>
          </div>

          {viewMode === 'shortlist' && (
            <Button
              variant="ghost"
              size="xs"
              onClick={() => setViewMode('all')}
            >
              View All Matched Buyers
            </Button>
          )}
        </div>

        {filteredBuyers.length === 0 ? (
          <div className="py-16 text-center text-muted space-y-2">
            <Users size={32} className="mx-auto text-muted" />
            <p className="text-sm font-semibold text-secondary">No buyers found matching active filters</p>
            <p className="text-xs text-muted">Try adjusting your country selection or clearing the search terms.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredBuyers.map((buyer, i) => {
              const isShortlisted = shortlist.includes(buyer.id);
              const isDispatched = dispatchedInquiries.has(buyer.id);

              return (
                <motion.div
                  key={buyer.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card
                    variant="interactive"
                    className="p-5 flex flex-col justify-between gap-4 h-full"
                    onClick={() => setActiveBuyerDrawer(buyer)}
                  >
                    <div>
                      {/* Card Header: Flag, Name, Match Score */}
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2.5">
                          <span className="text-3xl">{buyer.flag}</span>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <h4 className="text-xs font-bold text-primary leading-tight">{buyer.name}</h4>
                            </div>
                            <span className="text-[11px] text-muted">{buyer.city}, {buyer.country}</span>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-xl font-bold font-mono text-blue-400 block leading-tight">
                            {buyer.matchScore}%
                          </span>
                          <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider block">
                            {buyer.matchTier}
                          </span>
                        </div>
                      </div>

                      {/* Verification Agency Pill */}
                      <div className="mb-3">
                        <Badge variant="success" size="xs" dot>
                          {buyer.verificationAgency}
                        </Badge>
                      </div>

                      {/* Info Grid */}
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="p-2 rounded-lg bg-[#080d19] border border-[#142038]">
                          <span className="text-[10px] text-muted block uppercase">Annual Imports</span>
                          <span className="font-semibold font-mono text-secondary">{buyer.annualImportVolume}</span>
                        </div>
                        <div className="p-2 rounded-lg bg-[#080d19] border border-[#142038]">
                          <span className="text-[10px] text-muted block uppercase">Demand Index</span>
                          <span className="font-semibold text-emerald-400">{buyer.demandScore}% High</span>
                        </div>
                        <div className="p-2 rounded-lg bg-[#080d19] border border-[#142038]">
                          <span className="text-[10px] text-muted block uppercase">Buyer Type</span>
                          <span className="font-medium text-secondary truncate block">{buyer.buyerType}</span>
                        </div>
                        <div className="p-2 rounded-lg bg-[#080d19] border border-[#142038]">
                          <span className="text-[10px] text-muted block uppercase">Payment Terms</span>
                          <span className="font-medium text-secondary truncate block">{buyer.preferredPayment}</span>
                        </div>
                      </div>

                      {/* Imported Products tags */}
                      <div className="flex flex-wrap gap-1 mt-3">
                        {buyer.productsImported.slice(0, 2).map((p, idx) => (
                          <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-surface-card backdrop-blur-md/5 text-muted border border-white/5 truncate max-w-[200px]">
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card Actions Footer */}
                    <div className="pt-3 border-t border-[#16233d] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleShortlist(buyer.id);
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg border transition-colors ${
                          isShortlisted
                            ? 'bg-blue-600/20 border-blue-500/40 text-blue-300 font-bold'
                            : 'bg-[#101b33] border-[#1c2c4d] text-muted hover:text-primary'
                        }`}
                      >
                        {isShortlisted ? <BookmarkCheck size={13} /> : <Bookmark size={13} />}
                        <span>{isShortlisted ? 'Shortlisted' : 'Shortlist'}</span>
                      </button>

                      <div className="flex items-center gap-1.5">
                        <Button
                          variant={isDispatched ? 'success' : 'primary'}
                          size="xs"
                          icon={isDispatched ? Check : Send}
                          onClick={(e) => {
                            e.stopPropagation();
                            setInquiryModalBuyer(buyer);
                          }}
                        >
                          {isDispatched ? 'Inquiry Sent' : 'Inquire'}
                        </Button>
                        <Button
                          variant="ghost"
                          size="xs"
                          iconRight={ChevronRight}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveBuyerDrawer(buyer);
                          }}
                        >
                          Dossier
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Buyer Detail Drawer Modal ────────────────────────────── */}
      {activeBuyerDrawer && (
        <Modal
          isOpen={Boolean(activeBuyerDrawer)}
          onClose={() => setActiveBuyerDrawer(null)}
          title={`${activeBuyerDrawer.flag} ${activeBuyerDrawer.name} — Importer Dossier`}
          subtitle={`${activeBuyerDrawer.city}, ${activeBuyerDrawer.country} · ${activeBuyerDrawer.verificationAgency}`}
          size="lg"
          footer={
            <>
              <Button variant="ghost" onClick={() => setActiveBuyerDrawer(null)}>
                Close
              </Button>
              <Button
                variant={shortlist.includes(activeBuyerDrawer.id) ? 'secondary' : 'outline'}
                icon={Bookmark}
                onClick={() => toggleShortlist(activeBuyerDrawer.id)}
              >
                {shortlist.includes(activeBuyerDrawer.id) ? 'Shortlisted ✓' : 'Add to Shortlist'}
              </Button>
              <Button
                variant="primary"
                icon={Send}
                onClick={() => {
                  setInquiryModalBuyer(activeBuyerDrawer);
                  setActiveBuyerDrawer(null);
                }}
              >
                Send Official Trade Inquiry
              </Button>
            </>
          }
        >
          <div className="space-y-5 text-xs">
            {/* Top Metric Header */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-[#060a14] border border-[#16223b]">
              <div className="text-center">
                <span className="text-[10px] text-muted uppercase block">Match Score</span>
                <span className="text-xl font-bold font-mono text-blue-400">
                  {activeBuyerDrawer.matchScore}%
                </span>
              </div>
              <div className="text-center">
                <span className="text-[10px] text-muted uppercase block">Annual Imports</span>
                <span className="text-xl font-bold font-mono text-emerald-400">
                  {activeBuyerDrawer.annualImportVolume}
                </span>
              </div>
              <div className="text-center">
                <span className="text-[10px] text-muted uppercase block">Typical MOQ</span>
                <span className="text-xl font-bold font-mono text-secondary">
                  {activeBuyerDrawer.moq.split(' ')[0]}
                </span>
              </div>
              <div className="text-center">
                <span className="text-[10px] text-muted uppercase block">Payment Terms</span>
                <span className="text-xs font-bold text-secondary mt-1 block">
                  {activeBuyerDrawer.preferredPayment.split('—')[0]}
                </span>
              </div>
            </div>

            {/* Products Imported */}
            <div className="p-4 rounded-xl bg-[#080d19] border border-[#16223b] space-y-2">
              <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wider">
                Regularly Procured Apparel & Textile Lines
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeBuyerDrawer.productsImported.map((p, idx) => (
                  <Badge key={idx} variant="primary" size="sm">
                    {p}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Why This Buyer Matches */}
            <div className="p-4 rounded-xl bg-[#080d19] border border-[#16223b] space-y-2.5">
              <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-400" />
                Why This Importer Matches Your Company
              </h4>
              <div className="space-y-2">
                {activeBuyerDrawer.whyMatch.map((reason, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <p className="text-secondary leading-relaxed">{reason}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Negotiation Recommendation */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-[#0c1428] to-[#0a0f20] border border-indigo-500/30 space-y-1.5">
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-indigo-400" />
                <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                  AI Negotiation & Outreach Strategy
                </h4>
              </div>
              <p className="text-secondary leading-relaxed">
                {activeBuyerDrawer.aiRecommendation}
              </p>
            </div>
          </div>
        </Modal>
      )}

      {/* ── Trade Inquiry Dispatch Modal ──────────────────────────── */}
      {inquiryModalBuyer && (
        <Modal
          isOpen={Boolean(inquiryModalBuyer)}
          onClose={() => setInquiryModalBuyer(null)}
          title={`Send Trade Inquiry to ${inquiryModalBuyer.name}`}
          subtitle={`Verified B2B dispatch to ${inquiryModalBuyer.city}, ${inquiryModalBuyer.country}`}
          icon={Mail}
          size="md"
          footer={
            <>
              <Button variant="ghost" onClick={() => setInquiryModalBuyer(null)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                icon={Send}
                loading={isSendingInquiry}
                onClick={handleSendInquiry}
              >
                Send Verified Inquiry
              </Button>
            </>
          }
        >
          <div className="space-y-4 text-xs">
            <div className="p-3 rounded-xl bg-[#060a14] border border-[#16223b] flex items-center justify-between">
              <div>
                <span className="text-[10px] text-muted block">Recipient</span>
                <span className="font-bold text-primary">{inquiryModalBuyer.name}</span>
              </div>
              <Badge variant="success" size="xs">{inquiryModalBuyer.verificationAgency}</Badge>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-secondary">Introductory Message & Terms</label>
              <textarea
                rows={6}
                value={inquiryMessage}
                onChange={(e) => setInquiryMessage(e.target.value)}
                className="w-full bg-[#060a14] border border-[#1b2a47] rounded-xl p-3 text-xs text-primary focus:outline-none focus:border-blue-500 leading-relaxed font-sans"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#09152b] border border-blue-500/20 text-[11px] text-secondary">
              ⚡ Your verified IEC (<strong className="text-primary">{COMPANY.iec}</strong>) and CEPA 0% origin certification credentials will be automatically attached to this inquiry.
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
