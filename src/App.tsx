import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import { BossBriefScreen } from './screens/BossBriefScreen';
import { CaseFileScreen } from './screens/CaseFileScreen';
import { DebriefScreen } from './screens/DebriefScreen';
import { EvidenceBoardScreen } from './screens/EvidenceBoardScreen';
import { OfficeHubScreen } from './screens/OfficeHubScreen';
import { SocialFeedScreen } from './screens/SocialFeedScreen';
import { VerdictScreen } from './screens/VerdictScreen';

export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<OfficeHubScreen />} />
        <Route path="brief" element={<BossBriefScreen />} />
        <Route path="case-file" element={<CaseFileScreen />} />
        <Route path="social" element={<SocialFeedScreen />} />
        <Route path="board" element={<EvidenceBoardScreen />} />
        <Route path="verdict" element={<VerdictScreen />} />
        <Route path="debrief" element={<DebriefScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
