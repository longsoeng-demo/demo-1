import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Flame, Sparkles } from 'lucide-react';
import VesselCard from '../components/VesselCard';
import VesselModal from '../components/VesselModal';
import { CRAFT_PILLARS, KILN_CYCLE, VESSELS } from '../data/studioData';
import { navigateWithTransition } from '../utils/viewTransition';

export default function HomePage() {
  const navigate = useNavigate();
  const [activePillarId, setActivePillarId] = useState(CRAFT_PILLARS[0].id);
  const [inspectedVessel, setInspectedVessel] = useState(null);

  useEffect(() => {
    document.title = 'KŌBŌ — Wood-Fired Ceramics & Tea Pavilion';
  }, []);

  const activePillar =
    CRAFT_PILLARS.find((pillar) => pillar.id === activePillarId) || CRAFT_PILLARS[0];
  const featuredVessels = VESSELS.filter((vessel) => vessel.featured);

  const goTo = (event, path) => {
    event.preventDefault();
    navigateWithTransition(navigate, path);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="hero" aria-labelledby="page-heading">
        <div className="container hero__grid">
          <div>
            <div className="hero__telemetry">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>
                Kiln Cycle #{KILN_CYCLE.cycleNumber} · {KILN_CYCLE.peakTemp} · {KILN_CYCLE.location}
              </span>
            </div>

            <h1 id="page-heading" tabIndex={-1} className="hero__title">
              Quiet vessels shaped by <em>mountain clay</em> and pine flame.
            </h1>

            <p className="hero__lead">
              KŌBŌ is an architectural ceramic atelier and tea pavilion bridging Higashiyama and
              Copenhagen. Four times a year, we open our wood-fired anagama kiln to release small
              numbered editions for daily ritual.
            </p>

            <div className="hero__actions">
              <a
                href="/collection"
                className="btn btn-primary"
                onClick={(e) => goTo(e, '/collection')}
              >
                Explore Firing #{KILN_CYCLE.cycleNumber}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href="/visit"
                className="btn btn-outline"
                onClick={(e) => goTo(e, '/visit')}
              >
                Reserve Tea Pavilion
              </a>
            </div>

            <dl className="hero__stats">
              <div>
                <dt className="hero__stat-label">Peak Firing</dt>
                <dd className="hero__stat-val">{KILN_CYCLE.peakTemp}</dd>
              </div>
              <div>
                <dt className="hero__stat-label">Wood Stoking</dt>
                <dd className="hero__stat-val">{KILN_CYCLE.durationHours} hrs</dd>
              </div>
              <div>
                <dt className="hero__stat-label">Numbered Yield</dt>
                <dd className="hero__stat-val">64 pcs</dd>
              </div>
            </dl>
          </div>

          <div className="hero__visual">
            <div className="hero__frame">
              <img
                className="hero__img"
                src="/images/hero-studio.jpg"
                alt="Sunlit KŌBŌ ceramic studio table featuring handmade wood-fired stoneware tea vessels, ribbed chawan, and a raw clay vase with a dried quince branch"
                width="1408"
                height="768"
                fetchPriority="high"
              />
            </div>
            <div className="hero__caption">
              <span>WINTER ARCHIVE · SHIGARAKI STONEWARE</span>
              <span>EAST STUDIO WINDOW, 08:40 JST</span>
            </div>
          </div>
        </div>
      </section>

      {/* Craft Philosophy & Interactive Material Process */}
      <section className="section section--tinted" aria-labelledby="craft-heading">
        <div className="container process-grid">
          <div className="process-media reveal-on-scroll">
            <div className="process-media__frame">
              <img
                src="/images/craft-kiln.jpg"
                alt="Artisan potter hands gently shaping a ribbed stoneware vessel on a quiet wheel in natural morning light"
                width="896"
                height="1152"
                loading="lazy"
              />
            </div>
            <div className="process-media__note">
              <span className="eyebrow">
                <Flame size={14} aria-hidden="true" /> {KILN_CYCLE.method}
              </span>
              <span className="mono">{KILN_CYCLE.woodSource}</span>
            </div>
          </div>

          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" /> Material Ethos
            </span>
            <h2 id="craft-heading" className="process-heading">
              Three slow transformations between earth and table.
            </h2>
            <p className="process-intro">
              We refuse industrial molds and synthetic stains. Every curve retains the pressure of
              the thrower&apos;s knuckles and the mineral trajectory of seventy-two hours of red
              pine embers.
            </p>

            <div className="pillar-tabs" role="tablist" aria-label="Ceramic craft stages">
              {CRAFT_PILLARS.map((pillar) => (
                <button
                  key={pillar.id}
                  id={`pillar-tab-${pillar.id}`}
                  type="button"
                  role="tab"
                  className="pillar-tab"
                  aria-selected={activePillar.id === pillar.id}
                  aria-controls={`pillar-panel-${pillar.id}`}
                  onClick={() => setActivePillarId(pillar.id)}
                >
                  <span className="mono" style={{ fontSize: '0.72rem', opacity: 0.72 }}>
                    {pillar.number}
                  </span>
                  <span>{pillar.title.split(' ').slice(-1)[0]}</span>
                </button>
              ))}
            </div>

            <div
              id={`pillar-panel-${activePillar.id}`}
              role="tabpanel"
              aria-labelledby={`pillar-tab-${activePillar.id}`}
              className="pillar-panel"
            >
              <span className="eyebrow">Stage {activePillar.number}</span>
              <h3 className="pillar-panel__title" style={{ marginTop: '0.35rem' }}>
                {activePillar.title}
              </h3>
              <p className="pillar-panel__sub">{activePillar.subtitle}</p>
              <p className="pillar-panel__desc">{activePillar.description}</p>

              <dl className="pillar-metrics">
                {activePillar.metrics.map((metric) => (
                  <div className="pillar-metric" key={metric.label}>
                    <dt>{metric.label}</dt>
                    <dd>{metric.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Firing Release */}
      <section className="section" aria-labelledby="featured-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">
                <Sparkles size={13} aria-hidden="true" /> {KILN_CYCLE.season}
              </span>
              <h2 id="featured-heading">Highlights from Firing #{KILN_CYCLE.cycleNumber}</h2>
            </div>
            <a
              href="/collection"
              className="btn btn-outline"
              onClick={(e) => goTo(e, '/collection')}
            >
              View All {VESSELS.length} Editions
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="vessel-grid">
            {featuredVessels.map((vessel) => (
              <VesselCard
                key={vessel.id}
                vessel={vessel}
                onInspect={setInspectedVessel}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Tea Pavilion Teaser */}
      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="pavilion-invite-heading">
        <div className="container">
          <div className="pavilion-teaser reveal-on-scroll">
            <div className="pavilion-teaser__media">
              <img
                src="/images/pavilion-interior.jpg"
                alt="Quiet Kyoto cedar and travertine tea pavilion overlooking a sunlit moss courtyard garden"
                width="1408"
                height="768"
                loading="lazy"
              />
            </div>

            <div className="pavilion-teaser__copy">
              <span className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" /> Higashiyama Pavilion
              </span>
              <h2 id="pavilion-invite-heading">Experience our stoneware in stillness.</h2>
              <p>
                A vessel is only half-finished when it leaves the kiln—the other half is weight,
                warmth, and tea in the hand. Sit at our six-seat travertine counter for morning
                pour-over, stone-milled Uji matcha, or evening Fushimi sake.
              </p>

              <div className="pavilion-teaser__hours">
                <span>KYOTO PAVILION · WED–SUN · 09:30 – 21:00</span>
                <span>BY RESERVATION · MAX 6 GUESTS PER SEATING</span>
              </div>

              <div style={{ marginTop: '1.75rem' }}>
                <a
                  href="/visit"
                  className="btn btn-accent"
                  onClick={(e) => goTo(e, '/visit')}
                >
                  View Tasting Menu &amp; Book
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <VesselModal vessel={inspectedVessel} onClose={() => setInspectedVessel(null)} />
    </>
  );
}
