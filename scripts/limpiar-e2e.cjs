const { rmSync } = require("node:fs");

// Elimina solo reportes anteriores, para no mezclar resultados de distintas ejecuciones
rmSync(".nyc_output", { recursive: true, force: true });
rmSync("coverage-e2e", { recursive: true, force: true });
