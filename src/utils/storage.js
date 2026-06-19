import { MODEL_VERSION } from '../data/evaluationData';

const STORAGE_KEYS = {
  ADMIN_CONFIG: 'gran_escala_admin_config',
  EVIDENCE_HISTORY: 'gran_escala_evidence_history',
  ORGANIZATION_PROFILE: 'gran_escala_organization_profile',
  USER_ROLE: 'gran_escala_user_role',
};

export const loadAdminConfig = (fallbackConfig) => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ADMIN_CONFIG);
    if (!raw) return fallbackConfig;

    const parsed = JSON.parse(raw);
    if (parsed?.modelVersion !== MODEL_VERSION || !Array.isArray(parsed?.scoringQuestions)) {
      return fallbackConfig;
    }

    return {
      ...fallbackConfig,
      ...parsed,
    };
  } catch {
    return fallbackConfig;
  }
};

export const saveAdminConfig = (config) => {
  localStorage.setItem(STORAGE_KEYS.ADMIN_CONFIG, JSON.stringify(config));
};

export const loadEvaluationHistory = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.EVIDENCE_HISTORY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveEvaluationEvidence = (evidence) => {
  const current = loadEvaluationHistory();
  const next = [evidence, ...current];
  localStorage.setItem(STORAGE_KEYS.EVIDENCE_HISTORY, JSON.stringify(next));
  return next;
};

export const loadOrganizationProfile = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ORGANIZATION_PROFILE);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (!parsed?.organizationName || !parsed?.responsibleName || !parsed?.email) return null;

    return parsed;
  } catch {
    return null;
  }
};

export const saveOrganizationProfile = (profile) => {
  localStorage.setItem(STORAGE_KEYS.ORGANIZATION_PROFILE, JSON.stringify(profile));
};

export const loadUserRole = () => {
  const role = localStorage.getItem(STORAGE_KEYS.USER_ROLE);
  return role === 'admin' || role === 'user' ? role : null;
};

export const saveUserRole = (role) => {
  localStorage.setItem(STORAGE_KEYS.USER_ROLE, role);
};

export const clearUserRole = () => {
  localStorage.removeItem(STORAGE_KEYS.USER_ROLE);
};

export const clearOrganizationProfile = () => {
  localStorage.removeItem(STORAGE_KEYS.ORGANIZATION_PROFILE);
};
