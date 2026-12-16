import { cn } from '@/lib/utils'
import { PAGE_CONTAINER } from '@/components/layout/page-container'
import type { SectionProps } from '@/types/section-props.intf'

const Section: React.FC<SectionProps> = ({ children, className, fullWidth = false, id }) => {
    return (
        <section
            id={id}
            className={cn(
                'xg:py-24 py-12 sm:py-14 md:py-16 lg:py-20 xl:py-28',
                fullWidth ? 'w-full' : PAGE_CONTAINER,
                className
            )}
        >
            {children}
        </section>
    )
}

export default Section
