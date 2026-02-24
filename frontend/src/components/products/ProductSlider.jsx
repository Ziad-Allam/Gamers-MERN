import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import ProductCard from './ProductCard';

function ProductSlider({ products, children }) {
    return (
        <div>

            {children}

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
                }}>
                {
                    products?.map(filteredProduct => {
                        return (
                            <SwiperSlide key={filteredProduct?._id}>
                                <ProductCard product={filteredProduct} />
                            </SwiperSlide>
                        );
                    })
                }
            </Swiper>

        </div>
    )
}

export default ProductSlider
