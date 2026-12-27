/**
 * Build a MongoDB filter object from request query parameters.
 * Supports exact match, partial text search, date ranges, and
 * boolean filters. Used by list endpoints to avoid duplicating
 * filter logic across controllers.
 */
export function buildFilter(query, schema) {
  const filter = {};

  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === '') continue;

    if (key === 'search' && schema.searchFields) {
      filter.$or = schema.searchFields.map((field) => ({
        [field]: { $regex: value, $options: 'i' },
      }));
      continue;
    }

    if (key.endsWith('From') || key.endsWith('To')) {
      const field = key.replace(/From$|To$/, '');
      if (!filter[field]) filter[field] = {};
      if (key.endsWith('From')) filter[field].$gte = new Date(value);
      if (key.endsWith('To')) filter[field].$lte = new Date(value);
      continue;
    }

    if (value === 'true' || value === 'false') {
      filter[key] = value === 'true';
      continue;
    }

    filter[key] = value;
  }

  return filter;
}

export function buildSort(sortParam, defaultSort = '-createdAt') {
  const sortStr = sortParam || defaultSort;
  const sort = {};

  for (const field of sortStr.split(',')) {
    if (field.startsWith('-')) {
      sort[field.slice(1)] = -1;
    } else {
      sort[field] = 1;
    }
  }

  return sort;
}
