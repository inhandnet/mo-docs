// Accessory lists are maintained per product in its hardware directory,
// hardware/products/<dir>/accessories.json, so adding a product never edits a
// shared file. The family file hardware/accessories/accessories.json keeps the
// shared note only. Merging rebuilds the website list: an accessory listed by
// several products must be identical in each file (boards aside), and order
// numbers sort the list.

const STATUS = ['tested', 'selected', 'coming-soon', 'available'];
// The website list's field order; boards is derived from the product files.
const BASE = ['id', 'name', 'spec', 'category', 'boards', 'tier', 'status', 'shop_url', 'docs_url'];
const OPTIONAL = ['options', 'reference_url'];

export function validateAccessoryHeader(data, file = 'hardware/accessories/accessories.json') {
  if (data?.schema_version !== 2 || typeof data.note !== 'string' || Object.keys(data).some(key => !['schema_version', 'note'].includes(key))) {
    throw new Error(`${file}: expected {schema_version: 2, note}; accessories are listed per product`);
  }
  return data;
}

export function validateProductAccessories(data, {product, file}) {
  if (data?.schema_version !== 1 || data.product !== product || !Array.isArray(data.accessories) ||
      Object.keys(data).some(key => !['schema_version', 'product', 'updated', 'accessories'].includes(key))) {
    throw new Error(`${file}: expected {schema_version: 1, product: "${product}", updated, accessories}`);
  }
  if (data.updated !== undefined && !/^\d{4}-\d{2}-\d{2}/.test(data.updated)) throw new Error(`${file}: updated must start with a YYYY-MM-DD date`);
  const ids = new Set();
  for (const item of data.accessories) {
    const where = `${file}: ${item?.id ?? 'accessory'}`;
    if (typeof item?.id !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(item.id) || ids.has(item.id)) throw new Error(`${where}: invalid or duplicate id`);
    ids.add(item.id);
    if (!Number.isSafeInteger(item.order) || item.order < 0) throw new Error(`${where}: order must be a non-negative integer`);
    for (const key of ['name', 'spec', 'category', 'tier']) if (typeof item[key] !== 'string' || !item[key]) throw new Error(`${where}: ${key} is required`);
    if (!STATUS.includes(item.status)) throw new Error(`${where}: status must be one of ${STATUS.join(', ')}`);
    for (const key of ['shop_url', 'docs_url']) if (item[key] !== null && typeof item[key] !== 'string') throw new Error(`${where}: ${key} must be a string or null`);
    if ('options' in item && (!Array.isArray(item.options) || item.options.some(option => typeof option !== 'string'))) throw new Error(`${where}: options must list strings`);
    if ('reference_url' in item && item.reference_url !== null && typeof item.reference_url !== 'string') throw new Error(`${where}: reference_url must be a string or null`);
    const unknown = Object.keys(item).filter(key => key !== 'order' && key !== 'boards' && !BASE.includes(key) && !OPTIONAL.includes(key));
    if ('boards' in item) throw new Error(`${where}: boards is derived from the product files`);
    if (unknown.length) throw new Error(`${where}: unknown fields ${unknown.join(', ')}`);
  }
  return data;
}

// `lists` are [{product, file, data}] in product order (validated files).
export function mergeProductAccessories(lists, {note}) {
  const byId = new Map(), orders = new Map();
  for (const {product, file, data} of lists) {
    for (const item of data.accessories) {
      const previous = byId.get(item.id);
      if (previous) {
        const keys = new Set([...Object.keys(previous.item), ...Object.keys(item)]);
        for (const key of keys) if (JSON.stringify(previous.item[key]) !== JSON.stringify(item[key])) throw new Error(`${file}: accessory ${item.id} differs from ${previous.file} in ${key}`);
        previous.boards.push(product);
        continue;
      }
      if (orders.has(item.order)) throw new Error(`${file}: order ${item.order} of ${item.id} is also used by ${orders.get(item.order)}`);
      orders.set(item.order, item.id);
      byId.set(item.id, {item, file, boards: [product]});
    }
  }
  const accessories = [...byId.values()].sort((a, b) => a.item.order - b.item.order).map(({item, boards}) => {
    const entry = {};
    for (const key of BASE) entry[key] = key === 'boards' ? boards : item[key];
    for (const key of OPTIONAL) if (key in item) entry[key] = item[key];
    return entry;
  });
  const updated = lists.map(({data}) => data.updated).filter(Boolean).sort().at(-1);
  return {schema_version: 1, note, accessories, ...(updated && {updated})};
}
