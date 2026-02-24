import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { getWishlist, wishlistToggle } from '../features/wishlistSlice';
import { toast } from 'react-toastify';

function useWishlistToggle() {
    const { user } = useSelector((state) => state.auth)
    const dispatch = useDispatch()

    function handleWishlist(productId) {
        if (!user) {
            toast.error("Please login");
            return;
        }
        dispatch(wishlistToggle({
            userId: user.id,
            productId,
        })).then((data) => {
            dispatch(getWishlist(user.id));
            toast.success(data.payload.message);
        });
    }
    return { handleWishlist };
}

export default useWishlistToggle
