"use client";

import { useEffect, useMemo, useState } from "react";

type OnboardingStep = "login" | "profile" | "safezone" | "guardian" | "activate";
type MainTab = "home" | "monitoring" | "history" | "settings";
type Profile = "Anak" | "Dewasa" | "Lansia";
type Gender = "Laki-laki" | "Perempuan";
type GuardianTab = "Kontak Telepon" | "Undang via Link";
type FeatureKey = "separation" | "sos" | "tracking" | "auto";

type HistoryItem = {
  time: string;
  title: string;
  place: string;
  type: "Peringatan" | "Aman" | "Bergerak";
  meta?: string;
};

const profileData = [
  { name: "Anak" as Profile, emoji: "🧒🏻", desc: "Untuk anak yang membutuhkan perlindungan ekstra." },
  { name: "Dewasa" as Profile, emoji: "👩🏻", desc: "Untuk diri sendiri atau pengguna dewasa." },
  { name: "Lansia" as Profile, emoji: "👴🏻", desc: "Untuk lansia yang membutuhkan pemantauan khusus." }
];

const tabs: { key: MainTab; label: string; icon: string }[] = [
  { key: "home", label: "Beranda", icon: "⌂" },
  { key: "monitoring", label: "Monitoring", icon: "🛡" },
  { key: "history", label: "Riwayat", icon: "▤" },
  { key: "settings", label: "Pengaturan", icon: "⚙" }
];

const timeline: HistoryItem[] = [
  { time: "12:40\nWIB", title: "Keluar Safe Zone", place: "Taman Kota", type: "Peringatan", meta: "2.3 km dari Home" },
  { time: "08:45\nWIB", title: "Masuk Safe Zone", place: "Sekolah", type: "Aman" },
  { time: "08:15\nWIB", title: "Pergerakan Terdeteksi", place: "Jalan Pramuka", type: "Bergerak" },
  { time: "07:45\nWIB", title: "Masuk Safe Zone", place: "Home", type: "Aman" }
];

export default function WarningCapsuleApp() {
  const [step, setStep] = useState<OnboardingStep>("login");
  const [tab, setTab] = useState<MainTab>("home");
  const [toast, setToast] = useState("");
  const [loginTab, setLoginTab] = useState<"Masuk" | "Buat Akun">("Masuk");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [profile, setProfile] = useState<Profile>("Anak");
  const [gender, setGender] = useState<Gender>("Laki-laki");
  const [safeRadius, setSafeRadius] = useState(500);
  const [safeNotif, setSafeNotif] = useState(true);
  const [guardianTab, setGuardianTab] = useState<GuardianTab>("Kontak Telepon");
  const [pairing, setPairing] = useState<"connected" | "loading">("connected");
  const [features, setFeatures] = useState<Record<FeatureKey, boolean>>({
    separation: true,
    sos: true,
    tracking: true,
    auto: true
  });
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [emergencyPressed, setEmergencyPressed] = useState(false);
  const [historyFilterOpen, setHistoryFilterOpen] = useState(false);
  const [historyFilter, setHistoryFilter] = useState("Semua Aktivitas");
  const [historyDetail, setHistoryDetail] = useState<HistoryItem | null>(null);
  const [settings, setSettings] = useState({ separation: true, fallback: false, power: false });
  const [contactOpen, setContactOpen] = useState(false);

  function showToast(message: string) {
    setToast(message);
  }

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  function goBack() {
    const sequence: OnboardingStep[] = ["login", "profile", "safezone", "guardian", "activate"];
    const index = sequence.indexOf(step);
    if (index > 0) setStep(sequence[index - 1]);
  }

  function pairNow() {
    setPairing("loading");
    window.setTimeout(() => {
      setPairing("connected");
      showToast("Perangkat berhasil dipairing.");
    }, 1000);
  }

  function activateProtection() {
    setTab("home");
    setStep("login");
    document.body.dataset.mode = "main";
  }

  function logout() {
    setTab("home");
    document.body.dataset.mode = "onboarding";
    setStep("login");
    showToast("Berhasil keluar dari akun.");
  }

  const isMainApp = typeof document !== "undefined" && document.body.dataset.mode === "main";

  useEffect(() => {
    document.body.dataset.mode = document.body.dataset.mode || "onboarding";
  }, []);

  return (
    <main className="stage">
      <section className="phone-shell" aria-label="Warning Capsule interactive mobile prototype">
        <StatusBar />
        {isMainApp ? (
          <AppScreens
            tab={tab}
            setTab={setTab}
            safeRadius={safeRadius}
            setSafeRadius={setSafeRadius}
            settings={settings}
            setSettings={setSettings}
            showToast={showToast}
            emergencyOpen={emergencyOpen}
            setEmergencyOpen={setEmergencyOpen}
            emergencyPressed={emergencyPressed}
            setEmergencyPressed={setEmergencyPressed}
            historyFilterOpen={historyFilterOpen}
            setHistoryFilterOpen={setHistoryFilterOpen}
            historyFilter={historyFilter}
            setHistoryFilter={setHistoryFilter}
            historyDetail={historyDetail}
            setHistoryDetail={setHistoryDetail}
            contactOpen={contactOpen}
            setContactOpen={setContactOpen}
            logout={logout}
          />
        ) : (
          <OnboardingScreens
            step={step}
            setStep={setStep}
            goBack={goBack}
            loginTab={loginTab}
            setLoginTab={setLoginTab}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
            rememberMe={rememberMe}
            setRememberMe={setRememberMe}
            profile={profile}
            setProfile={setProfile}
            gender={gender}
            setGender={setGender}
            safeRadius={safeRadius}
            setSafeRadius={setSafeRadius}
            safeNotif={safeNotif}
            setSafeNotif={setSafeNotif}
            guardianTab={guardianTab}
            setGuardianTab={setGuardianTab}
            pairing={pairing}
            pairNow={pairNow}
            features={features}
            setFeatures={setFeatures}
            activateProtection={activateProtection}
            showToast={showToast}
          />
        )}
        {toast && <div className="toast">{toast}</div>}
      </section>
    </main>
  );
}

function StatusBar() {
  return (
    <div className="statusbar">
      <strong>9:41</strong>
      <div className="status-icons" aria-hidden="true">
        <span className="signal"><i /><i /><i /></span>
        <span className="wifi">⌁</span>
        <span className="battery">87</span>
      </div>
    </div>
  );
}

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "logo logo-compact" : "logo"}>
      <div className="logo-mark">
        <span className="pin-dot" />
        <span className="sos">SOS</span>
      </div>
      <div className="logo-text"><span>Warning</span> Capsule</div>
    </div>
  );
}

function OnboardingHeader({ step, onBack }: { step: number; onBack: () => void }) {
  return (
    <header className="onboard-header">
      <button type="button" className="back-btn" onClick={onBack} aria-label="Kembali">‹</button>
      <Logo compact />
      <p>Langkah {step} dari 5</p>
      <div className="progress-row" aria-label={`Langkah ${step} dari 5`}>
        {[1, 2, 3, 4, 5].map((item) => (
          <span key={item} className={item === step ? "active" : ""} />
        ))}
      </div>
    </header>
  );
}

function OnboardingScreens(props: {
  step: OnboardingStep;
  setStep: (step: OnboardingStep) => void;
  goBack: () => void;
  loginTab: "Masuk" | "Buat Akun";
  setLoginTab: (tab: "Masuk" | "Buat Akun") => void;
  showPassword: boolean;
  setShowPassword: (show: boolean) => void;
  rememberMe: boolean;
  setRememberMe: (value: boolean) => void;
  profile: Profile;
  setProfile: (profile: Profile) => void;
  gender: Gender;
  setGender: (gender: Gender) => void;
  safeRadius: number;
  setSafeRadius: (value: number) => void;
  safeNotif: boolean;
  setSafeNotif: (value: boolean) => void;
  guardianTab: GuardianTab;
  setGuardianTab: (tab: GuardianTab) => void;
  pairing: "connected" | "loading";
  pairNow: () => void;
  features: Record<FeatureKey, boolean>;
  setFeatures: (features: Record<FeatureKey, boolean>) => void;
  activateProtection: () => void;
  showToast: (message: string) => void;
}) {
  if (props.step === "login") return <LoginScreen {...props} />;
  if (props.step === "profile") return <ProfileScreen {...props} />;
  if (props.step === "safezone") return <SafeZoneScreen {...props} />;
  if (props.step === "guardian") return <GuardianScreen {...props} />;
  return <ActivateScreen {...props} />;
}

function LoginScreen({
  loginTab,
  setLoginTab,
  showPassword,
  setShowPassword,
  rememberMe,
  setRememberMe,
  setStep,
  showToast
}: any) {
  return (
    <div className="screen onboarding-screen login-screen">
      <section className="login-card">
        <Logo />
        <div className="title-block login-title">
          <h1>Selamat datang!</h1>
          <p>Masuk atau buat akun untuk mengaktifkan perlindungan Anda.</p>
        </div>

        <Segmented
          items={["Masuk", "Buat Akun"]}
          active={loginTab}
          onChange={setLoginTab}
          icons={["♟", "♣"]}
        />

        <div className="field-box">
          <span className="field-icon">▯</span>
          <div>
            <label>Nomor Handphone</label>
            <strong>+62 812 3456 7890</strong>
          </div>
          <span className="check">✓</span>
        </div>

        <div className="field-box">
          <span className="field-icon">🔒</span>
          <div>
            <label>Kata Sandi</label>
            <strong>{showPassword ? "warning123" : "••••••••"}</strong>
          </div>
          <button type="button" className="ghost-icon" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password">
            {showPassword ? "🙈" : "◉"}
          </button>
        </div>

        <div className="login-options">
          <label className="check-label">
            <input type="checkbox" checked={rememberMe} onChange={(event) => setRememberMe(event.target.checked)} />
            <span>Ingat saya</span>
          </label>
          <button type="button" className="text-btn">Lupa kata sandi?</button>
        </div>

        <button
          type="button"
          className="primary-btn"
          onClick={() => {
            showToast(`${loginTab} berhasil`);
            setStep("profile");
          }}
        >
          {loginTab}
        </button>

        <div className="divider">atau masuk dengan</div>
        <div className="social-row">
          <button type="button"><span className="google">G</span> Google</button>
          <button type="button"><span className="facebook">f</span> Facebook</button>
          <button type="button"><span>●</span> Apple</button>
        </div>

        <InfoCard tone="peach" icon="🛡" title="Keamanan Anda adalah prioritas kami" text="Semua data dienkripsi dan hanya digunakan untuk melindungi Anda." />
        <p className="footer-note">Dengan masuk, Anda menyetujui <b>Syarat & Ketentuan</b> dan <b>Kebijakan Privasi</b></p>
      </section>
      <HomeIndicator />
    </div>
  );
}

function ProfileScreen({ setStep, goBack, profile, setProfile, gender, setGender }: any) {
  return (
    <div className="screen onboarding-screen scrollable">
      <OnboardingHeader step={2} onBack={goBack} />
      <div className="title-block">
        <h1>Siapa yang akan dilindungi?</h1>
        <p>Pilih profil pengguna yang akan didaftarkan untuk perlindungan dan pemantauan.</p>
      </div>

      <div className="profile-grid">
        {profileData.map((item) => (
          <button
            type="button"
            key={item.name}
            className={`profile-card ${profile === item.name ? "selected" : ""}`}
            onClick={() => setProfile(item.name)}
          >
            <span className="radio" />
            <span className="avatar">{item.emoji}</span>
            <b>{item.name}</b>
            <small>{item.desc}</small>
          </button>
        ))}
      </div>

      <section className="form-section">
        <h2>Informasi Pengguna</h2>
        <MiniField label="Nama Lengkap" value="Raka Pratama" success />
        <MiniField label="Tanggal Lahir" value="12 Mei 2012" icon="▣" />
        <label className="mini-label">Jenis Kelamin</label>
        <div className="two-col">
          {(["Laki-laki", "Perempuan"] as Gender[]).map((item) => (
            <button type="button" key={item} className={`pill-select ${gender === item ? "active" : ""}`} onClick={() => setGender(item)}>
              <span>{item === "Laki-laki" ? "♞" : "♙"}</span> {item}
            </button>
          ))}
        </div>
        <MiniField label="Hubungan dengan Anda" value="Anak Kandung" icon="⌄" />
      </section>

      <InfoCard tone="peach" icon="🛡" title="Informasi ini membantu kami" text="Memberikan perlindungan yang lebih tepat sesuai kebutuhan pengguna." />
      <button type="button" className="primary-btn sticky-action" onClick={() => setStep("safezone")}>Lanjutkan <span>→</span></button>
      <HomeIndicator />
    </div>
  );
}

function SafeZoneScreen({ setStep, goBack, safeRadius, setSafeRadius, safeNotif, setSafeNotif }: any) {
  const safeSize = 170 + Math.round(((safeRadius - 100) / 900) * 90);
  return (
    <div className="screen onboarding-screen scrollable">
      <OnboardingHeader step={3} onBack={goBack} />
      <div className="title-block">
        <h1>Atur Safe Zone</h1>
        <p>Tentukan area aman di sekitar lokasi penting. Jika pengguna keluar dari area ini, Anda akan mendapat notifikasi.</p>
      </div>

      <MockMap variant="safezone" safeSize={safeSize} />

      <section className="radius-section">
        <div className="radius-head">
          <h2>Radius Safe Zone</h2>
          <div className="radius-badge"><strong>{safeRadius} m</strong><span>Radius Saat Ini</span></div>
        </div>
        <input
          aria-label="Radius Safe Zone"
          className="range green"
          type="range"
          min="100"
          max="1000"
          step="50"
          value={safeRadius}
          onChange={(event) => setSafeRadius(Number(event.target.value))}
        />
        <div className="range-labels"><span>100 m</span><span>250 m</span><span>500 m</span><span>750 m</span><span>1000 m</span></div>
      </section>

      <InfoCard tone="green" icon="🛡" title="Rekomendasi Radius: 300 - 800 m" text="Radius ini ideal untuk rumah, sekolah, atau area yang sering dikunjungi pengguna." />

      <h2 className="section-title">Notifikasi Saat Keluar Area</h2>
      <div className="setting-row card-row">
        <div className="round-icon green-soft">🔔</div>
        <div>
          <b>Aktifkan Notifikasi</b>
          <p>Anda akan diberi tahu jika pengguna keluar dari safe zone.</p>
        </div>
        <Toggle checked={safeNotif} onChange={() => setSafeNotif(!safeNotif)} />
      </div>

      <button type="button" className="primary-btn sticky-action" onClick={() => setStep("guardian")}>Simpan Safe Zone <span>→</span></button>
      <HomeIndicator />
    </div>
  );
}

function GuardianScreen({ setStep, goBack, guardianTab, setGuardianTab, showToast }: any) {
  return (
    <div className="screen onboarding-screen scrollable">
      <OnboardingHeader step={4} onBack={goBack} />
      <div className="title-block">
        <h1>Tambahkan Guardian</h1>
        <p>Guardian adalah orang yang akan menerima notifikasi dan dapat membantu Anda saat keadaan darurat.</p>
      </div>

      <InfoCard tone="peach" icon="👥" title="Mengapa menambahkan Guardian?" text="Guardian akan menerima notifikasi jika Anda keluar dari area aman atau mengirim sinyal darurat (SOS)." />

      <h2 className="section-title">Guardian Ditambahkan (1/5)</h2>
      <div className="guardian-card">
        <span className="avatar small">👨🏻</span>
        <div>
          <b>Ayah</b>
          <strong>+62 812 3456 7890</strong>
          <p><span className="dot green-dot" /> Akan menerima notifikasi</p>
        </div>
        <span className="badge-green">Utama</span>
        <button type="button" className="ghost-icon">⋮</button>
      </div>

      <h2 className="section-title">Tambah Guardian Baru</h2>
      <Segmented items={["Kontak Telepon", "Undang via Link"]} active={guardianTab} onChange={setGuardianTab} icons={["▯", "♧"]} />

      {guardianTab === "Kontak Telepon" ? (
        <div className="guardian-form">
          <MiniField label="Nama Lengkap" value="Ibu" success icon="♡" />
          <MiniField label="Nomor Telepon" value="+62 812 9876 5432" success icon="☎" />
          <MiniField label="Hubungan" value="Ibu Kandung" icon="⌄" />
        </div>
      ) : (
        <div className="invite-card">
          <span>warningcapsule.app/invite/raka-guardian</span>
          <button type="button" onClick={() => showToast("Link undangan disalin")}>Copy</button>
        </div>
      )}

      <h2 className="section-title">Izin yang Akan Diberikan</h2>
      <div className="permission-grid">
        <Permission icon="🔔" title="Menerima Notifikasi" text="Menerima notifikasi saat terjadi keadaan darurat." />
        <Permission icon="📍" title="Melihat Lokasi" text="Melihat lokasi Anda secara real-time." />
        <Permission icon="SOS" title="Akses SOS" text="Dapat membantu Anda saat mengirim SOS." />
      </div>

      <InfoCard tone="blue" icon="🛡" title="Privasi Anda Terlindungi" text="Guardian tidak dapat mengakses data lain di perangkat Anda. Mereka hanya menerima informasi yang relevan untuk keselamatan Anda." />
      <button type="button" className="primary-btn sticky-action" onClick={() => setStep("activate")}>Simpan & Lanjutkan <span>→</span></button>
      <button type="button" className="skip-btn" onClick={() => setStep("activate")}>Lewati untuk nanti</button>
      <HomeIndicator />
    </div>
  );
}

function ActivateScreen({ goBack, pairing, pairNow, features, setFeatures, activateProtection }: any) {
  function toggleFeature(key: FeatureKey) {
    setFeatures({ ...features, [key]: !features[key] });
  }
  return (
    <div className="screen onboarding-screen scrollable">
      <OnboardingHeader step={5} onBack={goBack} />
      <div className="activate-title-row">
        <div className="title-block">
          <h1>Aktifkan Perlindungan</h1>
          <p>Langkah terakhir! Aktifkan sistem untuk mulai memberikan perlindungan real-time.</p>
        </div>
        <div className="shield-hero">✓</div>
      </div>

      <section className="setup-panel">
        <h2>1. Pairing Perangkat</h2>
        <p>Hubungkan perangkat pengguna dengan perangkat guardian untuk komunikasi real-time yang aman.</p>
        <div className="pair-status">
          <span className="pair-icon">▯▯</span>
          <div>
            <label>Status Pairing</label>
            <strong>{pairing === "loading" ? "Menghubungkan..." : "Tersambung"}</strong>
            <p>Terakhir diperbarui: Sekarang</p>
          </div>
          <span className="check">✓</span>
        </div>
        <div className="pair-guide">
          <b>Cara Pairing Perangkat</b>
          <ol>
            <li>Pastikan perangkat guardian sudah login di aplikasi.</li>
            <li>Tekan tombol “Pair Now” di bawah.</li>
            <li>Pastikan kedua perangkat berada dalam jarak dekat (≤ 5 m).</li>
            <li>Konfirmasi pairing di perangkat guardian.</li>
          </ol>
        </div>
        <button type="button" className="green-btn" onClick={pairNow} disabled={pairing === "loading"}>
          {pairing === "loading" ? "Pairing..." : "Pair Now"} <span>→</span>
          <small>Hubungkan dengan perangkat guardian</small>
        </button>
      </section>

      <section className="setup-panel">
        <h2>2. Fitur Perlindungan</h2>
        <FeatureRow icon="📍" title="Separation Alert" text="Dapatkan notifikasi jika pengguna keluar dari safe zone." checked={features.separation} onToggle={() => toggleFeature("separation")} />
        <FeatureRow icon="SOS" title="Tombol SOS" text="Pengguna dapat mengirim sinyal darurat ke guardian." checked={features.sos} onToggle={() => toggleFeature("sos")} />
        <FeatureRow icon="🎯" title="Pelacakan Real-time" text="Pantau lokasi pengguna secara langsung." checked={features.tracking} onToggle={() => toggleFeature("tracking")} />
        <FeatureRow icon="🔔" title="Notifikasi Otomatis" text="Terima notifikasi untuk setiap kejadian penting." checked={features.auto} onToggle={() => toggleFeature("auto")} />
        <div className="summary-card">
          <span className="summary-shield">✓</span>
          <div><b>Safe Zone Aktif</b><small>Radius 500 m</small></div>
          <div><b>1 Guardian Terhubung</b><small>Ayah</small></div>
          <div><b>Perangkat Terpairing</b><small>Sukses</small></div>
        </div>
      </section>

      <InfoCard tone="peach" icon="💡" title="Sistem Anda Siap Melindungi" text="Semua pengaturan telah selesai. Anda akan menerima notifikasi jika terjadi hal yang perlu diwaspadai." />
      <button type="button" className="primary-btn sticky-action" onClick={activateProtection}>🛡 Aktifkan Perlindungan Sekarang <span>→</span></button>
      <HomeIndicator />
    </div>
  );
}

function AppScreens(props: any) {
  const { tab } = props;
  return (
    <div className="screen main-app-screen">
      {tab === "home" && <HomeScreen {...props} />}
      {tab === "monitoring" && <MonitoringScreen {...props} />}
      {tab === "history" && <HistoryScreen {...props} />}
      {tab === "settings" && <SettingsScreen {...props} />}
      <BottomNav active={props.tab} setActive={props.setTab} />
      {props.emergencyOpen && (
        <Modal title="Emergency Alert Terkirim" onClose={() => props.setEmergencyOpen(false)}>
          <p>Lokasi terakhir dikirim ke kontak darurat dan SMS fallback disiapkan.</p>
          <button type="button" className="primary-btn small-action" onClick={() => props.setEmergencyOpen(false)}>Tutup</button>
        </Modal>
      )}
      {props.historyDetail && (
        <Modal title={props.historyDetail.title} onClose={() => props.setHistoryDetail(null)}>
          <p><b>Lokasi:</b> {props.historyDetail.place}</p>
          <p><b>Status:</b> {props.historyDetail.type}</p>
          <p><b>Waktu:</b> {props.historyDetail.time.replace("\n", " ")}</p>
          {props.historyDetail.meta && <p><b>Detail:</b> {props.historyDetail.meta}</p>}
          <button type="button" className="primary-btn small-action" onClick={() => props.setHistoryDetail(null)}>Tutup</button>
        </Modal>
      )}
      {props.historyFilterOpen && (
        <div className="bottom-sheet-mini">
          <b>Filter Aktivitas</b>
          {['Semua Aktivitas', 'Aman', 'Peringatan', 'Bergerak'].map((item) => (
            <button type="button" key={item} onClick={() => { props.setHistoryFilter(item); props.setHistoryFilterOpen(false); }}>
              {item} {props.historyFilter === item ? '✓' : ''}
            </button>
          ))}
        </div>
      )}
      {props.contactOpen && (
        <Modal title="Tambah Kontak Darurat" onClose={() => props.setContactOpen(false)}>
          <MiniField label="Nama Kontak" value="Kakak" />
          <MiniField label="Nomor Telepon" value="+62 821 1111 2222" />
          <button type="button" className="primary-btn small-action" onClick={() => { props.setContactOpen(false); props.showToast('Kontak darurat ditambahkan.'); }}>Simpan Kontak</button>
        </Modal>
      )}
    </div>
  );
}

function HomeScreen({ setEmergencyOpen, emergencyPressed, setEmergencyPressed }: any) {
  function triggerEmergency() {
    setEmergencyPressed(true);
    setEmergencyOpen(true);
    window.setTimeout(() => setEmergencyPressed(false), 650);
  }
  return (
    <div className="main-content home-content">
      <header className="home-hero">
        <div className="hero-arc">
          <Logo />
          <div className="badge-row">
            <span className="badge green"><i />Connected</span>
            <span className="badge blue"><i />GPS Active</span>
          </div>
        </div>
      </header>
      <MockMap variant="home" />
      <button type="button" className={`emergency-btn ${emergencyPressed ? "shake" : ""}`} onClick={triggerEmergency}>
        <strong>EMERGENCY</strong>
        <span>Tap to Alert</span>
      </button>
      <section className="home-sheet">
        <Stat icon="📍" title="Location Updated" value="Just now" />
        <Stat icon="🟢" title="Connection" value="Online" />
        <Stat icon="▥" title="Device Battery" value="87% Charged" />
        <Stat icon="✉" title="SMS Fallback" value="+62 000 1111 3333" />
      </section>
    </div>
  );
}

function MonitoringScreen({ showToast }: any) {
  return (
    <div className="main-content monitoring-content">
      <MainHeader title="Live Monitoring" centered />
      <div className="monitor-badges">
        <span><i className="red-dot" />Live</span>
        <span className="online-pill">Online</span>
        <span>Updated 15s ago</span>
      </div>
      <MockMap variant="monitoring" />
      <section className="monitor-sheet">
        <div className="handle" />
        <div className="good-card"><span>✓</span><div><b>All Good!</b><p>User berada dalam Safe Zone</p></div></div>
        <div className="info-grid">
          <Stat icon="📍" title="Current Location" value="Jl. Melati No. 12 Kota Bandung" />
          <Stat icon="♧" title="Distance from Home" value="2.3 km" />
          <Stat icon="ℹ" title="Status" value="Berjalan 3.2 km/h" />
          <Stat icon="◴" title="Last Update" value="15 detik yang lalu" />
          <Stat icon="▥" title="Device Battery" value="87%" />
          <Stat icon="◎" title="GPS Accuracy" value="Tinggi" />
        </div>
        <div className="separation-card"><div><b>Separation Alert Aktif</b><p>Kamu akan mendapat notifikasi jika perangkat meninggalkan safe zone</p></div><strong>500 m</strong><span>›</span></div>
        <div className="action-grid">
          <button type="button" className="blue-action" onClick={() => showToast("Memanggil user...")}>📞<b>Call User</b></button>
          <button type="button" onClick={() => showToast("Alert dikirim ke guardian.")}>🚨<b>Send Alert</b></button>
          <button type="button" onClick={() => showToast("Link lokasi real-time disalin.")}>📍<b>Share Location</b></button>
        </div>
      </section>
    </div>
  );
}

function HistoryScreen({ historyFilter, setHistoryFilterOpen, setHistoryDetail }: any) {
  const filtered = timeline.filter((item) => historyFilter === "Semua Aktivitas" || item.type === historyFilter);
  return (
    <div className="main-content history-content">
      <MainHeader title="Riwayat" />
      <div className="history-controls">
        <button type="button" className="select-chip">{historyFilter}⌄</button>
        <button type="button" className="filter-btn" onClick={() => setHistoryFilterOpen(true)}>▽ Filter</button>
      </div>
      <section className="summary-wide">
        <Stat icon="✓" title="Aman" value="3x Masuk Safe Zone" />
        <Stat icon="⚠" title="Peringatan" value="1x Keluar Safe Zone" />
        <Stat icon="📍" title="Jarak Terjauh" value="2.3 km dari Home" />
      </section>
      <DateDivider text="Hari ini" />
      <div className="timeline">
        {filtered.map((item) => (
          <button type="button" key={`${item.time}-${item.title}`} className={`timeline-item ${item.type.toLowerCase()}`} onClick={() => setHistoryDetail(item)}>
            <time>{item.time}</time>
            <span className="timeline-dot">{item.type === "Peringatan" ? "⚠" : item.type === "Bergerak" ? "🚶" : "✓"}</span>
            <div className="timeline-card">
              <div>
                <b>{item.title}</b>
                <p>{item.place}</p>
                <span>{item.type}</span>
              </div>
              <MiniMapCard />
              {item.meta && <strong>{item.meta}</strong>}
              <i>›</i>
            </div>
          </button>
        ))}
      </div>
      <DateDivider text="Kemarin, 24 Mei 2025" />
      <div className="simple-card"><b>Ringkasan Hari</b><p>Semua aktivitas aman</p><button type="button">Lihat aktivitas⌄</button></div>
      <div className="insight-card"><span>↗</span><div><b>Insight Mingguan</b><p>0 notifikasi peringatan dikirimkan minggu ini. Rata-rata perjalanan harian: 5 km</p></div><button type="button">Lihat Detail ›</button></div>
    </div>
  );
}

function SettingsScreen({ safeRadius, setSafeRadius, settings, setSettings, setContactOpen, showToast, logout }: any) {
  return (
    <div className="main-content settings-content">
      <MainHeader title="Pengaturan" />

      <section className="settings-card emergency-contacts">
        <div className="settings-title"><span>👥</span><div><b>Kontak Darurat</b><p>Orang yang akan menerima alert darurat</p></div><button type="button">Kelola ›</button></div>
        <Contact name="Mama" phone="+62 812 3456 7890" main online color="pink" />
        <Contact name="Papa" phone="+62 812 9876 5432" online color="blue" />
        <Contact name="Kakak" phone="+62 821 1111 2222" color="yellow" />
        <button type="button" className="outline-red" onClick={() => setContactOpen(true)}>＋ Tambahkan Kontak Darurat</button>
        <div className="tiny-note">🛡 Minimal 1 kontak utama disarankan untuk keamanan optimal.</div>
      </section>

      <section className="settings-card security-settings">
        <div className="settings-title"><span>🛡</span><div><b>Pengaturan Keamanan</b></div></div>
        <div className="radius-setting">
          <div><b>Radius Safe Zone</b><p>Atur batas area aman di sekitar lokasi</p></div><strong>{safeRadius} m ›</strong>
          <input className="range blue" type="range" min="100" max="1000" step="50" value={safeRadius} onChange={(event) => setSafeRadius(Number(event.target.value))} />
        </div>
        <SettingSwitch icon="💜" title="Separation Alert" text="Berikan peringatan saat perangkat menjauh" checked={settings.separation} onToggle={() => setSettings({ ...settings, separation: !settings.separation })} recommended />
        <SettingSwitch icon="☎" title="Auto Emergency Call (Fallback)" text="Otomatis hubungi kontak utama jika tidak merespons" checked={settings.fallback} onToggle={() => setSettings({ ...settings, fallback: !settings.fallback })} />
        <SettingSwitch icon="🔋" title="Mode Hemat Daya" text="Perpanjang masa pakai baterai perangkat" checked={settings.power} onToggle={() => setSettings({ ...settings, power: !settings.power })} />
      </section>

      <section className="settings-card device-card">
        <div className="settings-title"><span>▯</span><div><b>Perangkat</b><p>Kelola perangkat yang terhubung</p></div></div>
        <div className="device-row"><span className="device-icon">▯✓</span><div><b>Warning Capsule</b><p>Terakhir terhubung: Hari ini, 09:41 WIB</p></div><strong>87% 🔋 ›</strong></div>
        <button type="button" className="pair-device" onClick={() => showToast("Mencari perangkat di sekitar...")}>▣ <span>Pasangkan Perangkat Baru</span> <i>›</i></button>
      </section>
      <button type="button" className="logout-btn" onClick={logout}>⇲ Keluar dari Akun</button>
    </div>
  );
}

function MainHeader({ title, centered = false }: { title: string; centered?: boolean }) {
  return <header className={`main-header ${centered ? "centered" : ""}`}><h1>{title}</h1></header>;
}

function BottomNav({ active, setActive }: { active: MainTab; setActive: (tab: MainTab) => void }) {
  return (
    <nav className="bottom-nav" aria-label="Navigasi utama">
      {tabs.map((item) => (
        <button type="button" key={item.key} className={active === item.key ? "active" : ""} onClick={() => setActive(item.key)}>
          <span>{item.icon}</span>
          <small>{item.label}</small>
        </button>
      ))}
    </nav>
  );
}

function MockMap({ variant, safeSize = 225 }: { variant: "home" | "monitoring" | "safezone"; safeSize?: number }) {
  const isSafe = variant === "safezone";
  const safeStyle = { "--safe-size": `${safeSize}px` } as React.CSSProperties;
  return (
    <section className={`mock-map map-${variant}`}>
      <div className="map-base">
        <span className="river" />
        <span className="park park-a" />
        <span className="park park-b" />
        {["Jl. Merdeka", "Jl. Anggrek", "Jl. Damai", "Jl. Kenanga", "Jl. Krebiti", "Jl. Melati"].map((road, index) => (
          <i key={road} className={`road-label road-label-${index}`}>{road}</i>
        ))}
        <i className="poi poi-food">🍴 Bunda Kitchen</i>
        <i className="poi poi-park">● Taman Kota</i>
        <i className="poi poi-school">▣ SDN 02 Harapan</i>
        <i className="poi poi-market">🛒 Minimarket</i>
        {variant === "monitoring" && <span className="route-line" />}
        <span className="safe-circle" style={safeStyle} />
        {variant === "home" && <><span className="map-bubble">You are here</span><span className="map-pin red">⌖</span></>}
        {variant === "monitoring" && <><span className="map-bubble">You are here<br /><small>15s ago</small></span><span className="map-pin blue-pin">●</span><span className="within-badge">🛡 Within Safe Zone</span></>}
        {isSafe && <SafeMapControls />}
      </div>
    </section>
  );
}

function SafeMapControls() {
  return (
    <>
      <div className="location-pill">📍 Jl. Melati No. 12, Kota Bandung <span>✎</span></div>
      <button type="button" className="target-btn">⌾</button>
      <button type="button" className="map-control up">⌃</button>
      <button type="button" className="map-control left">‹</button>
      <button type="button" className="map-control right">›</button>
      <button type="button" className="map-control down">⌄</button>
      <span className="home-marker">⌂</span>
      <span className="safe-label">Lokasi Aman</span>
    </>
  );
}

function Segmented({ items, active, onChange, icons }: { items: string[]; active: string; onChange: (item: any) => void; icons?: string[] }) {
  return (
    <div className="segmented">
      {items.map((item, index) => (
        <button type="button" key={item} className={active === item ? "active" : ""} onClick={() => onChange(item)}>
          {icons && <span>{icons[index]}</span>} {item}
        </button>
      ))}
    </div>
  );
}

function MiniField({ label, value, success = false, icon }: { label: string; value: string; success?: boolean; icon?: string }) {
  return (
    <div className="mini-field">
      {icon && <span className="mini-icon">{icon}</span>}
      <div>
        <label>{label}</label>
        <strong>{value}</strong>
      </div>
      {success && <span className="check">✓</span>}
    </div>
  );
}

function InfoCard({ tone, icon, title, text }: { tone: "peach" | "green" | "blue"; icon: string; title: string; text: string }) {
  return (
    <div className={`info-card ${tone}`}>
      <span>{icon}</span>
      <div>
        <b>{title}</b>
        <p>{text}</p>
      </div>
    </div>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return <button type="button" className={`toggle ${checked ? "on" : ""}`} onClick={onChange} aria-pressed={checked}><span /></button>;
}

function Permission({ icon, title, text }: { icon: string; title: string; text: string }) {
  return <div><span>{icon}</span><b>{title}</b><p>{text}</p></div>;
}

function FeatureRow({ icon, title, text, checked, onToggle }: { icon: string; title: string; text: string; checked: boolean; onToggle: () => void }) {
  return (
    <div className="feature-row">
      <span className="feature-icon">{icon}</span>
      <div><b>{title}</b><p>{text}</p></div>
      <Toggle checked={checked} onChange={onToggle} />
    </div>
  );
}

function Stat({ icon, title, value }: { icon: string; title: string; value: string }) {
  const parts = value.split(" ");
  return (
    <div className="stat">
      <span>{icon}</span>
      <div>
        <p>{title}</p>
        <b>{parts.length > 4 ? value : value}</b>
      </div>
    </div>
  );
}

function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <button type="button" className="modal-close" onClick={onClose}>×</button>
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  );
}

function DateDivider({ text }: { text: string }) {
  return <div className="date-divider"><span /> {text} <span /></div>;
}

function MiniMapCard() {
  return <span className="mini-map"><i /><b /></span>;
}

function Contact({ name, phone, main = false, online = false, color }: { name: string; phone: string; main?: boolean; online?: boolean; color: string }) {
  return (
    <div className="contact-row">
      <span className={`contact-avatar ${color}`}>{name[0]}</span>
      <div><b>{name}</b><p>☎ {phone}</p></div>
      {main && <span className="badge-green">Utama</span>}
      <span className={online ? "online" : "offline"}>{online ? "● Online" : "● Offline"}</span>
      <i>›</i>
    </div>
  );
}

function SettingSwitch({ icon, title, text, checked, onToggle, recommended = false }: { icon: string; title: string; text: string; checked: boolean; onToggle: () => void; recommended?: boolean }) {
  return (
    <div className="setting-switch">
      <span className="round-icon lavender">{icon}</span>
      <div><b>{title}</b><p>{text}</p>{recommended && <small>🛡 Direkomendasikan <em>Mencegah risiko kehilangan atau situasi berbahaya.</em></small>}</div>
      <Toggle checked={checked} onChange={onToggle} />
    </div>
  );
}

function HomeIndicator() {
  return <div className="home-indicator" aria-hidden="true" />;
}
