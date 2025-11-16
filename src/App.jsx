import React, { useEffect, useState } from "react";

const PRICING_PLANS = [
  {
    name: "Starter",
    description: "For individuals trying MemoraX for daily use.",
    monthly: "₹0",
    yearly: "₹0",
    badge: "",
    popular: false,
    features: [
      "Up to 50 reminders / month",
      "5 active lists",
      "Basic voice-note extraction",
      "Single calendar connection",
    ],
    cta: "Start free",
    variant: "outline",
  },
  {
    name: "Pro",
    description: "For power users, students, managers & founders.",
    monthly: "₹249",
    yearly: "₹2490",
    badge: "Most popular",
    popular: true,
    features: [
      "Unlimited reminders & lists",
      "Advanced voice transcription & summaries",
      "Multi-calendar sync + daily agenda",
      "Remind contacts & groups",
      "Priority support",
    ],
    cta: "Upgrade to Pro",
    variant: "solid",
  },
  {
    name: "Teams",
    description: "For teams that coordinate work over WhatsApp.",
    monthly: "₹799",
    yearly: "₹7990",
    badge: "",
    popular: false,
    features: [
      "Shared lists & projects",
      "Role-based access & approvals",
      "Team performance insights",
      "Dedicated success manager",
    ],
    cta: "Talk to us",
    variant: "outline",
  },
];

const FAQ_ITEMS = [
  {
    question: "Do I have to install a new app?",
    answer:
      "No. MemoraX works entirely inside WhatsApp. You just add a contact and start chatting. Nothing new to download or learn.",
  },
  {
    question: "Is my data private and secure?",
    answer:
      "All reminders, lists and events are encrypted in transit. You can delete your data anytime by typing “delete my account” in the chat and we’ll wipe everything associated with your number.",
  },
  {
    question: "Can I use it for my team or family?",
    answer:
      "Yes. You can create shared lists, assign reminders to other contacts and even run team stand-up workflows directly inside groups.",
  },
  {
    question: "What if I stop paying?",
    answer:
      "Your data stays safe. You simply fall back to Starter limits, with a reduced reminder quota and fewer active lists.",
  },
];

const WHATSAPP_LINK =
  "https://wa.me/919999999999?text=Hi%20MemoraX%2C%20I%20want%20to%20join!";

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [yearly, setYearly] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  // Scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const targets = document.querySelectorAll(".fade-in-up");
    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Close mobile nav on link click
  const handleNavClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  return (
    <div className="page">
      {/* Background blobs */}
      <div className="background-blobs" aria-hidden="true">
        <div className="blob blob-left"></div>
        <div className="blob blob-right"></div>
      </div>

      {/* HEADER */}
      <header className="site-header">
        <div className="container header-inner">
          <div className="logo-group">
            <div className="logo-icon">M</div>
            <div className="logo-text">
              <p className="logo-title">MemoraX</p>
              <p className="logo-subtitle">WhatsApp Memory Assistant</p>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="nav-desktop">
            <button onClick={() => handleNavClick("features")}>Features</button>
            <button onClick={() => handleNavClick("how-it-works")}>
              How it works
            </button>
            <button onClick={() => handleNavClick("use-cases")}>
              Use cases
            </button>
            <button onClick={() => handleNavClick("pricing")}>Pricing</button>
            <button onClick={() => handleNavClick("faq")}>FAQ</button>
          </nav>

          <div className="nav-actions">
            <button
              className="nav-link"
              onClick={() => handleNavClick("contact")}
            >
              Contact
            </button>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
              <button className="btn btn-primary">Try on WhatsApp</button>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            id="mobile-menu-button"
            className="mobile-menu-button"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className="sr-only">Toggle navigation</span>
            {!mobileOpen ? (
              <svg
                id="icon-menu"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="icon"
              >
                <path
                  d="M4 6h16M4 12h16M4 18h16"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg
                id="icon-close"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="icon"
              >
                <path
                  d="M6 6l12 12M18 6l-12 12"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <nav id="mobile-menu" className="nav-mobile">
            <button onClick={() => handleNavClick("features")}>Features</button>
            <button onClick={() => handleNavClick("how-it-works")}>
              How it works
            </button>
            <button onClick={() => handleNavClick("use-cases")}>
              Use cases
            </button>
            <button onClick={() => handleNavClick("pricing")}>Pricing</button>
            <button onClick={() => handleNavClick("faq")}>FAQ</button>
            <button onClick={() => handleNavClick("contact")}>Contact</button>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
              <button className="btn btn-primary full-width">
                Try on WhatsApp
              </button>
            </a>
          </nav>
        )}
      </header>

      {/* MAIN */}
      <main className="site-main">
        {/* HERO */}
        <section id="hero" className="hero container">
          <div className="hero-left fade-in-up">
            <div className="hero-badge">
              <span className="badge-dot">●</span>
              Runs entirely inside WhatsApp
            </div>

            <div className="hero-text">
              <h1>
                The WhatsApp contact that{" "}
                <span className="accent">remembers everything</span> you can't.
              </h1>
              <p>
                MemoraX turns your chats, voice notes, and calendars into a
                second brain. Drop anything in WhatsApp – get smart reminders,
                lists, and follow-ups without opening another app.
              </p>
            </div>

            <div className="hero-actions">
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                <button className="btn btn-primary">
                  Start in WhatsApp
                  <span className="btn-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="icon-small"
                    >
                      <path
                        d="M5 12h14M13 5l7 7-7 7"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>
              </a>
              <button
                className="btn btn-secondary"
                onClick={() => handleNavClick("how-it-works")}
              >
                See how it works
              </button>
            </div>

            <div className="hero-stats">
              <div className="stat">
                <span className="stat-icon">⏰</span>
                <div>
                  <p className="stat-title">3+ hours saved / week</p>
                  <p className="stat-subtitle">
                    Let reminders handle follow-ups.
                  </p>
                </div>
              </div>
              <div className="stat">
                <span className="stat-icon">📅</span>
                <div>
                  <p className="stat-title">Calendar in one chat</p>
                  <p className="stat-subtitle">
                    Sync tasks with your calendar.
                  </p>
                </div>
              </div>
              <div className="stat">
                <span className="stat-icon">🎙️</span>
                <div>
                  <p className="stat-title">Voice → tasks</p>
                  <p className="stat-subtitle">
                    Turn audio into actionable todos.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Phone mockup */}
          <div className="hero-right fade-in-up">
            <div className="phone">
              <div className="phone-earpiece"></div>
              <div className="phone-screen">
                <div className="chat-header">
                  <div className="chat-avatar">MX</div>
                  <div>
                    <p className="chat-title">MemoraX</p>
                    <p className="chat-status">online · AI assistant</p>
                  </div>
                </div>

                <div className="chat-messages">
                  <div className="chat-row left">
                    <div className="chat-bubble bubble-left">
                      Hey, remind me to pay my internet bill this Friday at 7
                      pm.
                    </div>
                  </div>
                  <div className="chat-row right">
                    <div className="chat-bubble bubble-right">
                      Got it! I’ll remind you this Friday at 7 pm on WhatsApp. 💡
                    </div>
                  </div>
                  <div className="chat-row left">
                    <div className="chat-bubble bubble-left">
                      Also create a grocery list for tomorrow.
                    </div>
                  </div>
                  <div className="chat-row right">
                    <div className="chat-bubble bubble-right">
                      Added a new list “Groceries” and set a reminder for
                      tomorrow 6 pm. ✅
                    </div>
                  </div>
                </div>

                <div className="chat-input">
                  <span className="chat-input-icon">➕</span>
                  <span className="chat-input-placeholder">
                    Type a message
                  </span>
                  <span className="chat-input-icon">🎙️</span>
                </div>
              </div>
            </div>
            <p className="phone-caption">
              Visual mockup. Actual WhatsApp experience uses your real number.
            </p>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="section container fade-in-up">
          <div className="section-header">
            <div>
              <h2>Superpowers inside a normal WhatsApp chat.</h2>
              <p>
                MemoraX stitches your reminders, lists, and calendars into one
                conversational interface you already use every day.
              </p>
            </div>
            <p className="section-tagline">
              No new apps · No sign-ups · Just chat like you always do
            </p>
          </div>

          <div className="grid features-grid">
            <article className="card">
              <div className="card-icon">🔔</div>
              <h3>Smart, recurring reminders</h3>
              <p>
                “Every Monday at 8 am”, “on the 1st of every month”, or “in 2
                hours” – MemoraX understands natural language and sets it up.
              </p>
              <ul className="card-list">
                <li>One-time & recurring</li>
                <li>Snooze & follow-up</li>
                <li>Remind others in your contacts</li>
              </ul>
            </article>

            <article className="card">
              <div className="card-icon">📝</div>
              <h3>Lists that never get lost</h3>
              <p>
                Create todo, shopping, or project lists by simply messaging.
                MemoraX keeps them organized and searchable.
              </p>
              <ul className="card-list">
                <li>Pin important lists</li>
                <li>Share lists with friends</li>
                <li>Check-off items in chat</li>
              </ul>
            </article>

            <article className="card">
              <div className="card-icon">🎙️</div>
              <h3>Voice notes → clear tasks</h3>
              <p>
                Talk like you think. MemoraX turns messy voice notes into clean,
                actionable tasks and reminders.
              </p>
              <ul className="card-list">
                <li>Auto-transcription</li>
                <li>Summaries for long notes</li>
                <li>Suggested follow-up reminders</li>
              </ul>
            </article>

            <article className="card">
              <div className="card-icon">📅</div>
              <h3>Calendar in one place</h3>
              <p>
                Connect your calendar (Google, Outlook etc.) and manage events
                without leaving WhatsApp.
              </p>
              <ul className="card-list">
                <li>Create & move events</li>
                <li>Get daily summaries</li>
                <li>Time-zone aware reminders</li>
              </ul>
            </article>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="section container fade-in-up">
          <div className="section-header">
            <div>
              <h2>From idea to action in three simple steps.</h2>
              <p>
                No dashboards, no complex UI. Just chat. MemoraX does the heavy
                lifting behind the scenes.
              </p>
            </div>
            <p className="section-tagline">
              Works on Android, iOS, and Web WhatsApp
            </p>
          </div>

          <ol className="grid steps-grid">
            <li className="card step-card">
              <div className="step-number">1</div>
              <h3>Add MemoraX</h3>
              <p>
                Tap “Try on WhatsApp” and save the contact. Say “hi” to activate
                your AI assistant.
              </p>
              <p className="step-example">
                Example: “Hi, remind me to drink water every 2 hours.”
              </p>
            </li>
            <li className="card step-card">
              <div className="step-number">2</div>
              <h3>Chat naturally</h3>
              <p>
                Ask MemoraX in plain language. It understands time, people,
                lists, and follow-ups.
              </p>
              <p className="step-example">
                Example: “Remind my brother about exam fees on Sunday at 9 am.”
              </p>
            </li>
            <li className="card step-card">
              <div className="step-number">3</div>
              <h3>Get proactive nudges</h3>
              <p>
                Receive smart reminders, daily plans and summaries right inside
                the chat. No extra apps required.
              </p>
              <p className="step-example">
                Example: “Send me a daily summary at 8 am.”
              </p>
            </li>
          </ol>
        </section>

        {/* USE CASES */}
        <section id="use-cases" className="section container fade-in-up">
          <div className="section-header">
            <div>
              <h2>Built for real life, not just productivity nerds.</h2>
              <p>
                Whether you’re a student, founder, or busy parent, MemoraX
                adapts to your workflow – not the other way around.
              </p>
            </div>
          </div>

          <div className="grid usecases-grid">
            <article className="card usecase-card">
              <div>
                <p className="pill pill-emerald">Students</p>
                <h3>Never miss exams, fees, or assignments.</h3>
                <p>
                  Turn your class groups and messages into reminders and todo
                  lists in one tap.
                </p>
              </div>
              <ul className="card-list subtle">
                <li>Exam & assignment reminders</li>
                <li>Project task lists with friends</li>
                <li>Timetable & daily plan summaries</li>
              </ul>
            </article>

            <article className="card usecase-card">
              <div>
                <p className="pill pill-cyan">Professionals</p>
                <h3>Close loops with clients & teammates.</h3>
                <p>
                  Follow-up reminders, meeting prep, and summaries land right
                  inside your primary chat app.
                </p>
              </div>
              <ul className="card-list subtle">
                <li>Follow-up until task done</li>
                <li>Daily agenda from calendar</li>
                <li>Voice notes → meeting notes</li>
              </ul>
            </article>

            <article className="card usecase-card">
              <div>
                <p className="pill pill-fuchsia">Personal life</p>
                <h3>Remember birthdays, bills & tiny details.</h3>
                <p>
                  From rent payments to anniversaries – offload mental load to
                  an assistant that never forgets.
                </p>
              </div>
              <ul className="card-list subtle">
                <li>Bills & subscription tracking</li>
                <li>Gift ideas & wishlists</li>
                <li>Family & health reminders</li>
              </ul>
            </article>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="section container fade-in-up">
          <div className="pricing-header">
            <div>
              <h2>Simple pricing that grows with you.</h2>
              <p>
                Start free, upgrade only when MemoraX becomes your daily habit.
              </p>
            </div>

            <div className="billing-toggle">
              <span
                className={
                  !yearly
                    ? "billing-label billing-label-active"
                    : "billing-label"
                }
              >
                Monthly
              </span>
              <button
                className="billing-switch"
                onClick={() => setYearly((prev) => !prev)}
              >
                <span
                  className={
                    yearly ? "billing-knob billing-knob-right" : "billing-knob"
                  }
                />
              </button>
              <span
                className={
                  yearly
                    ? "billing-label billing-label-active"
                    : "billing-label"
                }
              >
                Yearly
                <span className="billing-pill">2 months free</span>
              </span>
            </div>
          </div>

          <div className="grid pricing-grid">
            {PRICING_PLANS.map((plan) => (
              <article
                key={plan.name}
                className={
                  "card pricing-card" +
                  (plan.popular ? " pricing-card-popular" : "")
                }
              >
                <div>
                  <div className="pricing-card-header">
                    <h3>{plan.name}</h3>
                    {plan.badge && <span className="pricing-badge">{plan.badge}</span>}
                  </div>
                  <p className="pricing-description">{plan.description}</p>
                  <p className="pricing-price">
                    {yearly ? plan.yearly : plan.monthly}
                    <span className="pricing-per">
                      {plan.monthly === "₹0"
                        ? " / forever"
                        : yearly
                        ? " / year"
                        : " / month"}
                    </span>
                  </p>
                  <ul className="card-list">
                    {plan.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
                <button
                  className={
                    plan.variant === "solid"
                      ? "btn btn-primary full-width"
                      : "btn btn-outline full-width"
                  }
                >
                  {plan.cta}
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section container fade-in-up">
          <div className="section-header">
            <div>
              <h2>Answers to common questions.</h2>
              <p>
                Still unsure? Here are the things people usually ask before
                using MemoraX every day.
              </p>
            </div>
          </div>

          <div className="faq-list">
            {FAQ_ITEMS.map((item, index) => {
              const open = openFaqIndex === index;
              return (
                <div key={item.question} className="faq-item card">
                  <button
                    className="faq-trigger"
                    onClick={() =>
                      setOpenFaqIndex(open ? null : index)
                    }
                  >
                    <span>{item.question}</span>
                    <svg
                      className={
                        "faq-icon" + (open ? " faq-icon-open" : "")
                      }
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M6 9l6 6 6-6"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        fill="none"
                      />
                    </svg>
                  </button>
                  {open && (
                    <div className="faq-content">
                      <p>{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA / CONTACT */}
        <section
          id="contact"
          className="section container fade-in-up contact-section"
        >
          <div className="contact-inner">
            <div>
              <h2>Ready to give your brain a break?</h2>
              <p>
                Add MemoraX to WhatsApp, use it for a week, and notice how many
                “oh no, I forgot” moments simply disappear.
              </p>
            </div>
            <div className="contact-actions">
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                <button className="btn btn-primary full-width contact-btn">
                  Open in WhatsApp <span className="contact-emoji">💬</span>
                </button>
              </a>
              <p className="contact-note">
                Prefer email? Write to{" "}
                <a href="mailto:hello@memorax.app">hello@memorax.app</a> and
                we’ll help you onboard your team.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© 2025 MemoraX. Built for people who can’t do it all.</p>
          <div className="footer-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Security</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
