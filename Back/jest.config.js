module.exports = {
    collectCoverage: true,  // Activa la cobertura de código
    coverageDirectory: 'coverage',  // Directorio donde se almacenará el reporte
    coverageReporters: ['json', 'lcov', 'text', 'clover','cobertura'],  // Formatos de reporte
    testMatch: [
      '**/*.test.js',
    ],
    reporters: [
      'default',
      [ 'jest-junit', {
        outputDirectory: 'test_reports',
        outputName: 'jest-junit.xml',
      } ]
    ]
  };