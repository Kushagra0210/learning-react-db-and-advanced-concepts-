
const Card = ({ user, age, img }) => {

    return (
        <div className='parent'>

            <div className="card">avdwhgvqghvwhkgefq
                <img src={img} alt="" />
                <h1>{user} </h1>
                <h2>{age}</h2>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repellendus quaerat incidunt quam quia expedita. Cupiditate vel odit quo. Consequatur nostrum vitae aliquid enim voluptatem non fugiat. Recusandae quaerat corrupti qui.</p>
                <button>view profile </button>
            </div>
        </div>
    )
}
export default Card
