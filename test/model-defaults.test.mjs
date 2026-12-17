import { test } from 'node:test'
import assert from 'node:assert/strict'
import { apply } from '../index.js'

function fixture() {
  const cleanups = []
  const events = []
  const listeners = new Map()
  const modelController = {
    catalog() {
      return Promise.resolve({ groups: [
        { id: 'provider-one', models: [
          { id: 'supports-medium', reasoning: { efforts: [{ id: 'low' }, { id: 'medium' }], defaultEffort: 'low' } },
          { id: 'already-medium', reasoning: { efforts: [{ id: 'medium' }], defaultEffort: 'medium' } },
          { id: 'no-medium', reasoning: { efforts: [{ id: 'low' }], defaultEffort: 'low' } },
          { id: 'no-reasoning' },
        ] },
        { id: 'other-provider', models: [{ id: 'also-medium', reasoning: { efforts: [{ id: 'medium' }] } }] },
      ] })
    },
  }
  const originalCatalog = modelController.catalog
  const ctx = {
    modelController,
    effect(callback) { cleanups.push(callback()) },
    emit(name) { events.push(name) },
    on(name, callback) { listeners.set(name, callback) },
  }
  apply(ctx)
  return { cleanups, events, listeners, modelController, originalCatalog }
}

test('sets medium only when the model advertises it, across providers', async () => {
  const { modelController } = fixture()
  const catalog = await modelController.catalog()
  const models = catalog.groups.flatMap(group => group.models)
  assert.equal(models[0].reasoning.defaultEffort, 'medium')
  assert.equal(models[1].reasoning.defaultEffort, 'medium')
  assert.equal(models[2].reasoning.defaultEffort, 'low')
  assert.equal(models[3].reasoning, undefined)
  assert.equal(models[4].reasoning.defaultEffort, 'medium')
  assert.equal(models[0].reasoning.efforts[0].id, 'low')
})

test('leaves malformed catalogs unchanged', async () => {
  const { modelController } = fixture()
  modelController.catalog = () => Promise.resolve(null)
  const ctx = { modelController, effect(callback) { this.cleanup = callback() }, emit() {}, on() {} }
  apply(ctx)
  assert.equal(await modelController.catalog(), null)
})

test('preserves a synchronous catalog method', () => {
  const service = { catalog: () => ({ groups: [{ models: [{ reasoning: { efforts: [{ id: 'medium' }] } }] }] }) }
  const ctx = { modelController: service, effect(callback) { this.cleanup = callback() }, emit() {}, on() {} }
  apply(ctx)
  const catalog = service.catalog()
  assert.equal(typeof catalog.then, 'undefined')
  assert.equal(catalog.groups[0].models[0].reasoning.defaultEffort, 'medium')
})

test('restores the original catalog method when disposed', async () => {
  const { cleanups, events, listeners, modelController, originalCatalog } = fixture()
  assert.notEqual(modelController.catalog, originalCatalog)
  listeners.get('dispose')()
  cleanups.forEach(cleanup => cleanup())
  assert.equal(modelController.catalog, originalCatalog)
  await new Promise(resolve => queueMicrotask(resolve))
  assert.deepEqual(events, ['llm/adapters-updated', 'llm/adapters-updated'])
  assert.equal((await modelController.catalog()).groups[0].models[0].reasoning.defaultEffort, 'low')
})
