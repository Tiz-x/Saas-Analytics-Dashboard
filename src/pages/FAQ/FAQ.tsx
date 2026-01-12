import React, { useState, useMemo } from "react";
import "./faq.css";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

interface Category {
  id: string;
  name: string;
  icon: React.ReactElement;
}

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  // Categories
  const categories: Category[] = [
    {
      id: "all",
      name: "All Questions",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
        </svg>
      ),
    },
    {
      id: "getting-started",
      name: "Getting Started",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      ),
    },
    {
      id: "billing",
      name: "Billing & Plans",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
          <line x1="1" y1="10" x2="23" y2="10" />
        </svg>
      ),
    },
    {
      id: "features",
      name: "Features",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
    },
    {
      id: "security",
      name: "Security & Privacy",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
    },
    {
      id: "technical",
      name: "Technical",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
    },
  ];

  // FAQ Data
  const faqData: FAQItem[] = [
    {
      id: "1",
      question: "How do I get started with the platform?",
      answer:
        "Getting started is easy! Simply sign up for an account, verify your email, and you'll be guided through our onboarding process. You can start with our free plan and upgrade anytime as your needs grow.",
      category: "getting-started",
    },
    {
      id: "2",
      question: "What features are included in the free plan?",
      answer:
        "Our free plan includes access to the core dashboard, basic analytics, up to 3 team members, 5GB storage, and community support. It's perfect for small teams or individuals just getting started.",
      category: "getting-started",
    },
    {
      id: "3",
      question: "Can I upgrade or downgrade my plan at any time?",
      answer:
        "Yes! You can upgrade or downgrade your plan at any time from the Billing section in your settings. Changes take effect immediately, and we'll prorate any charges or credits accordingly.",
      category: "billing",
    },
    {
      id: "4",
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards (Visa, Mastercard, American Express, Discover), PayPal, and for enterprise customers, we also offer invoice payments and wire transfers.",
      category: "billing",
    },
    {
      id: "5",
      question: "Is there a refund policy?",
      answer:
        "Yes, we offer a 30-day money-back guarantee for all paid plans. If you're not satisfied within the first 30 days, contact our support team for a full refund. No questions asked.",
      category: "billing",
    },
    {
      id: "6",
      question: "How does real-time analytics work?",
      answer:
        "Our real-time analytics engine processes your data instantly and updates your dashboard within seconds. You can track key metrics, user behavior, and performance indicators as they happen, enabling you to make data-driven decisions quickly.",
      category: "features",
    },
    {
      id: "7",
      question: "Can I integrate with other tools?",
      answer:
        "Absolutely! We offer integrations with over 50+ popular tools including Slack, Google Workspace, Microsoft Teams, Salesforce, HubSpot, and more. You can also use our REST API to build custom integrations.",
      category: "features",
    },
    {
      id: "8",
      question: "How many team members can I add?",
      answer:
        "The number of team members depends on your plan. Free plan allows 3 members, Pro plan allows 10 members, and Enterprise plan offers unlimited team members with advanced role management.",
      category: "features",
    },
    {
      id: "9",
      question: "Is my data secure?",
      answer:
        "Security is our top priority. We use bank-level 256-bit SSL encryption for all data transmission, store data in SOC 2 Type II certified data centers, and perform regular security audits. Your data is encrypted both in transit and at rest.",
      category: "security",
    },
    {
      id: "10",
      question: "Do you comply with GDPR and other privacy regulations?",
      answer:
        "Yes, we are fully compliant with GDPR, CCPA, and other major data protection regulations. We provide data processing agreements, allow data exports, and honor deletion requests promptly.",
      category: "security",
    },
    {
      id: "11",
      question: "Where is my data stored?",
      answer:
        "Your data is stored in secure, redundant data centers located in the US, EU, or Asia-Pacific region depending on your account settings. You can choose your preferred region during signup for data residency compliance.",
      category: "security",
    },
    {
      id: "12",
      question: "What is your uptime guarantee?",
      answer:
        "We guarantee 99.9% uptime for all paid plans, backed by our Service Level Agreement (SLA). We have redundant systems and automated failover to ensure your data is always accessible.",
      category: "technical",
    },
    {
      id: "13",
      question: "How do I use the API?",
      answer:
        "Our RESTful API is well-documented and easy to use. Visit our Developer Portal for comprehensive documentation, code examples, and SDKs in multiple languages including JavaScript, Python, Ruby, and PHP.",
      category: "technical",
    },
    {
      id: "14",
      question: "What browsers do you support?",
      answer:
        "We support the latest versions of Chrome, Firefox, Safari, and Edge. For the best experience, we recommend using the latest version of Chrome or Firefox.",
      category: "technical",
    },
    {
      id: "15",
      question: "Can I export my data?",
      answer:
        "Yes! You can export your data at any time in multiple formats including CSV, JSON, and Excel. Go to Settings > Data Export to download your complete dataset.",
      category: "technical",
    },
  ];

  // Filter FAQs based on search and category
  const filteredFAQs = useMemo(() => {
    let filtered = faqData;

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((faq) => faq.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (faq) =>
          faq.question.toLowerCase().includes(query) ||
          faq.answer.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [searchQuery, selectedCategory]);

  // Group FAQs by category
  const groupedFAQs = useMemo(() => {
    const groups: { [key: string]: FAQItem[] } = {};

    filteredFAQs.forEach((faq) => {
      if (!groups[faq.category]) {
        groups[faq.category] = [];
      }
      groups[faq.category].push(faq);
    });

    return groups;
  }, [filteredFAQs]);

  // Toggle FAQ item
  const toggleItem = (id: string) => {
    setOpenItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  // Get category count
  const getCategoryCount = (categoryId: string) => {
    if (categoryId === "all") return faqData.length;
    return faqData.filter((faq) => faq.category === categoryId).length;
  };

  // Get category name
  const getCategoryName = (categoryId: string) => {
    const category = categories.find((cat) => cat.id === categoryId);
    return category?.name || categoryId;
  };

  return (
    <div className="page-container faq-page">
      <div className="page-header">
        <h1>FAQ</h1>
        <p className="page-description">Frequently asked questions</p>
      </div>

      {/* Search Section */}
      <div className="faq-search-section">
        <div className="faq-search-wrapper">
          <svg
            className="faq-search-icon"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            className="faq-search-input"
            placeholder="Search for answers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="page-content">
        <div className="faq-container">
          {/* Categories Sidebar */}
          <aside className="faq-categories">
            <h3 className="faq-categories-title">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
              Categories
            </h3>
            <div className="faq-category-list">
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`faq-category-item ${
                    selectedCategory === category.id ? "active" : ""
                  }`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "var(--space-sm)",
                    }}
                  >
                    {category.icon}
                    {category.name}
                  </span>
                  <span className="faq-category-count">
                    {getCategoryCount(category.id)}
                  </span>
                </button>
              ))}
            </div>
          </aside>

          {/* FAQ Content */}
          <main className="faq-content">
            {filteredFAQs.length === 0 ? (
              <div className="faq-empty-state">
                <svg
                  className="faq-empty-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                  <line x1="11" y1="8" x2="11" y2="12" />
                  <line x1="11" y1="16" x2="11.01" y2="16" />
                </svg>
                <h3 className="faq-empty-title">No results found</h3>
                <p className="faq-empty-text">
                  Try adjusting your search or browse all questions
                </p>
              </div>
            ) : (
              <>
                {selectedCategory === "all" ? (
                  // Show grouped by category
                  Object.entries(groupedFAQs).map(([categoryId, items]) => (
                    <section key={categoryId} className="faq-section">
                      <h2 className="faq-section-header">
                        {categories.find((cat) => cat.id === categoryId)?.icon}
                        {getCategoryName(categoryId)}
                      </h2>
                      <div className="faq-items">
                        {items.map((faq) => (
                          <div
                            key={faq.id}
                            className={`faq-item ${
                              openItems.has(faq.id) ? "open" : ""
                            }`}
                          >
                            <button
                              className="faq-question"
                              onClick={() => toggleItem(faq.id)}
                            >
                              <span className="faq-question-text">
                                {faq.question}
                              </span>
                              <svg
                                className="faq-icon"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                              >
                                <polyline points="6 9 12 15 18 9" />
                              </svg>
                            </button>
                            <div className="faq-answer">
                              <div className="faq-answer-content">
                                <p>{faq.answer}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  ))
                ) : (
                  // Show single category
                  <section className="faq-section">
                    <h2 className="faq-section-header">
                      {
                        categories.find((cat) => cat.id === selectedCategory)
                          ?.icon
                      }
                      {getCategoryName(selectedCategory)}
                    </h2>
                    <div className="faq-items">
                      {filteredFAQs.map((faq) => (
                        <div
                          key={faq.id}
                          className={`faq-item ${
                            openItems.has(faq.id) ? "open" : ""
                          }`}
                        >
                          <button
                            className="faq-question"
                            onClick={() => toggleItem(faq.id)}
                          >
                            <span className="faq-question-text">
                              {faq.question}
                            </span>
                            <svg
                              className="faq-icon"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <polyline points="6 9 12 15 18 9" />
                            </svg>
                          </button>
                          <div className="faq-answer">
                            <div className="faq-answer-content">
                              <p>{faq.answer}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}

            {/* Contact Support Card */}
            <div className="faq-support-card">
              <h3 className="faq-support-title">Still have questions?</h3>
              <p className="faq-support-text">
                Can't find the answer you're looking for? Our support team is
                here to help.
              </p>
              <button className="faq-support-button">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                Contact Support
              </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
