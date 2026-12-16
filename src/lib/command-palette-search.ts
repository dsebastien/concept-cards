/**
 * Search logic of the command palette.
 *
 * Pure functions: they build plain item descriptors and the flat list of rows
 * (group headers and items) that the palette renders in a virtual list.
 */

import type { CommandType } from '@/types/command-type.intf'
import type { Concept } from '@/types/concept.intf'
import type { ViewMode } from '@/types/view-mode.intf'

interface PaletteItemBase {
    id: string
    type: CommandType
    title: string
    subtitle: string
}

export interface ConceptPaletteItem extends PaletteItemBase {
    type: 'concept'
    concept: Concept
}

export interface ActionPaletteItem extends PaletteItemBase {
    type: 'action'
    viewMode: ViewMode
}

export interface CategoryPaletteItem extends PaletteItemBase {
    type: 'category'
    category: string
}

export type PaletteItem = ConceptPaletteItem | ActionPaletteItem | CategoryPaletteItem

export interface PaletteHeaderRow {
    kind: 'header'
    id: string
    label: string
    /** True for the first header of the list (no gap above it) */
    isFirst: boolean
}

export interface PaletteItemRow {
    kind: 'item'
    item: PaletteItem
    /** Index of the item among all items, used for the selection */
    itemIndex: number
}

export type PaletteRow = PaletteHeaderRow | PaletteItemRow

export interface PaletteResults {
    /** Items in display order */
    items: PaletteItem[]
    /** Headers and items in display order */
    rows: PaletteRow[]
    /** Row index of each item, by item index */
    rowIndexByItemIndex: number[]
}

const ACTION_ITEMS: readonly ActionPaletteItem[] = [
    {
        id: 'action-grid',
        type: 'action',
        title: 'Switch to Grid View',
        subtitle: 'Display concepts in a grid layout',
        viewMode: 'grid'
    },
    {
        id: 'action-list',
        type: 'action',
        title: 'Switch to List View',
        subtitle: 'Display concepts in a list layout',
        viewMode: 'list'
    }
]

const categoryItemsCache = new WeakMap<readonly string[], CategoryPaletteItem[]>()

const getCategoryItems = (categories: readonly string[]): CategoryPaletteItem[] => {
    let items = categoryItemsCache.get(categories)
    if (!items) {
        items = categories.map((category) => ({
            id: `category-${category}`,
            type: 'category',
            title: `Filter: ${category}`,
            subtitle: `Show only ${category === 'All' ? 'all concepts' : `${category} concepts`}`,
            category
        }))
        categoryItemsCache.set(categories, items)
    }
    return items
}

const appendGroup = (results: PaletteResults, label: string, items: readonly PaletteItem[]) => {
    if (items.length === 0) return
    results.rows.push({
        kind: 'header',
        id: `header-${label}`,
        label,
        isFirst: results.rows.length === 0
    })
    for (const item of items) {
        const itemIndex = results.items.length
        results.rowIndexByItemIndex.push(results.rows.length)
        results.items.push(item)
        results.rows.push({ kind: 'item', item, itemIndex })
    }
}

/** A concept item with its search text, lower-cased once */
interface ConceptSearchEntry {
    item: ConceptPaletteItem
    name: string
    summary: string
    tags: string[]
    aliases: string[]
}

const conceptEntriesCache = new WeakMap<readonly Concept[], ConceptSearchEntry[]>()

/** Built on the first query for a concepts array, then reused */
const getConceptEntries = (concepts: readonly Concept[]): ConceptSearchEntry[] => {
    let entries = conceptEntriesCache.get(concepts)
    if (!entries) {
        entries = concepts.map((concept) => ({
            item: {
                id: `concept-${concept.id}`,
                type: 'concept',
                title: concept.name,
                subtitle: concept.summary,
                concept
            },
            name: concept.name.toLowerCase(),
            summary: concept.summary.toLowerCase(),
            tags: concept.tags.map((tag) => tag.toLowerCase()),
            aliases: (concept.aliases ?? []).map((alias) => alias.toLowerCase())
        }))
        conceptEntriesCache.set(concepts, entries)
    }
    return entries
}

const RANK_COUNT = 5

/**
 * Rank of a concept for a lower-cased query, or -1 when it does not match.
 * 0: exact title, 1: title starts with the query, 2: title contains it,
 * 3: an alias contains it, 4: a tag or the summary contains it.
 */
const rankConcept = (entry: ConceptSearchEntry, query: string): number => {
    if (entry.name === query) return 0
    if (entry.name.startsWith(query)) return 1
    if (entry.name.includes(query)) return 2
    if (entry.aliases.some((alias) => alias.includes(query))) return 3
    if (entry.summary.includes(query) || entry.tags.some((tag) => tag.includes(query))) return 4
    return -1
}

const matchConcepts = (concepts: readonly Concept[], query: string): ConceptPaletteItem[] => {
    const buckets: ConceptPaletteItem[][] = Array.from({ length: RANK_COUNT }, () => [])
    for (const entry of getConceptEntries(concepts)) {
        const rank = rankConcept(entry, query)
        if (rank >= 0) buckets[rank]!.push(entry.item)
    }
    return buckets.flat()
}

const matchesTitleOrSubtitle = (item: PaletteItem, query: string): boolean =>
    item.title.toLowerCase().includes(query) || item.subtitle.toLowerCase().includes(query)

/**
 * Build the items and rows of the palette for a query.
 * An empty or blank query lists only the actions and the category filters.
 * A query matches concepts (title, summary, tags, aliases), actions and
 * category filters with a case-insensitive substring match.
 */
export function buildPaletteResults(
    query: string,
    concepts: readonly Concept[],
    categories: readonly string[]
): PaletteResults {
    const results: PaletteResults = { items: [], rows: [], rowIndexByItemIndex: [] }
    const lowerQuery = query.trim().toLowerCase()
    const categoryItems = getCategoryItems(categories)

    if (!lowerQuery) {
        appendGroup(results, 'Actions', ACTION_ITEMS)
        appendGroup(results, 'Filter by Category', categoryItems)
        return results
    }

    appendGroup(results, 'Concepts', matchConcepts(concepts, lowerQuery))
    appendGroup(
        results,
        'Actions',
        ACTION_ITEMS.filter((item) => matchesTitleOrSubtitle(item, lowerQuery))
    )
    appendGroup(
        results,
        'Filter by Category',
        categoryItems.filter((item) => matchesTitleOrSubtitle(item, lowerQuery))
    )
    return results
}

/**
 * Row indexes to render: the given indexes (ascending, as a virtual list gives
 * them) plus the pinned index, in ascending order. The palette pins the row of
 * the selected item, so that row stays in the DOM when it scrolls out of view.
 */
export function withPinnedIndex(
    indexes: readonly number[],
    pinnedIndex: number | undefined
): number[] {
    if (pinnedIndex === undefined || pinnedIndex < 0) return [...indexes]
    const first = indexes[0]
    const last = indexes[indexes.length - 1]
    if (first === undefined || last === undefined) return [pinnedIndex]
    if (pinnedIndex < first) return [pinnedIndex, ...indexes]
    if (pinnedIndex > last) return [...indexes, pinnedIndex]
    return [...indexes]
}
