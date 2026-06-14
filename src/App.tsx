import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {
  useCreateUserMutation,
  useGetUsersQuery,
} from './api'
import { useAppDispatch, useAppSelector } from './store/hooks'
import { decrement, increment, reset } from './store/slices/counterSlice'

function App() {
  const dispatch = useAppDispatch()
  const count = useAppSelector((state) => state.counter.value)
  const { data: users, isLoading, isError, refetch } = useGetUsersQuery()
  const [createUser, { isLoading: isCreating }] = useCreateUserMutation()

  const handleCreateUser = async () => {
    await createUser({
      name: 'New User',
      username: 'newuser',
      email: 'newuser@example.com',
    }).unwrap()
    refetch()
  }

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
          <h2>RTK Query — Users API</h2>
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
          <button type="button" onClick={handleCreateUser} disabled={isCreating}>
            {isCreating ? 'Creating...' : 'Create user (POST)'}
          </button>
        </div>
        <div id="social">
          <h2>API layer (RTK Query)</h2>
          <ul>
            <li>
              <code>src/api/baseApi.ts</code> — base query &amp; tag types
            </li>
            <li>
              <code>src/api/usersApi.ts</code> — queries &amp; mutations
            </li>
            <li>
              <code>src/api/types/</code> — request/response types
            </li>
            <li>
              <code>src/api/index.ts</code> — public API exports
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
