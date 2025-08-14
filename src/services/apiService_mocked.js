// src/services/apiService.js

// Simulación de fetch de todos los ductos
export const fetchAllDucts = async () => {
  return [
    { Pipeline: "P1", DuctoName: "Ducto1" },
    { Pipeline: "P2", DuctoName: "Ducto2" },
    { Pipeline: "P3", DuctoName: "Ducto3" },
  ];
};

// Simulación de fetch de evaluaciones aprobadas
export const fetchApprovedAssessments = async () => {
  return [
    { Assessment_Name: "Assessment1" },
    { Assessment_Name: "Assessment2" },
    { Assessment_Name: "Assessment3" },
  ];
};

// Simulación de fetch de pipelines por evaluación
export const fetchPipelinesByAssessment = async (assessmentName) => {
  const pipelines = {
    Assessment1: [
      { Pipeline: "P1", Name: "Tramo1", AnalysisItemID: 1 },
      { Pipeline: "P1", Name: "Tramo2", AnalysisItemID: 2 },
    ],
    Assessment2: [
      { Pipeline: "P2", Name: "Tramo3", AnalysisItemID: 3 },
      { Pipeline: "P2", Name: "Tramo4", AnalysisItemID: 4 },
    ],
    Assessment3: [
      { Pipeline: "P3", Name: "Tramo5", AnalysisItemID: 5 },
    ],
  };

  return pipelines[assessmentName] || [];
};

// Simulación de fetch de análisis de riesgo por item
export const fetchRiskAnalysisByItemId = async (itemId) => {
  const data = {
    1: { Risk: "Alto" },
    2: { Risk: "Medio" },
    3: { Risk: "Bajo" },
    4: { Risk: "Medio" },
    5: { Risk: "Alto" },
  };
  return data[itemId] || {};
};

// Simulación de fetch de segmentos de transmisión
export const fetchTransmissionSegment = async (segmentId) => {
  const segments = {
    1: { Name: "Segmento1", Length: 10 },
    2: { Name: "Segmento2", Length: 20 },
    3: { Name: "Segmento3", Length: 15 },
  };
  return segments[segmentId] || {};
};
// Alias para mantener compatibilidad
export const fetchTramosData = fetchPipelinesByAssessment;
