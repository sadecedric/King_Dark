'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { PLATFORMS } from '@/lib/config';
import { verifyPromoImage, verifyDepositImage } from '@/lib/verifyPromoImage';

const promoCode = PLATFORMS.find((platform) => platform.code)?.code;

function UploadField({ label, file, onChange }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState('');

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  return (
    <div>
      <input ref={inputRef} className="sr-only" type="file" accept="image/jpeg,image/png" onChange={(event) => onChange(event.target.files?.[0] || null)} aria-label={label} />
      <button type="button" className="verification-upload" onClick={() => inputRef.current?.click()}>
        {file && preview ? <img src={preview} alt="Aperçu de la capture sélectionnée" className="verification-preview" /> : <span className="verification-camera">📸</span>}
        <strong>{file ? 'Changer ma capture' : label}</strong>
        <span>{file ? file.name : 'JPG ou PNG'}</span>
      </button>
    </div>
  );
}

export default function VerificationForm() {
  const [step, setStep] = useState(1);
  const [open, setOpen] = useState(true);
  const [accountId, setAccountId] = useState('');
  const [signupImage, setSignupImage] = useState(null);
  const [depositImage, setDepositImage] = useState(null);
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);
  const [depositChecked, setDepositChecked] = useState(false);

  const handleFile = (setter) => (file) => {
    setError('');
    if (file && (!['image/jpeg', 'image/png'].includes(file.type) || file.size > 10 * 1024 * 1024)) {
      setError('Choisis une image JPG ou PNG de moins de 10 Mo.');
      return;
    }
    setter(file);
  };

  const advance = async () => {
    if (!/^\d{5,20}$/.test(accountId.trim())) {
      setError('Saisis un ID de compte valide (5 à 20 chiffres).');
      return;
    }
    if (!signupImage) {
      setError("Ajoute ta capture d'inscription.");
      return;
    }
    setError('');
    setChecking(true);
    try {
      const result = await verifyPromoImage(signupImage, promoCode);
      if (result.ok) setStep(2);
      else setError(result.message);
    } catch {
      setError('La lecture locale a échoué. Réessaie avec une capture JPG ou PNG plus nette.');
    } finally {
      setChecking(false);
    }
  };

  const checkDeposit = async () => {
    if (!depositImage) {
      setError('Ajoute une capture de ton dépôt pour continuer.');
      return;
    }
    setError('');
    setChecking(true);
    try {
      const result = await verifyDepositImage(depositImage);
      if (result.ok) setDepositChecked(true);
      else setError(result.message);
    } catch {
      setError('La lecture locale a échoué. Réessaie avec une capture plus nette.');
    } finally {
      setChecking(false);
    }
  };

  return (
    <main className="verification-page">
      <div className="verification-shell">
        <Link href="/" className="verification-back">← Retour au chat</Link>
        <div className="verification-heading">
          <span className="verification-sparkle">✨</span>
          <div className="verification-title"><h1>Vérification du compte</h1><p>Étape {step} sur 2</p></div>
          <span className="verification-dots" aria-hidden="true"><i className={step === 1 ? 'active' : ''} /><i className={step === 2 ? 'active' : ''} /></span>
          <button className="verification-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Réduire le formulaire' : 'Afficher le formulaire'}>{open ? '⌃' : '⌄'}</button>
        </div>

        {open && <>
          <div className="verification-progress" aria-label={`Étape ${step} sur 2`}>
            <span className={`verification-step ${step === 1 ? 'current' : 'done'}`}>1</span><strong>Inscription</strong>
            <span className="verification-track"><span style={{ width: step === 2 ? '100%' : '0%' }} /></span>
            <span className={`verification-step ${step === 2 ? 'current' : ''}`}>2</span><strong>Dépôt</strong>
          </div>

          <section className="verification-card">
            {step === 1 ? <>
              <div className="verification-intro">
                <div>
                  <h2>📝 Ton inscription</h2>
                  <p>Quand tu crées ton compte, <strong>fais une capture de l'écran où tu as saisi le code {promoCode}</strong>, juste avant de valider.</p>
                  <p>Après la création, note <strong>l’ID de ton compte</strong> (visible dans ton profil).</p>
                </div>
                <div className="verification-example" aria-label="Exemple illustratif de capture d'inscription"><b>EXEMPLE</b><div className="verification-phone"><span>INSCRIPTION</span><div className="phone-line" /><div className="phone-line short" /><div className="phone-code">Code promo<br /><strong>{promoCode}</strong></div><div className="phone-line" /></div></div>
              </div>
              <label className="verification-label" htmlFor="account-id">ID de ton compte</label>
              <input id="account-id" className="verification-input" inputMode="numeric" autoComplete="off" placeholder="Ex : 1331268109" value={accountId} onChange={(event) => { setAccountId(event.target.value.replace(/\D/g, '')); setError(''); }} maxLength={20} />
              <UploadField label="Ajouter ma capture d'inscription" file={signupImage} onChange={handleFile(setSignupImage)} />
              {error && <p className="verification-error" role="alert">{error}</p>}
              <button className="verification-submit" type="button" onClick={advance} disabled={checking}>{checking ? 'Analyse de la capture…' : 'Vérifier ma capture ✨'}</button>
            </> : <>
              <h2>💰 Ton dépôt</h2>
              <p className="verification-copy">Ajoute une capture lisible du dépôt effectué, avec le montant et la transaction visibles.</p>
              <UploadField label="Ajouter ma capture de dépôt" file={depositImage} onChange={(file) => { setDepositChecked(false); handleFile(setDepositImage)(file); }} />
              {error && <p className="verification-error" role="alert">{error}</p>}
              {depositChecked ? <p className="verification-ready" role="status">✓ Capture de dépôt reconnue localement. Les deux étapes sont terminées sur cet appareil.</p> : <button className="verification-submit" type="button" onClick={checkDeposit} disabled={checking}>{checking ? 'Analyse de la capture…' : 'Vérifier ma capture de dépôt ✨'}</button>}
              <button className="verification-secondary" type="button" onClick={() => { setStep(1); setError(''); }}>← Retour à l’inscription</button>
            </>}
            <p className="verification-privacy">🔒 Ton image est lue sur ton téléphone, elle n'est pas envoyée sur un serveur.</p>
          </section>
        </>}
      </div>
    </main>
  );
}
