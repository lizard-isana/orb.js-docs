export function apiIdentifiers(inventory, classification) {
  const identifiers = [];

  for (const module of inventory.modules) {
    const reviewed = classification.modules.find((entry) => entry.subpath === module.subpath);
    if (!reviewed) throw new Error(`Missing classification for ${module.subpath}`);
    for (const exported of module.exports) {
      identifiers.push({
        id: `${reviewed.namespace}.${exported.name}`,
        page: reviewed.documentation.page,
        audience: reviewed.audience,
        lifecycle: reviewed.lifecycle,
        reason: reviewed.reason ?? null,
        kind: exported.type
      });
    }
  }

  for (const group of classification.memberGroups) {
    const sourceClass = inventory.sourceClasses.find(
      (entry) => entry.name === group.sourceClass && entry.source === group.source
    );
    if (!sourceClass) throw new Error(`Missing source class ${group.sourceClass}`);
    const observed = [
      ...sourceClass.members,
      ...sourceClass.properties.map((name) => ({ name, kind: 'property' }))
    ];
    for (const member of observed) {
      const override = group.overrides?.[member.name] ?? {};
      const separator = member.kind === 'static-method' ? '.' : '#';
      identifiers.push({
        id: `${group.owner}${separator}${member.name}`,
        page: group.documentation.page,
        audience: override.audience ?? group.audience,
        lifecycle: override.lifecycle ?? group.lifecycle,
        reason: override.reason ?? group.reason ?? null,
        kind: member.kind
      });
    }
  }

  for (const member of classification.members) {
    identifiers.push({ ...member, page: member.documentation.page });
  }
  return identifiers;
}

export function resultIdentifiers(classification) {
  const pages = {
    events: 'reference/events',
    frames: 'reference/frames',
    geodesy: 'reference/geodesy',
    kepler: 'reference/kepler',
    interpolation: 'reference/sampled-orbits',
    'mean-elements': 'reference/sampled-orbits',
    models: 'reference/earth-epv00',
    observer: 'reference/observer',
    root: 'reference/package-root',
    sgp4: 'reference/sgp4'
  };
  return classification.resultShapes.map((shape) => {
    const namespace = shape.id.split('.')[0];
    const page = pages[namespace];
    if (!page) throw new Error(`No reference page for result shape ${shape.id}`);
    return { ...shape, page };
  });
}

function expandSelector(selector, identifiers) {
  if (!selector.endsWith('*')) return identifiers.filter((entry) => entry.id === selector);
  const prefix = selector.slice(0, -1);
  return identifiers.filter((entry) => entry.id.startsWith(prefix));
}

export function resolveContractGroups(contractData, inventory, classification) {
  const api = apiIdentifiers(inventory, classification);
  const results = resultIdentifiers(classification);
  return contractData.groups.map((group) => {
    const resolvedApi = group.selectors.flatMap((selector) => {
      const matches = expandSelector(selector, api);
      if (matches.length === 0) throw new Error(`${group.anchor}: selector matched no API IDs: ${selector}`);
      return matches;
    });
    const resolvedResults = (group.resultSelectors ?? []).flatMap((selector) => {
      const matches = expandSelector(selector, results);
      if (matches.length === 0) throw new Error(`${group.anchor}: selector matched no result IDs: ${selector}`);
      return matches;
    });
    return { ...group, api: resolvedApi, results: resolvedResults };
  });
}
