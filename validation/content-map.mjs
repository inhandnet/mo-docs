import fs from 'node:fs';
import path from 'node:path';

function relativePath(value) {
  return typeof value === 'string' && value.length > 0 && !value.includes('\\') &&
    !value.startsWith('/') && !value.split('/').some(part => part === '..' || part === '.' || !part);
}

// Top-level documentation sections with their own index page, e.g. docs/<board>/.
function sections(root) {
  const docs = path.join(root, 'docs');
  if (!fs.existsSync(docs)) return [];
  return fs.readdirSync(docs, {withFileTypes: true}).filter(entry => entry.isDirectory() &&
    ['index.md', 'index.mdx'].some(name => fs.existsSync(path.join(docs, entry.name, name)))).map(entry => entry.name).sort();
}

// Mapped hardware pages must not replace the documentation index or a board's
// index page. developer passes its registry product ids as `products`; source
// CI, which has no registry, reserves every top-level section with an index.
export function validateContentMap(root, map, {products = sections(root)} = {}) {
  if (map.schema_version !== 1 || !Array.isArray(map.routes) || !Array.isArray(map.assets)) {
    throw new Error('Unsupported content-map schema.');
  }
  const output = new Set(['docs/index.md', ...products.map(id => `docs/${id}/index.md`)]);
  const routes = new Set(['', ...products.map(id => `${id}/`)]);
  function source(name) {
    if (!relativePath(name)) throw new Error(`Invalid source path: ${name}`);
    const file = path.resolve(root, name);
    const real = fs.realpathSync(file);
    if (!real.startsWith(fs.realpathSync(root) + path.sep) || !fs.lstatSync(file).isFile()) {
      throw new Error(`Source must be a regular repository file: ${name}`);
    }
  }
  function unique(name) {
    if (output.has(name)) throw new Error(`Duplicate output path: ${name}`);
    output.add(name);
  }
  for (const entry of map.routes) {
    source(entry.source);
    if (!entry.source.endsWith('.md')) throw new Error('Page sources must be Markdown.');
    if (!/^(?:[a-z0-9-]+\/)+$/.test(entry.route) || routes.has(entry.route)) {
      throw new Error(`Invalid or duplicate route: ${entry.route}`);
    }
    routes.add(entry.route);
    if (!relativePath(entry.original) || !entry.original.startsWith('docs/') || !entry.original.endsWith('.mdx')) {
      throw new Error(`Invalid document identity: ${entry.original}`);
    }
    unique(entry.original.replace(/\.mdx$/, '.md'));
    const text = fs.readFileSync(path.join(root, entry.source), 'utf8');
    if (!/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/.test(text)) throw new Error(`Missing page front matter: ${entry.source}`);
  }
  for (const entry of map.assets) {
    source(entry.source);
    if (!relativePath(entry.target) || !/^(img|downloads)\//.test(entry.target)) {
      throw new Error(`Invalid asset target: ${entry.target}`);
    }
    unique(`static/${entry.target}`);
  }
  return map;
}

// Hardware maps are maintained per product: hardware/products/<dir>/hardware-map.json
// holds that product's routes and assets ({schema_version: 1, product, routes,
// assets}); content/hardware-map.json keeps shared sections only. `products`
// lists {id, hardware} (developer passes its registry; source CI derives them
// from hardware/products/<dir> with the id-without-dashes convention). Returns
// the combined map, checked by validateContentMap across all files, and the
// files that were read.
export function loadHardwareMaps(root, {products} = {}) {
  const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
  const exists = file => fs.existsSync(path.join(root, file));
  const files = [], routes = [], assets = [];
  let list = products;
  if (!list) {
    const dir = path.join(root, 'hardware/products');
    list = fs.existsSync(dir) ? fs.readdirSync(dir, {withFileTypes: true}).filter(entry => entry.isDirectory()).flatMap(entry => {
      const file = `hardware/products/${entry.name}/hardware-map.json`;
      if (!exists(file)) return [];
      const id = read(file).product;
      if (typeof id !== 'string' || id.replaceAll('-', '') !== entry.name) throw new Error(`${file}: product ${id} does not match its directory`);
      return [{id, hardware: `hardware/products/${entry.name}`}];
    }) : [];
  }
  const ids = list.map(product => product.id);
  if (exists('content/hardware-map.json')) {
    const map = read('content/hardware-map.json');
    if (map.schema_version !== 1 || !Array.isArray(map.routes) || !Array.isArray(map.assets)) throw new Error('content/hardware-map.json: unsupported schema');
    for (const entry of map.routes) if (ids.includes(String(entry.route).split('/')[0])) throw new Error(`content/hardware-map.json: route ${entry.route} belongs in that product's hardware-map.json`);
    for (const entry of [...map.routes, ...map.assets]) if (String(entry.source).startsWith('hardware/products/')) throw new Error(`content/hardware-map.json: ${entry.source} belongs in that product's hardware-map.json`);
    files.push({file: 'content/hardware-map.json', product: null});
    routes.push(...map.routes); assets.push(...map.assets);
  }
  for (const {id, hardware} of list) {
    const file = `${hardware}/hardware-map.json`;
    if (!exists(file)) continue;
    const map = read(file);
    if (map.schema_version !== 1 || map.product !== id || !Array.isArray(map.routes) || !Array.isArray(map.assets) ||
        Object.keys(map).some(key => !['schema_version', 'product', 'routes', 'assets'].includes(key))) {
      throw new Error(`${file}: expected {schema_version: 1, product: "${id}", routes, assets}`);
    }
    for (const entry of map.routes) {
      if (!String(entry.route).startsWith(`${id}/`) || !String(entry.original).startsWith(`docs/${id}/`)) throw new Error(`${file}: route ${entry.route} must stay in ${id}/ and docs/${id}/`);
    }
    for (const entry of [...map.routes, ...map.assets]) if (!String(entry.source).startsWith(`${hardware}/`)) throw new Error(`${file}: source ${entry.source} must be inside ${hardware}/`);
    files.push({file, product: id});
    routes.push(...map.routes); assets.push(...map.assets);
  }
  // Without a registry, validateContentMap reserves every documentation section as before.
  return {map: validateContentMap(root, {schema_version: 1, routes, assets}, products ? {products: ids} : {}), files};
}
