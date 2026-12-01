-- Ejemplo ilustrativo. Ajusta nombres a tu base real.
SELECT Id, Nombre, FechaCreacion
FROM dbo.Ejemplo
WHERE FechaCreacion >= @FechaInicio
  AND FechaCreacion < DATEADD(DAY, 1, @FechaFin)
ORDER BY FechaCreacion DESC;
