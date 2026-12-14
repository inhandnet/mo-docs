import fs from 'node:fs';
import path from 'node:path';
import {validateMDX} from './content.mjs';
import {loadHardwareMaps} from './content-map.mjs';
import {validateAccessoryHeader, validateProductAccessories, mergeProductAccessories} from './accessories.mjs';
import {validateResourceMap} from './resources.mjs';
import {validateSpecifications} from './specifications.mjs';

// Options come from the developer registry: `products` lists {id, hardware}
// for every product documented in this repository. Without it (source CI) the
// hardware/products/<board without dashes> convention identifies each board.
export function checkContent(root, {products} = {}) {
  const errors=[];let documents=0;let assets=0;
  const read=file=>JSON.parse(fs.readFileSync(path.join(root,file),'utf8'));
  function walk(directory) {
    const result=[];
    for(const item of fs.readdirSync(path.join(root,directory),{withFileTypes:true})) {
      const name=`${directory}/${item.name}`;
      if(item.isSymbolicLink()){errors.push(`${name}: symlinks are not content`);continue;}
      if(item.isDirectory())result.push(...walk(name));else result.push(name);
    }
    return result;
  }
  for(const entry of ['src','plugins','docusaurus.config.ts','sidebars.ts']) {
    if(fs.existsSync(path.join(root,entry)))errors.push(`${entry}: website implementation belongs in developer`);
  }
  for(const file of walk('docs')) {
    if(file.endsWith('.mdx')) {
      errors.push(...validateMDX(fs.readFileSync(path.join(root,file),'utf8'),{root,file}));documents++;
    } else if(file.endsWith('.json')) {try{read(file);}catch(error){errors.push(`${file}: ${error.message}`);}}
  }
  const boards=products||(fs.existsSync(path.join(root,'hardware/products'))?fs.readdirSync(path.join(root,'hardware/products'),{withFileTypes:true})
    .filter(item=>item.isDirectory()).map(item=>({hardware:`hardware/products/${item.name}`,directory:item.name})):[]);
  try {
    const {map}=loadHardwareMaps(root,products?{products:products.map(product=>({id:product.id,hardware:product.hardware}))}:{});
    documents+=map.routes.length;assets+=map.assets.length;
    for(const entry of map.routes) {
      // These sources are rendered as Markdown; HTML implementation stays out
      // of authored content. Code fences are tutorial text and are excluded.
      const source=fs.readFileSync(path.join(root,entry.source),'utf8').replace(/(^|\n)(`{3,}|~{3,})[^\n]*\n[\s\S]*?\n\2(?=\n|$)/g,'\n');
      if(/<(script|style)\b|\bon(?:click|load|error)\s*=/i.test(source))errors.push(`${entry.source}: executable HTML is not content`);
    }
  }catch(error){errors.push(`hardware maps: ${error.message}`);}
  try {
    // Accessories are listed per product; an accessory shared by several
    // products must be identical in each list (contracts/accessories.mjs).
    const header=fs.existsSync(path.join(root,'hardware/accessories/accessories.json'))?validateAccessoryHeader(read('hardware/accessories/accessories.json')):{note:''};
    const lists=[];
    for(const board of boards) {
      const file=`${board.hardware}/accessories.json`;
      if(!fs.existsSync(path.join(root,file)))continue;
      const data=read(file);const id=board.id??data.product;
      if(!board.id&&String(id).replaceAll('-','')!==board.directory)throw Error(`${file}: product ${id} does not match its directory`);
      lists.push({product:id,file,data:validateProductAccessories(data,{product:id,file})});
    }
    mergeProductAccessories(lists,{note:header.note});
  }catch(error){errors.push(`accessories: ${error.message}`);}
  try {
    if(fs.existsSync(path.join(root,'content/resource-map.json'))) {
      const resources=validateResourceMap(read('content/resource-map.json'));
      for(const file of [...resources.files,...resources.bundles]) if(fs.existsSync(path.join(root,'static',file.target)))throw Error(`Resource has a duplicate maintained source: ${file.target}`);
    }
  }catch(error){errors.push(`content/resource-map.json: ${error.message}`);}
  for(const board of boards) {
    const file=`${board.hardware}/overview/specifications.json`;
    try {
      if(!fs.existsSync(path.join(root,file)))continue;
      const data=read(file);
      validateSpecifications(data,board.id);
      if(!board.id&&data.board.replaceAll('-','')!==board.directory)throw Error(`board ${data.board} differs from ${board.hardware}`);
    }catch(error){errors.push(`Product specifications ${file}: ${error.message}`);}
  }
  for(const directory of ['static','hardware'])for(const file of walk(directory)) {
    const descriptor=fs.openSync(path.join(root,file),'r');const head=Buffer.alloc(80);
    try{fs.readSync(descriptor,head,0,80,0);}finally{fs.closeSync(descriptor);}
    if(head.toString().startsWith('version https://git-lfs.github.com/spec/v1'))errors.push(`${file}: unresolved LFS pointer`);
  }
  return {documents,assets,errors};
}
