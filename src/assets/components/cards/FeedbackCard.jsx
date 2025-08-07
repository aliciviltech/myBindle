import React from 'react'


const FeedbackCard = ({ feedbak,index }) => {
    return (
        <div className={`${index==7 && 'invisible'} w-[300px] xl:w-[350px] 3xl:w-[523px] 3xl:h-[425px] px-[26px] py-[34px] rounded-[20px] sm:rounded-[42px] shadow-simple flex flex-col justify-center gap-7`}>

            {/* rating stars */}
            <div className="star-rating">
                <input type="radio" id="star5-1" name="rating1" value="5" /><label for="star5-1"
                    title="5 stars">★</label>
                <input type="radio" id="star4-1" name="rating1" value="4" /><label for="star4-1"
                    title="4 stars">★</label>
                <input type="radio" id="star3-1" name="rating1" value="3" /><label for="star3-1"
                    title="3 stars">★</label>
                <input type="radio" id="star2-1" name="rating1" value="2" /><label for="star2-1"
                    title="2 stars">★</label>
                <input type="radio" id="star1-1" name="rating1" value="1" /><label for="star1-1"
                    title="1 star">★</label>
            </div>

            {/* message */}
            <p className='P2'>{feedbak.msg}</p>

            {/* user */}
            <div className='flex gap-2 items-center '>
                <img src={feedbak.img} alt="" className='rounded-full' />
                <div className='flex flex-col gap-1'>
                    <p className='P2'>{feedbak.name}</p>
                    <p className='P3 text-dimTextColor'>{feedbak.city}</p>
                </div>
            </div>
        </div>
    )
}

export default FeedbackCard