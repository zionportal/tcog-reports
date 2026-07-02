import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDownToLine,
  ArrowLeftRight,
  ArrowUpToLine,
  BarChart3,
  Bot,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  CloudUpload,
  Crown,
  FileSpreadsheet,
  Filter,
  HandCoins,
  Home,
  Menu,
  Mic,
  PenLine,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Upload,
  WalletCards,
  X,
} from 'lucide-react';
import './styles.css';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'funds', label: 'Funds / Accounts', icon: WalletCards },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'quick-entry', label: 'Quick Entry', icon: PenLine },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'imports', label: 'Imports', icon: CloudUpload },
  { id: 'assistant', label: 'AI Assistant', icon: Sparkles },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const funds = [
  ['Sunday School', '$2,351.75', '$4,125.00', '$1,773.25'],
  ['WMB', '$3,824.18', '$5,640.00', '$1,815.82'],
  ['BTI', '$1,118.50', '$2,230.00', '$1,111.50'],
  ['CPMA', '$1,942.34', '$3,275.00', '$1,332.66'],
  ['VLB', '$1,036.22', '$1,680.00', '$643.78'],
  ['ABM', '$2,185.25', '$3,890.00', '$1,704.75'],
];

const ledgerRows = [
  ['5/1/2024', 'Offering', '$250.00', '—', '$2,101.75', 'Q2'],
  ['5/2/2024', 'Check #1021 - Supplies', '—', '$89.45', '$2,012.30', 'Q2'],
  ['5/5/2024', 'Offering', '$175.00', '—', '$2,187.30', 'Q2'],
  ['5/6/2024', 'Books', '—', '$42.50', '$2,144.80', 'Q2'],
  ['5/12/2024', 'Offering', '$200.00', '—', '$2,344.80', 'Q2'],
  ['5/15/2024', 'Check #1022 - Snacks', '—', '$56.25', '$2,288.55', 'Q2'],
  ['5/19/2024', 'Special Offering', '$120.00', '—', '$2,408.55', 'Q2'],
  ['5/20/2024', 'Deposit', '—', '—', '$2,408.55', 'Q2'],
  ['5/26/2024', 'Offering', '$180.00', '—', '$2,588.55', 'Q2'],
  ['5/31/2024', 'Deposit', '—', '—', '$2,588.55', 'Q2'],
];

const importRows = ledgerRows.slice(0, 8).map((row, index) => ({
  row,
  confidence: index === 1 || index === 5 ? 'Review' : 'High',
}));

function Logo() {
  return (
    <a className="brand" href="#dashboard" aria-label="Auxiliary Ledger home">
      <span className="brand-mark" aria-hidden="true">
        <Crown size={19} />
      </span>
      <span>Auxiliary Ledger</span>
    </a>
  );
}

function Header({ onToggleMenu }) {
  return (
    <header className="topbar">
      <Logo />
      <button className="mobile-menu" type="button" aria-label="Open navigation" onClick={onToggleMenu}>
        <Menu size={22} />
      </button>
      <nav className="top-actions" aria-label="Account actions">
        <a href="#help" className="help-link"><CircleHelp size={19} /> Help</a>
        <span className="avatar">DM</span>
        <button className="user-button" type="button">David M. <ChevronDown size={16} /></button>
      </nav>
    </header>
  );
}

function Sidebar({ activeView, onNavigate, onNewTransaction, isOpen }) {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Primary navigation">
      <nav className="side-nav">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" onClick={() => onNavigate(id)} className={activeView === id ? 'active' : ''}>
            <Icon size={21} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
      <button className="primary-button full" type="button" onClick={onNewTransaction}><Plus size={21} /> New Transaction</button>
      <div className="balance-card">
        <p>Total Fund Balance</p>
        <strong>$12,458.24</strong>
        <a href="#funds">View All Funds <ChevronRight size={16} /></a>
      </div>
    </aside>
  );
}

function StatCard({ label, value, tone, icon: Icon }) {
  return (
    <article className="stat-card">
      <div>
        <p>{label}</p>
        <strong className={tone}>{value}</strong>
      </div>
      <Icon size={30} />
    </article>
  );
}

function LedgerTable({ rows = ledgerRows, confidence = false }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Month/Date</th>
            <th>Source or Name</th>
            <th>Funds Received</th>
            <th>Funds Disbursed</th>
            <th>Fund Balance</th>
            <th>Quarter</th>
            {confidence && <th>Confidence</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((item, index) => {
            const row = Array.isArray(item) ? item : item.row;
            const status = item.confidence;
            return (
              <tr key={`${row[0]}-${row[1]}-${index}`}>
                <td>{row[0]}</td>
                <td>{row[1]}</td>
                <td className="received">{row[2]}</td>
                <td className="disbursed">{row[3]}</td>
                <td>{row[4]}</td>
                <td className={status === 'Review' && index === 5 ? 'needs-review-cell' : ''}>{row[5]}</td>
                {confidence && (
                  <td>
                    <span className={`confidence ${status === 'High' ? 'high' : 'review'}`}>
                      <span /> {status}
                    </span>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Pagination() {
  return (
    <div className="pagination" aria-label="Pagination">
      <button type="button" aria-label="Previous page"><ChevronLeft size={16} /></button>
      <button className="current" type="button">1</button>
      <button type="button">2</button>
      <button type="button">3</button>
      <button type="button" aria-label="Next page"><ChevronRight size={16} /></button>
      <span>Showing 1 to 10 of 23 entries</span>
    </div>
  );
}

function AssistantCard() {
  return (
    <aside className="assistant-panel" aria-label="AI Assistant">
      <div className="panel-heading">
        <h2><Sparkles size={22} /> AI Assistant</h2>
        <button className="ghost-purple" type="button">New Chat</button>
      </div>
      <div className="assistant-message">
        <span className="bot-badge"><Bot size={22} /></span>
        <p>Hi David!</p>
        <p>I’m your financial assistant. I can help you:</p>
        <ul>
          <li><Check size={16} /> Add transactions</li>
          <li><Check size={16} /> Categorize entries</li>
          <li><Check size={16} /> Import from files</li>
          <li><Check size={16} /> Create reports</li>
          <li><Check size={16} /> Answer questions</li>
        </ul>
      </div>
      <div className="assistant-actions">
        <button type="button"><Plus size={19} /> Add a transaction</button>
        <button type="button"><Upload size={19} /> Upload a file</button>
        <button type="button"><Mic size={19} /> Dictate an entry</button>
        <button type="button"><BarChart3 size={19} /> Generate report</button>
      </div>
      <label className="sr-only" htmlFor="assistant-request">Ask the assistant</label>
      <div className="assistant-input">
        <input id="assistant-request" placeholder="Type or speak your request..." />
        <Mic size={18} />
      </div>
      <small>AI can make mistakes. Verify important info.</small>
    </aside>
  );
}

function Dashboard({ onNavigate, onNewTransaction }) {
  return (
    <section className="screen dashboard" id="dashboard" aria-labelledby="dashboard-title">
      <div className="page-heading">
        <div>
          <h1 id="dashboard-title">Sunday School</h1>
          <p>Review balances, post activity, and keep ministry funds accurate.</p>
        </div>
        <div className="heading-actions">
          <button className="select-button" type="button">Sunday School <ChevronDown size={16} /></button>
          <button className="secondary-button" type="button" onClick={() => onNavigate('imports')}><Upload size={18} /> Import</button>
          <button className="primary-button" type="button" onClick={onNewTransaction}><Plus size={20} /> New Transaction</button>
        </div>
      </div>
      <div className="dashboard-grid">
        <main className="main-column">
          <div className="stats-grid">
            <StatCard label="Fund Balance" value="$2,351.75" tone="blue" icon={WalletCards} />
            <StatCard label="Funds Received" value="$4,125.00" tone="green" icon={ArrowDownToLine} />
            <StatCard label="Funds Disbursed" value="$1,773.25" tone="red" icon={ArrowUpToLine} />
          </div>
          <div className="toolbar">
            <button type="button"><CalendarDays size={17} /> This Month <ChevronDown size={15} /></button>
            <button type="button"><Filter size={17} /> Filters <ChevronDown size={15} /></button>
            <label className="search-box" htmlFor="ledger-search">
              <span className="sr-only">Search ledger</span>
              <input id="ledger-search" placeholder="Search..." />
              <Search size={18} />
            </label>
          </div>
          <LedgerTable />
          <Pagination />
        </main>
        <AssistantCard />
      </div>
      <div className="feature-row" aria-label="Product assurances">
        <Feature icon={HandCoins} title="Easy Entry" text="Add one entry at a time or use AI to dictate." />
        <Feature icon={CloudUpload} title="Import" text="Upload Excel, Sheets, CSV, or ledger photos." />
        <Feature icon={Sparkles} title="AI Powered" text="AI helps organize and categorize for review." />
        <Feature icon={ClipboardList} title="Accurate Reports" text="Clear, simple reports in one click." />
        <Feature icon={ShieldCheck} title="Secure" text="Your data is safe and private." />
      </div>
    </section>
  );
}

function Feature({ icon: Icon, title, text }) {
  return (
    <article className="feature-card">
      <Icon size={28} />
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  );
}

function TransactionModal({ onClose }) {
  return (
    <div className="modal-overlay" role="presentation">
      <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="new-transaction-title">
          <div className="modal-title">
            <h2 id="new-transaction-title">New Transaction</h2>
            <button type="button" aria-label="Close new transaction" onClick={onClose}><X size={20} /></button>
          </div>
          <form className="transaction-form" onSubmit={(event) => event.preventDefault()}>
            <label>Month/Date<input type="text" defaultValue="05/20/2024" /></label>
            <label>Fund / Account<select defaultValue="Sunday School"><option>Sunday School</option><option>WMB</option><option>BTI</option></select></label>
            <label className="span-2">Source or Name<span className="ai-input"><input type="text" defaultValue="Deposit" /><button type="button"><Sparkles size={16} /> Fill with AI</button></span></label>
            <fieldset className="span-2 segmented">
              <legend>Entry Type</legend>
              <button className="selected" type="button"><ArrowDownToLine size={17} /> Funds Received</button>
              <button type="button"><ArrowUpToLine size={17} /> Funds Disbursed</button>
            </fieldset>
            <label>Amount<input type="text" defaultValue="$ 180.00" /></label>
            <label>Quarter<select defaultValue="Q2"><option value="Q2">Q2 (Apr - Jun)</option><option>Q3 (Jul - Sep)</option></select></label>
            <label className="span-2">Notes (optional)<textarea placeholder="Add any notes about this transaction..." /></label>
            <div className="form-actions span-2">
              <button className="secondary-button" type="button" onClick={onClose}>Cancel</button>
              <button className="primary-button" type="submit">Save Entry</button>
            </div>
          </form>
        </div>
    </div>
  );
}

function ImportReview() {
  return (
    <section className="screen import-screen" id="imports" aria-labelledby="import-title">
      <div className="page-heading">
        <div>
          <h1 id="import-title">AI Import & Review</h1>
          <p>Import transactions, review the AI mapping, and post only after human confirmation.</p>
        </div>
      </div>
      <div className="import-layout">
        <main>
          <div className="import-methods">
            <Method icon={CloudUpload} title="Upload a sheet or photo" text="Excel, CSV, or image file" action="Upload File" />
            <Method icon={FileSpreadsheet} title="Paste transaction text" text="Copy and paste from text" action="Paste Text" />
            <Method icon={Mic} title="Speak to AI" text="Dictate transactions" action="Start Recording" />
          </div>
          <div className="success-banner">
            <Check size={24} />
            <div><strong>AI Import complete</strong><p>23 transactions found and mapped. Please review highlighted items.</p></div>
            <button type="button">Re-run Import</button>
          </div>
          <div className="section-title-row">
            <h2>Mapped Transactions Preview <span>23 rows</span></h2>
            <div><span className="dot green" /> High confidence <span className="dot gold" /> Needs review</div>
          </div>
          <LedgerTable rows={importRows} confidence />
          <Pagination />
          <div className="post-area">
            <button className="primary-button" type="button"><Upload size={18} /> Post to Ledger</button>
            <p>This will add 23 transactions to Sunday School ledger.</p>
          </div>
        </main>
        <aside className="review-assistant">
          <AssistantCard />
        </aside>
      </div>
    </section>
  );
}

function Method({ icon: Icon, title, text, action }) {
  return (
    <article className="method-card">
      <Icon size={32} />
      <div><h3>{title}</h3><p>{text}</p><button type="button">{action}</button></div>
    </article>
  );
}

function QuickEntry() {
  return (
    <section className="screen quick-entry" id="quick-entry" aria-labelledby="quick-entry-title">
      <div className="page-heading">
        <div>
          <h1 id="quick-entry-title">Quick Entry</h1>
          <p>Enter one transaction in four simple steps.</p>
        </div>
        <button className="select-button" type="button">Fund: Sunday School <ChevronDown size={16} /></button>
      </div>
      <div className="stepper" aria-label="Entry steps">
        {['Choose Fund', 'Select Type', 'Enter Details', 'Review & Submit'].map((step, index) => (
          <div className={index === 0 ? 'current' : ''} key={step}><span>{index + 1}</span><p>{step}</p></div>
        ))}
      </div>
      <div className="quick-layout">
        <main>
          <div className="quick-card">
            <div>
              <h2>1. Choose Fund</h2>
              <p>Select the fund this transaction belongs to.</p>
              <label>Fund<select><option>Sunday School</option><option>CPMA</option><option>ABM</option></select></label>
              <div className="info-note">You can change the fund at any time.</div>
            </div>
            <div className="voice-card">
              <h3>Prefer speaking?</h3>
              <p>Tap the microphone and tell AI your entry details.</p>
              <button className="mic-button" type="button"><Mic size={58} /></button>
              <button className="secondary-purple" type="button"><Sparkles size={20} /> Dictate to AI</button>
            </div>
          </div>
          <p className="entry-options">Type your entry, speak to AI, or paste details.</p>
          <div className="live-preview">
            <div><strong>Live Preview <span className="dot green" /></strong><p>This is how your entry will appear in the ledger.</p></div>
            <LedgerTable rows={[[ '—', '—', '$0.00', '$0.00', '$2,351.75', '—' ]]} />
          </div>
        </main>
        <aside className="tips-panel">
          <h2><Sparkles size={22} /> Quick Entry Tips</h2>
          {['Keep it simple', 'Use Dictate', 'Paste from anywhere', 'Review before submit'].map((tip) => (
            <article key={tip}><ShieldCheck size={20} /><div><h3>{tip}</h3><p>Confirm the details look right before posting.</p></div></article>
          ))}
        </aside>
      </div>
    </section>
  );
}

function FundsScreen({ onNewTransaction }) {
  return (
    <section className="screen" id="funds" aria-labelledby="funds-title">
      <div className="page-heading">
        <div>
          <h1 id="funds-title">Funds / Accounts</h1>
          <p>Track each auxiliary fund separately while keeping a clear master balance.</p>
        </div>
        <button className="primary-button" type="button" onClick={onNewTransaction}><Plus size={20} /> New Transaction</button>
      </div>
      <div className="fund-grid">
        {funds.map(([name, balance, received, disbursed]) => (
          <article className="fund-card" key={name}>
            <div className="fund-icon"><WalletCards size={24} /></div>
            <h2>{name}</h2>
            <p>Current Balance</p>
            <strong>{balance}</strong>
            <div className="fund-meta">
              <span><b className="green">{received}</b> received</span>
              <span><b className="red">{disbursed}</b> disbursed</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ReportsScreen() {
  return (
    <section className="screen" id="reports" aria-labelledby="reports-title">
      <div className="page-heading">
        <div>
          <h1 id="reports-title">Reports</h1>
          <p>Generate clean monthly, quarterly, fund, and consolidated reports.</p>
        </div>
        <button className="primary-button" type="button"><BarChart3 size={20} /> Generate Report</button>
      </div>
      <div className="report-layout">
        <article className="report-card featured-report">
          <p className="eyebrow">Ready to export</p>
          <h2>Sunday School Monthly Ledger</h2>
          <p>May 2024 summary with beginning balance, received funds, disbursements, and ending balance.</p>
          <div className="report-total"><span>Ending Balance</span><strong>$2,588.55</strong></div>
          <button className="primary-button" type="button"><Upload size={18} /> Export PDF</button>
        </article>
        <div className="report-list">
          {['Monthly Fund Report', 'Quarterly Auxiliary Report', 'Master Consolidated Report', 'Disbursement Detail'].map((report) => (
            <article className="report-card" key={report}>
              <ClipboardList size={24} />
              <div><h2>{report}</h2><p>Clear, printable reporting built from posted ledger entries.</p></div>
              <ChevronRight size={19} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlaceholderScreen({ title, text }) {
  return (
    <section className="screen" aria-labelledby={`${title}-title`}>
      <div className="page-heading">
        <div>
          <h1 id={`${title}-title`}>{title}</h1>
          <p>{text}</p>
        </div>
      </div>
      <div className="placeholder-card">
        <Sparkles size={30} />
        <h2>Focused MVP screen</h2>
        <p>This area is intentionally calm and ready for the next scoped workflow.</p>
      </div>
    </section>
  );
}

function ActiveScreen({ activeView, onNavigate, onNewTransaction }) {
  if (activeView === 'imports') return <ImportReview />;
  if (activeView === 'quick-entry') return <QuickEntry />;
  if (activeView === 'funds') return <FundsScreen onNewTransaction={onNewTransaction} />;
  if (activeView === 'reports') return <ReportsScreen />;
  if (activeView === 'transactions') return <Dashboard onNavigate={onNavigate} onNewTransaction={onNewTransaction} />;
  if (activeView === 'assistant') return <PlaceholderScreen title="AI Assistant" text="Ask for help drafting entries, reviewing imports, and understanding reports." />;
  if (activeView === 'settings') return <PlaceholderScreen title="Settings" text="Manage funds, roles, reporting periods, and account preferences." />;
  return <Dashboard onNavigate={onNavigate} onNewTransaction={onNewTransaction} />;
}

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleNavigate(view) {
    setActiveView(view);
    setIsMenuOpen(false);
  }

  return (
    <>
      <Header onToggleMenu={() => setIsMenuOpen((open) => !open)} />
      <div className="app-shell">
        <Sidebar
          activeView={activeView}
          isOpen={isMenuOpen}
          onNavigate={handleNavigate}
          onNewTransaction={() => setIsModalOpen(true)}
        />
        <main className="content">
          <ActiveScreen activeView={activeView} onNavigate={handleNavigate} onNewTransaction={() => setIsModalOpen(true)} />
        </main>
      </div>
      {isModalOpen && <TransactionModal onClose={() => setIsModalOpen(false)} />}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
