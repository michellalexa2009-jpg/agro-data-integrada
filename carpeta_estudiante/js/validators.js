const AgroValidators = (() => {
  const allowedUnitsByProduct = {
    leche: ['litros'],
    maiz: ['kilos', 'bultos'],
    cafe: ['kilos', 'arrobas'],
    yuca: ['kilos', 'bultos'],
    huevos: ['unidades']
  };

  function isEmpty(value) {
    return value === undefined || value === null || String(value).trim() === '';
  }

  function normalizeText(value) {
    return String(value || '').trim().toLowerCase();
  }

  function validateProductionRecord(record, index, allRecords) {
    const issues = [];
    const warnings = [];

    const producto = normalizeText(record.producto);
    const unidad = normalizeText(record.unidad);
    const cantidad = Number(record.cantidad);

    if (isEmpty(record.fecha)) issues.push('Fecha vacia');
    if (isEmpty(record.producto)) issues.push('Producto vacio');
    if (isEmpty(record.responsable)) warnings.push('Responsable no asignado');

    if (isEmpty(record.cantidad)) {
      issues.push('Cantidad vacia');
    } else if (Number.isNaN(cantidad)) {
      issues.push('Cantidad no numerica');
    }

    // COMPLETADO-ESTUDIANTE-01:
    // Detecta cantidades negativas. Una produccion no debe ser menor que cero.
    if (!Number.isNaN(cantidad) && cantidad < 0) {
      issues.push('Cantidad negativa');
    }

    // COMPLETADO-ESTUDIANTE-02:
    // Detecta cantidades iguales a cero como advertencia.
    if (!Number.isNaN(cantidad) && cantidad === 0) {
      warnings.push('Produccion en cero');
    }

    // COMPLETADO-ESTUDIANTE-03:
    // Detecta unidades incoherentes segun el producto.
    // Ejemplo: leche no deberia estar en kilos.
    if (!isEmpty(producto) && allowedUnitsByProduct[producto]) {
      if (!allowedUnitsByProduct[producto].includes(unidad)) {
        issues.push(`Unidad incoherente para ${producto}: ${record.unidad}`);
      }
    }

    // COMPLETADO-ESTUDIANTE-04:
    // Detecta registros duplicados con misma fecha, producto y responsable.
    const duplicateIndex = allRecords.findIndex((r, i) =>
      i < index &&
      r.fecha === record.fecha &&
      normalizeText(r.producto) === producto &&
      normalizeText(r.responsable) === normalizeText(record.responsable)
    );
    if (duplicateIndex >= 0) {
      warnings.push(`Registro duplicado: similar al registro fila ${duplicateIndex + 1}`);
    }

    return buildValidationResult(issues, warnings);
  }

  function validateInventoryItem(item) {
    const issues = [];
    const warnings = [];

    if (isEmpty(item.producto)) issues.push('Producto de inventario vacio');
    if (isEmpty(item.categoria)) warnings.push('Categoria no definida');

    // COMPLETADO-ESTUDIANTE-05:
    // Valida que item.cantidad exista, sea numerica y no sea negativa.
    // Si el stock es cero, debe ser advertencia, no error.
    if (isEmpty(item.cantidad)) {
      issues.push('Cantidad de inventario vacia');
    } else {
      const cantidad = Number(item.cantidad);
      if (Number.isNaN(cantidad)) {
        issues.push('Cantidad no numerica');
      } else if (cantidad < 0) {
        issues.push('Cantidad negativa en inventario');
      } else if (cantidad === 0) {
        warnings.push('Stock en cero');
      }
    }

    // COMPLETADO-ESTUDIANTE-06:
    // Valida que item.estado sea uno de estos valores:
    // disponible, bajo, agotado, revisar
    const validStates = ['disponible', 'bajo', 'agotado', 'revisar', 'pendiente'];
    if (!isEmpty(item.estado) && !validStates.includes(normalizeText(item.estado))) {
      warnings.push(`Estado no reconocido: ${item.estado}`);
    }

    return buildValidationResult(issues, warnings);
  }

  function buildValidationResult(issues, warnings) {
    if (issues.length > 0) {
      return { status: 'error', label: 'Error', issues, warnings };
    }

    if (warnings.length > 0) {
      return { status: 'warning', label: 'Advertencia', issues, warnings };
    }

    return { status: 'ok', label: 'Valido', issues, warnings };
  }

  return {
    validateProductionRecord,
    validateInventoryItem,
    isEmpty,
    normalizeText
  };
})();
