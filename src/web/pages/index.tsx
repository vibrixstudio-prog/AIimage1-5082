import { useState, useEffect } from "react";

const CATEGORIES = [
  "Adventure",
  "Space",
  "Fantasy",
  "Sports",
  "Animals",
  "Professional",
];

const STEPS = [
  {
    number: "01",
    title: "Choose a Template",
    description: "Browse 500+ professionally designed templates across categories",
  },
  {
    number: "02",
    title: "Upload Your Photo",
    description: "Simply upload a clear photo of yourself",
  },
  {
    number: "03",
    title: "Get Your AI Image",
    description: "Receive your personalized creation in seconds",
  },
];

const PRICING = [
  {
    name: "Free",
    price: "0",
    priceLabel: "Free Forever",
    images: 3,
    perImage: null,
    discount: null,
    badge: null,
    features: ["3 AI Images", "Access to 50+ Templates", "Standard Quality", "Personal Use"],
    cta: "Register Free",
    popular: false,
  },
  {
    name: "Starter",
    price: "11.66",
    priceLabel: "$11.66",
    images: 7,
    perImage: "1.665",
    discount: "30% OFF",
    badge: null,
    features: ["7 AI Images", "Access to 500+ Templates", "HD Quality", "Commercial Use", "Priority Processing"],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro A",
    price: "17.85",
    priceLabel: "$17.85",
    images: 15,
    perImage: "1.190",
    discount: "50% OFF",
    badge: "Most Popular",
    features: ["15 AI Images", "Access to 500+ Templates", "HD Quality", "Commercial Use", "Priority Processing", "Email Support"],
    cta: "Choose Pro A",
    popular: true,
  },
  {
    name: "Pro B",
    price: "28.56",
    priceLabel: "$28.56",
    images: 30,
    perImage: "0.952",
    discount: "60% OFF",
    badge: "Best Value",
    features: ["30 AI Images", "Access to 500+ Templates", "Ultra HD Quality", "Commercial Use", "Priority Processing", "Priority Support"],
    cta: "Choose Pro B",
    popular: false,
  },
];

const FEATURES = [
  {
    icon: "✨",
    title: "High-Quality AI",
    description: "State-of-the-art AI transformation that produces stunning, realistic results",
  },
  {
    icon: "📚",
    title: "500+ Templates",
    description: "Professionally curated templates across every category imaginable",
  },
  {
    icon: "⚡",
    title: "Instant Delivery",
    description: "Get your personalized images in seconds, not hours or days",
  },
  {
    icon: "📜",
    title: "Commercial Rights",
    description: "Full commercial use rights included with all paid packages",
  },
  {
    icon: "📱",
    title: "Social Ready",
    description: "Perfect resolution for Instagram, TikTok, LinkedIn, and more",
  },
  {
    icon: "🎁",
    title: "Gift Perfect",
    description: "Create unique, personalized gifts for friends and family",
  },
];

function Index() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setActiveCategory((prev) => (prev + 1) % CATEGORIES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <img
            src="./vibrix-studio-logo-7VI5TUFpb29Bo2vLh1ecB.png"
            alt="Vibrix Studio"
            className="h-10 md:h-12 object-contain"
          />
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="#templates" className="hover:text-white transition-colors">Templates</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </div>
          <button className="px-5 py-2.5 bg-gradient-to-r from-[#ff6b35] to-[#f72585] rounded-full text-sm font-semibold hover:opacity-90 transition-opacity">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#ff6b35]/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#f72585]/20 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#7c3aed]/10 rounded-full blur-[150px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-white/80">500+ Premium Templates Available</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight">
                Transform Into{" "}
                <span className="bg-gradient-to-r from-[#ff6b35] via-[#f72585] to-[#7c3aed] bg-clip-text text-transparent">
                  Epic AI Scenes
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-white/60 max-w-xl leading-relaxed">
                Turn your photos into breathtaking AI-generated masterpieces. From astronauts to warriors, 
                unleash your imagination with our professional templates.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="group px-8 py-4 bg-gradient-to-r from-[#ff6b35] to-[#f72585] rounded-xl text-lg font-bold hover:shadow-[0_0_40px_rgba(247,37,133,0.4)] transition-all duration-300">
                  Get 3 Free Images
                  <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </button>
                <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl text-lg font-semibold hover:bg-white/10 transition-colors">
                  View Templates
                </button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-black text-white">500+</div>
                  <div className="text-sm text-white/50">Templates</div>
                </div>
                <div className="w-px h-12 bg-white/10" />
                <div className="text-center">
                  <div className="text-3xl font-black text-white">50K+</div>
                  <div className="text-sm text-white/50">Images Created</div>
                </div>
                <div className="w-px h-12 bg-white/10" />
                <div className="text-center">
                  <div className="text-3xl font-black text-white">4.9★</div>
                  <div className="text-sm text-white/50">Rating</div>
                </div>
              </div>
            </div>

            <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#ff6b35]/20 via-[#f72585]/20 to-[#7c3aed]/20 rounded-3xl blur-2xl" />
                <img
                  src="./hero-comparison-R2Iwm3R79fjrQ8yls2LP-.png"
                  alt="AI Transformation Example"
                  className="relative w-full rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#ff6b35]/5 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#ff6b35] font-semibold tracking-wider uppercase text-sm">Simple Process</span>
            <h2 className="text-4xl md:text-5xl font-black mt-4 mb-6">
              How It Works
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Create stunning AI images of yourself in just three simple steps
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              {STEPS.map((step, i) => (
                <div
                  key={step.number}
                  className="group flex gap-6 p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-[#ff6b35]/30 transition-all duration-300"
                >
                  <div className="shrink-0 w-16 h-16 flex items-center justify-center bg-gradient-to-br from-[#ff6b35] to-[#f72585] rounded-xl text-2xl font-black">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-[#ff6b35] transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-white/50">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#7c3aed]/20 to-[#f72585]/20 rounded-3xl blur-2xl" />
              <img
                src="./feature-process-87wT1-bmlQi-1c976QzEn.png"
                alt="AI Generation Process"
                className="relative w-full rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Template Showcase */}
      <section id="templates" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#f72585] font-semibold tracking-wider uppercase text-sm">Explore Possibilities</span>
            <h2 className="text-4xl md:text-5xl font-black mt-4 mb-6">
              <span className="bg-gradient-to-r from-[#ff6b35] to-[#f72585] bg-clip-text text-transparent">500+</span> Templates
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto mb-8">
              From epic adventures to professional portraits, we have a template for every vision
            </p>

            {/* Categories */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {CATEGORIES.map((cat, i) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(i)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === i
                      ? "bg-gradient-to-r from-[#ff6b35] to-[#f72585] text-white"
                      : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="group relative overflow-hidden rounded-3xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
              <img
                src="./template-tiger-VMZxe_czjA9QcYu-yAJie.png"
                alt="Tiger Template"
                className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                <span className="inline-block px-3 py-1 bg-[#ff6b35] rounded-full text-xs font-semibold mb-3">Animals</span>
                <h3 className="text-2xl font-bold">Wild Spirit Collection</h3>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-3xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
              <img
                src="./template-astronaut-LPf9m93nMC78NAyGivhcL.png"
                alt="Astronaut Template"
                className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                <span className="inline-block px-3 py-1 bg-[#7c3aed] rounded-full text-xs font-semibold mb-3">Space</span>
                <h3 className="text-2xl font-bold">Space Explorer Collection</h3>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl text-lg font-semibold hover:bg-white/10 transition-colors">
              Browse All 500+ Templates →
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#7c3aed]/5 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#7c3aed] font-semibold tracking-wider uppercase text-sm">Why Choose Us</span>
            <h2 className="text-4xl md:text-5xl font-black mt-4 mb-6">
              Powerful Features
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Everything you need to create stunning AI-generated images
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-[#7c3aed]/30 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-white/50 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#ff6b35] font-semibold tracking-wider uppercase text-sm">Simple Pricing</span>
            <h2 className="text-4xl md:text-5xl font-black mt-4 mb-6">
              Choose Your Package
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Start free with 3 images, then scale up as you need more
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {PRICING.map((plan) => (
              <div
                key={plan.name}
                className={`relative p-6 rounded-2xl transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-b from-[#f72585]/20 to-[#7c3aed]/20 border-2 border-[#f72585]/50 scale-[1.02]"
                    : "bg-white/[0.02] border border-white/10 hover:border-white/20"
                }`}
              >
                {plan.badge && (
                  <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold ${
                    plan.badge === "Most Popular" ? "bg-[#f72585]" : "bg-[#7c3aed]"
                  }`}>
                    {plan.badge}
                  </div>
                )}

                {plan.discount && (
                  <div className="absolute top-4 right-4 px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs font-bold">
                    {plan.discount}
                  </div>
                )}

                <div className="pt-4">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-black">{plan.priceLabel}</span>
                    {plan.perImage && (
                      <span className="text-white/50 text-sm block mt-1">
                        ${plan.perImage}/image
                      </span>
                    )}
                  </div>

                  <div className="text-[#ff6b35] font-semibold mb-6">
                    {plan.images} AI Images
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-white/70">
                        <span className="text-green-400">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-3 rounded-xl font-semibold transition-all ${
                      plan.popular
                        ? "bg-gradient-to-r from-[#ff6b35] to-[#f72585] hover:shadow-[0_0_30px_rgba(247,37,133,0.4)]"
                        : "bg-white/10 hover:bg-white/20"
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* T-Shirt Add-on */}
          <div className="max-w-3xl mx-auto p-8 rounded-2xl bg-gradient-to-r from-[#ff6b35]/10 to-[#f72585]/10 border border-[#ff6b35]/20">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">👕</span>
                  <h3 className="text-xl font-bold">T-Shirt Ready Package</h3>
                  <span className="px-2 py-0.5 bg-[#ff6b35] rounded text-xs font-bold">ADD-ON</span>
                </div>
                <p className="text-white/60 mb-4">
                  Get print-ready files for your merch! Includes 300 DPI export, transparent background, 
                  size guide, and PDF print sheet.
                </p>
                <div className="flex items-center gap-4 text-sm text-white/70">
                  <span>✓ 300 DPI Export</span>
                  <span>✓ Transparent BG</span>
                  <span>✓ Size Guide</span>
                  <span>✓ PDF Print Sheet</span>
                </div>
              </div>
              <div className="text-center md:text-right">
                <div className="text-3xl font-black text-[#ff6b35]">+$2.88</div>
                <div className="text-white/50 text-sm">per image</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[#ff6b35]/30 to-[#f72585]/30 rounded-full blur-[120px]" />
        </div>

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            Ready to Transform{" "}
            <span className="bg-gradient-to-r from-[#ff6b35] to-[#f72585] bg-clip-text text-transparent">
              Your Photos?
            </span>
          </h2>
          <p className="text-xl text-white/60 mb-10 max-w-2xl mx-auto">
            Join thousands of creators making stunning AI-generated images. 
            Start with 3 free images today!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="group px-10 py-5 bg-gradient-to-r from-[#ff6b35] to-[#f72585] rounded-xl text-xl font-bold hover:shadow-[0_0_50px_rgba(247,37,133,0.5)] transition-all duration-300">
              Get Your 3 Free Images
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
          <p className="mt-6 text-white/40 text-sm">
            No credit card required • Takes 30 seconds
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-4">
              <img
                src="./vibrix-studio-logo-7VI5TUFpb29Bo2vLh1ecB.png"
                alt="Vibrix Studio"
                className="h-8 object-contain"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-sm text-white/50">
              <a href="#" className="hover:text-white transition-colors">FAQ</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>

            <div className="text-sm text-white/40">
              © {new Date().getFullYear()} Vibrix Studio. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap');
        
        * {
          font-family: 'Outfit', sans-serif;
        }
        
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}

export default Index;
