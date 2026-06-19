import { useState } from 'react';
import TopNav from './components/TopNav';
import Toast from './components/Toast';
import { MAX_SCORE, defaultAdminConfig } from './data/evaluationData';
import AdminPage from './pages/AdminPage';
import EvaluationPage from './pages/EvaluationPage';
import HistoryPage from './pages/HistoryPage';
import HomePage from './pages/HomePage';
import IntroPage from './pages/IntroPage';
import OrganizationFormPage from './pages/OrganizationFormPage';
import ResultPage from './pages/ResultPage';
import RoleSelectionPage from './pages/RoleSelectionPage';
import {
  buildAnswersSummary,
  calculateScore,
  getRiskAssessment,
  identifyRiskFactors,
} from './utils/evaluation';
import { exportEvaluationToPdf } from './utils/pdf';
import {
  clearOrganizationProfile,
  clearUserRole,
  loadAdminConfig,
  loadEvaluationHistory,
  loadOrganizationProfile,
  loadUserRole,
  saveAdminConfig,
  saveEvaluationEvidence,
  saveOrganizationProfile,
  saveUserRole,
} from './utils/storage';

const initialState = {
  step: 'role-selection',
  answers: {},
  score: 0,
  lastEvaluation: null,
};

const App = () => {
  const [config, setConfig] = useState(() => loadAdminConfig(defaultAdminConfig));
  const [history, setHistory] = useState(() => loadEvaluationHistory());
  const [role, setRole] = useState(() => loadUserRole());
  const [organizationProfile, setOrganizationProfile] = useState(() => loadOrganizationProfile());
  const [toast, setToast] = useState(null);
  const [state, setState] = useState(initialState);

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 3200);
  };

  const handleLogoutRole = () => {
    clearUserRole();
    setRole(null);
    setState(initialState);
  };

  const canAccessStep = (step) => {
    if (step === 'history' || step === 'admin') return role === 'admin';
    if (step === 'result') return Boolean(state.lastEvaluation);
    return true;
  };

  const handleNavigate = (step) => {
    if (!canAccessStep(step)) return;

    if (step === 'organization') {
      clearOrganizationProfile();
      setOrganizationProfile(null);
      setState((prev) => ({ ...initialState, step: 'organization', lastEvaluation: prev.lastEvaluation }));
      return;
    }

    setState((prev) => ({ ...prev, step }));
  };

  const handleSelectRole = (nextRole) => {
    saveUserRole(nextRole);
    setRole(nextRole);
    setState((prev) => ({ ...prev, step: 'intro' }));
  };

  const handleOrganizationSubmit = (profile) => {
    saveOrganizationProfile(profile);
    setOrganizationProfile(profile);
    setState((prev) => ({ ...prev, answers: {}, score: 0, step: 'evaluation' }));
  };

  const handleAnswerChange = (questionId, optionId) => {
    setState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: optionId },
    }));
  };

  const handleEvaluate = () => {
    const score = calculateScore(state.answers, config.scoringQuestions);
    const risk = getRiskAssessment(score);
    const snapshot = {
      id: `${Date.now()}`,
      createdAt: new Date().toISOString(),
      answers: state.answers,
      answersSummary: buildAnswersSummary(state.answers, config.scoringQuestions),
      ...risk,
      riskFactors: identifyRiskFactors(state.answers, config.scoringQuestions),
      score,
      maxScore: MAX_SCORE,
      organization: organizationProfile,
    };

    setState((prev) => ({ ...prev, score, step: 'result', lastEvaluation: snapshot }));
  };

  const handleSaveEvidence = () => {
    if (!state.lastEvaluation) return;
    setHistory(saveEvaluationEvidence(state.lastEvaluation));
    showToast('Evaluacion guardada correctamente');
  };

  const handleExportPdf = () => {
    if (state.lastEvaluation) exportEvaluationToPdf({ evaluation: state.lastEvaluation });
  };

  const handleRestart = () => {
    setState((prev) => ({ ...initialState, step: 'home', lastEvaluation: prev.lastEvaluation }));
  };

  const handleUpdateQuestionField = (questionIndex, field, value) => {
    setConfig((prev) => {
      const scoringQuestions = [...prev.scoringQuestions];
      scoringQuestions[questionIndex] = { ...scoringQuestions[questionIndex], [field]: value };
      return { ...prev, scoringQuestions };
    });
  };

  const handleUpdateOptionField = (questionIndex, optionIndex, field, value) => {
    setConfig((prev) => {
      const scoringQuestions = [...prev.scoringQuestions];
      const options = [...scoringQuestions[questionIndex].options];
      options[optionIndex] = { ...options[optionIndex], [field]: value };
      scoringQuestions[questionIndex] = { ...scoringQuestions[questionIndex], options };
      return { ...prev, scoringQuestions };
    });
  };

  const handleSaveAdminConfig = () => {
    saveAdminConfig(config);
    showToast('Configuracion guardada correctamente');
  };

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 sm:py-12">
      <Toast message={toast} visible={Boolean(toast)} />
      {state.step !== 'role-selection' && (
        <TopNav
          onNavigate={handleNavigate}
          activeView={state.step}
          role={role}
          hasCurrentResult={Boolean(state.lastEvaluation)}
          onLogoutRole={handleLogoutRole}
        />
      )}
      {state.step === 'role-selection' && <RoleSelectionPage onSelectRole={handleSelectRole} />}
      {state.step === 'intro' && <IntroPage role={role} onContinue={() => handleNavigate('home')} />}
      {state.step === 'home' && <HomePage onStart={() => handleNavigate('organization')} />}
      {state.step === 'organization' && (
        <OrganizationFormPage initialProfile={organizationProfile} onSubmit={handleOrganizationSubmit} />
      )}
      {state.step === 'evaluation' && (
        <EvaluationPage
          scoringQuestions={config.scoringQuestions}
          answers={state.answers}
          onAnswerChange={handleAnswerChange}
          onEvaluate={handleEvaluate}
        />
      )}
      {state.step === 'result' && (
        <ResultPage
          evaluation={state.lastEvaluation}
          onSaveEvidence={handleSaveEvidence}
          onExportPdf={handleExportPdf}
          onRestart={handleRestart}
        />
      )}
      {state.step === 'history' && <HistoryPage history={history} />}
      {state.step === 'admin' && (
        <AdminPage
          config={config}
          onUpdateQuestionField={handleUpdateQuestionField}
          onUpdateOptionField={handleUpdateOptionField}
          onSave={handleSaveAdminConfig}
        />
      )}
    </main>
  );
};

export default App;
