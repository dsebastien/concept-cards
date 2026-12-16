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
