// Greeting.js
import { useContext } from 'react'
import { Typography, Select } from 'antd'
import AppContext from '../hook/AppContext'

const { Title } = Typography
const { Option } = Select

const Greeting = () => {
  const { user, language, setLanguage, translations } = useContext(AppContext)

  return (
    <>
      <Title level={1}>
        {translations[language]}, {user}!
      </Title>
      <Select
        style={{ width: 250 }}
        value={language}
        onChange={setLanguage}
        placeholder='Select language'
      >
        {Object.keys(translations).map((langKey) => (
          <Option key={langKey} value={langKey}>
            {langKey}
          </Option>
        ))}
      </Select>
    </>
  )
}

export default Greeting
