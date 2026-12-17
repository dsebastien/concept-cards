/**
 * Horizontal page container shared by the header, the page sections and the footer.
 *
 * One definition keeps their left and right edges on the same line at every width.
 * The container grows with the screen (up to 2800px), so large desktops use their width:
 * the concept grid adds columns as its container gets wider. Text blocks set their own
 * narrower max-width inside the container to stay comfortable to read.
 */
export const PAGE_CONTAINER_WIDTH = 'mx-auto max-w-[2800px]'

/** Side gutters below the `lg` breakpoint (the header uses smaller ones there) */
export const PAGE_GUTTER_MOBILE = 'px-6 sm:px-10 md:px-16'

/** Side gutters from the `lg` breakpoint: the same for the header, the sections and the footer */
export const PAGE_GUTTER_DESKTOP = 'lg:px-20 xg:px-16 xl:px-24'

/** Full container: width limit and side gutters */
export const PAGE_CONTAINER = `${PAGE_CONTAINER_WIDTH} ${PAGE_GUTTER_MOBILE} ${PAGE_GUTTER_DESKTOP}`

/**
 * Wrapper for a block placed outside a page section: from the `lg` breakpoint it gets the width
 * limit and the gutters of the page container, so the block inside can line up with the grid
 */
export const PAGE_COLUMN_WRAPPER = `${PAGE_CONTAINER_WIDTH} ${PAGE_GUTTER_DESKTOP}`

/**
 * Narrow column (896px) for the title, stats and search blocks of the list pages: centered under
 * the `lg` breakpoint, at the left edge of the page content (the edge of the grid) from `lg`
 */
export const NARROW_COLUMN = 'mx-auto max-w-4xl lg:mx-0'

/**
 * Narrow column placed in PAGE_COLUMN_WRAPPER, outside a page section: it has the mobile gutters
 * under the `lg` breakpoint, and none from `lg`, where the wrapper has the desktop gutters
 */
export const NARROW_COLUMN_WITH_GUTTERS = `${NARROW_COLUMN} ${PAGE_GUTTER_MOBILE} lg:px-0`
