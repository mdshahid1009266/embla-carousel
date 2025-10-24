import React from 'react'
import {
    PrevButton,
    NextButton,
    usePrevNextButtons
} from './EmblaCarouselArrowButtons.jsx'
import useEmblaCarousel from 'embla-carousel-react'

const EmblaCarousel = (props) => {
    const { slides, options } = props
    const [emblaRef, emblaApi] = useEmblaCarousel(options)

    const {
        prevBtnDisabled,
        nextBtnDisabled,
        onPrevButtonClick,
        onNextButtonClick
    } = usePrevNextButtons(emblaApi)

    return (
        <section className="max-w-7xl mx-auto">
            <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex touch-pan-y touch-pinch-zoom">
                    {slides.map((index) => (
                        <div className="min-w-[50%] lg:min-w-[25%] px-2" key={index}>
                            <div className="shadow-[inset_0_0_0_0.2rem_rgb(234,234,234)] dark:shadow-[inset_0_0_0_0.2rem_rgb(25,25,25)] rounded-[1.8rem] text-6xl font-semibold flex items-center justify-center h-[19rem] select-none">
                                {index + 1}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-[auto_1fr] justify-between gap-5 mt-7">
                <div className="grid grid-cols-2 gap-2.5 items-center">
                    <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
                    <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
                </div>
            </div>
        </section>
    )
}

export default EmblaCarousel
