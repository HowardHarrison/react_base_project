import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useGetUsersQuery } from './store/api/usersApi'
import { useAppDispatch, useAppSelector } from './store/hooks'
import { decrement, increment, reset } from './store/slices/counterSlice'

function App() {
  const dispatch = useAppDispatch()
  const count = useAppSelector((state) => state.counter.value)
  const { data: users, isLoading, isError } = useGetUsersQuery()

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Redux Toolkit + RTK Query</h1>
          <p>
            Boilerplate is ready. Edit <code>src/store</code> to add slices and
            API endpoints.
          </p>
        </div>
        <div className="counter">
          <button type="button" onClick={() => dispatch(decrement())}>
            -
          </button>
          <span>Count is {count}</span>
          <button type="button" onClick={() => dispatch(increment())}>
            +
          </button>
          <button type="button" onClick={() => dispatch(reset())}>
            Reset
          </button>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <h2>RTK Query — Users</h2>
          {isLoading && <p>Loading users...</p>}
          {isError && <p>Failed to load users.</p>}
          {users && (
            <ul>
              {users.slice(0, 5).map((user) => (
                <li key={user.id}>
                  {user.name} ({user.email})
                </li>
              ))}
            </ul>
          )}
        </div>
        <div id="social">
          <h2>Project structure</h2>
          <ul>
            <li>
              <code>src/store/store.ts</code> — store configuration
            </li>
            <li>
              <code>src/store/slices/</code> — Redux slices
            </li>
            <li>
              <code>src/store/api/</code> — RTK Query APIs
            </li>
            <li>
              <code>src/store/hooks.ts</code> — typed Redux hooks
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
