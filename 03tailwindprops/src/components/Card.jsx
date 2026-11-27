import React from 'react'

function Card({username,btnText ="Visit Me "}) {
  console.log(username );
    return (
        <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-black">
  <img
    className="w-full object-cover rounded-t-xl"
    src="https://cdn.vox-cdn.com/thumbor/ZkmdkuJUTLgJh96_FWQ5zweGGxo=/1400x1400/filters:format(jpeg)/cdn.vox-cdn.com/uploads/chorus_asset/file/23084330/bored_ape_nft_accidental_.jpg"
    alt="NFT"
  />
  <div className="px-6 py-4">
    <div className="flex justify-between">
      <h1 className="font-bold text-white">{btnText /*|| 'Visit Me'*/}</h1>  
      <h1 className="text-white">{username}</h1>
    </div>
    <div className="flex justify-between text-gray-400">
      <p>#345</p>
      <p>0.01</p>
    </div>
  </div>
</div>
    )
}

export default Card

