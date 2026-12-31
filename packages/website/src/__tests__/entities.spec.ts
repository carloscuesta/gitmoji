import { readFileSync } from 'fs'
import { resolve } from 'path'

const data: { gitmojis: { name: string; entity: string; emoji: string }[] } =
  JSON.parse(
    readFileSync(
      resolve(__dirname, '../../../gitmojis/src/gitmojis.json'),
      'utf8',
    ),
  )

describe('gitmoji HTML entities', () => {
  it('decodes every entity to its corresponding emoji', () => {
    const textarea = document.createElement('textarea')
    const normalize = (value: string) => value.replace(/\uFE0F/g, '')

    const mismatches = data.gitmojis.filter(({ entity, emoji }) => {
      if (!/^(?:&#(?:x[0-9a-fA-F]+|[0-9]+);)+$/.test(entity)) return true
      textarea.innerHTML = entity
      return normalize(textarea.value) !== normalize(emoji)
    })

    expect(mismatches.map(({ name, entity }) => ({ name, entity }))).toEqual([])
  })
})
