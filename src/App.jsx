import { useState, useEffect } from 'react'
import { Card, Typography, ConfigProvider, theme as AntTheme } from 'antd'

import AppContext from './hook/AppContext'
import Component2 from './components/Component2'
import Greeting from './components/Greeting'
import ThemeToggle from './components/ThemeToggle'

const translations = {
  English: 'Hello',
  Spanish: 'Hola',
  French: 'Bonjour',
  Dzongkha: 'བཀྲ་ཤིས་བདེ་ལེགས།',
  German: 'Hallo',
  Italian: 'Ciao',
  Hindi: 'नमस्ते',
  Chinese: '你好',
  Japanese: 'こんにちは',
  Arabic: 'مرحبا',
  Russian: 'Здравствуйте',
}

const App = () => {
  const user = 'Kiran Gautam'
  const [language, setLanguage] = useState('English')

  // Manage theme mode (light or dark) with localStorage persistence
  const [themeMode, setThemeMode] = useState(
    () => localStorage.getItem('themeMode') || 'light'
  )

  // Determine theme based on selected themeMode
  const theme =
    themeMode === 'light' ? AntTheme.defaultAlgorithm : AntTheme.darkAlgorithm

  // Update body styles when theme changes
  useEffect(() => {
    document.body.style.backgroundColor =
      themeMode === 'light' ? '#f4ffb8' : '#061178'
    document.body.style.color = themeMode === 'light' ? '#000' : '#fff'
    document.body.style.transition = 'background-color 0.3s, color 0.3s'
  }, [themeMode])

  return (
    <AppContext.Provider
      value={{
        user,
        language,
        setLanguage,
        translations,
        themeMode,
        setThemeMode,
      }}
    >
      <ConfigProvider theme={{ algorithm: theme }}>
        <Card
          style={{
            width: 500,
            margin: '2rem auto',
            padding: 24,
            borderRadius: 12,
          }}
        >
          <ThemeToggle />
          <Typography.Title level={2}>Welcome to Theme </Typography.Title>
          <Component2 />
          <Greeting />
        </Card>
      </ConfigProvider>
    </AppContext.Provider>
  )
}

export default App
