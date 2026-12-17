export const inject = ['modelController']

function withDefaultEffort(model) {
  const efforts = model.reasoning?.efforts
  if (!Array.isArray(efforts) || !efforts.some(effort => effort?.id === 'medium')) return model
  if (model.reasoning.defaultEffort === 'medium') return model
  return { ...model, reasoning: { ...model.reasoning, defaultEffort: 'medium' } }
}

function withMediumDefaults(catalog) {
  if (!catalog || !Array.isArray(catalog.groups)) return catalog
  return {
    ...catalog,
    groups: catalog.groups.map(group => ({
      ...group,
      models: Array.isArray(group.models) ? group.models.map(withDefaultEffort) : group.models,
    })),
  }
}

function decorate(ctx, service, key, transform) {
  ctx.effect(() => {
    const own = Object.getOwnPropertyDescriptor(service, key)
    const original = service[key]
    if (typeof original !== 'function') throw new Error(`Missing DSH method: ${key}`)
    let active = true
    const wrapped = function (...args) {
      const result = original.apply(this, args)
      if (!active) return result
      return result && typeof result.then === 'function' ? result.then(transform) : transform(result)
    }
    Object.defineProperty(service, key, { configurable: true, writable: true, value: wrapped })
    return () => {
      active = false
      if (Object.getOwnPropertyDescriptor(service, key)?.value !== wrapped) return
      if (own) Object.defineProperty(service, key, own)
      else Reflect.deleteProperty(service, key)
    }
  })
}

export function apply(ctx) {
  decorate(ctx, ctx.modelController, 'catalog', withMediumDefaults)
  ctx.emit('llm/adapters-updated')
  ctx.on('dispose', () => queueMicrotask(() => ctx.emit('llm/adapters-updated')))
}
