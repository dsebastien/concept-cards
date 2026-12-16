import { describe, expect, test } from 'bun:test'
import { buildPaletteResults, withPinnedIndex } from './command-palette-search'
import type { Concept } from '@/types/concept.intf'

const makeConcept = (
    id: string,
    name: string,
    extra: Partial<Pick<Concept, 'summary' | 'tags' | 'aliases'>> = {}
): Concept =>
    ({
        id,
        name,
        summary: extra.summary ?? `Summary of ${name}`,
        explanation: '',
        tags: extra.tags ?? [],
        aliases: extra.aliases,
        category: 'Methods',
        icon: 'FaLightbulb',
        featured: false,
        relatedConcepts: [],
        relatedNotes: [],
        articles: [],
        books: [],
        references: [],
        tutorials: []
    }) as unknown as Concept

const CATEGORIES = ['All', 'Methods', 'Cognitive Biases']

const titlesOf = (results: ReturnType<typeof buildPaletteResults>) =>
    results.items.map((item) => item.title)

describe('buildPaletteResults with an empty query', () => {
    const concepts = [makeConcept('zettelkasten', 'Zettelkasten')]

    test('lists only the actions and the category filters, no concepts', () => {
        const results = buildPaletteResults('', concepts, CATEGORIES)
        expect(titlesOf(results)).toEqual([
            'Switch to Grid View',
            'Switch to List View',
            'Filter: All',
            'Filter: Methods',
            'Filter: Cognitive Biases'
        ])
        expect(results.items.some((item) => item.type === 'concept')).toBe(false)
    })

    test('a blank query is the same as an empty query', () => {
        expect(titlesOf(buildPaletteResults('   ', concepts, CATEGORIES))).toEqual(
            titlesOf(buildPaletteResults('', concepts, CATEGORIES))
        )
    })

    test('rows are the Actions header, the actions, the category header, the categories', () => {
        const results = buildPaletteResults('', concepts, CATEGORIES)
        expect(
            results.rows.map((row) => (row.kind === 'header' ? `# ${row.label}` : row.item.title))
        ).toEqual([
            '# Actions',
            'Switch to Grid View',
            'Switch to List View',
            '# Filter by Category',
            'Filter: All',
            'Filter: Methods',
            'Filter: Cognitive Biases'
        ])
    })

    test('action and category items carry what their command needs', () => {
        const results = buildPaletteResults('', concepts, CATEGORIES)
        const grid = results.items[0]
        const all = results.items[2]
        expect(grid).toMatchObject({ type: 'action', viewMode: 'grid' })
        expect(all).toMatchObject({
            type: 'category',
            category: 'All',
            subtitle: 'Show only all concepts'
        })
        expect(results.items[3]).toMatchObject({ subtitle: 'Show only Methods concepts' })
    })
})

describe('buildPaletteResults with a query', () => {
    test('matches concepts on title, summary, tags and aliases, case-insensitive', () => {
        const concepts = [
            makeConcept('a', 'Anchoring Bias'),
            makeConcept('b', 'Second Brain', { summary: 'A store for your notes' }),
            makeConcept('c', 'Flow', { tags: ['focus'] }),
            makeConcept('d', 'Spaced Repetition', { aliases: ['SRS'] }),
            makeConcept('e', 'Unrelated')
        ]
        const names = (query: string) =>
            buildPaletteResults(query, concepts, [])
                .items.filter((item) => item.type === 'concept')
                .map((item) => item.title)

        expect(names('ANCHORING')).toEqual(['Anchoring Bias'])
        expect(names('your notes')).toEqual(['Second Brain'])
        expect(names('Focus')).toEqual(['Flow'])
        expect(names('srs')).toEqual(['Spaced Repetition'])
        expect(names('nothing like this')).toEqual([])
    })

    test('trims the query', () => {
        const concepts = [makeConcept('flow', 'Flow')]
        expect(titlesOf(buildPaletteResults('  flow  ', concepts, []))).toEqual(['Flow'])
    })

    test('orders concepts: exact title, title prefix, title substring, alias, tag or summary', () => {
        const concepts = [
            makeConcept('summary-hit', 'Alpha', { summary: 'About bias in people' }),
            makeConcept('tag-hit', 'Beta', { tags: ['bias'] }),
            makeConcept('alias-hit', 'Gamma', { aliases: ['Bias of gamma'] }),
            makeConcept('contains-1', 'Anchoring Bias'),
            makeConcept('prefix-1', 'Bias Blind Spot'),
            makeConcept('exact', 'Bias'),
            makeConcept('contains-2', 'Confirmation Bias'),
            makeConcept('prefix-2', 'Biased Sampling')
        ]
        expect(titlesOf(buildPaletteResults('bias', concepts, []))).toEqual([
            'Bias',
            'Bias Blind Spot',
            'Biased Sampling',
            'Anchoring Bias',
            'Confirmation Bias',
            'Gamma',
            'Alpha',
            'Beta'
        ])
    })

    test('filters actions and categories on title and subtitle, after the concepts', () => {
        const concepts = [makeConcept('grid-systems', 'Grid Systems')]
        const results = buildPaletteResults('grid', concepts, ['All', 'Methods'])
        expect(titlesOf(results)).toEqual(['Grid Systems', 'Switch to Grid View'])
        expect(titlesOf(buildPaletteResults('methods', [], ['All', 'Methods']))).toEqual([
            'Filter: Methods'
        ])
        expect(titlesOf(buildPaletteResults('all concepts', [], ['All', 'Methods']))).toEqual([
            'Filter: All'
        ])
    })

    test('rows carry group headers and each item row knows its item index', () => {
        const concepts = [makeConcept('lists', 'Lists'), makeConcept('checklist', 'Checklist')]
        const results = buildPaletteResults('list', concepts, ['All'])
        expect(
            results.rows.map((row) =>
                row.kind === 'header'
                    ? `# ${row.label}${row.isFirst ? ' (first)' : ''}`
                    : `${row.itemIndex} ${row.item.title}`
            )
        ).toEqual([
            '# Concepts (first)',
            '0 Lists',
            '1 Checklist',
            '# Actions',
            '2 Switch to List View'
        ])
        expect(results.rowIndexByItemIndex).toEqual([1, 2, 4])
    })

    test('a query that matches only categories starts with the category header', () => {
        const results = buildPaletteResults('cognitive', [makeConcept('flow', 'Flow')], CATEGORIES)
        expect(results.rows[0]).toMatchObject({
            kind: 'header',
            label: 'Filter by Category',
            isFirst: true
        })
        expect(titlesOf(results)).toEqual(['Filter: Cognitive Biases'])
        expect(results.rowIndexByItemIndex).toEqual([1])
    })

    test('a query that matches only an action starts with the Actions header', () => {
        const results = buildPaletteResults('switch to grid', [], CATEGORIES)
        expect(results.rows[0]).toMatchObject({ kind: 'header', label: 'Actions', isFirst: true })
        expect(titlesOf(results)).toEqual(['Switch to Grid View'])
        expect(results.rowIndexByItemIndex).toEqual([1])
    })

    test('an exact title match ignores case and surrounding spaces', () => {
        const concepts = [
            makeConcept('bias-blind-spot', 'Bias Blind Spot'),
            makeConcept('bias', 'Bias')
        ]
        expect(titlesOf(buildPaletteResults('  BIAS ', concepts, []))).toEqual([
            'Bias',
            'Bias Blind Spot'
        ])
    })

    test('keeps the input order of concepts with the same rank', () => {
        const concepts = [
            makeConcept('c', 'Gamma Flow'),
            makeConcept('a', 'Alpha Flow'),
            makeConcept('b', 'Beta Flow')
        ]
        expect(titlesOf(buildPaletteResults('flow', concepts, []))).toEqual([
            'Gamma Flow',
            'Alpha Flow',
            'Beta Flow'
        ])
    })

    test('a concept with an empty summary and no aliases still matches on its title', () => {
        const concepts = [makeConcept('flow', 'Flow', { summary: '' })]
        expect(titlesOf(buildPaletteResults('flo', concepts, []))).toEqual(['Flow'])
        expect(titlesOf(buildPaletteResults('zzz', concepts, []))).toEqual([])
    })

    test('new concept or category arrays give new items', () => {
        const concepts = [makeConcept('flow', 'Flow')]
        const copy = [...concepts]
        expect(buildPaletteResults('flow', concepts, []).items[0]).not.toBe(
            buildPaletteResults('flow', copy, []).items[0]
        )
        const categories = ['All', 'Methods']
        expect(buildPaletteResults('', [], categories).items[2]).not.toBe(
            buildPaletteResults('', [], [...categories]).items[2]
        )
    })

    test('rows and item indexes stay consistent for a large set and a one-letter query', () => {
        const concepts = Array.from({ length: 5000 }, (_, i) =>
            makeConcept(`concept-${i}`, `Concept ${i}`, { summary: i % 2 ? 'odd one' : 'even' })
        )
        const results = buildPaletteResults('o', concepts, CATEGORIES)
        const headers = results.rows.filter((row) => row.kind === 'header').length
        expect(results.rows.length).toBe(results.items.length + headers)
        expect(results.rowIndexByItemIndex).toHaveLength(results.items.length)
        results.rowIndexByItemIndex.forEach((rowIndex, itemIndex) => {
            const row = results.rows[rowIndex]
            expect(row?.kind).toBe('item')
            if (row?.kind === 'item') {
                expect(row.itemIndex).toBe(itemIndex)
                expect(row.item).toBe(results.items[itemIndex]!)
            }
            if (itemIndex > 0) {
                expect(rowIndex).toBeGreaterThan(results.rowIndexByItemIndex[itemIndex - 1]!)
            }
        })
    })

    test('no match gives no rows', () => {
        const results = buildPaletteResults('zzz', [makeConcept('flow', 'Flow')], ['All'])
        expect(results.rows).toEqual([])
        expect(results.items).toEqual([])
    })

    test('the same concept gives the same item object for two queries', () => {
        const concepts = [makeConcept('flow', 'Flow')]
        const first = buildPaletteResults('fl', concepts, [])
        const second = buildPaletteResults('flo', concepts, [])
        expect(first.items[0]).toBe(second.items[0]!)
        expect(first.items[0]).toMatchObject({
            id: 'concept-flow',
            type: 'concept',
            title: 'Flow',
            subtitle: 'Summary of Flow'
        })
    })
})

describe('withPinnedIndex', () => {
    test('keeps the indexes when the pinned index is already among them', () => {
        expect(withPinnedIndex([4, 5, 6, 7], 4)).toEqual([4, 5, 6, 7])
        expect(withPinnedIndex([4, 5, 6, 7], 6)).toEqual([4, 5, 6, 7])
        expect(withPinnedIndex([4, 5, 6, 7], 7)).toEqual([4, 5, 6, 7])
    })

    test('puts a pinned index that comes before the range first', () => {
        expect(withPinnedIndex([40, 41, 42], 3)).toEqual([3, 40, 41, 42])
        expect(withPinnedIndex([1, 2], 0)).toEqual([0, 1, 2])
    })

    test('puts a pinned index that comes after the range last', () => {
        expect(withPinnedIndex([0, 1, 2], 90)).toEqual([0, 1, 2, 90])
    })

    test('keeps the indexes when there is no pinned index', () => {
        expect(withPinnedIndex([0, 1, 2], undefined)).toEqual([0, 1, 2])
        expect(withPinnedIndex([0, 1, 2], -1)).toEqual([0, 1, 2])
    })

    test('an empty range gives only the pinned index', () => {
        expect(withPinnedIndex([], 5)).toEqual([5])
        expect(withPinnedIndex([], undefined)).toEqual([])
    })

    test('does not change the given array', () => {
        const indexes = [10, 11]
        withPinnedIndex(indexes, 2)
        withPinnedIndex(indexes, 20)
        expect(indexes).toEqual([10, 11])
    })
})
