import React from 'react'
import appwriteService from '../appwrite/config'
import { Link } from 'react-router-dom'

function Postcard({ $id, title, featuredImage }) {
    const imageUrl = appwriteService.getFileView(featuredImage);
    // console.log("Image URL:", imageUrl);

    return (
        <Link to={`/post/${$id}`}>
            <div className='w-full bg-gray-100 rounded-xl p-4'>
                <div className='w-full justify-center mb-4'>
                    <img
                        src={imageUrl}
                        alt={title}
                        className='rounded-xl'
                        onError={(e) => {
                            e.target.src = "/images/fallback.png"; // Optional fallback
                        }}
                    />
                </div>
                <h2 className='text-xl font-bold'>{title}</h2>
            </div>
        </Link>
    )
}

export default Postcard

