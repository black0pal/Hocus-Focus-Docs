import React from 'react';
import { Shield, Trash2, Mail } from 'lucide-react';
import './index.css';

function App() {
  return (
    <div className="container">
      <header>
        <h1>Hocus Focus</h1>
        <p className="subtitle">Legal & Compliance Documentation</p>
      </header>

      <section className="card">
        <div className="card-header">
          <div className="icon-wrapper icon-privacy">
            <Shield size={24} />
          </div>
          <h2>Privacy Policy</h2>
        </div>
        <div className="content">
          <p>
            Effective Date: June 16, 2026
          </p>
          <p>
            At Hocus Focus, we take your privacy and physical device security mathematically seriously. Our application is designed to operate completely offline by default, and we strictly minimize the data we process when you utilize our cloud synchronization features.
          </p>

          <h3>1. Data We Collect</h3>
          <ul>
            <li><strong>Anonymous Device Signatures:</strong> We collect hardware IDs if you choose to utilize Biometric (Face ID / Touch ID) fallback locks, completely confined to your local Secure Enclave.</li>
            <li><strong>Task Metadata:</strong> Task titles, estimated sprints, and completion timestamps are encrypted and synced to Supabase if you create an active cloud account.</li>
            <li><strong>Profile Information:</strong> Optional display names and generated avatars.</li>
          </ul>

          <h3>2. How We Use Your Data</h3>
          <p>
            Your task matrix is strictly utilized to provide cross-device synchronization and streak calculations. We fundamentally do not sell, rent, or algorithmically share your focus metrics with any third-party advertising networks.
          </p>

          <h3>3. Device Security (Local-First)</h3>
          <p>
            Your PIN code and Biometric hashes are strictly sandboxed by iOS and Android operating systems using the `expo-secure-store` module. Our cloud architecture has absolutely zero access to your physical unlock parameters.
          </p>
        </div>
      </section>

      <section className="card">
        <div className="card-header">
          <div className="icon-wrapper icon-deletion">
            <Trash2 size={24} />
          </div>
          <h2>Data Deletion Policy</h2>
        </div>
        <div className="content">
          <p>
            In strict compliance with App Store guidelines, you have the absolute right to permanently purge your account and all associated data from our cloud infrastructure.
          </p>
          
          <h3>Self-Service Account Destruction</h3>
          <p>
            You can initiate a complete, irreversible data wipe directly from within the Hocus Focus mobile application. This executes a highly privileged database transaction that cascades through your task history, profile data, and authentication matrix.
          </p>

          <div className="step-box">
            <div className="step">
              <div className="step-number">1</div>
              <p style={{ margin: 0 }}>Open the <strong>Hocus Focus</strong> app on your device.</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <p style={{ margin: 0 }}>Tap the hamburger menu to open the <strong>Sidebar</strong>.</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <p style={{ margin: 0 }}>Under the Account Security section, tap <strong>Delete Account</strong>.</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <p style={{ margin: 0 }}>Type <strong>DELETE</strong> into the red confirmation modal to permanently execute the purge.</p>
            </div>
          </div>

          <h3>Data Retention Limits</h3>
          <p>
            Once the purge sequence is executed, your data is mathematically unrecoverable. We do not retain ghost profiles, soft-deleted rows, or offline caches on our Supabase backend.
          </p>
        </div>
      </section>

      <footer>
        <p>&copy; {new Date().getFullYear()} Hocus Focus. Built by Black0pal.</p>
      </footer>
    </div>
  );
}

export default App;
