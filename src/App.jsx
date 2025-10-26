import { useState } from 'react'
import data from './data'
console.log(data)

const App = () => {
  const [peop, setPeople] = useState(data)

  return (
    <main>
      <section className="container">
        <h3>{peop.length} Birthdays Today</h3>
        {peop.map((people) => {
          return (
            <section>
              <article className="person" key={people.id}>
                <img className="img" src={people.image} alt={people.name} />
                <div>
                  <h4>{people.name}</h4>
                  <p>{people.age}</p>
                </div>
              </article>
            </section>
          )
        })}
        <button className="btn btn-block" onClick={() => setPeople([])}>
          Clear All
        </button>
      </section>
    </main>
  )
}
export default App
