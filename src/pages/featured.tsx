import { useMemo, useCallback, useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import { FaStar, FaArrowLeft, FaArrowRight } from 'react-icons/fa'
import Section from '@/components/ui/section'
import {
    NARROW_COLUMN,
    NARROW_COLUMN_WITH_GUTTERS,
    PAGE_COLUMN_WRAPPER
} from '@/components/layout/page-container'
import { cn } from '@/lib/utils'
import { AnimatedPage, AnimatedHero, motion } from '@/components/ui/animated'
import AnimatedCounter from '@/components/ui/animated-counter'
import ConceptIcon from '@/components/concepts/concept-icon'
import ConceptDetailModal from '@/components/concepts/concept-detail-modal'
import { conceptsData } from '@/data'
import { useExploredConcepts } from '@/hooks/use-explored-concepts'
import type { Concept } from '@/types/concept'

// Colors for concept cards
const cardColors = [
    'from-amber-500/20 to-amber-600/10 border-amber-500/30 hover:border-amber-500/50',
    'from-pink-500/20 to-pink-600/10 border-pink-500/30 hover:border-pink-500/50',
    'from-blue-500/20 to-blue-600/10 border-blue-500/30 hover:border-blue-500/50',
    'from-green-500/20 to-green-600/10 border-green-500/30 hover:border-green-500/50',
    'from-purple-500/20 to-purple-600/10 border-purple-500/30 hover:border-purple-500/50',
    'from-cyan-500/20 to-cyan-600/10 border-cyan-500/30 hover:border-cyan-500/50',
    'from-red-500/20 to-red-600/10 border-red-500/30 hover:border-red-500/50',
    'from-indigo-500/20 to-indigo-600/10 border-indigo-500/30 hover:border-indigo-500/50',
    'from-teal-500/20 to-teal-600/10 border-teal-500/30 hover:border-teal-500/50',
    'from-orange-500/20 to-orange-600/10 border-orange-500/30 hover:border-orange-500/50'
]

const FeaturedPage: React.FC = () => {
    const navigate = useNavigate()
    const { isExplored, markAsExplored } = useExploredConcepts()
    const [selectedConcept, setSelectedConcept] = useState<Concept | null>(null)

    const featuredData = useMemo(() => {
        const concepts = conceptsData.concepts
        const totalConcepts = concepts.length

        // Get featured concepts sorted alphabetically
        const featuredConcepts = concepts
            .filter((c) => c.featured)
            .sort((a, b) => a.name.localeCompare(b.name))

        return {
            featuredConcepts,
            totalConcepts,
            featuredCount: featuredConcepts.length
        }
    }, [])

    const handleShowDetails = useCallback((concept: Concept) => {
        // Save scroll position before opening modal
        sessionStorage.setItem('scrollPosition', window.scrollY.toString())

        setSelectedConcept(concept)
        // Update URL for shareability without navigation
        window.history.pushState({}, '', `/concept/${concept.id}?from=/featured`)
    }, [])

    const handleCloseDetails = useCallback(() => {
        setSelectedConcept(null)
        // Restore URL to featured page
        window.history.pushState({}, '', '/featured')

        // Restore scroll position after closing modal
        requestAnimationFrame(() => {
            const savedPosition = sessionStorage.getItem('scrollPosition')
            if (savedPosition) {
                window.scrollTo(0, parseInt(savedPosition, 10))
                sessionStorage.removeItem('scrollPosition')
            }
        })
    }, [])

    const handleNavigateToConcept = useCallback((concept: Concept) => {
        setSelectedConcept(concept)
        // Update URL for the new concept
        window.history.replaceState({}, '', `/concept/${concept.id}?from=/featured`)
    }, [])

    const handleTagClick = useCallback(
        (tag: string) => {
            navigate(`/tag/${encodeURIComponent(tag)}`)
        },
        [navigate]
    )

    const handleCategoryClick = useCallback(
        (category: string) => {
            navigate(`/category/${encodeURIComponent(category)}`)
        },
        [navigate]
    )

    // Mark concept as explored when modal opens
    useEffect(() => {
        if (selectedConcept) {
            markAsExplored(selectedConcept.id)
        }
    }, [selectedConcept, markAsExplored])

    // Handle browser back button
    useEffect(() => {
        const handlePopState = () => {
            // If we're back on /featured, close the modal
            if (window.location.pathname === '/featured') {
                setSelectedConcept(null)
            }
        }
        window.addEventListener('popstate', handlePopState)
        return () => window.removeEventListener('popstate', handlePopState)
    }, [])

    return (
        <AnimatedPage>
            {/* Header */}
            <Section className='pt-16 pb-8 sm:pt-24 sm:pb-12'>
                <AnimatedHero className={NARROW_COLUMN}>
                    <Link
                        to='/'
                        className='text-primary/70 hover:text-secondary mb-6 inline-flex cursor-pointer items-center gap-2 text-sm transition-colors'
                    >
                        <FaArrowLeft className='h-3 w-3' />
                        Back to Concepts
                    </Link>
                    <div className='flex items-center gap-4'>
                        <div className='flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10'>
                            <FaStar className='h-7 w-7 text-amber-400' />
                        </div>
                        <div>
                            <h1 className='text-3xl font-bold tracking-tight sm:text-4xl'>
                                Featured Concepts
                            </h1>
                            <p className='text-primary/70 mt-1'>
                                Highlighted concepts worth exploring first
                            </p>
                        </div>
                    </div>
                </AnimatedHero>
            </Section>

            {/* Stats */}
            <div className={PAGE_COLUMN_WRAPPER}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className={cn(NARROW_COLUMN_WITH_GUTTERS, 'py-4')}
                >
                    <div className='bg-primary/5 flex items-center justify-center gap-8 rounded-xl p-4'>
                        <div className='text-center'>
                            <AnimatedCounter
                                value={featuredData.featuredCount}
                                delay={0.3}
                                className='text-2xl font-bold text-amber-400'
                            />
                            <div className='text-primary/60 text-sm'>Featured</div>
                        </div>
                        <div className='bg-primary/20 h-8 w-px' />
                        <div className='text-center'>
                            <AnimatedCounter
                                value={featuredData.totalConcepts}
                                delay={0.4}
                                className='text-secondary text-2xl font-bold'
                            />
                            <div className='text-primary/60 text-sm'>Total Concepts</div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Featured Concepts Grid */}
            <Section className='py-8 pb-16'>
                <div className='xg:grid-cols-5 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-8'>
                    {featuredData.featuredConcepts.map((concept, index) => (
                        <motion.button
                            key={concept.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + index * 0.03 }}
                            onClick={() => handleShowDetails(concept)}
                            className={`group relative cursor-pointer rounded-xl border bg-gradient-to-br p-6 text-left transition-all duration-200 hover:scale-[1.02] hover:shadow-lg ${cardColors[index % cardColors.length]}`}
                        >
                            <div className='mb-4 flex items-center justify-between'>
                                <div className='bg-card-subtle-hover flex h-12 w-12 items-center justify-center rounded-lg'>
                                    <ConceptIcon
                                        icon={concept.icon}
                                        category={concept.category}
                                        size='md'
                                    />
                                </div>
                                <FaArrowRight className='text-primary/40 group-hover:text-primary/70 h-4 w-4 transition-transform group-hover:translate-x-1' />
                            </div>
                            <h3 className='mb-1 text-lg font-semibold'>{concept.name}</h3>
                            <p className='text-primary/60 mb-2 line-clamp-2 text-sm'>
                                {concept.summary}
                            </p>
                            <div className='mt-3 flex items-center gap-2'>
                                <span className='bg-card-subtle-hover text-primary/60 rounded-full px-2 py-0.5 text-xs'>
                                    {concept.category}
                                </span>
                                <FaStar className='h-3 w-3 text-amber-400' />
                            </div>
                        </motion.button>
                    ))}
                </div>
            </Section>

            {/* Detail Modal */}
            <ConceptDetailModal
                concept={selectedConcept}
                allConcepts={featuredData.featuredConcepts}
                isOpen={!!selectedConcept}
                onClose={handleCloseDetails}
                onNavigateToConcept={handleNavigateToConcept}
                onTagClick={handleTagClick}
                onCategoryClick={handleCategoryClick}
                isExplored={isExplored}
            />
        </AnimatedPage>
    )
}

export default FeaturedPage
