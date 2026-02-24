import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import ProductCardLoading from './ProductCardLoading'

function SliderLoading() {
    return (
        <Swiper
            slidesPerView={2.2}
            spaceBetween={10}
            slidesOffsetBefore={8}
            slidesOffsetAfter={8}
            className="mySwiper"
            breakpoints={{
                500: { slidesPerView: 3.2, spaceBetween: 12 },
                800: { slidesPerView: 4.2, spaceBetween: 12 },
                1024: { slidesPerView: 5.2, spaceBetween: 12 },
                1290: { slidesPerView: 6, spaceBetween: 12 },
            }}
        >
            {Array.from({ length: 12 }).map((_, i) => (
                <SwiperSlide key={i}>
                    <ProductCardLoading />
                </SwiperSlide>
            ))}
        </Swiper>
    )
}

export default SliderLoading
