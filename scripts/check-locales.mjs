import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import ts from 'typescript'

const root = new URL('../', import.meta.url)

async function loadCatalog(name) {
  const source = await readFile(new URL(`src/i18n/locales/${name}.ts`, root), 'utf8')
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } })
  return (await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`)).default
}

function flatten(messages, prefix = '', result = {}) {
  for (const [key, value] of Object.entries(messages)) {
    const path = prefix ? `${prefix}.${key}` : key
    if (typeof value === 'string') {
      assert.ok(value.trim(), `Empty message: ${path}`)
      result[path] = value
    } else {
      assert.ok(value && typeof value === 'object' && !Array.isArray(value), `Invalid message group: ${path}`)
      flatten(value, path, result)
    }
  }
  return result
}

function placeholders(message, key) {
  const names = [...message.matchAll(/\{([a-zA-Z][a-zA-Z0-9]*)\}/g)].map(match => match[1]).sort()
  assert.ok(!/[{}]/.test(message.replace(/\{'\|'\}|\{([a-zA-Z][a-zA-Z0-9]*)\}/g, '')), `Malformed interpolation: ${key}`)
  assert.ok(!/[<>@]/.test(message), `Use slots or named interpolation instead of HTML or literal @: ${key}`)
  return names
}

const tokenAliases = {
  'experience.period': { '12': 'Dec', '5': 'May' },
  'projects.mountainDog.period': { '11': 'Nov' },
  'projects.mountainDog.shortMeta': { 'ADR': 'ADRs' },
  'projects.mountainDog.outcome': { 'commit': 'commit' },
  'skills.proof.appDetail': { 'ADR': 'ADRs' }
}

const tokenExceptions = {
  'common.metadata.description': ['4'],
  'hero.spec.tenureValue': [],
  'projects.scratchTicketBoard.outcome': ['CLI']
}

const zh = flatten(await loadCatalog('zh-TW'))
const en = flatten(await loadCatalog('en'))
assert.deepEqual(Object.keys(en).sort(), Object.keys(zh).sort(), 'Locale keys must match exactly')

for (const [key, original] of Object.entries(zh)) {
  assert.deepEqual(placeholders(en[key], key), placeholders(original, key), `Interpolation mismatch: ${key}`)
  assert.ok(!/[\u3400-\u9fff]/u.test(en[key]), `Untranslated Chinese in English message: ${key}`)
  // Keep original technical names and numeric facts across translations.
  for (const token of original.match(/[A-Za-z][A-Za-z0-9]*|\d+\+?/g) ?? []) {
    if (tokenExceptions[key]?.includes(token)) continue
    const expected = tokenAliases[key]?.[token] ?? token
    assert.ok(en[key].includes(expected), `Original name or number '${token}' missing in ${key}`)
  }
}

console.log(`Locale check passed: ${Object.keys(zh).length} messages, matching keys, interpolations, and preserved technical facts.`)
