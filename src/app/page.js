"use client";

import { useState, useRef, useEffect } from "react";
import { UploadCloud, CheckCircle2, ChevronRight, Loader2, ArrowRight, Star, ShieldCheck, Zap } from "lucide-react";
import Image from "next/image";

export default function Home() {
  const [step, setStep] = useState('LANDING'); // LANDING, UPLOAD, PROCESSING, RESULT, CHECKOUT
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [signedUp, setSignedUp] = useState(false);
  const [processingText, setProcessingText] = useState("Analyzing image...");
  
  const fileInputRef = useRef(null);

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    // Mock API call to save email
    setTimeout(() => {
      setIsSubmitting(false);
      setSignedUp(true);
    }, 1000);
  };

  const handleTryItNow = () => {
    setStep('UPLOAD');
  };

  const handleFileUpload = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setStep('PROCESSING');
      simulateProcessing();
    }
  };

  const simulateProcessing = () => {
    const texts = [
      "Extracting human pose...",
      "Generating 3D mesh via NanoBanana 2.0...",
      "Applying team colors and textures...",
      "Finalizing high-poly render..."
    ];
    let i = 0;
    const interval = setInterval(() => {
      i++;
      if (i < texts.length) {
        setProcessingText(texts[i]);
      } else {
        clearInterval(interval);
        setStep('RESULT');
      }
    }, 1500); // 6 seconds total
  };

  return (
    <>
      {/* Navbar */}
      <nav className="nav">
        <div className="container nav-inner">
          <a href="#" onClick={(e) => {e.preventDefault(); setStep('LANDING'); setSignedUp(false);}} className="nav-logo">
            <Zap size={24} color="var(--c-gold)" />
            MiniLeague<span>3D</span>
          </a>
          <div className="nav-links">
            <a href="#" className="nav-link"><span className="nav-link-text">Gallery</span></a>
            <a href="#" className="nav-link"><span className="nav-link-text">Pricing</span></a>
            {signedUp && step !== 'LANDING' ? (
              <div className="badge" style={{marginLeft: '10px'}}>{email}</div>
            ) : (
               <button onClick={() => setStep('LANDING')} className="btn btn-ghost" style={{padding: '8px 16px', fontSize: '0.85rem'}}>Sign In</button>
            )}
          </div>
        </div>
      </nav>

      <main className="container" style={{ minHeight: 'calc(100vh - 64px)', paddingBottom: '80px' }}>
        
        {/* === STEP 1: LANDING === */}
        {step === 'LANDING' && (
          <section className="section animate-fadeUp" style={{ paddingTop: '100px', textAlign: 'center' }}>
            <div className="badge margin-bottom-20" style={{marginBottom: '20px'}}>
              <Star size={14} /> Premium 3D Printed Collectibles
            </div>
            <h1 className="section-title">
              Immortalize Your <br/>
              <span style={{ background: 'var(--g-gold)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Glory Days</span>
            </h1>
            <p className="section-sub" style={{ margin: '0 auto 40px auto' }}>
              Turn your Little League and travel baseball photos into museum-quality 3D printed action figures. 
              Upload a photo, and our bleeding-edge AI builds a perfect miniature replica.
            </p>

            <div style={{ maxWidth: '420px', margin: '0 auto', background: 'var(--c-surface)', padding: '30px', borderRadius: 'var(--r-xl)', border: '1px solid var(--c-border)' }}>
              {!signedUp ? (
                <>
                  <h3 style={{ marginBottom: '20px', fontSize: '1.2rem', fontFamily: 'var(--font-display)' }}>Join the waitlist</h3>
                  <form onSubmit={handleEmailSubmit}>
                    <div className="form-group">
                      <input 
                        type="email" 
                        placeholder="Enter your email address" 
                        className="input" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-gold" style={{width: '100%'}} disabled={isSubmitting}>
                      {isSubmitting ? <Loader2 className="animate-float" size={18} style={{animation: 'spin 1s linear infinite'}} /> : "Get Early Access"}
                    </button>
                  </form>
                  <p style={{ fontSize: '0.8rem', color: 'var(--c-muted)', marginTop: '16px' }}>
                    <ShieldCheck size={14} style={{verticalAlign: 'middle', marginRight:'4px'}} /> No spam. We only email you when we launch.
                  </p>
                </>
              ) : (
                <div className="animate-fadeUp">
                  <div style={{ width: '60px', height: '60px', background: 'rgba(26,115,232,0.1)', color: 'var(--c-blue)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto' }}>
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 style={{ marginBottom: '10px', fontSize: '1.2rem' }}>You're on the list!</h3>
                  <p style={{ color: 'var(--c-muted)', fontSize: '0.9rem', marginBottom: '24px' }}>
                    Want to see how it works? Try our AI preview tool right now using any photo.
                  </p>
                  <button onClick={handleTryItNow} className="btn btn-blue glow-blue" style={{width: '100%'}}>
                    Try It Now <ArrowRight size={18} />
                  </button>
                </div>
              )}
            </div>
            
            {/* Fake demo image strip below */}
            <div style={{ marginTop: '80px', display: 'flex', justifyContent: 'center', opacity: 0.5 }}>
              <div style={{ width: '600px', height: '1px', background: 'var(--g-dark)' }}></div>
            </div>
          </section>
        )}

        {/* === STEP 2: UPLOAD === */}
        {step === 'UPLOAD' && (
          <section className="section animate-fadeUp" style={{ paddingTop: '80px' }}>
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
              <div className="step-indicator">
                <div className="step-dot active"></div>
                <div className="step-dot"></div>
                <div className="step-dot"></div>
              </div>
              <h2 className="section-title" style={{ textAlign: 'center', fontSize: '2.5rem' }}>Upload Photo</h2>
              <p className="section-sub" style={{ textAlign: 'center', margin: '0 auto 40px auto' }}>
                For best results, use a full-body shot of the player in uniform in good lighting.
              </p>

              <div 
                className="upload-zone" 
                onClick={() => fileInputRef.current?.click()}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  style={{ display: 'none' }} 
                  accept="image/*"
                  onChange={handleFileUpload}
                />
                <UploadCloud className="upload-icon" color="var(--c-gold)" />
                <h3 style={{ marginBottom: '8px', fontSize: '1.2rem' }}>Click or drag a photo</h3>
                <p className="upload-text">Supports JPG, PNG up to 10MB.</p>
                <button className="btn btn-outline" style={{ marginTop: '24px' }}>Select File</button>
              </div>
            </div>
          </section>
        )}

        {/* === STEP 3: PROCESSING === */}
        {step === 'PROCESSING' && (
          <section className="section animate-fadeUp" style={{ paddingTop: '120px', textAlign: 'center' }}>
            <div style={{ maxWidth: '500px', margin: '0 auto' }}>
              <div className="step-indicator">
                <div className="step-dot done"></div>
                <div className="step-dot active"></div>
                <div className="step-dot"></div>
              </div>
              <div style={{ position: 'relative', width: '120px', height: '120px', margin: '0 auto 40px auto' }}>
                <div style={{ position: 'absolute', inset: 0, border: '3px solid rgba(245,166,35,0.2)', borderRadius: '50%' }}></div>
                <div style={{ position: 'absolute', inset: 0, border: '3px solid var(--c-gold)', borderRadius: '50%', borderTopColor: 'transparent', animation: 'spin 1.5s linear infinite' }}></div>
                <Zap color="var(--c-gold)" size={40} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} className="animate-pulse-glow" />
              </div>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '16px', fontFamily: 'var(--font-display)' }}>AI Processing</h2>
              <p style={{ color: 'var(--c-blue2)', fontSize: '1.1rem', fontWeight: 500 }} className="animate-fadeUp" key={processingText}>{processingText}</p>
            </div>
            <style jsx="true">{`
              @keyframes spin { 100% { transform: rotate(360deg); } }
            `}</style>
          </section>
        )}

        {/* === STEP 4: RESULT & PRICING === */}
        {step === 'RESULT' && (
          <section className="section animate-fadeUp" style={{ paddingTop: '60px' }}>
             <div className="step-indicator">
                <div className="step-dot done"></div>
                <div className="step-dot done"></div>
                <div className="step-dot active"></div>
              </div>
            <h2 className="section-title" style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '40px' }}>Your 3D Miniature Preview</h2>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'center', alignItems: 'flex-start' }}>
              {/* Product Preview Image */}
              <div className="card glow-gold" style={{ padding: '0', overflow: 'hidden', flex: '1 1 400px', maxWidth: '500px', position: 'relative', aspectRatio: '1/1' }}>
                <Image src="/hero-figure.png" fill style={{ objectFit: 'cover' }} alt="Generated 3D Figure" />
              </div>

              {/* Pricing Context */}
              <div style={{ flex: '1 1 400px', maxWidth: '400px' }}>
                 <div className="price-card featured">
                    <div className="badge" style={{ position: 'absolute', top: '16px', right: '16px' }}>Most Popular</div>
                    <h3 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Pro Edition</h3>
                    <p style={{ color: 'var(--c-muted)', fontSize: '0.9rem', marginBottom: '24px' }}>6-inch custom resin print with acrylic display case & retro card.</p>
                    <div className="price-amount" style={{ marginBottom: '24px' }}>
                      <sup>$</sup>59<span style={{ fontSize: '1.4rem' }}>.99</span>
                    </div>
                    
                    <div style={{ textAlign: 'left', marginBottom: '32px' }}>
                      <div className="price-feature"><CheckCircle2 className="check" /> Hand-painted team details</div>
                      <div className="price-feature"><CheckCircle2 className="check" /> Clear acrylic display case</div>
                      <div className="price-feature"><CheckCircle2 className="check" /> Custom holographic baseball card</div>
                      <div className="price-feature"><CheckCircle2 className="check" /> Free shipping (US)</div>
                    </div>

                    <button className="btn btn-gold glow-gold" style={{ width: '100%', fontSize: '1.1rem', padding: '16px' }} onClick={() => setStep('CHECKOUT')}>
                      Pre-Order Now
                    </button>
                 </div>
                 <p style={{ textAlign: 'center', color: 'var(--c-muted)', fontSize: '0.85rem', marginTop: '16px' }}>
                    <ShieldCheck size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> Secure 256-bit encryption. Money-back guarantee.
                 </p>
              </div>
            </div>
          </section>
        )}

      </main>

      {/* === CHECKOUT MODAL === */}
      {step === 'CHECKOUT' && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="modal-close" onClick={() => setStep('RESULT')}>&times;</button>
            <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-display)', marginBottom: '8px' }}>Complete Purchase</h2>
            <p style={{ color: 'var(--c-muted)', marginBottom: '24px' }}>Select your preferred payment method below. (Demo functionality)</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button className="btn" style={{ background: '#000', color: '#fff', border: '1px solid #333' }} onClick={() => alert('Apple Pay mocked!')}>
                 Pay
              </button>
              <button className="btn" style={{ background: '#fff', color: '#000' }} onClick={() => alert('Google Pay mocked!')}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{marginRight:'8px'}}><path fillRule="evenodd" clipRule="evenodd" d="M12 21.6C17.302 21.6 21.6 17.302 21.6 12C21.6 6.69803 17.302 2.4 12 2.4C6.69803 2.4 2.4 6.69803 2.4 12C2.4 17.302 6.69803 21.6 12 21.6ZM12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z" fill="black"/><path d="M16.5 12.3C16.5 12.031 16.474 11.776 16.425 11.536H11.906V12.871H14.484C14.373 13.303 14.127 13.667 13.784 13.896V14.717H15.334C16.241 13.882 16.5 12.72 16.5 12.3Z" fill="#4285F4"/><path d="M11.906 17C13.2 17 14.28 16.571 15.067 15.836L13.517 15.015C13.088 15.303 12.545 15.474 11.906 15.474C10.669 15.474 9.61901 14.639 9.24301 13.52H7.63901V14.372C8.42601 15.938 10.05 17 11.906 17Z" fill="#34A853"/><path d="M9.24301 13.52C9.14501 13.232 9.08801 12.928 9.08801 12.616C9.08801 12.304 9.14501 12 9.24301 11.712V10.86H7.63901C7.31101 11.516 7.12501 12.247 7.12501 13C7.12501 13.753 7.31101 14.484 7.63901 15.14L9.24301 13.52Z" fill="#FBBC05"/><path d="M11.906 9.75701C12.609 9.75701 13.239 9.99901 13.738 10.472L15.109 9.10101C14.277 8.32601 13.197 7.85701 11.906 7.85701C10.05 7.85701 8.42601 8.91801 7.63901 10.484L9.24301 11.336C9.61901 10.217 10.669 9.75701 11.906 9.75701Z" fill="#EA4335"/></svg>
                Google Pay
              </button>
              <button className="btn" style={{ background: '#003087', color: '#fff' }} onClick={() => alert('PayPal mocked!')}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{marginRight:'8px'}}>
                  <path d="M7.6 1.40002L3 22.6001H8.6L10 13H11.5C18.2 13 20.8 9.10005 19.3 4.20002C18.4 1.30002 14.8 1.40002 12.8 1.40002H7.6ZM8.70002 4.10002H11.5C12.4 4.10002 13.3 4.09998 14.2 4.39998C15.9 5.09998 16.4 6.89999 15.9 8.89999C15.5 10.7 14.2 11.2 12.5 11.2H10.1L8.70002 4.10002Z" fill="white"/>
                </svg>
                PayPal
              </button>
              
              <div className="divider" style={{ margin: '12px 0' }}></div>
              
              <button className="btn btn-ghost" onClick={() => alert('Credit Card flow mocked!')}>
                Pay with Credit Card
              </button>
            </div>
            
          </div>
        </div>
      )}

    </>
  );
}
