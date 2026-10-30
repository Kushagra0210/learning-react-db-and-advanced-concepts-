import Card from './components/Card.jsx'
import "./index.css"
const App = () => {
  return (
    <div className='parent'>
      {/* <div className="card">avdwhgvqghvwhkgefq
        <img src="https://images.unsplash.com/photo-1793296180360-1dc381681874?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
        <h1>sarthak sharma </h1>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repellendus quaerat incidunt quam quia expedita. Cupiditate vel odit quo. Consequatur nostrum vitae aliquid enim voluptatem non fugiat. Recusandae quaerat corrupti qui.</p>
        <button>view profile </button>
      </div> */}
      <Card user=" meri pyari jiyuuu" age={18} img="https://plus.unsplash.com/premium_photo-1789737000109-3ff7f68e9ecd?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
      <Card user="kushagra " age={21} img='https://cdn.pixabay.com/photo/2024/05/26/10/15/bird-8788491_1280.jpg' />

      <Card />
    </div>
  )
}

export default App
