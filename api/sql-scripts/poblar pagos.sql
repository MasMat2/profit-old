-- Update pago_fecha with random 0 or 7 days before, with random time
UPDATE pagos
SET pago_fecha = (periodo_inicio::timestamp - 
                  (floor(random() * 7) || ' days')::interval +
                  (random() * interval '24 hours')),
    metodo_pago_id = ((floor(random() * 3) + 1))
WHERE concepto LIKE '%Inscripcion general%'
  AND pago_fecha IS NULL;


UPDATE pagos
SET pago_fecha = (periodo_inicio::timestamp + (random() * interval '24 hours')),
    metodo_pago_id = floor(random() * 3 + 1)::int
WHERE pago_fecha IS NULL
  AND periodo_inicio < CURRENT_DATE;

SELECT pg_terminate_backend(pid)
FROM pg_stat_activity
WHERE datname = 'profit_db_trustgym'
  AND pid <> pg_backend_pid();