const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // Endereço do app "Hub de Leitura" (precisa estar rodando antes dos testes).
    // Pode ser trocado sem editar o código: $env:BASE_URL="http://localhost:4000"
    baseUrl: process.env.BASE_URL || 'http://localhost:3000',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
