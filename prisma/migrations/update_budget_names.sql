-- Actualizar presupuestos existentes con nombres únicos basados en sus fechas
UPDATE budgets
SET
    name = CONCAT(
        'Presupuesto ',
        TO_CHAR (start_date, 'DD/MM/YYYY')
    )
WHERE
    name = 'Presupuesto';