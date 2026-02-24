import React from 'react'
import { FaHeart, FaRegHeart } from 'react-icons/fa6';
import useWishlistToggle from '../../hooks/useWishlistToggle';
import { useSelector } from 'react-redux';

function ProductImages({ image, description, productId }) {

    const wishlist = useSelector((state) => state.wishlist.wishlist?.products);
    const findWishlist = wishlist?.find((item) => item._id === productId);

    const { handleWishlist } = useWishlistToggle();

    return (
        <div className="lg:col-span-2 w-full relative py-3">

            <button
                onClick={() => { handleWishlist(productId) }}
                className={`p-2 rounded-lg absolute top-8 right-4 text-lg transition ${findWishlist ? "text-red-500 bg-white border border-gray-300" : "bg-white text-gray-600 hover:text-red-500 border border-gray-300"}`}
                aria-label="Add to wishlist"
            >
                {findWishlist ? <FaHeart /> : <FaRegHeart />}
            </button>

            <img
                src={image}
                alt={description || 'Product Image'}
                className="w-full object-cover rounded-md shadow-lg"
            />

        </div>
    )
}

export default ProductImages
