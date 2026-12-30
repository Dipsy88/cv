// Run after build.mjs. All tests use the built files and Node's standard library.
import assert from 'node:assert/strict';
import {readFileSync, statSync} from 'node:fs';
import {profile, contact} from './profile.mjs';

const dir = new URL('../dist/',import.meta.url);
const read = path => readFileSync(new URL(path,dir),'utf8');
for (const [lang, page] of [['en','index.html'], ['nb','no.html']]) {
  const html = read(page);
  const data = profile(lang);
  assert(html.includes(`<html lang="${lang}">`));
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size, ids.length, 'Duplicate ID on '+page);
  for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if (url.startsWith('#')) assert(ids.includes(url.slice(1)),url);
    else if (!/^(https:|mailto:)/.test(url)) {
      const file=new URL(url,dir);
      assert(file.href.startsWith(dir.href),url);
      assert(statSync(file).isFile(),url);
    }
  }
  for(const [,id] of html.matchAll(/aria-(?:controls|labelledby)="([^"]+)"/g)) assert(ids.includes(id),id);
  for(const [,tech] of html.matchAll(/data-select="([^"]+)"/g))
    assert(data.projects.some(p=>p.stack.includes(tech)), 'Empty filter '+tech);
  for (const project of data.projects) {
    assert(ids.includes(project.id));
    assert(!project.to || project.to>=project.from,project.id);
  }
  const microsoft=data.certs.filter(c=>c[0]==='Microsoft');
  assert.equal(microsoft.length,7);
  assert.equal(new Set(microsoft.map(c=>c[5])).size,7);
  assert.equal((html.match(/class="cert microsoft"/g)||[]).length,microsoft.length);
  assert.equal((html.match(/class="cert-status"/g)||[]).length,microsoft.length);
  for(const [,title,code,earned,expires,link] of microsoft) {
    assert(link.startsWith(contact.microsoft+'credentials/'));
    assert.match(link,/\/credentials\/[0-9a-f]{16}$/);
    assert(html.includes('href="'+link+'"'),title);
    assert(html.includes('datetime="'+earned+'"'),code);
    if (expires) {
      assert(earned<expires,code);
      assert(html.includes('data-active-until="'+expires+'"'),code);
    }
  }
  const json = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]*)<\/script>/)[1]);
  assert.equal(json.name,contact.name);
  assert.equal(json.url,contact.url);
  const downloads=new Set([...html.matchAll(/href="([^"]+\.pdf)" download/g)].map(m=>m[1]));
  assert.equal(downloads.size,2);
  for(const url of downloads){
    assert(url.includes(lang==='nb'?'-NO':'-EN'));
    const data=readFileSync(new URL(url,dir)).toString('latin1');
    assert(data.startsWith('%PDF-'));
    assert.equal((data.match(/\/Type\s*\/Page\b/g)||[]).length, url.includes('-Deta')?4:2);
  }
  console.log(page, data.projects.length, 'projects,',data.certs.length,'credentials, both PDFs and local links passed.');
}

