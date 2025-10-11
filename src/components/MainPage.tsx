import { MantineProvider, createTheme } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import UploaderPage from './upload/UploaderPage';

const theme = createTheme({
  primaryColor: 'brand',
  colors: {
    brand: [
      '#e3fafc', '#c5f6fa', '#99e9f2', '#66d9e8', '#3bc9db',
      '#22b8cf', '#15aabf', '#1098ad', '#0c8599', '#0b7285'
    ],
  },
  radius: { md: '10', lg: '16' },
  fontFamily: 'Inter, sans-serif',
});


const MainPage = () => {
  return (
    <MantineProvider theme={theme} defaultColorScheme="light">
      <Notifications position="top-right" />
      <UploaderPage />
    </MantineProvider>
  )
}

export default MainPage;