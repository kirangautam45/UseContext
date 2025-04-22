import { useContext } from 'react'
import { Flex, Switch, Typography } from 'antd'
import AppContext from '../hook/AppContext'

const ThemeToggle = () => {
  const { themeMode, setThemeMode } = useContext(AppContext)

  const toggleTheme = () => {
    setThemeMode((prev) => {
      const next = prev === 'light' ? 'dark' : 'light'
      localStorage.setItem('themeMode', next)
      return next
    })
  }
  return (
    <Flex style={{ marginBottom: 20 }}>
      <Typography.Text style={{ marginRight: 8 }}>Dark Mode:</Typography.Text>
      <Switch
        checkedChildren='Dark mode'
        unCheckedChildren='Light Mode'
        defaultChecked
        checked={themeMode === 'dark'}
        onChange={toggleTheme}
      />
    </Flex>
  )
}

export default ThemeToggle
