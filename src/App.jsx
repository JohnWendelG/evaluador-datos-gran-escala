import { useMemo, useState } from 'react';
import TopNav from './components/TopNav';
import Toast from './components/Toast';
import { SCORE_THRESHOLD, defaultAdminConfig } from './data/evaluationData';
import AdminPage from './pages/AdminPage';
import EvaluationPage from './pages/EvaluationPage';
import HistoryPage from './pages/HistoryPage';
import HomePage from './pages/HomePage';
import IntroPage from './pages/IntroPage';
import OrganizationFormPage from './pages/OrganizationFormPage';
import ResultPage from './pages/ResultPage';
import RoleSelectionPage from './pages/RoleSelectionPage';
import { qualifiesByScore } from './utils/evaluation';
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
  directSelections: [],
  answers: {},
  score: 0,
  result: null,
  lastEvaluation: null,
};

const handleLogoutRole = () => {
  clearUserRole();
  setRole(null);
  setState(initialState);
};

const App = () => {
  const [config, setConfig] = useState(() => loadAdminConfig(defaultAdminConfig));
  const [history, setHistory] = useState(() => loadEvaluationHistory());
  const [role, setRole] = useState(() => loadUserRole());
  const [organizationProfile, setOrganizationProfile] = useState(() => loadOrganizationProfile());
  const [toast, setToast] = useState(null);
  const [state, setState] = useState(initialState);

  const handleLogoutRole = () => {
    clearUserRole();
    localStorage.removeItem('gran_escala_user_role');

    setRole(null);
    setState({
      step: 'role-selection',
      directSelections: [],
      answers: {},
      score: 0,
      result: null,
      lastEvaluation: null,
    });
  };

  const hasDirectQualification = useMemo(
    () => state.directSelections.length > 0,
    [state.directSelections],
  );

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

    setState((prev) => ({
      ...prev,
      step: 'organization',
      directSelections: [],
      answers: {},
      score: 0,
      result: null,
      lastEvaluation: null,
    }));

    return;
  }

  setState((prev) => ({ ...prev, step }));
};

  const handleSelectRole = (nextRole) => {
    saveUserRole(nextRole);
    setRole(nextRole);
    setState((prev) => ({ ...prev, step: 'intro' }));
  };

  const handleStart = () => {
    setState((prev) => ({ ...prev, step: 'organization' }));
  };

  const handleOrganizationSubmit = (profile) => {
    saveOrganizationProfile(profile);
    setOrganizationProfile(profile);
    setState((prev) => ({
      ...prev,
      directSelections: [],
      answers: {},
      score: 0,
      result: null,
      step: 'evaluation',
    }));
  };

  const handleToggleDirect = (optionId) => {
    setState((prev) => {
      const isSelected = prev.directSelections.includes(optionId);

      const nextSelections = isSelected
        ? prev.directSelections.filter((item) => item !== optionId)
        : [...prev.directSelections, optionId];

      return { ...prev, directSelections: nextSelections };
    });
  };

  const handleAnswerChange = (questionId, points) => {
    setState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: points,
      },
    }));
  };

  const buildEvaluationSnapshot = (score, resultCode) => ({
    id: `${Date.now()}`,
    createdAt: new Date().toISOString(),
    score,
    resultCode,
    resultLabel: resultCode === 'qualified' ? 'Califica como gran escala' : 'No califica',
    directSelections: state.directSelections,
    answers: state.answers,
    organization: organizationProfile,
    answersSummary: config.scoringQuestions.map((question) => {
      const selectedPoints = state.answers[question.id];
      const selectedOption = question.options.find((option) => option.points === selectedPoints);

      return {
        question: question.label,
        optionLabel: selectedOption?.label ?? 'Sin respuesta',
        points: selectedPoints ?? 0,
      };
    }),
  });

  const handleEvaluate = (score) => {
    const resultCode = hasDirectQualification
      ? 'qualified'
      : qualifiesByScore(score)
        ? 'qualified'
        : 'not-qualified';

    const snapshot = buildEvaluationSnapshot(score, resultCode);

    setState((prev) => ({
      ...prev,
      score,
      result: resultCode,
      step: 'result',
      lastEvaluation: snapshot,
    }));
  };

  const handleSaveEvidence = () => {
    if (!state.lastEvaluation) return;
    const nextHistory = saveEvaluationEvidence(state.lastEvaluation);
    setHistory(nextHistory);
    setToast('Evidencia guardada correctamente');
    window.setTimeout(() => setToast(null), 3200);
  };

  const handleExportPdf = () => {
    if (!state.lastEvaluation) return;
    exportEvaluationToPdf({
      evaluation: state.lastEvaluation,
      threshold: SCORE_THRESHOLD,
    });
  };

  const handleRestart = () => {
    setState((prev) => ({
      ...initialState,
      step: 'home',
      lastEvaluation: prev.lastEvaluation,
    }));
  };

  const handleUpdateQuestionField = (questionIndex, field, value) => {
    setConfig((prev) => {
      const nextQuestions = [...prev.scoringQuestions];
      nextQuestions[questionIndex] = {
        ...nextQuestions[questionIndex],
        [field]: value,
      };

      return {
        ...prev,
        scoringQuestions: nextQuestions,
      };
    });
  };

  const handleUpdateOptionField = (questionIndex, optionIndex, field, value) => {
    setConfig((prev) => {
      const nextQuestions = [...prev.scoringQuestions];
      const nextOptions = [...nextQuestions[questionIndex].options];
      nextOptions[optionIndex] = {
        ...nextOptions[optionIndex],
        [field]: value,
      };

      nextQuestions[questionIndex] = {
        ...nextQuestions[questionIndex],
        options: nextOptions,
      };

      return {
        ...prev,
        scoringQuestions: nextQuestions,
      };
    });
  };

  const handleSaveAdminConfig = () => {
    saveAdminConfig(config);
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

      {state.step === 'intro' && (
        <IntroPage role={role} onContinue={() => handleNavigate('home')} />
      )}

      {state.step === 'home' && <HomePage onStart={handleStart} />}

      {state.step === 'organization' && (
        <OrganizationFormPage
          initialProfile={organizationProfile}
          onSubmit={handleOrganizationSubmit}
        />
      )}

      {state.step === 'evaluation' && (
        <EvaluationPage
          directOptions={config.directOptions}
          scoringQuestions={config.scoringQuestions}
          directSelections={state.directSelections}
          answers={state.answers}
          onToggleDirect={handleToggleDirect}
          onAnswerChange={handleAnswerChange}
          onEvaluate={handleEvaluate}
        />
      )}

      {state.step === 'result' && (
        <ResultPage
          result={state.result}
          score={state.score}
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

