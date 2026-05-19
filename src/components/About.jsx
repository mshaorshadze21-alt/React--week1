

function About({age, hobby, favoriteColor, isStudent}){


    return(

        <div className="flex flex-col gap-2 justify-center items-center text-lg">
            <p>ასაკი: {age}</p>
            <p>ჰობი: {hobby}</p>
            <p>საყვარელი ფერი: {favoriteColor}</p>
            <p>{isStudent? "სტუდენტი" : null }</p>


        </div>
    );


}


export default About;