import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import RestartAltIcon from '@mui/icons-material/RestartAlt'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CircularProgress from '@mui/material/CircularProgress'
import Container from '@mui/material/Container'
import Divider from '@mui/material/Divider'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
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
    <Box sx={{ minHeight: '100vh', py: 4 }}>
      <Container maxWidth="md">
        <Stack spacing={4}>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h3" component="h1" gutterBottom>
              React Base Project
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Redux Toolkit, RTK Query, and Material UI are ready to use.
            </Typography>
          </Box>

          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Redux Counter
              </Typography>
              <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: 'center', justifyContent: 'center' }}
              >
                <Button
                  variant="outlined"
                  startIcon={<RemoveIcon />}
                  onClick={() => dispatch(decrement())}
                >
                  Decrement
                </Button>
                <Typography variant="h5" component="span">
                  {count}
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => dispatch(increment())}
                >
                  Increment
                </Button>
                <Button
                  variant="text"
                  startIcon={<RestartAltIcon />}
                  onClick={() => dispatch(reset())}
                >
                  Reset
                </Button>
              </Stack>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                RTK Query — Users
              </Typography>

              {isLoading && (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
                  <CircularProgress />
                </Box>
              )}

              {isError && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  Failed to load users.
                </Alert>
              )}

              {users && (
                <List dense>
                  {users.slice(0, 5).map((user) => (
                    <ListItem key={user.id} divider>
                      <ListItemText
                        primary={user.name}
                        secondary={user.email}
                      />
                    </ListItem>
                  ))}
                </List>
              )}

              <Divider sx={{ my: 2 }} />

              <Button
                variant="contained"
                color="secondary"
                onClick={handleCreateUser}
                disabled={isCreating}
              >
                {isCreating ? 'Creating...' : 'Create user (POST)'}
              </Button>
            </CardContent>
          </Card>

          <Card variant="outlined">
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Material UI setup
              </Typography>
              <List dense>
                <ListItem>
                  <ListItemText
                    primary="src/theme/theme.ts"
                    secondary="Custom MUI theme configuration"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText
                    primary="src/providers/ThemeProvider.tsx"
                    secondary="ThemeProvider + CssBaseline wrapper"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText
                    primary="@fontsource/roboto"
                    secondary="Roboto font loaded in main.tsx"
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Stack>
      </Container>
    </Box>
  )
}

export default App
