/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SessionProvider } from '@/src/context/SessionContext';
import { PhoneShell } from '@/src/components/layout/PhoneShell';
import { WelcomePage } from '@/src/pages/WelcomePage';
import { LoginPage } from '@/src/pages/LoginPage';
import { AssessmentPage } from '@/src/pages/AssessmentPage';
import { ReadinessPage } from '@/src/pages/ReadinessPage';
import { ExerciseIntroPage } from '@/src/pages/ExerciseIntroPage';
import { LiveWorkoutPage } from '@/src/pages/LiveWorkoutPage';
import { RestPage } from '@/src/pages/RestPage';
import { CooldownPage } from '@/src/pages/CooldownPage';
import { RedFlagPage } from '@/src/pages/RedFlagPage';
import { CompletePage } from '@/src/pages/CompletePage';
import { ReturningWelcomePage } from '@/src/pages/ReturningWelcomePage';

export default function App() {
  return (
    <BrowserRouter>
      <SessionProvider>
        <PhoneShell>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<WelcomePage />} />
            <Route path="/assessment/:step" element={<AssessmentPage />} />
            <Route path="/readiness" element={<ReadinessPage />} />
            <Route path="/workout/intro" element={<ExerciseIntroPage />} />
            <Route path="/workout/live" element={<LiveWorkoutPage />} />
            <Route path="/workout/rest" element={<RestPage />} />
            <Route path="/workout/cooldown" element={<CooldownPage />} />
            <Route path="/safety/:variant" element={<RedFlagPage />} />
            <Route path="/complete" element={<CompletePage />} />
            <Route path="/returning" element={<ReturningWelcomePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PhoneShell>
      </SessionProvider>
    </BrowserRouter>
  );
}
